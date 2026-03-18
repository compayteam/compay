from __future__ import annotations

from pathlib import Path
from typing import Any

import joblib
import pandas as pd


class FraudPredictor:
    def __init__(self, bundle_path: str | Path):
        bundle_path = Path(bundle_path)
        if not bundle_path.exists():
            raise FileNotFoundError(f"Model bundle not found: {bundle_path}")

        bundle: dict[str, Any] = joblib.load(bundle_path)

        self.model = bundle["model"]
        self.feature_cols = bundle["feature_cols"]
        self.threshold = float(bundle.get("threshold", 0.5))
        self.model_version = bundle.get("model_version", "unknown")

    def _make_dataframe(self, payload: dict[str, Any]) -> pd.DataFrame:
        df = pd.DataFrame([payload])

        missing_cols = [col for col in self.feature_cols if col not in df.columns]
        if missing_cols:
            raise ValueError(f"Missing required feature columns: {missing_cols}")

        df = df[self.feature_cols].copy()
        return df

    def predict_score(self, payload: dict[str, Any]) -> float:
        df = self._make_dataframe(payload)

        if hasattr(self.model, "predict_proba"):
            score = float(self.model.predict_proba(df)[0][1])
        else:
            pred = self.model.predict(df)
            score = float(pred[0])

        return score

    def predict(self, payload: dict[str, Any]) -> dict[str, Any]:
        score = self.predict_score(payload)
        prediction = int(score >= self.threshold)

        if score >= 0.7:
            risk_level = "HIGH"
        elif score >= 0.4:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        return {
            "fraud_score": score,
            "prediction": prediction,
            "risk_level": risk_level,
            "threshold": self.threshold,
            "model_version": self.model_version,
        }