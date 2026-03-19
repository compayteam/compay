from typing import Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class TransactionData(BaseModel):
    transaction_id: int
    employee_id: int
    card_id: int
    merchant_id: int
    merchant_name: str
    amount: float
    approved_at: datetime
    status: str
    category_id: int
    approved_latitude: Optional[float] = None
    approved_longitude: Optional[float] = None
    is_personal: bool = False


class ReceiptData(BaseModel):
    receipt_id: int
    ocr_status: str
    store_name: Optional[str] = None
    receipt_total_amount: Optional[float] = None
    payment_amount: Optional[float] = None
    receipt_date: Optional[datetime] = None
    access_num: Optional[str] = None
    card_last4: Optional[str] = None
    location: Optional[str] = None
    created_at: datetime


class FdsEvaluationRequest(BaseModel):
    event_id: str
    occurred_at: datetime
    transaction: TransactionData
    receipt: ReceiptData


class PredictRequest(BaseModel):
    # Instantaneous Base Features (calculated inline by Streamer)
    TX_AMOUNT: float = Field(..., description="Transaction amount")
    time_of_day: int = Field(..., description="Hour of transaction, 0-23")
    day_of_week: int = Field(..., description="Day of week, 1-7")
    
    # Historical Features from Redis
    employee_avg_spending_30d: float
    employee_std_spending_30d: float
    customer_tx_count_1d: int
    customer_tx_count_7d: int
    merchant_visit_frequency_30d: int
    merchant_visit_ratio_30d: float
    new_merchant_flag: int
    time_since_last_transaction: float

    # Historical Ratio Features
    amount_to_customer_avg_ratio: float
    amount_diff_from_customer_avg: float
    zscore_amount_customer_30d: float

    # Instantaneous OCR-derived Features
    amount_diff: float
    amount_diff_ratio: float
    merchant_similarity: float
    receipt_time_gap_minutes: float


class PredictResponse(BaseModel):
    model_config = ConfigDict(protected_namespaces=())

    event_id: str
    transaction_id: int
    receipt_id: int
    fraud_score: float
    prediction: int
    risk_level: str
    threshold: float
    detection_type: str = "THRESHOLD"


class OCRItem(BaseModel):
    item_name: Optional[str] = None
    unit_price: Optional[int] = None
    quantity: Optional[int] = None
    price: Optional[int] = None


class OCRLogData(BaseModel):
    merchant_name: Optional[str] = None
    receipt_total_amount: Optional[int] = None
    payment_amount: Optional[int] = None
    access_date: Optional[str] = None
    access_num: Optional[str] = None
    card_last4: Optional[str] = None
    location: Optional[str] = None
    items: list[OCRItem] = Field(default_factory=list)
    raw_text: Optional[str] = None


class OCRAIData(BaseModel):
    merchant_name: Optional[str] = None
    receipt_total_amount: Optional[int] = None
    payment_amount: Optional[int] = None
    access_date: Optional[str] = None
    access_num: Optional[str] = None
    card_last4: Optional[str] = None
    location: Optional[str] = None


class OCRResponse(BaseModel):
    status: str
    log_data: OCRLogData
    ai_data: OCRAIData