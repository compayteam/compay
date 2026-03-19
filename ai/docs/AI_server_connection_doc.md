
아래 문서는 기준을 이렇게 둔다.

* **Spring Backend**: 외부 API 수신, DB 조회, 상태 관리, 결과 저장 담당
* **FastAPI FDS Server**: feature 기반 이상거래 추론 담당
* **FDS 실행 시점**: 결제 직후가 아니라 **OCR 완료 이후**
* **외부 요청 API**: `transactionId`, `receiptId`만 받음
* **내부 연동 API**: Spring → FastAPI `POST /predict` 호출

이 구조는 현재 너희가 잡은 **OCR 완료 후 사후 FDS 평가 구조**, **거래 정보 + OCR 결과 + 사용자 행동 피처 결합 방식**, **FastAPI 모델 서버 분리 방식**과 일치한다.  

---

# AI 서버 연동 문서

## 결제 증빙 기반 사후 FDS 추론 서버 연동 설계서

---

## 1. 문서 목적

본 문서는 결제 승인 후 업로드된 영수증의 OCR 결과를 기반으로, 결제 정보와 증빙 정보의 정합성을 검증하고 이상거래 여부를 판단하기 위한 **AI 서버(FastAPI) 연동 방식**을 정의한다.

본 문서의 범위는 다음과 같다.

* Spring Backend와 FastAPI FDS Server 간 내부 연동 구조
* FDS 실행 시점 및 처리 흐름
* 내부 feature 생성 방식
* AI 서버 요청/응답 스키마
* 결과 저장 및 상태 전이 방식
* 모델 개발 전 확정이 필요한 항목

---

## 2. 시스템 내 역할 분리

### 2.1 Spring Backend 역할

* 외부 API 수신
* `transactionId`, `receiptId` 기반 원본 데이터 조회
* 결제 정보 / OCR 결과 / 과거 거래 이력 수집
* feature 생성
* FastAPI FDS Server 호출
* 추론 결과 저장
* 거래 상태 업데이트

### 2.2 FastAPI FDS Server 역할

* Spring으로부터 feature vector 수신
* 사전 학습된 모델로 risk score 추론
* 위험 레벨 및 주요 사유 반환

### 2.3 OCR API 역할

* 영수증 이미지에서 텍스트 및 구조 정보 추출
* 추출 결과를 Spring Backend 저장소에 적재

현재 구조는 **Spring Backend → OCR 결과 저장 → FastAPI FDS 추론 → 결과 저장** 흐름이며, FDS는 **결제 시점이 아닌 OCR 완료 이후** 실행되는 구조다. 

---

## 3. 전체 처리 흐름

### 3.1 상위 흐름

```text
결제 승인
→ Transaction 저장
→ 영수증 업로드
→ OCR 수행
→ OCR 결과 저장
→ FDS 평가 요청
→ Spring 내부 feature 생성
→ FastAPI /predict 호출
→ risk score 반환
→ fds_results 저장
→ 거래 상태 업데이트
```

이 이벤트 흐름은 현재 정리된 구조상 `payment-approved → receipt-uploaded → ocr-completed → fds-evaluation` 단계와 동일한 방향이다. 

---

## 4. 외부 API와 내부 API 구분

### 4.1 외부/백엔드 API

팀 API 명세서에 들어가는 API는 아래와 같다.

#### `POST /api/v1/fds/receipts/evaluate`

설명:

* FDS 평가 시작용 트리거 API
* 입력은 `transactionId`, `receiptId`만 받음
* 내부에서 원본 데이터 조회 및 AI 서버 호출 수행

예시 요청:

```json
{
  "body": {
    "transactionId": 9001,
    "receiptId": 30021
  }
}
```

### 4.2 내부 AI 서버 API

Spring이 내부적으로 호출하는 API는 아래와 같다.

#### `POST /predict`

설명:

* Spring이 생성한 feature vector를 FastAPI FDS Server로 전달
* 추론 결과로 `risk_score`, `risk_level`, `reasons` 반환

---

## 5. 내부 처리 프로세스

FDS 증빙 검증 요청이 들어오면 내부에서는 아래 순서로 동작한다. 현재 설계 방향도 `transactionId`, `receiptId`만 입력으로 받고, 내부에서 결제 정보·OCR 결과·과거 거래 이력을 결합해 feature를 생성하는 구조다. 

### Step 1. 입력 검증

검사 항목:

* transaction 존재 여부
* receipt 존재 여부
* transaction 상태가 승인 완료 상태인지
* OCR 결과가 완료 상태인지
* transaction과 receipt 연결 관계가 유효한지

실패 시:

* AI 서버 호출 없이 오류 반환

---

### Step 2. 원본 데이터 조회

#### 2.1 결제 원본 데이터 조회

조회 대상: `transactions`

예시 필드:

* transactionId
* employeeId
* cardId
* merchantId
* amount
* currency
* mccId
* terminalId
* approvedAt
* location

#### 2.2 OCR 원본 데이터 조회

조회 대상: `receipts`, `ocr_results`

예시 필드:

* receiptId
* ocrMerchantName
* ocrApprovedAmount
* ocrTotalAmount
* ocrTransactionAt
* bizRegNo
* items
* receiptCreatedAt

#### 2.3 과거 거래 이력 조회

조회 기준:

* 동일 employeeId 기준 최근 30일 거래
* 동일 cardId 기준 최근 30일 거래
* 직전 승인 1건
* 동일 merchant 최근 방문 이력
* 최근 10분/1시간 내 승인 건수

---

### Step 3. feature 생성

원본 데이터를 모델 입력용 숫자/불리언 형태로 변환한다.

feature는 크게 다음 4개 묶음으로 나눈다.

#### A. 거래 기본 피처

* amount
* time_of_day
* day_of_week
* mcc_id_encoded
* terminal_id_encoded

#### B. 과거 결제 기반 행동 피처

* user_avg_spending
* recent_transaction_count
* time_since_last_transaction
* merchant_visit_frequency
* new_merchant_flag

#### C. 영수증 정합성 피처

* amount_diff
* amount_match_flag
* merchant_similarity
* receipt_time_gap_minutes
* receipt_submission_delay_minutes

#### D. 관계 피처

* user_merchant_relationship
* merchant_risk_score

현재 FDS 입력도 거래 피처, 사용자 패턴 피처, 영수증 정합성 피처, 관계 피처로 나누는 방향이며, 예시로 `user_avg_spending`, `recent_transaction_count`, `time_since_last_transaction`, `merchant_visit_frequency`, `new_merchant_flag`, `amount_diff`, `merchant_similarity`, `receipt_submission_delay`, `merchant_risk_score`가 포함되어 있다.  

---

### Step 4. AI 서버 추론 요청

생성된 feature vector를 FastAPI `/predict`로 전달한다.

---

### Step 5. 추론 결과 수신

FastAPI는 다음 값을 반환한다.

* risk_score
* risk_level
* reasons

현재 설계상 FastAPI 응답도 이 구조를 따른다. 

---

### Step 6. 결과 저장 및 상태 업데이트

Spring Backend는 아래 작업을 수행한다.

* `fds_results` 테이블 저장
* transaction 상태를 `FDS_DONE`으로 갱신
* 결과에 따라 `AUTO_APPROVED` 또는 `REVIEW_REQUIRED`로 후속 상태 반영

현재 거래 상태 흐름도 `APPROVED → RECEIPT_PENDING → OCR_DONE → FDS_DONE → AUTO_APPROVED or REVIEW_REQUIRED` 형태로 정리되어 있다. 

---

## 6. AI 서버 입력 feature 확정안

MVP 기준으로 우선 적용할 feature는 아래 12개를 권장한다.

### 6.1 거래 기본 피처

1. `amount`
2. `time_of_day`
3. `day_of_week`

### 6.2 과거 결제 기반 행동 피처

4. `user_avg_spending`
5. `recent_transaction_count`
6. `time_since_last_transaction`
7. `merchant_visit_frequency`
8. `new_merchant_flag`

### 6.3 영수증 정합성 피처

9. `amount_diff`
10. `merchant_similarity`
11. `receipt_time_gap_minutes`
12. `receipt_submission_delay_minutes`

### 6.4 선택 추가 피처

13. `merchant_risk_score`
14. `user_merchant_relationship`

---

## 7. feature 정의서

### 7.1 `amount`

설명: 현재 승인 결제 금액
생성 기준: `transaction.amount`

### 7.2 `time_of_day`

설명: 결제 승인 시각의 시간대
생성 기준: `approvedAt.hour`

### 7.3 `day_of_week`

설명: 결제 승인 요일
생성 기준: `approvedAt.dayOfWeek`

### 7.4 `user_avg_spending`

설명: 동일 사용자의 최근 30일 평균 결제 금액
계산식:

```text
최근 30일 승인 거래 금액 합 / 최근 30일 승인 거래 건수
```

### 7.5 `recent_transaction_count`

설명: 동일 사용자의 최근 10분 내 결제 횟수
계산식:

```text
approvedAt 기준 최근 10분 내 승인 건수
```

### 7.6 `time_since_last_transaction`

설명: 직전 승인 거래와 현재 거래 간 시간 차(초)
계산식:

```text
현재 approvedAt - 직전 approvedAt
```

### 7.7 `merchant_visit_frequency`

설명: 동일 사용자의 최근 30일 동일 merchant 결제 횟수
계산식:

```text
최근 30일 동일 merchantId 승인 건수
```

### 7.8 `new_merchant_flag`

설명: 사용자 기준 첫 방문 가맹점 여부
계산식:

```text
merchant_visit_frequency == 0 ? 1 : 0
```

### 7.9 `amount_diff`

설명: 결제 금액과 OCR 총액 차이
계산식:

```text
ocr.totalAmount - transaction.amount
```

### 7.10 `merchant_similarity`

설명: 결제 가맹점명과 OCR 추출 가맹점명 간 문자열 유사도
예:

* "스타벅스 시청점" vs "스타벅스시청점" → 0.95

### 7.11 `receipt_time_gap_minutes`

설명: 결제 승인 시각과 영수증 거래 시각 간 차이
계산식:

```text
abs(ocr.transactionAt - transaction.approvedAt)
```

### 7.12 `receipt_submission_delay_minutes`

설명: 결제 승인 후 영수증 제출까지 걸린 시간
계산식:

```text
receipt.createdAt - transaction.approvedAt
```

### 7.13 `merchant_risk_score`

설명: 가맹점 자체 위험도 점수
초기 방식:

* 차단 MCC 여부
* 블랙리스트 여부
* 과거 REVIEW_REQUIRED 비율

### 7.14 `user_merchant_relationship`

설명: 사용자와 가맹점 간 과거 거래 강도
초기 방식:

```text
최근 90일 동일 merchant 거래 횟수
```

---

## 8. FastAPI 내부 연동 API 명세

## 8.1 Predict API

### API Path

`POST /predict`

### 설명

Spring Backend가 생성한 feature vector를 전달하여 이상거래 위험 점수를 추론하는 내부 API

### Request Body

```json
{
  "transaction_id": 9001,
  "receipt_id": 30021,
  "features": {
    "amount": 12000,
    "time_of_day": 12,
    "day_of_week": 3,
    "user_avg_spending": 23000,
    "recent_transaction_count": 2,
    "time_since_last_transaction": 5400,
    "merchant_visit_frequency": 4,
    "new_merchant_flag": 0,
    "amount_diff": 0,
    "merchant_similarity": 0.96,
    "receipt_time_gap_minutes": 1,
    "receipt_submission_delay_minutes": 18,
    "merchant_risk_score": 0.12
  }
}
```

### Response Body

```json
{
  "risk_score": 0.18,
  "risk_level": "LOW",
  "reasons": []
}
```

또는

```json
{
  "risk_score": 0.82,
  "risk_level": "HIGH",
  "reasons": [
    "amount_above_user_pattern",
    "new_merchant",
    "receipt_mismatch"
  ]
}
```

### 필드 설명

#### `risk_score`

* 0.0 ~ 1.0
* 이상거래일 확률 또는 위험 점수

#### `risk_level`

* `LOW`
* `MEDIUM`
* `HIGH`

#### `reasons`

* 모델 판단 근거를 설명하기 위한 키워드 배열
* 관리자 화면 및 로그 분석에 활용

---

## 9. 결과 저장 구조

### 9.1 `fds_results` 저장 예시

저장 권장 필드:

* fdsResultId
* transactionId
* receiptId
* riskScore
* riskLevel
* reasons
* featureSnapshotJson
* modelVersion
* evaluatedAt

### 9.2 저장 목적

* 관리자 검토 이력 확인
* 사후 분석 및 재학습 데이터 확보
* 모델 버전별 성능 비교
* 추론 근거 추적 가능성 확보

---

## 10. 상태 전이 규칙

### 10.1 선행 상태

* `OCR_DONE`

### 10.2 FDS 완료 후 상태

* 공통: `FDS_DONE`

### 10.3 최종 분기

* `risk_score < threshold_low` → `AUTO_APPROVED`
* `threshold_low <= risk_score < threshold_high` → `REVIEW_REQUIRED`
* `risk_score >= threshold_high` → `REVIEW_REQUIRED`

MVP에서는 자동 반려보다 **관리자 검토 중심**이 더 안전하다.

---

## 11. 오류 처리 원칙

### 11.1 Spring Backend 오류

* transaction 없음
* receipt 없음
* OCR 결과 미완료
* transaction 상태 부적절
* feature 생성 실패

### 11.2 FastAPI 오류

* 요청 스키마 오류
* 모델 로딩 실패
* 추론 중 예외 발생
* 응답 타임아웃

### 11.3 장애 시 처리 원칙

* 추론 실패 시 거래를 즉시 정상 승인 처리하지 않음
* `FDS_PENDING` 또는 `REVIEW_REQUIRED` 보류 상태 고려
* 재시도 또는 운영자 확인 가능하도록 로그 저장

---

## 12. 모델 개발 전 확정 필요 항목

모델 개발 시작 전 아래 항목은 반드시 고정해야 한다.

### 12.1 feature 계산 기간

예:

* 평균 금액: 최근 30일
* 최근 결제 횟수: 최근 10분
* 동일 가맹점 방문 횟수: 최근 30일
* user_merchant_relationship: 최근 90일

### 12.2 기준 키

* employeeId 기준
* cardId 기준
* 둘 다 기준

권장:

* 행동 패턴은 `employeeId`
* 카드 사용 패턴은 `cardId`
* 필요 시 둘 다 별도 feature로 보유

### 12.3 결측치 처리

예:

* 첫 거래: 평균 금액 없음
* 위치 정보 없음
* OCR 시각 인식 실패

권장:

* 숫자형 기본값 정의
* missing flag 추가 고려

### 12.4 label 정의

학습용 라벨 예시:

* 정상 승인 → `normal`
* 관리자 검토 후 정상 → `review_normal`
* 관리자 검토 후 이상 확정 → `fraud`

---

## 13. 권장 서비스 구조

Spring Backend 내부 구성 예시는 아래와 같다.

* `TransactionQueryService`

  * 결제 및 과거 거래 조회
* `ReceiptQueryService`

  * OCR 결과 조회
* `FeatureExtractorService`

  * feature 생성
* `FdsInferenceClient`

  * FastAPI `/predict` 호출
* `FdsEvaluationService`

  * 전체 orchestration 담당

---

## 14. 의사코드

```java
public ReceiptEvaluationResult evaluate(Long transactionId, Long receiptId) {
    Transaction tx = transactionQueryService.getApprovedTransaction(transactionId);
    ReceiptOcrResult ocr = receiptQueryService.getCompletedOcr(receiptId);

    List<Transaction> recentTransactions =
            transactionQueryService.getRecentTransactions(tx.getEmployeeId(), tx.getApprovedAt());

    FeatureVector features = featureExtractorService.extract(tx, ocr, recentTransactions);

    FdsPrediction prediction = fdsInferenceClient.predict(features);

    fdsResultRepository.save(FdsResult.from(tx.getId(), receiptId, features, prediction));

    transactionStatusService.updateAfterFds(tx, prediction);

    return ReceiptEvaluationResult.from(tx, receiptId, prediction);
}
```

---

## 15. MVP 범위와 제외 범위

### 15.1 현재 MVP 범위

* OCR 완료 후 사후 FDS
* 과거 거래 요약 기반 행동 피처 사용
* 거래 + OCR + 간단 관계 피처 결합
* FastAPI 단일 모델 서버 추론

### 15.2 현재 제외 범위

* 실시간 결제 전 모델 기반 FDS
* 그래프 기반 관계망 모델링
* GNN 기반 탐지
* 다계정/다단말 조직형 사기 탐지

현재는 **히스토리 기반 피처 엔지니어링 단계**이며, **그래프 모델 단계는 추후 확장 범위**다.  

---

## 16. 최종 정리

본 구조에서 외부 API는 단순히 `transactionId`, `receiptId`를 받아 평가를 트리거하고, 실제 AI 추론에 필요한 입력값은 Spring Backend가 내부에서 생성한다. 이후 Spring은 거래 정보, OCR 결과, 과거 결제 이력을 조합해 feature vector를 만들고 FastAPI 모델 서버에 전달한다. FastAPI는 risk score와 판단 사유를 반환하며, Spring은 이를 저장하고 거래 상태를 자동 승인 또는 관리자 검토 상태로 반영한다. 이 방식은 현재 너희가 설계한 **OCR 이후 비동기 사후 FDS 구조**와 정확히 맞는다.  

---

원하면 다음 단계로 이 문서를 바로 이어서
**“feature 12개에 대한 SQL/계산식 명세서”** 형태로 적어줄게.
