import asyncio
import json
from datetime import datetime, timedelta
from aiokafka import AIOKafkaProducer

# Make sure this matches config.py
KAFKA_BROKER_URL = "localhost:9092"
KAFKA_TOPIC = "payment.completed"

async def send_test_messages():
    print(f"Connecting to Kafka at {KAFKA_BROKER_URL}...")
    producer = AIOKafkaProducer(
        bootstrap_servers=KAFKA_BROKER_URL,
        value_serializer=lambda m: json.dumps(m).encode("utf-8")
    )
    await producer.start()
    
    try:
        print("Connected! Sending test transactions...")
        
        now_dt = datetime.now()
        tx1 = {
            "event_id": "evt_test_0001",
            "occurred_at": now_dt.isoformat(),
            "transaction": {
                "transaction_id": 1001,
                "employee_id": 9991,
                "card_id": 8881,
                "merchant_id": 7771,
                "merchant_name": "스타벅스 테헤란로점",
                "amount": 15000.0,
                "approved_at": now_dt.isoformat(),
                "status": "APPROVED",
                "category_id": 1,
                "is_personal": False
            },
            "receipt_date": {
                "receipt_id": 2001,
                "ocr_status": "DONE",
                "store_name": "스타벅스테헤란로",
                "payment_amount": 15000.0,
                "access_date": now_dt.isoformat(),
                "created_at": now_dt.isoformat()
            }
        }
        await producer.send_and_wait(KAFKA_TOPIC, tx1)
        print(f"Sent TX-1001 (User A: 15,000 won)")
        
        # Wait a bit to simulate time passing
        await asyncio.sleep(2)
        
        later_dt = now_dt + timedelta(minutes=5)
        tx2 = {
            "event_id": "evt_test_0002",
            "occurred_at": later_dt.isoformat(),
            "transaction": {
                "transaction_id": 1002,
                "employee_id": 9991,
                "card_id": 8881,
                "merchant_id": 7771,
                "merchant_name": "스타벅스 테헤란로점",
                "amount": 20000.0,
                "approved_at": later_dt.isoformat(),
                "status": "APPROVED",
                "category_id": 1,
                "is_personal": True
            },
            "receipt_date": {
                "receipt_id": 2002,
                "ocr_status": "DONE",
                "store_name": "스타벅스 테헤란로점",
                "payment_amount": 20000.0,
                "access_date": later_dt.isoformat(),
                "created_at": later_dt.isoformat()
            }
        }
        await producer.send_and_wait(KAFKA_TOPIC, tx2)
        print(f"Sent TX-1002 (User A: 30,000 won)")
        
        print("\nAll test messages sent successfully!")
        print("Check the AI Server logs to see if it fetched history and printed the Fraud Score.")
        
    finally:
        await producer.stop()

if __name__ == "__main__":
    asyncio.run(send_test_messages())
