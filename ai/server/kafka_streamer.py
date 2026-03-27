import json
import asyncio
import difflib
import logging
from datetime import datetime

from aiokafka import AIOKafkaConsumer
import httpx

from config import settings
from feature_store import FeatureStore
from predictor import FraudPredictor
from schemas import PredictRequest, FdsEvaluationRequest
from feature_extractor import extract_features_from_request

logger = logging.getLogger(__name__)


class KafkaStreamer:
    def __init__(self, predictor: FraudPredictor):
        self.predictor = predictor
        self.feature_store = FeatureStore()
        self.consumer = None
        self._running = False

    async def start(self):
        """Initializes and starts the Kafka consumer loop."""
        self._running = True
        self.consumer = AIOKafkaConsumer(
            settings.KAFKA_CONSUME_TOPIC,
            bootstrap_servers=settings.KAFKA_BROKER_URL,
            group_id="fraud-detection-group",
            value_deserializer=lambda m: json.loads(m.decode("utf-8")),
            auto_offset_reset="earliest",
        )
        
        # Retry connection if Kafka is not up yet
        connected = False
        while not connected and self._running:
            try:
                await self.consumer.start()
                connected = True
                logger.info("Successfully connected to Kafka Broker.")
            except Exception as e:
                logger.warning(f"Waiting for Kafka Broker... ({e})")
                await asyncio.sleep(5)

        if connected:
            asyncio.create_task(self._consume_loop())

    async def _consume_loop(self):
        """Continuously polls Kafka for new transactions."""
        logger.info(f"Started consuming from topic: {settings.KAFKA_CONSUME_TOPIC}")
        try:
            async for msg in self.consumer:
                if not self._running:
                    break
                await self.process_transaction(msg.value)
        except Exception as e:
            logger.error(f"Error in Kafka consumer loop: {e}")
        finally:
            await self.stop()

    async def process_transaction(self, raw_tx: dict):
        """Orchestrates Fetch -> Predict -> Update lifecycle."""
        try:
            # 1. Validate and Extract using new JSON Schema
            req = FdsEvaluationRequest(**raw_tx)
            tx = req.transaction
            rcpt = req.receipt
            predict_req = await extract_features_from_request(req, self.feature_store)
            prediction_result = self.predictor.predict(predict_req.model_dump())
            
            prediction_result["event_id"] = req.event_id
            prediction_result["transaction_id"] = tx.transaction_id
            prediction_result["receipt_id"] = rcpt.receipt_id
            if "model_version" in prediction_result:
                del prediction_result["model_version"]
                
            tx_id_str = str(tx.transaction_id)
            logger.info(f"Prediction for Tx {tx_id_str}: {prediction_result['risk_level']} (Score: {prediction_result['fraud_score']:.3f})")

            # --- 4. Send Webhook Callback ---
            await self._send_callback(tx_id_str, prediction_result)

            # --- 5. Update State (Post-Transaction) ---
            await self.feature_store.update_historical_features(
                str(tx.employee_id), str(tx.merchant_id), float(tx.amount), tx.approved_at.timestamp()
            )

        except Exception as e:
            logger.error(f"Failed to process transaction: {e}", exc_info=True)

    async def _send_callback(self, tx_id: str, result: dict):
        """Sends inference results back to the main backend."""
        if not tx_id:
            return
            
        callback_payload = {
            "transactionId": tx_id,
            "fraud_result": result
        }
        
        async with httpx.AsyncClient() as client:
            try:
                # Fire and forget callback
                await client.post(settings.BACKEND_CALLBACK_URL, json=callback_payload, timeout=5.0)
            except httpx.RequestError as e:
                logger.error(f"Callback failed for Tx {tx_id}: {e}")

    async def stop(self):
        """Safely shuts down the consumer."""
        self._running = False
        if self.consumer:
            await self.consumer.stop()
        await self.feature_store.close()
