import time
import json
from typing import Dict, Any, List
import redis.asyncio as redis

from config import settings


class FeatureStore:
    """
    Manages historical transaction states using Redis to compute derived features
    (e.g., 30-day averages, 10-minute counts) without data leakage.
    """
    def __init__(self):
        self.redis = redis.from_url(settings.REDIS_URL, decode_responses=True)
        # Time windows in seconds
        self.WINDOW_30D = 30 * 24 * 60 * 60
        self.WINDOW_10M = 10 * 60

    async def get_historical_features(self, customer_id: str, terminal_id: str, current_timestamp: float) -> Dict[str, Any]:
        """
        Fetches past transactions from Redis and computes the historical aggregates.
        Current transaction is NOT included (preventing data leakage).
        """
        user_key = f"user:{customer_id}:tx_history"
        merchant_visit_key = f"user:{customer_id}:merchant:{terminal_id}:history"

        # 1. Clean up old data (older than 30 days) to save memory
        cutoff_30d = current_timestamp - self.WINDOW_30D
        await self.redis.zremrangebyscore(user_key, "-inf", cutoff_30d)
        await self.redis.zremrangebyscore(merchant_visit_key, "-inf", cutoff_30d)

        # 2. Fetch all valid transactions in the last 30 days
        tx_history_30d = await self.redis.zrange(user_key, 0, -1)
        
        # Parse stored JSON strings
        amounts_30d = []
        timestamps_30d = []
        for tx_str in tx_history_30d:
            try:
                tx_data = json.loads(tx_str)
                amounts_30d.append(float(tx_data["amount"]))
                timestamps_30d.append(float(tx_data["ts"]))
            except (json.JSONDecodeError, KeyError):
                continue

        # --- Compute Features ---
        
        # 1) employee_avg_spending_30d & std
        emp_avg_30d = sum(amounts_30d) / len(amounts_30d) if amounts_30d else 0.0
        import math
        if len(amounts_30d) > 1:
            variance = sum((x - emp_avg_30d) ** 2 for x in amounts_30d) / (len(amounts_30d) - 1)
            emp_std_30d = math.sqrt(variance)
        else:
            emp_std_30d = 0.0
        
        # 2) time_since_last_transaction
        if timestamps_30d:
            # timestamps is sorted by ZRANGE
            last_tx_time = max(timestamps_30d)
            time_since_last_tx = current_timestamp - last_tx_time
        else:
            time_since_last_tx = 0.0
        
        # 3) merchant_visit_frequency_30d & ratio
        merchant_visits = await self.redis.zrange(merchant_visit_key, 0, -1)
        merchant_visit_freq_30d = len(merchant_visits)
        merchant_visit_ratio_30d = merchant_visit_freq_30d / len(amounts_30d) if amounts_30d else 0.0
        
        # 4) new_merchant_flag
        new_merchant_flag = 1 if merchant_visit_freq_30d == 0 else 0
        
        # 5) counts
        cutoff_7d = current_timestamp - 7 * 24 * 3600
        cutoff_1d = current_timestamp - 24 * 3600
        count_7d = sum(1 for ts in timestamps_30d if ts >= cutoff_7d)
        count_1d = sum(1 for ts in timestamps_30d if ts >= cutoff_1d)

        return {
            "employee_avg_spending_30d": emp_avg_30d,
            "employee_std_spending_30d": emp_std_30d,
            "customer_tx_count_1d": count_1d,
            "customer_tx_count_7d": count_7d,
            "merchant_visit_frequency_30d": merchant_visit_freq_30d,
            "merchant_visit_ratio_30d": merchant_visit_ratio_30d,
            "new_merchant_flag": new_merchant_flag,
            "time_since_last_transaction": time_since_last_tx,
        }

    async def update_historical_features(self, customer_id: str, terminal_id: str, amount: float, current_timestamp: float):
        """
        Saves the current transaction into Redis so it becomes "history" for the NEXT transaction.
        """
        user_key = f"user:{customer_id}:tx_history"
        merchant_visit_key = f"user:{customer_id}:merchant:{terminal_id}:history"
        
        # Store minimal data needed for future calculations
        tx_data = json.dumps({
            "amount": amount,
            "ts": current_timestamp
        })
        
        # ZADD adds the transaction with the timestamp as the score for easy time-window filtering
        await self.redis.zadd(user_key, {tx_data: current_timestamp})
        await self.redis.zadd(merchant_visit_key, {str(current_timestamp): current_timestamp})

        # Set expiry on keys to auto-decay if user goes inactive (Optional but good for housekeeping)
        await self.redis.expire(user_key, self.WINDOW_30D)
        await self.redis.expire(merchant_visit_key, self.WINDOW_30D)

    async def close(self):
        """Close Redis connection."""
        await self.redis.aclose()
