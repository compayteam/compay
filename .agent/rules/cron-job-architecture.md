---
trigger: always_on
---

K8s 배치의 역할은:

1. 하루 거래 재검증
2. 영수증 미제출 건 정리
3. 정책 위반 확정 처리
4. 부서별 집계
5. ERP 전송 파일 생성

## 구조

```jsx
[Kubernetes Cluster]

 ├── card-service (Deployment)
 ├── ledger-service (Deployment)
 ├── redis (StatefulSet)
 ├── postgres (RDS 외부)

 └── settlement-batch (CronJob)
```

## 흐름

```jsx
[Start]
  ↓
오늘자 APPROVED 거래 조회
  ↓
출근 여부 재검증
  ↓
영수증 제출 여부 확인
  ↓
정책 위반 확정
  ↓
부서별 집계
  ↓
ERP 전송 파일 생성
  ↓
[End]
```

- (26.03.04) 출근 여부의 경우 개발 스콥 밖이므로 모든 사원은 출근 완료라는 가정 하에 진행한다
- (26.03.04) 영수증이 제출되지 않은 경우는 가정하지 않는다
- 정책 처리의 경우 현재 아래와 같은 부분을 체크한다
    - 카드 사용처가 적절한가
    - 총 금액
    - 사원이 실제 근무하는 부서와 결제된 카드의 등록 부서가 일치하는가
- 부서별 집계의 경우 부서별 총 금액과 각 부서에 있는 사원이 사용한 금액의 합계가 같은지 비교하고 결과를 저장한다
- ERP 전송 파일의 경우 현재 ERP가 존재하지 않으므로, S3 버킷에 csv 또는 parquet 파일 형식으로 저장한다

# DB

## Table

### cron_jobs (정의 테이블)

```sql
CREATE TABLE cron_jobs (
    id BIGSERIAL PRIMARY KEY,
    job_name VARCHAR(100) UNIQUE NOT NULL,
    is_running BOOLEAN DEFAULT FALSE,
    last_run_at TIMESTAMP,
    last_success_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### cron_job_runs (실행 이력 테이블)

```sql
CREATE TABLE cron_job_runs (
    id BIGSERIAL PRIMARY KEY,
    job_id BIGINT NOT NULL REFERENCES cron_jobs(id),
    status VARCHAR(20) NOT NULL, -- RUNNING, SUCCESS, FAILED
    started_at TIMESTAMP NOT NULL,
    finished_at TIMESTAMP,
    processed_count INT DEFAULT 0,
    error_message TEXT
);
```

## 실행 시나리오별 Scripts

### Start

(1) 실행 락

```sql
UPDATE cron_jobs
SET is_running = TRUE,
    last_run_at = NOW()
WHERE job_name = 'settle_confirmed_transactions'
  AND is_running = FALSE;
```

- affected rows = 1 이면 실행
- 0이면 이미 다른 인스턴스가 실행 중

(2) 실행 이력 생성

```sql
INSERT INTO cron_job_runs (
    job_id,
    status,
    started_at
)
SELECT id, 'RUNNING', NOW()
FROM cron_jobs
WHERE job_name = 'settle_confirmed_transactions'
RETURNING id;
```

- 반환된 id = run_id (애플리케이션에서 보관)

### Running

```sql
UPDATE transactions
SET status = 'SETTLED',
    settled_at = NOW()
WHERE status = 'CONFIRMED'
  AND settled_at IS NULL;
```

- 영향을 받은 row 수를 애플리케이션에서 가져옴

### Success

```sql
UPDATE cron_job_runs
SET status = 'SUCCESS',
    finished_at = NOW(),
    processed_count = :affected_rows
WHERE id = :run_id;
```

정의 테이블 업데이트:

```sql
UPDATE cron_jobs
SET is_running = FALSE,
    last_success_at = NOW()
WHERE job_name = 'settle_confirmed_transactions';
```

### Fail

```sql
UPDATE cron_job_runs
SET status = 'FAILED',
    finished_at = NOW(),
    error_message = :error_message
WHERE id = :run_id;
```

락 해제:

```sql
UPDATE cron_jobs
SET is_running = FALSE
WHERE job_name = 'settle_confirmed_transactions';
```

## 예외 시나리오

### 서버 죽음 (is_running = TRUE로 남음) 및 분산 환경 (서버 3대 이상)

PostgreSQL Advisory Lock 사용

```sql
SELECT pg_try_advisory_lock(hashtext('settle_confirmed_transactions'));
```

---

### 배치 도중 일부만 처리됨

```sql
UPDATE transactions
SET status = 'SETTLED',
    settled_at = NOW()
WHERE id IN (
    SELECT id
    FROM transactions
    WHERE status = 'CONFIRMED'
      AND settled_at IS NULL
    ORDER BY id
    LIMIT 1000
)
RETURNING id;
```

후에 다시 실행