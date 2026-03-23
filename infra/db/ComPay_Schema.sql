-- 1. ENUM 타입 생성 (멱등성 확보)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'card_status') THEN CREATE TYPE card_status AS ENUM ('ACTIVE', 'SUSPENDED', 'TERMINATED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'recipient_type') THEN CREATE TYPE recipient_type AS ENUM ('ADMIN', 'EMPLOYEE'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'notification_type') THEN CREATE TYPE notification_type AS ENUM ('PAYMENT_APPROVED', 'PAYMENT_REJECTED', 'FDS_ALERT', 'LIMIT_WARNING', 'SYSTEM'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'transaction_status') THEN CREATE TYPE transaction_status AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ocr_status') THEN CREATE TYPE ocr_status AS ENUM ('PENDING', 'PROCESSING', 'SUCCESS', 'FAILED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'employee_status') THEN CREATE TYPE employee_status AS ENUM ('ACTIVE', 'INACTIVE'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'fds_detection_type') THEN CREATE TYPE fds_detection_type AS ENUM ('BLOCKED_MCC', 'AMOUNT_ANOMALY', 'LOCATION_ANOMALY', 'THRESHOLD'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'fds_severity') THEN CREATE TYPE fds_severity AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'passkey_type') THEN CREATE TYPE passkey_type AS ENUM ('PIN', 'BIOMETRIC'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'request_status') THEN CREATE TYPE request_status AS ENUM ('PENDING', 'COMPLETED', 'PARTIAL_CANCELLED', 'CANCELLED'); END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'job_run_status') THEN CREATE TYPE job_run_status AS ENUM ('RUNNING', 'SUCCESS', 'FAILED'); END IF;
END $$;

-- 2. 테이블 생성 (IF NOT EXISTS 적용)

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
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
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
    approved_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_personal BOOLEAN NOT NULL DEFAULT FALSE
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
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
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
    transaction_id BIGINT NOT NULL,
    employee_id BIGINT NOT NULL,
    detection_type fds_detection_type NOT NULL,
    severity fds_severity NOT NULL DEFAULT 'LOW',
    description TEXT,
    amount BIGINT NOT NULL,
    is_reviewed BOOLEAN NOT NULL DEFAULT FALSE,
    reviewed_by BIGINT,
    reviewed_at TIMESTAMP,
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