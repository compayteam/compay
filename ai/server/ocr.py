import os
import re
import io
import json
import base64
from datetime import datetime
from typing import Any, Optional
from config import settings

import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel, Field
from schemas import OCRResponse, OCRLogData, OCRAIData


load_dotenv()

router = APIRouter()

class OCRUrlRequest(BaseModel):
    image_url: str


GMS_API_KEY = settings.gms_api_key
GMS_API_URL = settings.gms_api_url
GMS_MODEL = settings.gms_model

MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024  # 10MB
REQUEST_TIMEOUT_SECONDS = 60.0
ALLOWED_IMAGE_TYPES = {"image/jpg", "image/png", "image/webp"}



# 모듈 임포트 시 GMS 설정 누락 검증 (앱 시작 전에 실패 처리)
if not GMS_API_KEY or not GMS_API_URL:
    raise RuntimeError("GMS_API_KEY and GMS_API_URL must be set in your .env file.")


def strip_code_fence(text: str) -> str:
    cleaned = text.strip()

    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)

    return cleaned.strip()


def parse_json_safely(text: str) -> dict[str, Any]:
    cleaned = strip_code_fence(text)

    # Try direct JSON parse first
    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict):
            return parsed
    except json.JSONDecodeError:
        pass

    # Fallback: find first {...} JSON block in the text
    import re as _re
    match = _re.search(r'\{.*\}', cleaned, _re.DOTALL)
    if match:
        try:
            parsed = json.loads(match.group())
            if isinstance(parsed, dict):
                return parsed
        except json.JSONDecodeError:
            pass

    raise HTTPException(
        status_code=500,
        detail="Failed to parse OCR model response as JSON."
    )


def normalize_amount(value: Any) -> Optional[int]:
    if value is None:
        return None

    if isinstance(value, (int, float)):
        return int(value)

    if isinstance(value, str):
        cleaned = re.sub(r"[^\d\-]", "", value)
        if cleaned in {"", "-"}:
            return None
        try:
            return int(cleaned)
        except ValueError:
            return None

    return None


def normalize_card_last4(value: Any) -> Optional[str]:
    if value is None:
        return None

    digits = re.sub(r"\D", "", str(value))
    if len(digits) >= 4:
        return digits[-4:]
    return digits or None


def normalize_string(value: Any) -> Optional[str]:
    if value is None:
        return None

    text = str(value).strip()
    return text or None


def normalize_datetime(value: Any) -> Optional[str]:
    if value is None:
        return None

    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%d %H:%M:%S")

    text = str(value).strip()
    if not text:
        return None

    normalized = text.replace("T", " ")
    normalized = normalized.replace("/", "-")
    normalized = re.sub(r"\.\d+$", "", normalized)

    formats = [
        "%Y-%m-%d %H:%M:%S",
        "%Y-%m-%d %H:%M",
        "%Y.%m.%d %H:%M:%S",
        "%Y.%m.%d %H:%M",
        "%Y-%m-%d",
        "%Y.%m.%d",
    ]

    for fmt in formats:
        try:
            dt = datetime.strptime(normalized, fmt)
            if fmt in ("%Y-%m-%d", "%Y.%m.%d"):
                return dt.strftime("%Y-%m-%d 00:00:00")
            return dt.strftime("%Y-%m-%d %H:%M:%S")
        except ValueError:
            continue

    return text


def normalize_items(items: Any) -> list[dict[str, Any]]:
    if not isinstance(items, list):
        return []

    normalized_items: list[dict[str, Any]] = []

    for item in items:
        if not isinstance(item, dict):
            continue

        normalized_items.append(
            {
                "item_name": normalize_string(item.get("item_name")),
                "unit_price": normalize_amount(item.get("unit_price")),
                "quantity": normalize_amount(item.get("quantity")),
                "price": normalize_amount(item.get("price")),
            }
        )

    return normalized_items


def build_prompt() -> str:
    return ("""
        First, extract all text from the image as accurately as possible, focusing on Korean characters and numeric values. Based only on the extracted text, return a JSON object according to the schema below.

        Strict Instructions:

        Do not include any explanatory sentences, Markdown formatting, or code blocks. Return only the raw JSON.

        Do not infer or create any information that is not present in the image. If a value is missing or cannot be found, use null.

        Ensure the access_date is formatted as YYYY-MM-DD HH:MM:SS.

        Compress all consecutive line breaks (\n) and redundant whitespaces into a single space. Do not output repetitive empty lines under any circumstances.

        [JSON Schema]

        merchant_name: Name of the store or business.

        receipt_total_amount: Total amount shown on the receipt.

        payment_amount: The actual amount charged/approved.

        access_date: Date and time of approval (YYYY-MM-DD HH:MM:SS).

        access_num: Approval number.

        card_last4: Last 4 digits of the payment card.

        location: Full address of the merchant.

        items: An array of objects, each containing item_name, unit_price, quantity, and price.

        raw_text: The full, unprocessed text extracted from the image.
        """
    )


def normalize_log_data(raw: dict[str, Any]) -> dict[str, Any]:
    return {
        "merchant_name": normalize_string(raw.get("merchant_name")),
        "receipt_total_amount": normalize_amount(raw.get("receipt_total_amount")),
        "payment_amount": normalize_amount(raw.get("payment_amount")),
        "access_date": normalize_datetime(raw.get("access_date")),
        "access_num": normalize_string(raw.get("access_num")),
        "card_last4": normalize_card_last4(raw.get("card_last4")),
        "location": normalize_string(raw.get("location")),
        "items": normalize_items(raw.get("items")),
        "raw_text": normalize_string(raw.get("raw_text")),
    }


@router.post("/ocr", response_model=OCRResponse, tags=["OCR"])
async def extract_text_from_image(file: UploadFile = File(...)):
    """
    이미지 파일을 업로드 받아 Vision 모델로 OCR/필드 추출을 수행하는 엔드포인트
    """

    if not file.content_type or file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only jpg, png, webp image files are allowed."
        )

    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    if len(image_bytes) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=400,
            detail=f"File size exceeds limit ({MAX_FILE_SIZE_BYTES // (1024 * 1024)}MB)."
        )

    base64_image = base64.b64encode(image_bytes).decode("utf-8")
    content_type_str = file.content_type  # original MIME type
    
    # --- Adaptive compression: reduce until base64 is under ~100KB limit ---
    try:
        from PIL import Image
        img = Image.open(io.BytesIO(image_bytes))
        img = img.convert("RGB")
        for max_side, quality in [(1024, 70), (800, 60), (640, 50), (512, 40)]:
            w, h = img.size
            if max(w, h) > max_side:
                scale = max_side / max(w, h)
                resized = img.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
            else:
                resized = img
            buf = io.BytesIO()
            resized.save(buf, format="JPEG", quality=quality)
            compressed_bytes = buf.getvalue()
            # GMS proxy limit: keep base64 under ~120KB
            if len(compressed_bytes) < 90_000:
                image_bytes = compressed_bytes
                content_type_str = "image/jpg"
                base64_image = base64.b64encode(image_bytes).decode("utf-8")
                break
        else:
            # Use most aggressive compression if still too large
            image_bytes = compressed_bytes
            content_type_str = "image/jpg"
            base64_image = base64.b64encode(image_bytes).decode("utf-8")
    except ImportError:
        pass  # Pillow not installed, send as-is
    except Exception as img_err:
        import logging as _log
        _log.getLogger("ocr").warning(f"Image compression failed ({type(img_err).__name__}): {img_err}. Sending original.")

    headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": GMS_API_KEY,
    }

    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": build_prompt()
                    },
                    {
                        "inline_data": {
                            "mime_type": content_type_str,
                            "data": base64_image
                        }
                    }
                ]
            }
        ],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.1,
            "maxOutputTokens": 1024
        }
    }

    timeout = httpx.Timeout(REQUEST_TIMEOUT_SECONDS)

    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.post(GMS_API_URL, headers=headers, json=payload)

        response.raise_for_status()
        result_data = response.json()

        extracted_text = result_data["candidates"][0]["content"]["parts"][0]["text"]
        import logging as _logging
        _logging.getLogger("ocr").info(f"Raw model response: {extracted_text[:500]}")
        raw_log_data = parse_json_safely(extracted_text)
        normalized_log_data = normalize_log_data(raw_log_data)

        log_data = OCRLogData(**normalized_log_data)
        ai_data = OCRAIData(
            merchant_name=log_data.merchant_name,
            receipt_total_amount=log_data.receipt_total_amount,
            payment_amount=log_data.payment_amount,
            access_date=log_data.access_date,
            access_num=log_data.access_num,
            card_last4=log_data.card_last4,
            location=log_data.location,
        )

        return OCRResponse(
            status="success",
            log_data=log_data,
            ai_data=ai_data,
        )

    except httpx.HTTPStatusError as e:
        error_body = e.response.text
        raise HTTPException(
            status_code=e.response.status_code,
            detail=f"OCR API request failed. Server said: {error_body}"
        ) from e

    except httpx.RequestError as e:
        raise HTTPException(
            status_code=503,
            detail="OCR API connection error."
        ) from e

    except KeyError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Unexpected OCR API response structure. Missing key: {str(e)}"
        ) from e

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An unexpected error occurred: {str(e)}"
        ) from e


@router.post("/ocr/url", response_model=OCRResponse, tags=["OCR"])
async def extract_text_from_url(request: OCRUrlRequest):
    """
    S3 등의 이미지 URL을 입력받아 다운로드한 뒤 OCR을 수행하는 엔드포인트
    """
    # 1. URL에서 이미지 다운로드
    try:
        async with httpx.AsyncClient() as client:
            img_response = await client.get(request.image_url, timeout=15.0)
            img_response.raise_for_status()
            image_bytes = img_response.content

            # Content-Type 추론 (기본값 설정)
            content_type_str = img_response.headers.get("Content-Type", "image/jpeg")
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Failed to download image from URL: {str(e)}"
        )

    # 용량 체크
    if len(image_bytes) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=400,
            detail=f"Downloaded file size exceeds limit ({MAX_FILE_SIZE_BYTES // (1024 * 1024)}MB)."
        )

    base64_image = base64.b64encode(image_bytes).decode("utf-8")

    # 2. 이미지 압축 (기존 로직 동일)
    try:
        from PIL import Image
        img = Image.open(io.BytesIO(image_bytes))
        img = img.convert("RGB")
        for max_side, quality in [(1024, 70), (800, 60), (640, 50), (512, 40)]:
            w, h = img.size
            if max(w, h) > max_side:
                scale = max_side / max(w, h)
                resized = img.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
            else:
                resized = img
            buf = io.BytesIO()
            resized.save(buf, format="JPEG", quality=quality)
            compressed_bytes = buf.getvalue()

            if len(compressed_bytes) < 90_000:
                image_bytes = compressed_bytes
                content_type_str = "image/jpg"
                base64_image = base64.b64encode(image_bytes).decode("utf-8")
                break
        else:
            image_bytes = compressed_bytes
            content_type_str = "image/jpg"
            base64_image = base64.b64encode(image_bytes).decode("utf-8")
    except ImportError:
        pass
    except Exception as img_err:
        import logging as _log
        _log.getLogger("ocr").warning(f"Image compression failed: {img_err}. Sending original.")

    # 3. GMS Vision API 호출 (기존 로직 동일)
    headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": GMS_API_KEY,
    }

    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": build_prompt()
                    },
                    {
                        "inline_data": {
                            "mime_type": content_type_str,
                            "data": base64_image
                        }
                    }
                ]
            }
        ],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.1,
            "maxOutputTokens": 1024
        }
    }

    timeout = httpx.Timeout(REQUEST_TIMEOUT_SECONDS)

    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.post(GMS_API_URL, headers=headers, json=payload)

        response.raise_for_status()
        result_data = response.json()

        extracted_text = result_data["candidates"][0]["content"]["parts"][0]["text"]
        raw_log_data = parse_json_safely(extracted_text)
        normalized_log_data = normalize_log_data(raw_log_data)

        log_data = OCRLogData(**normalized_log_data)
        ai_data = OCRAIData(
            merchant_name=log_data.merchant_name,
            receipt_total_amount=log_data.receipt_total_amount,
            payment_amount=log_data.payment_amount,
            access_date=log_data.access_date,
            access_num=log_data.access_num,
            card_last4=log_data.card_last4,
            location=log_data.location,
        )

        return OCRResponse(status="success", log_data=log_data, ai_data=ai_data)

    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=f"OCR API request failed: {e.response.text}") from e
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}") from e