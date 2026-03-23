외부 AI 서버를 구축하고 기존 서비스(메인 백엔드 등)와 연결하여 추론(Inference)까지 수행하는 전체적인 흐름은 크게 **4단계**로 나눌 수 있습니다. 

현재 작성 중이신 `fraud_detection_cache.ipynb`와 같은 주피터 노트북에서 모델을 연구/학습하는 단계 이후부터, 실제 서빙(Serving)을 위해 외부 서버를 파서 연결하는 과정은 다음과 같습니다.

---

### 1단계: AI 모델 학습 및 저장 (로컬/주피터 환경)
먼저, 연구하신 환경에서 학습이 완료된 모델을 파일 형태로 저장해야 합니다. 서버를 띄울 때 매번 학습할 수는 없으므로 훈련된 가중치와 구조를 내보냅니다.
* **scikit-learn, XGBoost 등**: `joblib`이나 `pickle`을 사용하여 `.pkl` 형식으로 저장할 수 있습니다.
* **PyTorch**: `.pt` 또는 `.pth` 형식으로 저장합니다.
* **TensorFlow/Keras**: `.h5` 또는 `SavedModel` 형식으로 저장합니다.

### 2단계: AI API 서버 구축 (Python 프레임워크 사용)
저장한 모델 파일을 불러와서 외부에서 요청을 보낼 수 있도록 **API 서버**를 만듭니다. Python 환경에서는 가볍고 비동기 처리가 빠른 **FastAPI**를 사용하는 것을 가장 추천합니다. (또는 Flask를 사용할 수도 있습니다.)

1. **서버 스크립트 작성 (`main.py` 등)**:
   * FastAPI 앱을 생성합니다.
   * 서버가 켜질 때(startup) 모델 파일을 메모리에 로드(Load)합니다.
   * 추론을 위한 엔드포인트(예: `POST /predict`)를 만듭니다.
2. **데이터 처리 및 추론 로직**:
   * API로 들어온 입력 데이터(JSON 등)를 받아 모델이 이해할 수 있는 형태(예: NumPy 배열, Pandas DataFrame, Tensor 등)로 변환(전처리)합니다.
   * 로드된 모델에 데이터를 넣어 추론(`model.predict()`)을 수행합니다.
   * 나온 결과값을 다시 클라이언트가 이해하기 쉬운 형태(JSON, 일반 숫자/문자열)로 변환(후처리)하여 응답으로 반환합니다.

```python
# FastAPI 예시 코드 (main.py)
from fastapi import FastAPI
import joblib

app = FastAPI()

# 1. 모델 로드 (서버가 켜질 때 한 번만 로드)
model = joblib.load("fraud_model.pkl")

@app.post("/predict")
def predict_fraud(data: dict):
    # 2. 전처리 (들어온 데이터를 모델 입력 형태로 변환)
    features = [data['feature1'], data['feature2']] 
    
    # 3. 추론
    prediction = model.predict([features])
    
    # 4. 결과 반환
    return {"is_fraud": bool(prediction[0])}
```

### 3단계: AI 서버 배포 환경 구성
작성한 파이썬 코드를 실제 '외부 서버'(예: AWS EC2, NCP 등)에 올려 24시간 돌아가게 만들어야 합니다.
1. **환경 격리 (Docker 추천)**:
   * 코드가 어느 서버에서든 똑같이 돌아가도록 의존성 패키지 목록(`requirements.txt`)을 만들고, 이를 감싸는 `Dockerfile`을 작성합니다.
2. **서버 실행**:
   * EC2 같은 클라우드 컴퓨터에 접속(SSH)하여 코드를 클론(git clone)받거나 파일을 전송합니다.
   * Docker 컨테이너를 실행하거나, 파이썬 가상환경을 세팅한 뒤 `uvicorn main:app --host 0.0.0.0 --port 8000` 같은 명령어로 서버를 띄웁니다.

### 4단계: 메인 서버(백엔드)와 연동
AI 서버가 외부의 특정 IP/도메인과 포트(예: `http://123.45.67.89:8000`)로 떠있다면, 이제 기존의 메인 서비스에서 이 서버로 요청을 보내면 됩니다.

* 주로 **Spring Boot**나 **Node.js** 등 메인 백엔드에서 사용자 요청을 처리하다가, '이상 거래 탐지(Fraud Detection)' 같은 AI 기능이 필요한 순간에 **AI 서버의 `/predict` 주소로 HTTP POST 요청**을 보냅니다.
* AI 서버가 응답(결과)을 주면, 메인 백엔드는 그 결과를 바탕으로 DB에 저장하거나 사용자에게 알림을 주는 등 비즈니스 로직을 이어갑니다.

---

**💡 요약하자면 진행 순서는 다음과 같습니다.**
1. 주피터 노트북에서 최종 모델을 `.pkl` (또는 해당 프레임워크 확장자) 파일로 **저장(Export)**
2. `FastAPI`를 이용해 모델을 로드하고 입력받아 결과를 반환하는 파이썬 **API 스크립트 작성**
3. 작성한 서버 코드를 AWS 리눅스(또는 사용할 외부 서버) 등에 올려서 실행해 **포트 열기 (배포)**
4. 기존 메인 백엔드에서 AI 서버 IP 주소로 데이터(주로 JSON)를 보내고 결과를 받아오는 **HTTP 통신 코드(REST API) 추가**

이 중에서 **"우선 로컬 환경에서 FastAPI 서버를 띄우고 테스트하는 것(2단계)"**부터 시작하시는 것을 추천해 드립니다. 

현재 주피터 노트북 환경(`fraud_detection_cache.ipynb`)에서 사용 중이신 모델 종류(예: scikit-learn, PyTorch 등)를 알려주시면 바로 사용할 수 있는 서버 코드를 작성하는 방법부터 차근차근 도와드릴 수 있습니다!








---







Jira에 에픽(Epic)과 하위 작업(Task/Story) 형태로 바로 등록하시기 좋도록 정리해 드립니다. 

전체 목표를 하나의 큰 **에픽(Epic)**으로 두고, 각 진행 단계를 하위 **작업(Task)**으로 나누어 구성했습니다.

---

### Epic: AI 이상 거래 탐지(Fraud Detection) 추론 서버 구축 및 연동

---

#### 📌 Task 1: AI 모델 서빙용 파일 추출 및 관리
**내용**: 주피터 노트북 환경에서 최종 학습 및 검증이 완료된 AI 모델을 서버에서 불러들일 수 있는 파일 형태로 내보냅니다.
* **세부 할 일(Sub-tasks/Checklist)**:
  * 최종 학습된 모델을 `.pkl`, `.pt`, `.h5` 등의 형식으로 저장(Export)
  * 모델 추론 시 필요한 전처리 스케일러(Scaler), 인코더(Encoder) 객체 등도 함께 저장
  * 저장된 모델 파일들의 버전 관리 및 백업

#### 📌 Task 2: AI 추론 API 서버 애플리케이션 개발
**내용**: 저장된 모델 파일을 로드하여 외부에서 API 요청을 통해 결과를 받아볼 수 있도록 Python 기반의 웹 서버(FastAPI 등)를 개발합니다.
* **세부 할 일(Sub-tasks/Checklist)**:
  * FastAPI (또는 Flask) 프로젝트 기본 구조 세팅
  * 서버 구동 시 모델 및 스케일러 파일을 메모리에 로드하는 로직 구현
  * 입력받는 데이터 형식(JSON)을 모델 입력 형태(DataFrame, Tensor 등)로 변환하는 전처리 로직 구현
  * `POST /predict` (추론 실행 엔드포인트) 개발 및 결과 반환(응답) 포맷 정의
  * 로컬 환경에서 API 테스트 도구(Postman, Swagger)를 활용해 정상 작동 확인

#### 📌 Task 3: AI 서버 배포 환경 구성
**내용**: 개발이 완료된 API 서버 코드를 실제 외부 클라우드 서버(또는 사내 서버) 환경에 배포하여 24시간 요청을 받을 수 있도록 세팅합니다.
* **세부 할 일(Sub-tasks/Checklist)**:
  * 구동에 필요한 패키지 목록 작성 (`requirements.txt`)
  * 환경 일치화를 위한 Docker 컨테이너화 (`Dockerfile` 작성) 및 이미지 빌드
  * 배포할 외부 서버 환경 세팅 (OS 설정, 포트 방화벽/보안 그룹 개방)
  * 외부 서버에 Docker 이미지(또는 소스코드) 배포 및 서버 애플리케이션 백그라운드 무중단 실행

#### 📌 Task 4: 메인 백엔드와 AI 서버 통신 연동
**내용**: 기존 메인 백엔드(예: Spring Boot 서버)에서 이상 거래(Fraud) 판별이 필요한 시점에 AI 서버로 API 요청을 보내고, 그 결과를 받아 비즈니스 로직에 반영합니다.
* **세부 할 일(Sub-tasks/Checklist)**:
  * 메인 백엔드 내부에 AI 서버로 HTTP POST 요청을 보내는 서비스 로직 구현
  * 전송할 검증 데이터(사용자 정보, 거래 내역 등)를 AI 서버에서 정의한 JSON 규격에 맞게 매핑
  * AI 서버로부터 받은 예측 결과값(True/False, 확률값 등)을 활용한 비즈니스 로직(경고 알림, 거래 차단 등) 작성
  * 메인 서비스와 AI 서비스 간의 전체 흐름 통합 테스트 진행

---

**💡 Jira 활용 팁:**
* 위 내용을 그대로 복사하셔서 제일 위 제목은 Epic으로 생성하시고, `Task 1` ~ `Task 4`는 그 안에 들어가는 하위 티켓(Task 혹은 Story)으로 각각 생성하시면 업무 추적이 한결 수월해집니다.







---





좋아. 그럼 바로 **실제 FDS 서비스 구조**와 **Redis feature store 구조**를 이어서 정리하겠다.
지금 단계에서 제일 중요한 건 **학습 코드를 서비스 추론 구조로 바꾸는 것**이다.

---

# 1. 지금부터 바뀌는 관점

학습 때는 이렇게 했다.

```text
과거 전체 데이터
→ rolling / groupby
→ feature 생성
→ 모델 추론
```

하지만 실제 서비스는 이렇게 돌아간다.

```text
거래 1건 발생
→ 그 시점 기준 feature 즉시 계산
→ 모델 추론
→ 결과 저장
```

즉 핵심 차이는 하나다.

```text
학습: 과거 데이터를 한 번에 계산
서비스: 과거 상태를 미리 저장해두고 즉시 꺼내서 계산
```

그래서 필요한 게

```text
Redis feature store
```

이다.

---

# 2. 전체 서비스 구조

MVP 기준으로 가장 현실적인 구조는 아래다.

```text
[모바일 / 웹]
    ↓
[Spring Backend]
    ↓
(1) 거래 저장
    ↓
(2) Redis에서 사용자 상태 조회
    ↓
(3) Feature 조합
    ↓
(4) FastAPI 모델 서버 호출
    ↓
(5) fraud score 반환
    ↓
(6) 결과 저장
    ↓
(7) 승인 / 검토 / OCR 대기
```

영수증 OCR까지 포함하면 이렇게 된다.

```text
[결제 발생]
    ↓
[Spring Backend]
    ↓
status = APPROVED or RECEIPT_PENDING
    ↓
[Redis Feature Store 조회]
    ↓
[FastAPI FDS - behavior baseline]
    ↓
1차 risk score 저장
    ↓
[영수증 업로드]
    ↓
[OCR API]
    ↓
[OCR 결과 저장]
    ↓
[FastAPI FDS - behavior + OCR]
    ↓
최종 risk score 저장
    ↓
AUTO_APPROVED / REVIEW_REQUIRED
```

---

# 3. 역할 분리

## Spring Backend

오케스트레이션 담당

하는 일:

* 거래 저장
* Redis 상태 조회
* 모델 서버 호출
* 결과 저장
* 상태 변경
* 관리자 검토 플로우 연결

## FastAPI Model Server

순수 추론 담당

하는 일:

* feature payload 입력
* 모델 로드
* fraud score 반환
* threshold 기준 risk_level 반환

## Redis

실시간 feature state 저장소

하는 일:

* 최근 거래 시간
* 최근 거래 수
* 최근 평균 소비
* merchant 방문 이력
* 단기/중기 카운트

---

# 4. 왜 Redis가 필요한가

예를 들어 `time_since_last_transaction`을 계산하려면 서비스 시점에는 과거 전체 데이터를 다시 rolling 할 수 없다.

필요한 건 이것뿐이다.

```text
현재 거래 시간 - 마지막 거래 시간
```

즉 Redis에

```text
last_transaction_time
```

만 저장돼 있으면 바로 계산 가능하다.

같은 식으로

* 최근 1일 거래 수
* 최근 7일 거래 수
* 최근 30일 평균 소비
* 최근 30일 merchant 방문 수

도 매번 DB 전체 조회하면 느리다.

그래서

```text
DB = 원본 저장
Redis = 추론용 상태 저장
```

구조로 간다.

---

# 5. Redis에 저장할 핵심 상태

MVP 기준으로는 너무 많이 저장할 필요 없다.
지금 네 baseline 기준으로 필요한 것만 저장하면 된다.

## 고객 단위 키

```text
fds:customer:{customer_id}
```

예시 저장값:

```json
{
  "last_transaction_time": "2024-01-10T12:30:00",
  "tx_count_1d": 4,
  "tx_count_7d": 17,
  "avg_spending_30d": 18200.5,
  "std_spending_30d": 6400.2,
  "max_spending_30d": 55000,
  "min_spending_30d": 3500
}
```

## 고객-가맹점 단위 키

```text
fds:customer:{customer_id}:merchant:{terminal_id}
```

예시 저장값:

```json
{
  "merchant_visit_frequency_30d": 3
}
```

---

# 6. baseline feature와 Redis 매핑

네가 지금 만든 behavior baseline 기준으로 매핑하면 아래처럼 된다.

| feature                       | 서비스 계산 방식                                        |
| ----------------------------- | ------------------------------------------------ |
| TX_AMOUNT                     | 현재 요청값                                           |
| time_of_day                   | 현재 TX_DATETIME에서 계산                              |
| day_of_week                   | 현재 TX_DATETIME에서 계산                              |
| employee_avg_spending_30d     | Redis 저장값                                        |
| employee_std_spending_30d     | Redis 저장값                                        |
| amount_to_customer_avg_ratio  | 현재 금액 / Redis avg                                |
| amount_diff_from_customer_avg | 현재 금액 - Redis avg                                |
| zscore_amount_customer_30d    | (현재 금액 - avg) / std                              |
| customer_tx_count_1d          | Redis 저장값                                        |
| customer_tx_count_7d          | Redis 저장값                                        |
| time_since_last_transaction   | 현재 시간 - last_transaction_time                    |
| merchant_visit_frequency_30d  | customer+merchant Redis 저장값                      |
| merchant_visit_ratio_30d      | merchant_visit_frequency / customer_total_tx_30d |

즉 이 구조면 학습 때 쓴 feature 대부분을 실시간 추론으로 옮길 수 있다.

---

# 7. 실시간 추론 흐름

## Step 1. 결제 요청 수신

Spring이 거래 요청을 받는다.

예:

```json
{
  "transactionId": 9001,
  "customerId": 123,
  "terminalId": 77,
  "txAmount": 18000,
  "txDatetime": "2026-03-16T14:22:10"
}
```

## Step 2. Redis 상태 조회

Spring이 Redis에서 조회

* `fds:customer:123`
* `fds:customer:123:merchant:77`

## Step 3. feature 계산

예를 들어

```text
time_since_last_transaction
= now - last_transaction_time
```

```text
amount_to_customer_avg_ratio
= 18000 / 18200.5
```

```text
merchant_visit_ratio_30d
= 3 / 17
```

## Step 4. FastAPI 호출

Spring이 feature payload를 FastAPI로 전송

```json
{
  "TX_AMOUNT": 18000,
  "time_of_day": 14,
  "day_of_week": 1,
  "employee_avg_spending_30d": 18200.5,
  "employee_std_spending_30d": 6400.2,
  "amount_to_customer_avg_ratio": 0.989,
  "amount_diff_from_customer_avg": -200.5,
  "zscore_amount_customer_30d": -0.03,
  "customer_tx_count_1d": 4,
  "customer_tx_count_7d": 17,
  "time_since_last_transaction": 3600,
  "merchant_visit_frequency_30d": 3,
  "merchant_visit_ratio_30d": 0.176
}
```

## Step 5. score 반환

FastAPI 응답

```json
{
  "fraud_score": 0.27,
  "risk_level": "LOW"
}
```

## Step 6. 결과 저장

Spring이 DB에 저장

* transaction
* fds_result
* score
* risk_level
* model_version

## Step 7. Redis 상태 업데이트

추론이 끝나면 현재 거래를 반영해서 Redis 상태 갱신

* `last_transaction_time` 업데이트
* `tx_count_1d` 증가
* `tx_count_7d` 증가
* `avg/std/max/min` 갱신
* merchant visit count 증가

이 순서가 중요하다.

```text
조회 → feature 계산 → 추론 → 저장 → 상태 갱신
```

먼저 갱신하면 현재 거래가 자기 자신 feature에 들어가버린다.

---

# 8. Redis 상태 업데이트 전략

## 간단한 MVP 방식

정확한 rolling window를 Redis 단독으로 완벽하게 구현하려고 하지 말고, MVP에서는 아래처럼 가는 게 좋다.

### Redis에는 최근 상태만 저장

* last transaction time
* 최근 카운트
* 최근 평균/표준편차
* merchant visit count

### DB에는 원본 전체 저장

* transaction row 전부 저장
* 필요 시 배치로 Redis 재계산

즉

```text
실시간은 Redis
정합성 보정은 DB 배치
```

구조다.

---

# 9. 추천 Redis 자료구조

MVP에서는 Hash 위주가 가장 쉽다.

## 고객 상태

```text
HSET fds:customer:123
  last_transaction_time "2026-03-16T13:22:10"
  tx_count_1d 4
  tx_count_7d 17
  avg_spending_30d 18200.5
  std_spending_30d 6400.2
  max_spending_30d 55000
  min_spending_30d 3500
  total_tx_30d 17
```

## 고객-merchant 상태

```text
HSET fds:customer:123:merchant:77
  merchant_visit_frequency_30d 3
```

이 정도면 충분하다.

---

# 10. FastAPI 모델 서버 구조

파일 구조 추천:

```text
fds-model/
 ├ app/
 │  ├ main.py
 │  ├ schemas.py
 │  ├ predictor.py
 │  ├ feature_validator.py
 │  └ config.py
 ├ models/
 │  └ fraud_model.pkl
 ├ requirements.txt
 └ Dockerfile
```

## main.py

* `/health`
* `/predict`

## schemas.py

입력/출력 Pydantic 모델

## predictor.py

* 모델 로드
* feature 순서 정렬
* predict_proba 호출

---

# 11. FastAPI 요청/응답 예시

## 요청

```json
{
  "TX_AMOUNT": 18000,
  "time_of_day": 14,
  "day_of_week": 1,
  "employee_avg_spending_30d": 18200.5,
  "employee_std_spending_30d": 6400.2,
  "amount_to_customer_avg_ratio": 0.989,
  "amount_diff_from_customer_avg": -200.5,
  "zscore_amount_customer_30d": -0.03,
  "customer_tx_count_1d": 4,
  "customer_tx_count_7d": 17,
  "time_since_last_transaction": 3600,
  "merchant_visit_frequency_30d": 3,
  "merchant_visit_ratio_30d": 0.176
}
```

## 응답

```json
{
  "fraud_score": 0.27,
  "risk_level": "LOW",
  "threshold": 0.5,
  "model_version": "lgbm_baseline_v1"
}
```

---

# 12. threshold 전략

지금 서비스 단계에서는 threshold를 코드에 박아두기보다 config로 분리하는 게 좋다.

예:

```text
LOW: < 0.4
MEDIUM: 0.4 ~ 0.7
HIGH: >= 0.7
```

그러면 Spring은

* LOW → 통과
* MEDIUM → 관리자 검토
* HIGH → 즉시 추가 확인

같이 연결 가능하다.

---

# 13. DB에 저장할 테이블

최소 2개는 필요하다.

## transactions

* transaction_id
* customer_id
* terminal_id
* tx_amount
* tx_datetime
* status

## fds_results

* id
* transaction_id
* fraud_score
* risk_level
* threshold
* model_version
* features_json
* created_at

`features_json` 저장해두면 나중에 왜 이 점수가 나왔는지 추적 가능하다.

---

# 14. 배포 구조

MVP 기준 가장 쉬운 구조:

```text
EC2 1대
 ├ Spring Boot
 ├ FastAPI
 ├ Redis
```

가능하면 나중에 분리

```text
EC2-1: Spring
EC2-2: FastAPI
EC2-3: Redis
```

하지만 지금은 1대로도 충분하다.

---

# 15. 지금 바로 해야 할 다음 작업

우선순위대로 하면 된다.

## 1

LightGBM 모델 저장
`fraud_model.pkl`

## 2

FastAPI `/predict` 서버 만들기

## 3

Spring에서 호출할 request/response 스키마 확정

## 4

Redis key 설계 확정

## 5

거래 1건 기준 feature 조합 함수 만들기

이 중 가장 먼저 해야 할 건

```text
거래 1건 → feature payload 만드는 함수
```

이다.
이게 없으면 모델 서버를 올려도 연결이 안 된다.

---

# 16. 바로 다음으로 이어질 작업

다음 답변에서는 실제로 붙일 수 있게 아래 3개를 한 번에 줄 수 있다.

1. **FastAPI `main.py` 전체 코드**
2. **Pydantic request/response 스키마**
3. **Spring이 보내는 payload 형식에 맞춘 feature payload 예시**

이 순서가 제일 빠르다.
