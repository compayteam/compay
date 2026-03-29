# OCR API 스펙 및 아키텍처 문서

## 개요
이 문서는 AI 서버 내에 통합된 **영수증 OCR(광학 문자 인식) 엔진**의 역할, 구조 및 API 명세를 정의합니다. 

현재 OCR 모듈(`ocr.py`)은 단순히 이미지 텍스트를 추출하는 것을 넘어, **외부 Vision LLM API(SSAFY GMS) 연동, 동적 이미지 압축, 비정형 응답 파싱 및 정규화**를 전담하여 백엔드(Spring Boot)의 트래픽 부담과 데이터 형식 오염을 줄이는 구조로 설계되어 있습니다.

## 1. 시스템 흐름도 (Architecture Flow)
```mermaid
sequenceDiagram
    participant App as 모바일/웹 클라이언트
    participant Spring as 백엔드 (Spring Boot)
    participant FastAPI as AI 서버 (FastAPI)
    participant GMS as SSAFY GMS API (Vision LLM)

    App->>Spring: 1. 결제 영수증 이미지 업로드 통보
    Spring->>FastAPI: 2. POST /ocr (이미지 파일 전송)
    activate FastAPI
    FastAPI->>FastAPI: 3. 이미지 사이즈 최적화 및 Base64 인코딩
    FastAPI->>GMS: 4. Vision 모델 추론 요청 (프롬프트 + 패턴 지시)
    activate GMS
    GMS-->>FastAPI: 5. 추출된 JSON 형태의 텍스트 반환
    deactivate GMS
    FastAPI->>FastAPI: 6. Markdown fence 제거 및 JSON 파싱/복구
    FastAPI->>FastAPI: 7. 금액, 날짜, 카드 번호 등 필드별 데이터 정규화
    FastAPI-->>Spring: 8. OCRResponse (성공/에러, ai_data, log_data)
    deactivate FastAPI
    Spring->>Spring: 9. 추출 결과 DB 영속화 및 FDS 재평가
```

## 2. 핵심 기능 및 특징

### 2.1 예외를 억제하는 적응형 이미지 압축 (Adaptive Compression)
SSAFY GMS 프록시 API의 Base64 페이로드 용량 제한(~100KB) 문제를 우회하기 위해, 업로드된 이미지를 파이썬의 `Pillow (PIL)` 라이브러리를 사용하여 단계적으로 리사이징 및 손실 압축합니다.
- 해상도 축소 단계: 1024px -> 800px -> 640px -> 512px
- 품질 축소 단계: 70% -> 60% -> 50% -> 40%
- 압축 알고리즘을 반복하여 사이즈가 90KB 밑으로 떨어질 때까지 처리해 네트워크 전송 에러를 방지합니다.

### 2.2 비정형 생성 텍스트의 파싱 안전성 보장
LLM의 특성 상 프롬프트를 엄격히 주더라도 응답에 설명 텍스트나 Markdown 블록(```json ```)이 혼합되어 반환될 수 있습니다. 이를 파싱하기 위해 방어적인 로직이 구현되어 있습니다.
- `strip_code_fence`: Markdown 코드 블록(```) 문자열 제거
- 정규식 Fallback (`re.search`): 파싱 실패 시, 텍스트 내에서 가장 첫 번째 `{ ... }` 괄호 구역을 정규식으로 탐색하여 강제 디코딩 수행

### 2.3 필드 데이터 정규화 (Normalization)
백엔드의 Entity 타입 캐스팅 및 AI 모델 스키마에 맞게 일관된 자료형을 전달하기 위해 결괏값을 정제합니다.
- **`normalize_amount`**: 문자열에서 숫자 이외의 문자(콤마 등)를 모두 정규식(`[^\d\-]`)으로 치환하여 순수 `Integer` 형태로 변환
- **`normalize_datetime`**: `/`, `.`, `AM/PM` 등 다양한 형태의 영수증 날짜 형식을 표준 `YYYY-MM-DD HH:MM:SS` 식별자 포맷으로 단일화
- **`normalize_card_last4`**: 카드 번호에서 가장 우측 4자리 숫자를 강제 추출

## 3. API 명세서

### POST `/ocr`
- **Description:** 영수증 이미지를 받아 텍스트를 인식하고 정규화된 영수증 정보 객체를 반환합니다.
- **Content-Type:** `multipart/form-data`
- **Request Parameters:**
  - `file` (File, Required): 업로드 가능한 이미지 파일 (`image/jpg`, `image/png`, `image/webp`) / 파일당 최대 제한 10MB

### Response Example (JSON)
```json
{
  "status": "success",
  "ai_data": {
    "merchant_name": "스타벅스 역삼점",
    "receipt_total_amount": 15000,
    "payment_amount": 15000,
    "access_date": "2026-03-26 10:05:00",
    "access_num": "12345678",
    "card_last4": "5678",
    "location": "서울시 강남구 역삼로"
  },
  "log_data": {
    "merchant_name": "스타벅스 역삼점",
    "receipt_total_amount": 15000,
    "payment_amount": 15000,
    "access_date": "2026-03-26 10:05:00",
    "access_num": "12345678",
    "card_last4": "5678",
    "location": "서울시 강남구 역삼로",
    "items": [
      {
        "item_name": "아메리카노",
        "unit_price": 4500,
        "quantity": 2,
        "price": 9000
      },
      {
        "item_name": "카페라떼",
        "unit_price": 6000,
        "quantity": 1,
        "price": 6000
      }
    ],
    "raw_text": "원본 OCR 추출 전체 텍스트 내용..."
  }
}
```
