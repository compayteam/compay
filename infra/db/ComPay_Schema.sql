-- 1. ENUM 타입 생성 (멱등성 확보)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'card_status') THEN CREATE TYPE card_status AS ENUM ('ACTIVE', 'SUSPENDED', 'TERMINATED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'recipient_type') THEN CREATE TYPE recipient_type AS ENUM ('ADMIN', 'EMPLOYEE'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'notification_type') THEN CREATE TYPE notification_type AS ENUM ('PAYMENT_APPROVED', 'PAYMENT_REJECTED', 'FDS_ALERT', 'LIMIT_WARNING', 'SYSTEM'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'transaction_status') THEN CREATE TYPE transaction_status AS ENUM ('PENDING', 'APPROVED', 'CONFIRMED', 'SETTLED', 'SETTLED_VIOLATION', 'REJECTED', 'CANCELED', 'COMPLETED', 'CANCEL_PENDING', 'CANCELLED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ocr_status') THEN CREATE TYPE ocr_status AS ENUM ('PENDING', 'SUCCESS', 'FAILED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'employee_status') THEN CREATE TYPE employee_status AS ENUM ('ACTIVE', 'INACTIVE'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'fds_detection_type') THEN CREATE TYPE fds_detection_type AS ENUM ('BLOCKED_MCC', 'AMOUNT_ANOMALY', 'THRESHOLD'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'fds_severity') THEN CREATE TYPE fds_severity AS ENUM ('LOW', 'MEDIUM', 'HIGH'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'passkey_type') THEN CREATE TYPE passkey_type AS ENUM ('PIN', 'BIOMETRIC'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'request_status') THEN CREATE TYPE request_status AS ENUM ('PENDING', 'COMPLETED', 'PARTIAL_CANCELED', 'CANCELED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'job_run_status') THEN CREATE TYPE job_run_status AS ENUM ('RUNNING', 'SUCCESS', 'FAILED'); END IF;
END $$;

-- 운영 DB에서 기존 ENUM에 값을 추가할 때 사용 (최초 배포 시 한 번만 실행)
-- ALTER TYPE transaction_status ADD VALUE IF NOT EXISTS 'CANCEL_PENDING';

-- 2. ENUM 타입용 암시적 형변환 (JPA String 매핑 지원)
-- PostgreSQL의 커스텀 ENUM은 VARCHAR/TEXT에서 자동으로 캐스팅되지 않으므로, 
-- JPA의 EnumType.STRING을 사용하기 위해 'WITH INOUT AS IMPLICIT' 캐스트를 추가합니다.
DO $$
BEGIN
    -- VARCHAR -> ENUM
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'card_status'::regtype) THEN CREATE CAST (varchar AS card_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'recipient_type'::regtype) THEN CREATE CAST (varchar AS recipient_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'notification_type'::regtype) THEN CREATE CAST (varchar AS notification_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'transaction_status'::regtype) THEN CREATE CAST (varchar AS transaction_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'ocr_status'::regtype) THEN CREATE CAST (varchar AS ocr_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'employee_status'::regtype) THEN CREATE CAST (varchar AS employee_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'fds_detection_type'::regtype) THEN CREATE CAST (varchar AS fds_detection_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'fds_severity'::regtype) THEN CREATE CAST (varchar AS fds_severity) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'passkey_type'::regtype) THEN CREATE CAST (varchar AS passkey_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'request_status'::regtype) THEN CREATE CAST (varchar AS request_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'varchar'::regtype AND casttarget = 'job_run_status'::regtype) THEN CREATE CAST (varchar AS job_run_status) WITH INOUT AS IMPLICIT; END IF;

    -- TEXT -> ENUM (Hibernate가 인자를 TEXT로 보낼 때 필요)
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'card_status'::regtype) THEN CREATE CAST (text AS card_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'recipient_type'::regtype) THEN CREATE CAST (text AS recipient_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'notification_type'::regtype) THEN CREATE CAST (text AS notification_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'transaction_status'::regtype) THEN CREATE CAST (text AS transaction_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'ocr_status'::regtype) THEN CREATE CAST (text AS ocr_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'employee_status'::regtype) THEN CREATE CAST (text AS employee_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'fds_detection_type'::regtype) THEN CREATE CAST (text AS fds_detection_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'fds_severity'::regtype) THEN CREATE CAST (text AS fds_severity) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'passkey_type'::regtype) THEN CREATE CAST (text AS passkey_type) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'request_status'::regtype) THEN CREATE CAST (text AS request_status) WITH INOUT AS IMPLICIT; END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_cast WHERE castsource = 'text'::regtype AND casttarget = 'job_run_status'::regtype) THEN CREATE CAST (text AS job_run_status) WITH INOUT AS IMPLICIT; END IF;
END $$;

-- 2.1 ENUM 비교 연산자는 Java @JdbcType(PostgreSQLEnumJdbcType.class) + IMPLICIT CAST로 처리하므로 별도 OPERATOR 추가 불필요

-- 3. 테이블 생성 (IF NOT EXISTS 적용)

CREATE TABLE IF NOT EXISTS company (
    company_id BIGINT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    business_registration_number VARCHAR(20) NOT NULL,
    address VARCHAR(255),
    phone VARCHAR(20),
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS department (
    department_id BIGINT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS employee (
    employee_id BIGINT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    department_id BIGINT NOT NULL,
    login_id VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    position VARCHAR(50),
    is_first_login BOOLEAN NOT NULL DEFAULT TRUE,
    is_blocked BOOLEAN NOT NULL DEFAULT FALSE,
    status employee_status NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS category (
    category_id BIGINT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_code VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS merchant_category (
    mcc_id BIGINT PRIMARY KEY,
    code VARCHAR(10) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS merchant (
    merchant_id BIGINT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    business_number VARCHAR(20),
    mcc_id BIGINT,
    address VARCHAR(255),
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS card (
    card_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    department_id BIGINT,
    employee_id BIGINT,
    card_name VARCHAR(50),
    card_number_enc VARCHAR(255) NOT NULL,
    expiry_date_enc VARCHAR(50) NOT NULL,
    cvc_enc VARCHAR(50) NOT NULL,
    status card_status NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_auto_payment_consented BOOLEAN NOT NULL DEFAULT FALSE,
    auto_payment_consented_at TIMESTAMP
);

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
    card_id BIGINT NOT NULL,
    amount BIGINT NOT NULL,
    status transaction_status NOT NULL DEFAULT 'PENDING',
    approved_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_personal BOOLEAN NOT NULL DEFAULT FALSE,
<<<<<<< HEAD
<<<<<<< HEAD
    transaction_unique_no BIGINT
);

CREATE TABLE IF NOT EXISTS payment_outbox (
    id BIGSERIAL PRIMARY KEY,
    transaction_id BIGINT NOT NULL,
    topic VARCHAR(100) NOT NULL,
    payload TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'INIT',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
=======
    settled_at timestamp(6) NULL
>>>>>>> 0cd9af3 (feat: 배치 작업 result DDL 추가)
=======
    settled_at timestamp(6) NULL
>>>>>>> d52be449d1c6ea5c3ffbdc1facd720dcb8d86e6b
);

CREATE TABLE IF NOT EXISTS receipt (
    receipt_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    request_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    ocr_status ocr_status NOT NULL DEFAULT 'PENDING',
    store_name VARCHAR(100),
    receipt_total_amount BIGINT,
    receipt_date TIMESTAMP,
    ocr_raw_data JSONB,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    confirmed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    confirmed_by BIGINT DEFAULT 0,
    comment varchar(200)
);

CREATE TABLE IF NOT EXISTS spending_limit (
    employee_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    daily_limit BIGINT NOT NULL DEFAULT 0,
    monthly_limit BIGINT NOT NULL DEFAULT 0,
    daily_used BIGINT NOT NULL DEFAULT 0,
    monthly_used BIGINT NOT NULL DEFAULT 0,
    last_daily_reset_at TIMESTAMP,
    last_monthly_reset_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (employee_id, category_id)
);

CREATE TABLE IF NOT EXISTS company_category_policy (
    policy_id BIGINT PRIMARY KEY,
    department_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    daily_limit BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin (
    admin_id BIGINT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    name VARCHAR(50) NOT NULL,
    oauth_id VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fds_log (
    fds_log_id BIGINT PRIMARY KEY,
    request_id BIGINT NOT NULL,
    employee_id BIGINT NOT NULL,
    detection_type fds_detection_type NOT NULL,
    severity fds_severity NOT NULL DEFAULT 'LOW',
    description TEXT,
    amount BIGINT NOT NULL,
    location_latitude DECIMAL(10, 7),
    location_longitude DECIMAL(10, 7),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notification (
    notification_id BIGINT PRIMARY KEY,
    recipient_type recipient_type NOT NULL,
    recipient_id BIGINT NOT NULL,
    transaction_id BIGINT,
    type notification_type NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS card_consent (
    consent_id BIGINT PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    consent_type VARCHAR(50) NOT NULL,
    is_agreed BOOLEAN NOT NULL DEFAULT FALSE,
    agreed_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS passkey (
    passkey_id BIGINT PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    type passkey_type NOT NULL,
    credential_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 크론잡 운영 테이블
CREATE TABLE IF NOT EXISTS cron_jobs (
    id BIGSERIAL PRIMARY KEY,
    job_name VARCHAR(100) UNIQUE NOT NULL,
    is_running BOOLEAN DEFAULT FALSE,
    last_run_at TIMESTAMP,
    last_success_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cron_job_runs (
    id BIGSERIAL PRIMARY KEY,
    job_id BIGINT NOT NULL,
    status job_run_status NOT NULL,
    started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    finished_at TIMESTAMP,
    processed_count INT DEFAULT 0,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 배치 실행 단위(옵션): 기존 cron_job_runs를 재사용해도 됨
-- settlement 결과 테이블
CREATE TABLE IF NOT EXISTS settlement_result (
    settlement_result_id BIGSERIAL PRIMARY KEY,
    transaction_id BIGINT NOT NULL,
    job_run_id BIGINT NOT NULL,                 -- cron_job_runs.id 참조
    status transaction_status NOT NULL,         -- SETTLED / SETTLED_VIOLATION / REJECTED 등
    settled_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    violation_reason TEXT,                      -- 위반 사유
    rule_snapshot JSONB,                        -- 적용 룰/파라미터 스냅샷
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 중복 방지 (같은 회차에 같은 거래 1건)
CREATE UNIQUE INDEX IF NOT EXISTS uq_settlement_result_tx_job
    ON settlement_result(transaction_id, job_run_id);

-- 인덱스
CREATE INDEX IF NOT EXISTS idx_settlement_result_tx_latest
    ON settlement_result(transaction_id, settled_at DESC);

CREATE INDEX IF NOT EXISTS idx_settlement_result_job_run
    ON settlement_result(job_run_id);

-- FK
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_settlement_result_tx') THEN
        ALTER TABLE settlement_result
            ADD CONSTRAINT fk_settlement_result_tx
            FOREIGN KEY (transaction_id) REFERENCES transaction(transaction_id);
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_settlement_result_job_run') THEN
        ALTER TABLE settlement_result
            ADD CONSTRAINT fk_settlement_result_job_run
            FOREIGN KEY (job_run_id) REFERENCES cron_job_runs(id) ON DELETE CASCADE;
    END IF;
END $$;

-- 3. 인덱스 설정 (조회 성능 최적화)
CREATE INDEX IF NOT EXISTS idx_transaction_card_approved ON transaction(card_id, approved_at DESC);
CREATE INDEX IF NOT EXISTS idx_transaction_request_id ON transaction(request_id);
CREATE INDEX IF NOT EXISTS idx_receipt_request_id ON receipt(request_id);
CREATE INDEX IF NOT EXISTS idx_notification_recipient_unread ON notification(recipient_id, is_read) WHERE is_read = FALSE;
CREATE INDEX IF NOT EXISTS idx_fds_log_transaction ON fds_log(transaction_id);
CREATE INDEX IF NOT EXISTS idx_cron_job_runs_latest ON cron_job_runs(job_id, started_at DESC);

-- 4. 외래 키 제약 조건 (DO 구문으로 안전하게 처리)
DO $$ 
BEGIN
    -- 예시: 부서 -> 회사
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_dept_company') THEN
        ALTER TABLE department ADD CONSTRAINT fk_dept_company FOREIGN KEY (company_id) REFERENCES company(company_id);
    END IF;
    -- 예시: 결제 내역 -> 카드
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_trans_card') THEN
        ALTER TABLE transaction ADD CONSTRAINT fk_trans_card FOREIGN KEY (card_id) REFERENCES card(card_id);
    END IF;
    -- 예시: 배치 로그 -> 배치 정의
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_cron_runs_job') THEN
        ALTER TABLE cron_job_runs ADD CONSTRAINT fk_cron_runs_job FOREIGN KEY (job_id) REFERENCES cron_jobs(id) ON DELETE CASCADE;
    END IF;
END $$;

-- 5. Spring Batch 메타데이터 테이블 (PostgreSQL)
CREATE TABLE IF NOT EXISTS BATCH_JOB_INSTANCE (
    JOB_INSTANCE_ID BIGINT NOT NULL PRIMARY KEY,
    VERSION BIGINT,
    JOB_NAME VARCHAR(100) NOT NULL,
    JOB_KEY VARCHAR(32) NOT NULL,
    CONSTRAINT JOB_INST_UN UNIQUE (JOB_NAME, JOB_KEY)
);

CREATE TABLE IF NOT EXISTS BATCH_JOB_EXECUTION (
    JOB_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
    VERSION BIGINT,
    JOB_INSTANCE_ID BIGINT NOT NULL,
    CREATE_TIME TIMESTAMP NOT NULL,
    START_TIME TIMESTAMP DEFAULT NULL,
    END_TIME TIMESTAMP DEFAULT NULL,
    STATUS VARCHAR(10),
    EXIT_CODE VARCHAR(2500),
    EXIT_MESSAGE VARCHAR(2500),
    LAST_UPDATED TIMESTAMP,
    CONSTRAINT JOB_INST_EXEC_FK FOREIGN KEY (JOB_INSTANCE_ID) REFERENCES BATCH_JOB_INSTANCE(JOB_INSTANCE_ID)
);

CREATE TABLE IF NOT EXISTS BATCH_JOB_EXECUTION_PARAMS (
    JOB_EXECUTION_ID BIGINT NOT NULL,
    PARAMETER_NAME VARCHAR(100) NOT NULL,
    PARAMETER_TYPE VARCHAR(100) NOT NULL,
    PARAMETER_VALUE VARCHAR(2500),
    IDENTIFYING CHAR(1) NOT NULL,
    CONSTRAINT JOB_EXEC_PARAMS_FK FOREIGN KEY (JOB_EXECUTION_ID) REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
);

CREATE TABLE IF NOT EXISTS BATCH_STEP_EXECUTION (
    STEP_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
    VERSION BIGINT NOT NULL,
    STEP_NAME VARCHAR(100) NOT NULL,
    JOB_EXECUTION_ID BIGINT NOT NULL,
    CREATE_TIME TIMESTAMP NOT NULL,
    START_TIME TIMESTAMP DEFAULT NULL,
    END_TIME TIMESTAMP DEFAULT NULL,
    STATUS VARCHAR(10),
    COMMIT_COUNT BIGINT,
    READ_COUNT BIGINT,
    FILTER_COUNT BIGINT,
    WRITE_COUNT BIGINT,
    READ_SKIP_COUNT BIGINT,
    WRITE_SKIP_COUNT BIGINT,
    PROCESS_SKIP_COUNT BIGINT,
    ROLLBACK_COUNT BIGINT,
    EXIT_CODE VARCHAR(2500),
    EXIT_MESSAGE VARCHAR(2500),
    LAST_UPDATED TIMESTAMP,
    CONSTRAINT JOB_EXEC_STEP_FK FOREIGN KEY (JOB_EXECUTION_ID) REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
);

CREATE TABLE IF NOT EXISTS BATCH_STEP_EXECUTION_CONTEXT (
    STEP_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
    SHORT_CONTEXT VARCHAR(2500) NOT NULL,
    SERIALIZED_CONTEXT TEXT,
    CONSTRAINT STEP_EXEC_CTX_FK FOREIGN KEY (STEP_EXECUTION_ID) REFERENCES BATCH_STEP_EXECUTION(STEP_EXECUTION_ID)
);

CREATE TABLE IF NOT EXISTS BATCH_JOB_EXECUTION_CONTEXT (
    JOB_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
    SHORT_CONTEXT VARCHAR(2500) NOT NULL,
    SERIALIZED_CONTEXT TEXT,
    CONSTRAINT JOB_EXEC_CTX_FK FOREIGN KEY (JOB_EXECUTION_ID) REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
);

CREATE SEQUENCE IF NOT EXISTS BATCH_STEP_EXECUTION_SEQ MAXVALUE 9223372036854775807 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS BATCH_JOB_EXECUTION_SEQ MAXVALUE 9223372036854775807 NO CYCLE;
CREATE SEQUENCE IF NOT EXISTS BATCH_JOB_SEQ MAXVALUE 9223372036854775807 NO CYCLE;