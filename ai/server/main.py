from pathlib import Path

from fastapi import FastAPI, HTTPException

from predictor import FraudPredictor
from schemas import PredictRequest, PredictResponse, FdsEvaluationRequest
from kafka_streamer import KafkaStreamer
from feature_extractor import extract_features_from_request
from ocr import router as ocr_router

import logging
from contextlib import asynccontextmanager

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


BASE_DIR = Path(__file__).resolve().parent
MODEL_BUNDLE_PATH = BASE_DIR / "artifacts" / "fraud_model_bundle10.pkl"

predictor = FraudPredictor(MODEL_BUNDLE_PATH)
streamer = KafkaStreamer(predictor)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Start Kafka consumer background loop
    logger.info("Starting up Kafka Streamer...")
    await streamer.start()
    yield
    # Shutdown: Stop Kafka consumer and close Redis
    logger.info("Shutting down Kafka Streamer...")
    await streamer.stop()
app = FastAPI(
    title="Fraud Detection Model API (Streaming)",
    version="1.1.0",
    lifespan=lifespan
)
app.include_router(ocr_router)

@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "model_version": predictor.model_version,
    }


@app.post("/predict", response_model=PredictResponse)
async def predict(request: FdsEvaluationRequest) -> PredictResponse:
    try:
        # Extract features from the FdsEvaluationRequest (incorporating both Instantaneous and Historical features)
        features = await extract_features_from_request(request, streamer.feature_store)
        
        # Predict using extracted features
        result = predictor.predict(features.model_dump())
        result["event_id"] = request.event_id
        result["transaction_id"] = request.transaction.transaction_id
        result["receipt_id"] = request.receipt.receipt_id
        if "model_version" in result:
            del result["model_version"]
        return PredictResponse(**result)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")