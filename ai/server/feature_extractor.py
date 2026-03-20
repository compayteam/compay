import difflib
from datetime import datetime
from pydantic import ValidationError
from schemas import FdsEvaluationRequest, PredictRequest

async def extract_features_from_request(req: FdsEvaluationRequest, feature_store) -> PredictRequest:
    """
    Extracts base features and inline OCR features from FdsEvaluationRequest,
    and fetches historical features from the Redis FeatureStore.
    """
    tx = req.transaction
    rcpt = req.receipt
    
    customer_id = str(tx.employee_id)
    terminal_id = str(tx.merchant_id)
    tx_amount = float(tx.amount)
    tx_datetime = tx.approved_at
    
    # Real timestamp for Redis scoring
    current_timestamp = tx_datetime.timestamp()

    # --- Instantaneous Features ---
    time_of_day = tx_datetime.hour
    day_of_week = tx_datetime.weekday() + 1
    
    # --- Inline OCR Feature Generation ---
    receipt_amt = rcpt.payment_amount if rcpt.payment_amount is not None else tx_amount
    amount_diff = abs(tx_amount - receipt_amt)
    amount_diff_ratio = amount_diff / tx_amount if tx_amount > 0 else 0.0
    
    store_name = rcpt.store_name if rcpt.store_name else ""
    merchant_name = tx.merchant_name if tx.merchant_name else ""
    if store_name and merchant_name:
        merchant_similarity = difflib.SequenceMatcher(None, store_name, merchant_name).ratio()
    else:
        merchant_similarity = 1.0  # Assumption: no penalty if names are both missing
    
    if rcpt.receipt_date:
        gap = (tx_datetime - rcpt.receipt_date).total_seconds()
        receipt_time_gap_minutes = abs(gap) / 60.0
    else:
        receipt_time_gap_minutes = 0.0

    # --- 2. Fetch Historical Features (Pre-Transaction State) ---
    history = await feature_store.get_historical_features(
        customer_id, terminal_id, current_timestamp
    )

    # --- 3. Build Model Payload ---
    emp_avg = history.get("employee_avg_spending_30d", 0.0)
    emp_std = history.get("employee_std_spending_30d", 0.0)
    
    amount_to_customer_avg_ratio = tx_amount / emp_avg if emp_avg > 0.0 else 1.0
    amount_diff_from_customer_avg = tx_amount - emp_avg
    zscore_amount_customer_30d = amount_diff_from_customer_avg / emp_std if emp_std > 0.0 else 0.0

    payload = {
        "TX_AMOUNT": tx_amount,
        "time_of_day": time_of_day,
        "day_of_week": day_of_week,
        "amount_diff_ratio": amount_diff_ratio,
        "amount_diff": amount_diff,
        "merchant_similarity": merchant_similarity,
        "receipt_time_gap_minutes": receipt_time_gap_minutes,
        "amount_to_customer_avg_ratio": amount_to_customer_avg_ratio,
        "amount_diff_from_customer_avg": amount_diff_from_customer_avg,
        "zscore_amount_customer_30d": zscore_amount_customer_30d,
        **history
    }

    return PredictRequest(**payload)
