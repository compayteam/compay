# [특화] Redis Key 세팅


# 1. Redis key 설계

MVP 기준에서는 너무 복잡하게 가지 말고

**사용자 단위 행동 통계 캐시**만 두는 게 제일 깔끔하다.

## 1-1. 핵심 key

### 사용자 30일 통계

```
user:{employee_id}:stats:30d
```

예시:

```
user:emp_1001:stats:30d
```

저장 필드:

- `sum_amount_30d`
- `count_30d`
- `sum_sq_amount_30d`
- `last_tx_datetime`

예시 값:

```
{
  "sum_amount_30d":1843000,
  "count_30d":27,
  "sum_sq_amount_30d":156782000000,
  "last_tx_datetime":"2026-03-17T10:22:31"
}
```

---

### 사용자 최근 1일 거래 수

```
user:{employee_id}:txcount:1d
```

예시:

```
user:emp_1001:txcount:1d = 2
```

---

### 사용자 최근 7일 거래 수

```
user:{employee_id}:txcount:7d
```

예시:

```
user:emp_1001:txcount:7d = 9
```

---

## 1-2. 최소 구성만 쓰면 충분한 이유

이 3종류 key만 있으면 v2에서 필요한 행동 피처 대부분이 나온다.

- 평균 소비금액
- 표준편차
- 평균 대비 현재 금액 비율
- z-score
- 최근 1일/7일 거래 수
- 마지막 거래 이후 경과시간

즉, MVP에서는 merchant별 통계나 category별 통계까지 안 가도 된다.

---

# 2. 각 feature가 어디서 나오는지

## 현재 거래 이벤트에서 바로 나오는 값

- `TX_AMOUNT` ← `transaction.amount`
- `time_of_day` ← `transaction.approved_at`
- `day_of_week` ← `transaction.approved_at`

## Redis 과거 통계에서 나오는 값

- `employee_avg_spending_30d`
- `employee_std_spending_30d`
- `amount_to_customer_avg_ratio`
- `zscore_amount_customer_30d`
- `customer_tx_count_1d`
- `customer_tx_count_7d`
- `time_since_last_transaction`
- `amount_diff_from_customer_avg`

## OCR / 영수증 비교에서 나오는 값

- `amount_diff`
- `amount_diff_ratio`
- `merchant_similarity`
- `receipt_time_gap_minutes`

```sql
CREATE TABLE IF NOT EXISTS request (
    request_id BIGINT PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    merchant_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    total_amount BIGINT NOT NULL,
    status request_status NOT NULL,
    location_latitude DECIMAL(10, 7),
    location_longitude DECIMAL(10, 7),
    is_fds_flagged BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS transaction (
    transaction_id BIGINT PRIMARY KEY,
    request_id BIGINT NOT NULL,
    employee_id BIGINT,
    card_id BIGINT NOT NULL,
    merchant_id BIGINT,
    merchant_name VARCHAR(150),
    category_id BIGINT,
    amount BIGINT NOT NULL,
    status transaction_status NOT NULL DEFAULT 'PENDING',
    approved_at TIMESTAMP NOT NULL,
    approved_latitude DECIMAL(10, 7),
    approved_longitude DECIMAL(10, 7),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_personal BOOLEAN NOT NULL DEFAULT FALSE,

    CONSTRAINT fk_transaction_request
        FOREIGN KEY (request_id) REFERENCES request(request_id)
);

CREATE TABLE IF NOT EXISTS receipt (
    receipt_id BIGINT PRIMARY KEY,
    request_id BIGINT NOT NULL,
    transaction_id BIGINT,
    image_url VARCHAR(500) NOT NULL,
    ocr_status ocr_status NOT NULL DEFAULT 'PENDING',

    -- OCR 핵심 추출값
    -- store_name vs merchant_name 통일 여부
    store_name VARCHAR(100),
    receipt_total_amount BIGINT,
    payment_amount BIGINT,
    -- receipt_date와 access_date를 통일 할지 말지 결정
    receipt_date TIMESTAMP,
    access_date TIMESTAMP, 
    access_num VARCHAR(100),
    card_last4 VARCHAR(4),
    location VARCHAR(255),

    -- 원본 OCR 보존
    ocr_raw_data JSONB,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_receipt_request
        FOREIGN KEY (request_id) REFERENCES request(request_id),

    CONSTRAINT fk_receipt_transaction
        FOREIGN KEY (transaction_id) REFERENCES transaction(transaction_id)
);

CREATE TABLE IF NOT EXISTS receipt_item (
    receipt_item_id BIGSERIAL PRIMARY KEY,
    receipt_id BIGINT NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    item_unit_price BIGINT,
    item_count INT,
    item_total_price BIGINT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_receipt_item_receipt
        FOREIGN KEY (receipt_id) REFERENCES receipt(receipt_id)
);

CREATE TABLE IF NOT EXISTS fds_feature_snapshot (
    feature_id BIGSERIAL PRIMARY KEY,
    transaction_id BIGINT NOT NULL,
    receipt_id BIGINT,
    feature_version VARCHAR(20) NOT NULL,

    tx_amount BIGINT,
    time_of_day SMALLINT,
    day_of_week SMALLINT,

    employee_avg_spending_30d NUMERIC(18, 4),
    employee_std_spending_30d NUMERIC(18, 4),
    amount_to_customer_avg_ratio NUMERIC(18, 6),
    zscore_amount_customer_30d NUMERIC(18, 6),
    customer_tx_count_1d INT,
    customer_tx_count_7d INT,
    time_since_last_transaction BIGINT,
    merchant_visit_frequency_30d INT,
    merchant_visit_ratio_30d NUMERIC(18, 6),
    new_merchant_flag BOOLEAN,
    amount_diff_from_customer_avg NUMERIC(18, 4),

    amount_diff BIGINT,
    amount_diff_ratio NUMERIC(18, 6),
    merchant_similarity NUMERIC(10, 6),
    receipt_time_gap_minutes INT,

    fraud_score NUMERIC(10, 6),
    fraud_label BOOLEAN,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_feature_transaction
        FOREIGN KEY (transaction_id) REFERENCES transaction(transaction_id),

    CONSTRAINT fk_feature_receipt
        FOREIGN KEY (receipt_id) REFERENCES receipt(receipt_id)
);
```

### kafka가 AI 서버로 보내는 요청에 포함되는 것들

```json
{
  "event_id": "evt_20260317_0001",
  "event_type": "fds-evaluation-request",
  "occurred_at": "2026-03-17T14:20:31+09:00",
  "schema_version": "1.0",
  "trace_id": "trace-abc-123",

  "feature_version": "v2",

  "transaction": {
    "transaction_id": 9001,
    "employee_id": 101,
    "card_id": 501,
    "merchant_id": 3001,
    "merchant_name": "스타벅스 시청점",
    "amount": 12000,
    "approved_at": "2026-03-17T14:18:00+09:00",
    "status": "APPROVED",
    "category_id": 10,
    "approved_latitude": 37.5665,
    "approved_longitude": 126.9780,
    "is_personal": false
  },

  "receipt": {
    "receipt_id": 30021,
    "ocr_status": "OCR_DONE",
    "store_name": "스타벅스시청점",
    "receipt_total_amount": 12000,
    "payment_amount": 12000,
    "access_date": "2026-03-17T14:17:00+09:00",
    "access_num": "A123456789",
    "card_last4": "1234",
    "location": "서울특별시 중구 세종대로",
    "created_at": "2026-03-17T14:19:10+09:00"
  }
}
```

### 필수 필드들 정리

| 필드 | 타입 | 필수 여부 | 설명 |
| --- | --- | --- | --- |
| `event_id` | `string` | 필수 | 이벤트 ID |
| `event_type` | `string` | 필수 | 이벤트 종류 |
| `occurred_at` | `string(datetime)` | 필수 | 발생 시각 |
| `schema_version` | `string` | 필수 | 메시지 버전 |
| `feature_version` | `string` | 필수 | `v1` 또는 `v2` |
| `transaction_id` | `long` | 필수 | 거래 ID |
| `employee_id` | `long` | 필수 | 사용자 ID |
| `card_id` | `long` | 필수 | 카드 ID |
| `merchant_id` | `long` | 필수 | 가맹점 ID |
| `merchant_name` | `string` | 필수 | 가맹점명 |
| `amount` | `long` | 필수 | 거래 금액 |
| `approved_at` | `string(datetime)` | 필수 | 승인 시각 |
| `status` | `string` | 필수 | 거래 상태 |
| `receipt_id` | `long` | 필수 | 영수증 ID |
| `ocr_status` | `string` | 필수 | OCR 상태 |
| `store_name` | `string` | 필수 | 영수증 상호명 |
| `payment_amount` | `long` | 필수 | OCR 결제 금액 |
| `access_date` | `string(datetime)` | 필수 | 영수증 승인 시각 |