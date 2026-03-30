--
-- PostgreSQL database dump
--

\restrict Fxj9avCJcrAkzAP63wzL9a9qmrlICK4Y1TqNY8eghR5yx68M4xTEdF0cMCdt5bG

-- Dumped from database version 17.6
-- Dumped by pg_dump version 18.1

-- Started on 2026-03-29 23:13:45 KST

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 882 (class 1247 OID 16482)
-- Name: card_status; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.card_status AS ENUM (
    'ACTIVE',
    'SUSPENDED',
    'TERMINATED'
);


ALTER TYPE public.card_status OWNER TO root;

--
-- TOC entry 891 (class 1247 OID 16528)
-- Name: employee_status; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.employee_status AS ENUM (
    'ACTIVE',
    'INACTIVE'
);


ALTER TYPE public.employee_status OWNER TO root;

--
-- TOC entry 987 (class 1247 OID 17437)
-- Name: fds_detection_type; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.fds_detection_type AS ENUM (
    'BLOCKED_MCC',
    'AMOUNT_ANOMALY',
    'THRESHOLD'
);


ALTER TYPE public.fds_detection_type OWNER TO root;

--
-- TOC entry 990 (class 1247 OID 17444)
-- Name: fds_severity; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.fds_severity AS ENUM (
    'LOW',
    'MEDIUM',
    'HIGH'
);


ALTER TYPE public.fds_severity OWNER TO root;

--
-- TOC entry 906 (class 1247 OID 16795)
-- Name: job_run_status; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.job_run_status AS ENUM (
    'RUNNING',
    'SUCCESS',
    'FAILED'
);


ALTER TYPE public.job_run_status OWNER TO root;

--
-- TOC entry 888 (class 1247 OID 16496)
-- Name: notification_type; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.notification_type AS ENUM (
    'PAYMENT_APPROVED',
    'PAYMENT_REJECTED',
    'FDS_ALERT',
    'LIMIT_WARNING',
    'SYSTEM'
);


ALTER TYPE public.notification_type OWNER TO root;

--
-- TOC entry 993 (class 1247 OID 17452)
-- Name: ocr_status; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.ocr_status AS ENUM (
    'PENDING',
    'SUCCESS',
    'FAILED'
);


ALTER TYPE public.ocr_status OWNER TO root;

--
-- TOC entry 897 (class 1247 OID 16554)
-- Name: passkey_type; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.passkey_type AS ENUM (
    'PIN',
    'BIOMETRIC'
);


ALTER TYPE public.passkey_type OWNER TO root;

--
-- TOC entry 885 (class 1247 OID 16490)
-- Name: recipient_type; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.recipient_type AS ENUM (
    'ADMIN',
    'EMPLOYEE'
);


ALTER TYPE public.recipient_type OWNER TO root;

--
-- TOC entry 900 (class 1247 OID 16560)
-- Name: request_status; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.request_status AS ENUM (
    'PENDING',
    'COMPLETED',
    'PARTIAL_CANCELED',
    'CANCELED'
);


ALTER TYPE public.request_status OWNER TO root;

--
-- TOC entry 894 (class 1247 OID 17554)
-- Name: transaction_status; Type: TYPE; Schema: public; Owner: root
--

CREATE TYPE public.transaction_status AS ENUM (
    'PENDING',
    'APPROVED',
    'CONFIRMED',
    'SETTLED',
    'SETTLED_VIOLATION',
    'REJECTED',
    'CANCELED',
    'COMPLETED',
    'CANCEL_PENDING',
    'CANCELLED'
);


ALTER TYPE public.transaction_status OWNER TO root;

--
-- TOC entry 4148 (class 2605 OID 17300)
-- Name: CAST (text AS public.card_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (text AS public.card_status) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4151 (class 2605 OID 17305)
-- Name: CAST (text AS public.employee_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (text AS public.employee_status) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4154 (class 2605 OID 17310)
-- Name: CAST (text AS public.job_run_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (text AS public.job_run_status) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4150 (class 2605 OID 17302)
-- Name: CAST (text AS public.notification_type); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (text AS public.notification_type) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4152 (class 2605 OID 17308)
-- Name: CAST (text AS public.passkey_type); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (text AS public.passkey_type) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4149 (class 2605 OID 17301)
-- Name: CAST (text AS public.recipient_type); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (text AS public.recipient_type) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4153 (class 2605 OID 17309)
-- Name: CAST (text AS public.request_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (text AS public.request_status) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4221 (class 2605 OID 17293)
-- Name: CAST (character varying AS public.card_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.card_status) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4224 (class 2605 OID 17297)
-- Name: CAST (character varying AS public.employee_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.employee_status) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4227 (class 2605 OID 17289)
-- Name: CAST (character varying AS public.job_run_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.job_run_status) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4223 (class 2605 OID 17295)
-- Name: CAST (character varying AS public.notification_type); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.notification_type) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4225 (class 2605 OID 17298)
-- Name: CAST (character varying AS public.passkey_type); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.passkey_type) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4222 (class 2605 OID 17294)
-- Name: CAST (character varying AS public.recipient_type); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.recipient_type) WITH INOUT AS IMPLICIT;


--
-- TOC entry 4226 (class 2605 OID 17299)
-- Name: CAST (character varying AS public.request_status); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.request_status) WITH INOUT AS IMPLICIT;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 229 (class 1259 OID 16901)
-- Name: admin; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.admin (
    admin_id bigint NOT NULL,
    company_id bigint NOT NULL,
    email character varying(100) NOT NULL,
    name character varying(50) NOT NULL,
    oauth_id character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.admin OWNER TO root;

--
-- TOC entry 240 (class 1259 OID 16999)
-- Name: batch_job_execution; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.batch_job_execution (
    job_execution_id bigint NOT NULL,
    version bigint,
    job_instance_id bigint NOT NULL,
    create_time timestamp without time zone NOT NULL,
    start_time timestamp without time zone,
    end_time timestamp without time zone,
    status character varying(10),
    exit_code character varying(2500),
    exit_message character varying(2500),
    last_updated timestamp without time zone
);


ALTER TABLE public.batch_job_execution OWNER TO root;

--
-- TOC entry 244 (class 1259 OID 17045)
-- Name: batch_job_execution_context; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.batch_job_execution_context (
    job_execution_id bigint NOT NULL,
    short_context character varying(2500) NOT NULL,
    serialized_context text
);


ALTER TABLE public.batch_job_execution_context OWNER TO root;

--
-- TOC entry 241 (class 1259 OID 17011)
-- Name: batch_job_execution_params; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.batch_job_execution_params (
    job_execution_id bigint NOT NULL,
    parameter_name character varying(100) NOT NULL,
    parameter_type character varying(100) NOT NULL,
    parameter_value character varying(2500),
    identifying character(1) NOT NULL
);


ALTER TABLE public.batch_job_execution_params OWNER TO root;

--
-- TOC entry 246 (class 1259 OID 17058)
-- Name: batch_job_execution_seq; Type: SEQUENCE; Schema: public; Owner: root
--

CREATE SEQUENCE public.batch_job_execution_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.batch_job_execution_seq OWNER TO root;

--
-- TOC entry 239 (class 1259 OID 16992)
-- Name: batch_job_instance; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.batch_job_instance (
    job_instance_id bigint NOT NULL,
    version bigint,
    job_name character varying(100) NOT NULL,
    job_key character varying(32) NOT NULL
);


ALTER TABLE public.batch_job_instance OWNER TO root;

--
-- TOC entry 247 (class 1259 OID 17059)
-- Name: batch_job_seq; Type: SEQUENCE; Schema: public; Owner: root
--

CREATE SEQUENCE public.batch_job_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.batch_job_seq OWNER TO root;

--
-- TOC entry 242 (class 1259 OID 17021)
-- Name: batch_step_execution; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.batch_step_execution (
    step_execution_id bigint NOT NULL,
    version bigint NOT NULL,
    step_name character varying(100) NOT NULL,
    job_execution_id bigint NOT NULL,
    create_time timestamp without time zone NOT NULL,
    start_time timestamp without time zone,
    end_time timestamp without time zone,
    status character varying(10),
    commit_count bigint,
    read_count bigint,
    filter_count bigint,
    write_count bigint,
    read_skip_count bigint,
    write_skip_count bigint,
    process_skip_count bigint,
    rollback_count bigint,
    exit_code character varying(2500),
    exit_message character varying(2500),
    last_updated timestamp without time zone
);


ALTER TABLE public.batch_step_execution OWNER TO root;

--
-- TOC entry 243 (class 1259 OID 17033)
-- Name: batch_step_execution_context; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.batch_step_execution_context (
    step_execution_id bigint NOT NULL,
    short_context character varying(2500) NOT NULL,
    serialized_context text
);


ALTER TABLE public.batch_step_execution_context OWNER TO root;

--
-- TOC entry 245 (class 1259 OID 17057)
-- Name: batch_step_execution_seq; Type: SEQUENCE; Schema: public; Owner: root
--

CREATE SEQUENCE public.batch_step_execution_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.batch_step_execution_seq OWNER TO root;

--
-- TOC entry 223 (class 1259 OID 16850)
-- Name: card; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.card (
    card_id bigint NOT NULL,
    department_id bigint,
    employee_id bigint,
    card_name character varying(50),
    card_number_enc character varying(255) NOT NULL,
    expiry_date_enc character varying(50) NOT NULL,
    cvc_enc character varying(50) NOT NULL,
    status public.card_status DEFAULT 'ACTIVE'::public.card_status NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    card_number character varying(255),
    is_auto_payment_consented boolean DEFAULT false NOT NULL,
    auto_payment_consented_at timestamp without time zone
);


ALTER TABLE public.card OWNER TO root;

--
-- TOC entry 248 (class 1259 OID 17312)
-- Name: card_card_id_seq; Type: SEQUENCE; Schema: public; Owner: root
--

ALTER TABLE public.card ALTER COLUMN card_id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.card_card_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 232 (class 1259 OID 16929)
-- Name: card_consent; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.card_consent (
    consent_id bigint NOT NULL,
    employee_id bigint NOT NULL,
    consent_type character varying(50) NOT NULL,
    is_agreed boolean DEFAULT false NOT NULL,
    agreed_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.card_consent OWNER TO root;

--
-- TOC entry 220 (class 1259 OID 16831)
-- Name: category; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.category (
    category_id bigint NOT NULL,
    name character varying(100) NOT NULL,
    category_code character varying(50) NOT NULL
);


ALTER TABLE public.category OWNER TO root;

--
-- TOC entry 217 (class 1259 OID 16801)
-- Name: company; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.company (
    company_id bigint NOT NULL,
    name character varying(100) NOT NULL,
    business_registration_number character varying(20) NOT NULL,
    address character varying(255),
    phone character varying(20),
    latitude numeric(10,7),
    longitude numeric(10,7),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.company OWNER TO root;

--
-- TOC entry 228 (class 1259 OID 16893)
-- Name: company_category_policy; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.company_category_policy (
    policy_id bigint NOT NULL,
    department_id bigint NOT NULL,
    category_id bigint NOT NULL,
    daily_limit bigint DEFAULT 0 NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.company_category_policy OWNER TO root;

--
-- TOC entry 237 (class 1259 OID 16957)
-- Name: cron_job_runs; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.cron_job_runs (
    id bigint NOT NULL,
    job_id bigint NOT NULL,
    status public.job_run_status NOT NULL,
    started_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    finished_at timestamp without time zone,
    processed_count integer DEFAULT 0,
    error_message text,
    created_at timestamp without time zone DEFAULT now(),
    target_date date,
    job_metadata jsonb
);


ALTER TABLE public.cron_job_runs OWNER TO root;

--
-- TOC entry 236 (class 1259 OID 16956)
-- Name: cron_job_runs_id_seq; Type: SEQUENCE; Schema: public; Owner: root
--

CREATE SEQUENCE public.cron_job_runs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cron_job_runs_id_seq OWNER TO root;

--
-- TOC entry 4635 (class 0 OID 0)
-- Dependencies: 236
-- Name: cron_job_runs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: root
--

ALTER SEQUENCE public.cron_job_runs_id_seq OWNED BY public.cron_job_runs.id;


--
-- TOC entry 235 (class 1259 OID 16946)
-- Name: cron_jobs; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.cron_jobs (
    id bigint NOT NULL,
    job_name character varying(100) NOT NULL,
    is_running boolean DEFAULT false,
    last_run_at timestamp without time zone,
    last_success_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.cron_jobs OWNER TO root;

--
-- TOC entry 234 (class 1259 OID 16945)
-- Name: cron_jobs_id_seq; Type: SEQUENCE; Schema: public; Owner: root
--

CREATE SEQUENCE public.cron_jobs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cron_jobs_id_seq OWNER TO root;

--
-- TOC entry 4636 (class 0 OID 0)
-- Dependencies: 234
-- Name: cron_jobs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: root
--

ALTER SEQUENCE public.cron_jobs_id_seq OWNED BY public.cron_jobs.id;


--
-- TOC entry 218 (class 1259 OID 16808)
-- Name: department; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.department (
    department_id bigint NOT NULL,
    company_id bigint NOT NULL,
    name character varying(100) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.department OWNER TO root;

--
-- TOC entry 219 (class 1259 OID 16815)
-- Name: employee; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.employee (
    employee_id bigint NOT NULL,
    company_id bigint NOT NULL,
    department_id bigint NOT NULL,
    login_id character varying(50) NOT NULL,
    password_hash character varying(255) NOT NULL,
    name character varying(50) NOT NULL,
    email character varying(100) NOT NULL,
    "position" character varying(50),
    is_first_login boolean DEFAULT true NOT NULL,
    is_blocked boolean DEFAULT false NOT NULL,
    status public.employee_status DEFAULT 'ACTIVE'::public.employee_status NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.employee OWNER TO root;

--
-- TOC entry 230 (class 1259 OID 16910)
-- Name: fds_log; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.fds_log (
    fds_log_id bigint NOT NULL,
    employee_id bigint NOT NULL,
    detection_type public.fds_detection_type NOT NULL,
    severity public.fds_severity DEFAULT 'LOW'::public.fds_severity NOT NULL,
    description text,
    amount bigint NOT NULL,
    location_latitude numeric(10,7),
    location_longitude numeric(10,7),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    request_id bigint NOT NULL
);


ALTER TABLE public.fds_log OWNER TO root;

--
-- TOC entry 222 (class 1259 OID 16843)
-- Name: merchant; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.merchant (
    merchant_id bigint NOT NULL,
    name character varying(100) NOT NULL,
    business_number character varying(20),
    mcc_id character varying(50),
    address character varying(255),
    latitude numeric(10,7),
    longitude numeric(10,7),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.merchant OWNER TO root;

--
-- TOC entry 221 (class 1259 OID 16836)
-- Name: merchant_category; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.merchant_category (
    mcc_id bigint NOT NULL,
    code character varying(10) NOT NULL,
    name character varying(100) NOT NULL,
    description text
);


ALTER TABLE public.merchant_category OWNER TO root;

--
-- TOC entry 231 (class 1259 OID 16920)
-- Name: notification; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.notification (
    notification_id bigint NOT NULL,
    recipient_type public.recipient_type NOT NULL,
    recipient_id bigint NOT NULL,
    transaction_id bigint,
    type public.notification_type NOT NULL,
    title character varying(200) NOT NULL,
    message text,
    is_read boolean DEFAULT false NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.notification OWNER TO root;

--
-- TOC entry 233 (class 1259 OID 16936)
-- Name: passkey; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.passkey (
    passkey_id bigint NOT NULL,
    employee_id bigint NOT NULL,
    type public.passkey_type NOT NULL,
    credential_hash text NOT NULL,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    device_id character varying(255),
    credential_id text,
    device_name character varying(100)
);


ALTER TABLE public.passkey OWNER TO root;

--
-- TOC entry 238 (class 1259 OID 16989)
-- Name: passkey_passkey_id_seq; Type: SEQUENCE; Schema: public; Owner: root
--

ALTER TABLE public.passkey ALTER COLUMN passkey_id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.passkey_passkey_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 251 (class 1259 OID 17584)
-- Name: payment_outbox; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.payment_outbox (
    id bigint NOT NULL,
    transaction_id bigint NOT NULL,
    topic character varying(100) NOT NULL,
    payload text NOT NULL,
    status character varying(20) DEFAULT 'INIT'::character varying NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.payment_outbox OWNER TO root;

--
-- TOC entry 250 (class 1259 OID 17583)
-- Name: payment_outbox_id_seq; Type: SEQUENCE; Schema: public; Owner: root
--

CREATE SEQUENCE public.payment_outbox_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payment_outbox_id_seq OWNER TO root;

--
-- TOC entry 4637 (class 0 OID 0)
-- Dependencies: 250
-- Name: payment_outbox_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: root
--

ALTER SEQUENCE public.payment_outbox_id_seq OWNED BY public.payment_outbox.id;


--
-- TOC entry 226 (class 1259 OID 16872)
-- Name: receipt; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.receipt (
    receipt_id bigint NOT NULL,
    request_id bigint NOT NULL,
    image_url character varying(500) NOT NULL,
    ocr_status public.ocr_status DEFAULT 'PENDING'::public.ocr_status NOT NULL,
    store_name character varying(100),
    receipt_total_amount bigint,
    receipt_date timestamp without time zone,
    ocr_raw_data jsonb,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    confirmed_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    confirmed_by bigint DEFAULT 0,
    comment character varying(200)
);


ALTER TABLE public.receipt OWNER TO root;

--
-- TOC entry 249 (class 1259 OID 17315)
-- Name: receipt_receipt_id_seq; Type: SEQUENCE; Schema: public; Owner: root
--

ALTER TABLE public.receipt ALTER COLUMN receipt_id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.receipt_receipt_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 224 (class 1259 OID 16858)
-- Name: request; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.request (
    request_id bigint NOT NULL,
    employee_id bigint NOT NULL,
    merchant_id bigint NOT NULL,
    category_id bigint NOT NULL,
    total_amount bigint NOT NULL,
    status public.request_status NOT NULL,
    location_latitude numeric(10,7),
    location_longitude numeric(10,7),
    is_fds_flagged boolean DEFAULT false NOT NULL
);


ALTER TABLE public.request OWNER TO root;

--
-- TOC entry 253 (class 1259 OID 17598)
-- Name: settlement_result; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.settlement_result (
    settlement_result_id bigint NOT NULL,
    transaction_id bigint NOT NULL,
    job_run_id bigint NOT NULL,
    status public.transaction_status NOT NULL,
    settled_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    violation_reason text,
    rule_snapshot jsonb,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.settlement_result OWNER TO root;

--
-- TOC entry 252 (class 1259 OID 17597)
-- Name: settlement_result_settlement_result_id_seq; Type: SEQUENCE; Schema: public; Owner: root
--

CREATE SEQUENCE public.settlement_result_settlement_result_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.settlement_result_settlement_result_id_seq OWNER TO root;

--
-- TOC entry 4638 (class 0 OID 0)
-- Dependencies: 252
-- Name: settlement_result_settlement_result_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: root
--

ALTER SEQUENCE public.settlement_result_settlement_result_id_seq OWNED BY public.settlement_result.settlement_result_id;


--
-- TOC entry 227 (class 1259 OID 16882)
-- Name: spending_limit; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.spending_limit (
    employee_id bigint NOT NULL,
    category_id bigint NOT NULL,
    daily_limit bigint DEFAULT 0 NOT NULL,
    monthly_limit bigint DEFAULT 0 NOT NULL,
    daily_used bigint DEFAULT 0 NOT NULL,
    monthly_used bigint DEFAULT 0 NOT NULL,
    last_daily_reset_at timestamp without time zone,
    last_monthly_reset_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.spending_limit OWNER TO root;

--
-- TOC entry 225 (class 1259 OID 16864)
-- Name: transaction; Type: TABLE; Schema: public; Owner: root
--

CREATE TABLE public.transaction (
    transaction_id bigint NOT NULL,
    request_id bigint NOT NULL,
    card_id bigint NOT NULL,
    amount bigint NOT NULL,
    status public.transaction_status DEFAULT 'PENDING'::public.transaction_status NOT NULL,
    approved_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    is_personal boolean DEFAULT false NOT NULL,
    settled_at timestamp(6) without time zone,
    transaction_unique_no bigint
);


ALTER TABLE public.transaction OWNER TO root;

--
-- TOC entry 4354 (class 2604 OID 16960)
-- Name: cron_job_runs id; Type: DEFAULT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.cron_job_runs ALTER COLUMN id SET DEFAULT nextval('public.cron_job_runs_id_seq'::regclass);


--
-- TOC entry 4351 (class 2604 OID 16949)
-- Name: cron_jobs id; Type: DEFAULT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.cron_jobs ALTER COLUMN id SET DEFAULT nextval('public.cron_jobs_id_seq'::regclass);


--
-- TOC entry 4358 (class 2604 OID 17587)
-- Name: payment_outbox id; Type: DEFAULT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.payment_outbox ALTER COLUMN id SET DEFAULT nextval('public.payment_outbox_id_seq'::regclass);


--
-- TOC entry 4361 (class 2604 OID 17601)
-- Name: settlement_result settlement_result_id; Type: DEFAULT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.settlement_result ALTER COLUMN settlement_result_id SET DEFAULT nextval('public.settlement_result_settlement_result_id_seq'::regclass);


--
-- TOC entry 4605 (class 0 OID 16901)
-- Dependencies: 229
-- Data for Name: admin; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.admin VALUES (1, 1, 'codnjs842@naver.com', '관리자', 'codnjs842@naver.com', '2026-03-17 08:13:07.882938', '2026-03-17 08:13:07.882938');
INSERT INTO public.admin VALUES (2, 1, 'arin.kim0801@gmail.com', '관리자', 'arin.kim0801@gmail.com', '2026-03-19 00:13:55.645104', '2026-03-19 00:13:55.645104');
INSERT INTO public.admin VALUES (3, 1, 'sseooh@gmail.com', '관리자', 'sseooh@gmail.com', '2026-03-19 16:47:02.054948', '2026-03-19 16:47:02.054948');


--
-- TOC entry 4616 (class 0 OID 16999)
-- Dependencies: 240
-- Data for Name: batch_job_execution; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.batch_job_execution VALUES (6, 2, 1, '2026-03-18 05:56:14.855712', '2026-03-18 05:56:15.667761', '2026-03-18 05:56:29.668244', 'COMPLETED', 'COMPLETED', '', '2026-03-18 05:56:30.787968');
INSERT INTO public.batch_job_execution VALUES (1, 2, 1, '2026-03-17 16:36:38.244961', '2026-03-17 16:36:39.045003', '2026-03-17 16:36:40.627518', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy121.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:351)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.invokeJoinpoint(ReflectiveMethodInvocat', '2026-03-17 16:36:40.627518');
INSERT INTO public.batch_job_execution VALUES (2, 2, 1, '2026-03-17 16:37:17.032104', '2026-03-17 16:37:17.833445', '2026-03-17 16:37:19.412638', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy121.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:351)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.invokeJoinpoint(ReflectiveMethodInvocat', '2026-03-17 16:37:19.412638');
INSERT INTO public.batch_job_execution VALUES (57, 2, 4, '2026-03-20 08:40:38.80959', '2026-03-20 08:40:39.811726', '2026-03-20 08:40:46.412903', 'FAILED', 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:40:47.543721');
INSERT INTO public.batch_job_execution VALUES (3, 2, 1, '2026-03-17 16:39:35.500408', '2026-03-17 16:39:36.328397', '2026-03-17 16:39:38.011394', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy121.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:351)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.invokeJoinpoint(ReflectiveMethodInvocat', '2026-03-17 16:39:38.011394');
INSERT INTO public.batch_job_execution VALUES (7, 2, 1, '2026-03-18 06:05:03.415889', '2026-03-18 06:05:04.180415', '2026-03-18 06:05:07.485088', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-18 06:05:08.545899');
INSERT INTO public.batch_job_execution VALUES (4, 2, 1, '2026-03-17 16:40:41.908156', '2026-03-17 16:40:42.676748', '2026-03-17 16:40:44.26652', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy121.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:351)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.invokeJoinpoint(ReflectiveMethodInvocat', '2026-03-17 16:40:44.26752');
INSERT INTO public.batch_job_execution VALUES (5, 2, 1, '2026-03-17 16:45:35.851686', '2026-03-17 16:45:36.659996', '2026-03-17 16:45:42.126882', 'FAILED', 'FAILED', 'org.springframework.dao.DataIntegrityViolationException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: invalid input value for enum transaction_status: "CONFIRMED"
  Where: unnamed portal parameter $1 = ''...''] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:293)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy124.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.util.MethodInvoker.invoke(MethodInvoker.java:285)
	at org.springframework.batch.item.data.RepositoryItemReader.doInvoke(RepositoryItemReader.java:279)
	at org.springframework.batch.item.data.RepositoryItemReader.do', '2026-03-17 16:45:43.34111');
INSERT INTO public.batch_job_execution VALUES (71, 2, 7, '2026-03-27 15:19:35.919666', '2026-03-27 15:19:37.026855', '2026-03-27 15:19:50.732103', 'COMPLETED', 'COMPLETED', '', '2026-03-27 15:19:52.005189');
INSERT INTO public.batch_job_execution VALUES (79, 2, 1, '2026-03-28 13:36:32.250911', '2026-03-28 13:36:32.98843', '2026-03-28 13:36:36.199265', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-28 13:36:37.347293');
INSERT INTO public.batch_job_execution VALUES (8, 2, 1, '2026-03-18 15:07:05.446602', '2026-03-18 15:07:06.234054', '2026-03-18 15:07:07.712549', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy124.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:351)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.invokeJoinpoint(ReflectiveMethodInvocat', '2026-03-18 15:07:08.396151');
INSERT INTO public.batch_job_execution VALUES (9, 2, 1, '2026-03-18 15:10:01.110319', '2026-03-18 15:10:01.882489', '2026-03-18 15:10:03.251316', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy124.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:351)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.invokeJoinpoint(ReflectiveMethodInvocat', '2026-03-18 15:10:03.889092');
INSERT INTO public.batch_job_execution VALUES (64, 2, 1, '2026-03-25 02:00:53.415092', '2026-03-25 02:00:54.158533', '2026-03-25 02:00:57.369637', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-25 02:00:58.537498');
INSERT INTO public.batch_job_execution VALUES (10, 2, 1, '2026-03-18 15:13:31.466313', '2026-03-18 15:13:32.28548', '2026-03-18 15:13:33.686288', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy125.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:351)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.invokeJoinpoint(ReflectiveMethodInvocat', '2026-03-18 15:13:34.349791');
INSERT INTO public.batch_job_execution VALUES (11, 2, 1, '2026-03-18 06:15:46.072874', '2026-03-18 06:15:46.844915', '2026-03-18 06:15:48.174115', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy109.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflec', '2026-03-18 06:15:48.879094');
INSERT INTO public.batch_job_execution VALUES (72, 2, 1, '2026-03-28 02:00:38.211601', '2026-03-28 02:00:38.958169', '2026-03-28 02:00:42.237065', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-28 02:00:43.418978');
INSERT INTO public.batch_job_execution VALUES (12, 2, 1, '2026-03-18 06:16:19.103076', '2026-03-18 06:16:19.880293', '2026-03-18 06:16:21.264806', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy109.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflec', '2026-03-18 06:16:21.899874');
INSERT INTO public.batch_job_execution VALUES (80, 2, 1, '2026-03-28 13:42:40.824317', '2026-03-28 13:42:41.54983', '2026-03-28 13:42:44.724647', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-28 13:42:45.878655');
INSERT INTO public.batch_job_execution VALUES (81, 2, 12, '2026-03-28 13:50:05.305425', '2026-03-28 13:50:06.311493', '2026-03-28 13:50:24.799613', 'FAILED', 'FAILED', 'software.amazon.awssdk.services.s3.model.S3Exception: The request signature we calculated does not match the signature you provided. Check your key and signing method. (Service: S3, Status Code: 403, Request ID: YRZET0JW1GV37PQM, Extended Request ID: yL24F2iB5+sSMig/VyqdwKoTIlohvz0Zl0ne0o2LrBAV8ld6Glr0xX99ZVrvZBJxit+CNNgR8vvgbus/sqvrtWbCRuItO/ty)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleErrorResponse(AwsXmlPredicatedResponseHandler.java:156)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleResponse(AwsXmlPredicatedResponseHandler.java:108)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:85)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:43)
	at software.amazon.awssdk.awscore.client.handler.AwsSyncClientHandler$Crc32ValidationResponseHandler.handle(AwsSyncClientHandler.java:93)
	at software.amazon.awssdk.core.internal.handler.BaseClientHandler.lambda$successTransformationResponseHandler$7(BaseClientHandler.java:279)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:50)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:38)
	at software.amazon.awssdk.core.internal.http.pipeline.RequestPipelineBuilder$ComposingRequestPipelineStage.execute(RequestPipelineBuilder.java:206)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:72)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:42)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:78)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:40)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:55)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:39)
	at software.amazon', '2026-03-28 13:50:25.672994');
INSERT INTO public.batch_job_execution VALUES (13, 2, 1, '2026-03-18 06:17:05.280251', '2026-03-18 06:17:06.081426', '2026-03-18 06:17:07.590245', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy109.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflec', '2026-03-18 06:17:08.24745');
INSERT INTO public.batch_job_execution VALUES (14, 2, 1, '2026-03-18 06:18:08.941983', '2026-03-18 06:18:09.745408', '2026-03-18 06:18:11.171079', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy109.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflec', '2026-03-18 06:18:11.834832');
INSERT INTO public.batch_job_execution VALUES (19, 2, 2, '2026-03-18 06:41:26.230643', '2026-03-18 06:41:27.294073', '2026-03-18 06:41:32.560395', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:41:33.471886');
INSERT INTO public.batch_job_execution VALUES (15, 2, 1, '2026-03-18 06:19:23.394663', '2026-03-18 06:19:24.213803', '2026-03-18 06:19:25.669737', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy109.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflec', '2026-03-18 06:19:26.345857');
INSERT INTO public.batch_job_execution VALUES (16, 2, 1, '2026-03-18 06:21:17.587906', '2026-03-18 06:21:18.392218', '2026-03-18 06:21:19.7705', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: could not execute statement [ERROR: column "status" is of type job_run_status but expression is of type character varying
  Hint: You will need to rewrite or cast the expression.
  Position: 119] [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]; SQL [insert into cron_job_runs (job_id,error_message,finished_at,processed_count,started_at,status) values (?,?,?,?,?,?)]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:164)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy109.save(Unknown Source)
	at com.compay.batch.lib.BatchLockManager.startJob(BatchLockManager.java:59)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflec', '2026-03-18 06:21:20.424228');
INSERT INTO public.batch_job_execution VALUES (65, 2, 1, '2026-03-26 02:00:37.733008', '2026-03-26 02:00:38.510926', '2026-03-26 02:00:41.900095', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-26 02:00:43.130125');
INSERT INTO public.batch_job_execution VALUES (17, 2, 1, '2026-03-18 06:24:55.975078', '2026-03-18 06:24:56.751344', '2026-03-18 06:25:00.275858', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-18 06:25:01.210053');
INSERT INTO public.batch_job_execution VALUES (18, 2, 2, '2026-03-18 06:40:50.732936', '2026-03-18 06:40:51.854367', '2026-03-18 06:40:57.108351', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:40:58.113944');
INSERT INTO public.batch_job_execution VALUES (73, 2, 1, '2026-03-28 10:00:41.809927', '2026-03-28 10:00:42.587621', '2026-03-28 10:00:46.079284', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-28 10:00:47.353189');
INSERT INTO public.batch_job_execution VALUES (82, 2, 13, '2026-03-28 13:51:50.068587', '2026-03-28 13:51:51.130432', '2026-03-28 13:52:11.868125', 'COMPLETED', 'COMPLETED', '', '2026-03-28 13:52:12.827381');
INSERT INTO public.batch_job_execution VALUES (20, 2, 2, '2026-03-18 06:42:14.749068', '2026-03-18 06:42:15.900449', '2026-03-18 06:42:21.42022', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:42:22.386896');
INSERT INTO public.batch_job_execution VALUES (21, 2, 2, '2026-03-18 06:43:13.663752', '2026-03-18 06:43:14.780187', '2026-03-18 06:43:20.308829', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:43:21.264098');
INSERT INTO public.batch_job_execution VALUES (66, 2, 1, '2026-03-27 01:17:28.302314', '2026-03-27 01:17:29.082598', '2026-03-27 01:17:32.514216', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-27 01:17:33.742653');
INSERT INTO public.batch_job_execution VALUES (22, 2, 2, '2026-03-18 06:44:32.415189', '2026-03-18 06:44:33.549542', '2026-03-18 06:44:39.115015', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:44:40.091335');
INSERT INTO public.batch_job_execution VALUES (23, 2, 2, '2026-03-18 06:46:41.111349', '2026-03-18 06:46:42.181881', '2026-03-18 06:46:47.611836', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:46:48.746318');
INSERT INTO public.batch_job_execution VALUES (74, 2, 8, '2026-03-28 13:13:00.945821', '2026-03-28 13:13:02.004418', '2026-03-28 13:13:14.932459', 'COMPLETED', 'COMPLETED', '', '2026-03-28 13:13:16.179524');
INSERT INTO public.batch_job_execution VALUES (24, 2, 2, '2026-03-18 06:48:12.14871', '2026-03-18 06:48:13.278458', '2026-03-18 06:48:18.929627', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:48:19.899986');
INSERT INTO public.batch_job_execution VALUES (83, 2, 14, '2026-03-28 14:12:22.252994', '2026-03-28 14:12:23.268688', '2026-03-28 14:12:38.793202', 'COMPLETED', 'COMPLETED', '', '2026-03-28 14:12:39.987942');
INSERT INTO public.batch_job_execution VALUES (25, 2, 2, '2026-03-18 06:48:49.779455', '2026-03-18 06:48:50.868763', '2026-03-18 06:48:56.26594', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:48:57.196802');
INSERT INTO public.batch_job_execution VALUES (26, 2, 2, '2026-03-18 06:49:42.592357', '2026-03-18 06:49:43.709606', '2026-03-18 06:49:49.394043', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:49:50.359995');
INSERT INTO public.batch_job_execution VALUES (67, 2, 1, '2026-03-27 02:00:30.154437', '2026-03-27 02:00:30.926043', '2026-03-27 02:00:34.257116', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-27 02:00:35.484917');
INSERT INTO public.batch_job_execution VALUES (27, 2, 2, '2026-03-18 06:50:50.254795', '2026-03-18 06:50:51.380329', '2026-03-18 06:50:59.786738', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:51:00.747993');
INSERT INTO public.batch_job_execution VALUES (28, 2, 2, '2026-03-18 06:52:23.723876', '2026-03-18 06:52:24.852732', '2026-03-18 06:52:31.041237', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:52:32.002424');
INSERT INTO public.batch_job_execution VALUES (75, 2, 9, '2026-03-28 13:18:16.181477', '2026-03-28 13:18:17.196731', '2026-03-28 13:18:29.746639', 'COMPLETED', 'COMPLETED', '', '2026-03-28 13:18:30.958764');
INSERT INTO public.batch_job_execution VALUES (29, 2, 2, '2026-03-18 06:54:50.397775', '2026-03-18 06:54:51.520189', '2026-03-18 06:54:57.179114', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:54:58.140552');
INSERT INTO public.batch_job_execution VALUES (84, 2, 15, '2026-03-28 14:14:50.072371', '2026-03-28 14:14:51.133059', '2026-03-28 14:15:11.076752', 'COMPLETED', 'COMPLETED', '', '2026-03-28 14:15:11.949547');
INSERT INTO public.batch_job_execution VALUES (30, 2, 2, '2026-03-18 06:55:28.539541', '2026-03-18 06:55:29.6605', '2026-03-18 06:55:35.345024', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:55:36.318799');
INSERT INTO public.batch_job_execution VALUES (31, 2, 2, '2026-03-18 06:56:18.575563', '2026-03-18 06:56:19.699891', '2026-03-18 06:56:25.429923', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:56:26.39502');
INSERT INTO public.batch_job_execution VALUES (68, 2, 1, '2026-03-27 02:01:15.491825', '2026-03-27 02:01:16.237071', '2026-03-27 02:01:19.457563', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-27 02:01:20.638367');
INSERT INTO public.batch_job_execution VALUES (32, 2, 2, '2026-03-18 06:57:24.245825', '2026-03-18 06:57:25.314081', '2026-03-18 06:57:30.768092', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:57:31.69094');
INSERT INTO public.batch_job_execution VALUES (33, 2, 2, '2026-03-18 06:58:42.333759', '2026-03-18 06:58:43.452111', '2026-03-18 06:58:49.20489', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:58:50.172543');
INSERT INTO public.batch_job_execution VALUES (76, 2, 10, '2026-03-28 13:22:31.645466', '2026-03-28 13:22:32.688541', '2026-03-28 13:22:49.599623', 'FAILED', 'FAILED', 'software.amazon.awssdk.services.s3.model.S3Exception: The bucket you are attempting to access must be addressed using the specified endpoint. Please send all future requests to this endpoint. (Service: S3, Status Code: 301, Request ID: V3F6YF7E3X668Q3Q, Extended Request ID: zIXC43oTJlW9QtOV6V4rUq9S4Da9xq8+XQLCQupFc0M8hCnFRFuLmeeWjkRRqiMP70r7oEtOtMw=)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleErrorResponse(AwsXmlPredicatedResponseHandler.java:156)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleResponse(AwsXmlPredicatedResponseHandler.java:108)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:85)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:43)
	at software.amazon.awssdk.awscore.client.handler.AwsSyncClientHandler$Crc32ValidationResponseHandler.handle(AwsSyncClientHandler.java:93)
	at software.amazon.awssdk.core.internal.handler.BaseClientHandler.lambda$successTransformationResponseHandler$7(BaseClientHandler.java:279)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:50)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:38)
	at software.amazon.awssdk.core.internal.http.pipeline.RequestPipelineBuilder$ComposingRequestPipelineStage.execute(RequestPipelineBuilder.java:206)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:72)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:42)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:78)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:40)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:55)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:39)
	at software.am', '2026-03-28 13:22:50.489579');
INSERT INTO public.batch_job_execution VALUES (34, 2, 2, '2026-03-18 07:00:42.366815', '2026-03-18 07:00:43.433426', '2026-03-18 07:00:48.915497', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:00:49.838523');
INSERT INTO public.batch_job_execution VALUES (85, 2, 16, '2026-03-28 23:37:41.885769', '2026-03-28 23:37:42.89017', '2026-03-28 23:37:58.312323', 'COMPLETED', 'COMPLETED', '', '2026-03-28 23:37:59.600404');
INSERT INTO public.batch_job_execution VALUES (35, 2, 2, '2026-03-18 07:07:42.810874', '2026-03-18 07:07:43.883954', '2026-03-18 07:07:49.345615', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:07:50.256433');
INSERT INTO public.batch_job_execution VALUES (36, 2, 2, '2026-03-18 07:08:21.006234', '2026-03-18 07:08:22.079231', '2026-03-18 07:08:27.493985', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:08:28.423571');
INSERT INTO public.batch_job_execution VALUES (69, 2, 1, '2026-03-27 15:15:45.600071', '2026-03-27 15:15:46.401379', '2026-03-27 15:15:49.893688', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-27 15:15:51.190369');
INSERT INTO public.batch_job_execution VALUES (37, 2, 2, '2026-03-18 07:09:13.876122', '2026-03-18 07:09:15.015142', '2026-03-18 07:09:20.672744', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:09:21.65432');
INSERT INTO public.batch_job_execution VALUES (38, 2, 2, '2026-03-18 07:10:16.790745', '2026-03-18 07:10:17.867712', '2026-03-18 07:10:23.318115', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:10:24.241165');
INSERT INTO public.batch_job_execution VALUES (77, 2, 11, '2026-03-28 13:26:18.616866', '2026-03-28 13:26:19.614156', '2026-03-28 13:26:39.187104', 'COMPLETED', 'COMPLETED', '', '2026-03-28 13:26:40.061408');
INSERT INTO public.batch_job_execution VALUES (39, 2, 2, '2026-03-18 07:11:45.666379', '2026-03-18 07:11:46.791325', '2026-03-18 07:11:52.492066', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:11:53.458883');
INSERT INTO public.batch_job_execution VALUES (86, 2, 1, '2026-03-29 02:00:47.992027', '2026-03-29 02:00:48.693741', '2026-03-29 02:00:51.735264', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-29 02:00:52.845201');
INSERT INTO public.batch_job_execution VALUES (40, 2, 2, '2026-03-18 07:13:55.768795', '2026-03-18 07:13:56.847162', '2026-03-18 07:14:02.422402', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:14:03.352009');
INSERT INTO public.batch_job_execution VALUES (41, 2, 2, '2026-03-18 07:26:48.004648', '2026-03-18 07:26:49.131571', '2026-03-18 07:26:54.767022', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:26:55.75362');
INSERT INTO public.batch_job_execution VALUES (70, 2, 1, '2026-03-27 15:18:15.217636', '2026-03-27 15:18:16.028396', '2026-03-27 15:18:19.412667', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-27 15:18:20.705568');
INSERT INTO public.batch_job_execution VALUES (42, 2, 2, '2026-03-18 07:27:27.69312', '2026-03-18 07:27:28.815818', '2026-03-18 07:27:34.715531', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:27:35.683953');
INSERT INTO public.batch_job_execution VALUES (43, 2, 2, '2026-03-18 07:28:20.79614', '2026-03-18 07:28:21.917766', '2026-03-18 07:28:27.688403', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:28:28.650229');
INSERT INTO public.batch_job_execution VALUES (78, 2, 1, '2026-03-28 13:33:59.093068', '2026-03-28 13:33:59.820602', '2026-03-28 13:34:03.070717', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-28 13:34:04.275678');
INSERT INTO public.batch_job_execution VALUES (44, 2, 2, '2026-03-18 07:29:25.040649', '2026-03-18 07:29:26.130196', '2026-03-18 07:29:32.59569', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:29:33.537154');
INSERT INTO public.batch_job_execution VALUES (45, 2, 2, '2026-03-18 07:30:56.821332', '2026-03-18 07:30:57.910387', '2026-03-18 07:31:03.792342', 'FAILED', 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:31:04.762061');
INSERT INTO public.batch_job_execution VALUES (46, 2, 2, '2026-03-18 07:33:32.158921', '2026-03-18 07:33:33.239947', '2026-03-18 07:33:46.994552', 'COMPLETED', 'COMPLETED', '', '2026-03-18 07:33:48.214715');
INSERT INTO public.batch_job_execution VALUES (47, 2, 1, '2026-03-19 05:01:00.71933', '2026-03-19 05:01:01.456915', '2026-03-19 05:01:04.676433', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-19 05:01:05.840884');
INSERT INTO public.batch_job_execution VALUES (56, 2, 4, '2026-03-20 08:38:29.588462', '2026-03-20 08:38:30.624092', '2026-03-20 08:38:37.440505', 'FAILED', 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:38:38.611903');
INSERT INTO public.batch_job_execution VALUES (48, 2, 1, '2026-03-19 05:05:06.69472', '2026-03-19 05:05:07.438445', '2026-03-19 05:05:10.687433', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-19 05:05:11.868267');
INSERT INTO public.batch_job_execution VALUES (49, 2, 1, '2026-03-19 05:31:44.660403', '2026-03-19 05:31:45.447793', '2026-03-19 05:31:48.819106', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-19 05:31:50.044467');
INSERT INTO public.batch_job_execution VALUES (50, 2, 3, '2026-03-19 05:46:37.366726', '2026-03-19 05:46:38.400623', '2026-03-19 05:46:51.220812', 'COMPLETED', 'COMPLETED', '', '2026-03-19 05:46:52.393605');
INSERT INTO public.batch_job_execution VALUES (58, 2, 5, '2026-03-20 17:40:52.231863', '2026-03-20 17:40:53.290617', '2026-03-20 17:41:58.321636', 'COMPLETED', 'COMPLETED', '', '2026-03-20 17:41:59.522438');
INSERT INTO public.batch_job_execution VALUES (51, 2, 1, '2026-03-20 02:00:35.687847', '2026-03-20 02:00:36.469576', '2026-03-20 02:00:39.826072', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-20 02:00:41.052184');
INSERT INTO public.batch_job_execution VALUES (52, 2, 4, '2026-03-20 08:34:14.73345', '2026-03-20 08:34:15.809206', '2026-03-20 08:34:22.574639', 'FAILED', 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:34:23.789735');
INSERT INTO public.batch_job_execution VALUES (59, 2, 6, '2026-03-20 17:47:25.484742', '2026-03-20 17:47:26.551887', '2026-03-20 17:48:32.630915', 'COMPLETED', 'COMPLETED', '', '2026-03-20 17:48:33.835385');
INSERT INTO public.batch_job_execution VALUES (53, 2, 4, '2026-03-20 08:34:56.621269', '2026-03-20 08:34:57.696196', '2026-03-20 08:35:04.791098', 'FAILED', 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:35:06.004208');
INSERT INTO public.batch_job_execution VALUES (54, 2, 4, '2026-03-20 08:35:51.99199', '2026-03-20 08:35:53.025916', '2026-03-20 08:35:59.867347', 'FAILED', 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:36:01.045239');
INSERT INTO public.batch_job_execution VALUES (60, 2, 1, '2026-03-21 02:00:34.694476', '2026-03-21 02:00:35.479871', '2026-03-21 02:00:38.888256', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-21 02:00:40.126467');
INSERT INTO public.batch_job_execution VALUES (55, 2, 4, '2026-03-20 08:36:57.596958', '2026-03-20 08:36:58.648352', '2026-03-20 08:37:05.549889', 'FAILED', 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:37:06.726097');
INSERT INTO public.batch_job_execution VALUES (61, 2, 1, '2026-03-22 02:00:34.159522', '2026-03-22 02:00:34.914621', '2026-03-22 02:00:38.173338', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-22 02:00:39.355098');
INSERT INTO public.batch_job_execution VALUES (62, 2, 1, '2026-03-23 02:00:37.971372', '2026-03-23 02:00:38.721633', '2026-03-23 02:00:41.952153', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-23 02:00:43.134927');
INSERT INTO public.batch_job_execution VALUES (63, 2, 1, '2026-03-24 02:00:39.399497', '2026-03-24 02:00:40.172245', '2026-03-24 02:00:43.536557', 'COMPLETED', 'NOOP', 'All steps already completed or no steps configured for this job.', '2026-03-24 02:00:44.76187');


--
-- TOC entry 4620 (class 0 OID 17045)
-- Dependencies: 244
-- Data for Name: batch_job_execution_context; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.batch_job_execution_context VALUES (1, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAB3CAAAABAAAAAAeA==', NULL);
INSERT INTO public.batch_job_execution_context VALUES (2, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAB3CAAAABAAAAAAeA==', NULL);
INSERT INTO public.batch_job_execution_context VALUES (3, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAB3CAAAABAAAAAAeA==', NULL);
INSERT INTO public.batch_job_execution_context VALUES (4, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAB3CAAAABAAAAAAeA==', NULL);
INSERT INTO public.batch_job_execution_context VALUES (5, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAF0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (21, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAh0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (6, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (7, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (8, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (9, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (10, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (11, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (12, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (13, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (14, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (15, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (16, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (17, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (18, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAV0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (19, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAZ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (20, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAd0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (22, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAl0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (23, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAp0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (24, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAt0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (25, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAx0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (26, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAA10AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (27, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAA50AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (28, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAA90AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (29, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABB0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (30, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABF0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (31, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (32, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABN0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (33, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (34, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABV0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (35, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABZ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (36, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABd0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (37, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABh0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (38, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABl0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (39, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABp0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (40, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABt0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (41, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAABx0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (42, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAB10AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (43, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAB50AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (44, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAB90AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (45, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACB0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (50, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACV0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (46, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACF0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (47, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (48, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (49, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (51, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (52, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACd0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (53, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACh0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (54, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACl0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (55, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACp0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (56, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACt0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (57, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAACx0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (69, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (70, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (58, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAC10AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (75, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAD50AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (59, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAC50AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (60, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (61, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (62, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (63, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (64, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (65, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (66, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (67, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (68, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (74, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAD10AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (71, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAADp0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (72, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (73, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (76, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAD90AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (77, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAEB0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (78, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (79, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (80, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (81, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAER0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (82, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAEV0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (83, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAEZ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (84, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAEd0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (85, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAASYWdncmVnYXRpb25SZXN1bHRzdABaW3siZW1wbG95ZWVUb3RhbCI6MTMwMDAsImRlcGFydG1lbnROYW1lIjoi7YWM7Iqk7Yq47YyAIiwiY2FyZFRvdGFsIjoxMzAwMCwiaXNNYXRjaCI6dHJ1ZX1ddAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAEh0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);
INSERT INTO public.batch_job_execution_context VALUES (86, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAACdAAFcnVuSWRzcgAOamF2YS5sYW5nLkxvbmc7i+SQzI8j3wIAAUoABXZhbHVleHIAEGphdmEubGFuZy5OdW1iZXKGrJUdC5TgiwIAAHhwAAAAAAAAAAJ0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF4', NULL);


--
-- TOC entry 4617 (class 0 OID 17011)
-- Dependencies: 241
-- Data for Name: batch_job_execution_params; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.batch_job_execution_params VALUES (18, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (18, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (19, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (19, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (20, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (20, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (21, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (21, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (22, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (22, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (23, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (23, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (24, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (24, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (25, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (25, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (26, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (26, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (27, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (27, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (28, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (28, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (29, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (29, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (30, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (30, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (31, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (31, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (32, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (32, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (33, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (33, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (34, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (34, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (35, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (35, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (36, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (36, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (37, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (37, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (38, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (38, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (39, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (39, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (40, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (40, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (41, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (41, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (42, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (42, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (43, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (43, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (44, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (44, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (45, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (45, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (46, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (46, 'time', 'java.lang.String', '99999', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (50, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (50, 'time', 'java.lang.String', '1773931570', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (52, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (52, 'time', 'java.lang.String', '1774028024', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (53, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (53, 'time', 'java.lang.String', '1774028024', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (54, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (54, 'time', 'java.lang.String', '1774028024', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (55, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (55, 'time', 'java.lang.String', '1774028024', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (56, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (56, 'time', 'java.lang.String', '1774028024', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (57, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (57, 'time', 'java.lang.String', '1774028024', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (58, 'run.id', 'java.lang.Long', '1', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (58, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (58, 'time', 'java.lang.String', '12345', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (59, 'run.id', 'java.lang.Long', '2', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (59, 'targetDate', 'java.lang.String', '2026-03-10', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (59, 'time', 'java.lang.String', '12346', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (71, 'run.id', 'java.lang.Long', '3', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (71, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (71, 'time', 'java.lang.String', '12346', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (74, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (74, 'time', 'java.lang.String', '1774703570', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (75, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (75, 'time', 'java.lang.String', '1774703885', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (76, 'time', 'java.lang.String', '1774704140', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (76, 'run.id', 'java.lang.Long', '1', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (76, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (77, 'time', 'java.lang.String', '1774704366', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (77, 'run.id', 'java.lang.Long', '2', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (77, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (81, 'time', 'java.lang.String', '1774704366', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (81, 'runId', 'java.lang.String', '1774705791', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (81, 'run.id', 'java.lang.Long', '3', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (81, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (82, 'time', 'java.lang.String', '1774704366', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (82, 'runId', 'java.lang.String', '1774705895', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (82, 'run.id', 'java.lang.Long', '4', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (82, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (83, 'time', 'java.lang.String', '1774704366', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (83, 'runId', 'java.lang.String', '1774707127', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (83, 'run.id', 'java.lang.Long', '5', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (83, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (84, 'time', 'java.lang.String', '1774704366', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (84, 'runId', 'java.lang.String', '1774707275', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (84, 'run.id', 'java.lang.Long', '6', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (84, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (85, 'time', 'java.lang.String', '12345', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (85, 'runId', 'java.lang.String', '1774707275', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (85, 'run.id', 'java.lang.Long', '7', 'Y');
INSERT INTO public.batch_job_execution_params VALUES (85, 'targetDate', 'java.lang.String', '2026-03-27', 'Y');


--
-- TOC entry 4615 (class 0 OID 16992)
-- Dependencies: 239
-- Data for Name: batch_job_instance; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.batch_job_instance VALUES (1, 0, 'settlementJob', 'd41d8cd98f00b204e9800998ecf8427e');
INSERT INTO public.batch_job_instance VALUES (2, 0, 'settlementJob', '2b7376228b0bf6f04bcadb840ad53884');
INSERT INTO public.batch_job_instance VALUES (3, 0, 'settlementJob', '375a4844e9a7848015947e74436ea7ab');
INSERT INTO public.batch_job_instance VALUES (4, 0, 'settlementJob', 'd1fbfc49195a2e7c9ea986dcca2efae7');
INSERT INTO public.batch_job_instance VALUES (5, 0, 'settlementJob', '0d5bfb90da9055a6522fa69e702c0a63');
INSERT INTO public.batch_job_instance VALUES (6, 0, 'settlementJob', '9d298dbf12a7bbfac7d64198ccceaf75');
INSERT INTO public.batch_job_instance VALUES (7, 0, 'settlementJob', '66e660ec2eaf7479d225d2dc256b5593');
INSERT INTO public.batch_job_instance VALUES (8, 0, 'settlementJob', '3c5fcf0e635fa863cef68f75de9cc738');
INSERT INTO public.batch_job_instance VALUES (9, 0, 'settlementJob', 'df52fdfe96e07b918a9b51db00028c8d');
INSERT INTO public.batch_job_instance VALUES (10, 0, 'settlementJob', '840d504c203b6a98a6d4cc7da12e63c9');
INSERT INTO public.batch_job_instance VALUES (11, 0, 'settlementJob', 'cfe8aa255cfe7d488963527de39b7add');
INSERT INTO public.batch_job_instance VALUES (12, 0, 'settlementJob', '7e990a611bd84b8202ec356e3a8dbf04');
INSERT INTO public.batch_job_instance VALUES (13, 0, 'settlementJob', '4bf2228ced694137fffacc6f97efc5b3');
INSERT INTO public.batch_job_instance VALUES (14, 0, 'settlementJob', '1b1759b590435796d4d83aff8e69a0ed');
INSERT INTO public.batch_job_instance VALUES (15, 0, 'settlementJob', '73ef1b490faf3589fb9f3a17fdae8bc8');
INSERT INTO public.batch_job_instance VALUES (16, 0, 'settlementJob', '5dfa1594d61106aef46e1c1ae0520563');


--
-- TOC entry 4618 (class 0 OID 17021)
-- Dependencies: 242
-- Data for Name: batch_step_execution; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.batch_step_execution VALUES (1, 2, 'settlementStep', 5, '2026-03-17 16:45:39.219194', '2026-03-17 16:45:39.842636', '2026-03-17 16:45:41.355193', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.DataIntegrityViolationException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: invalid input value for enum transaction_status: "CONFIRMED"
  Where: unnamed portal parameter $1 = ''...''] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:293)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy3/jdk.proxy3.$Proxy124.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)
	at java.base/java.lang.reflect.Method.invoke(Method.java:580)
	at org.springframework.util.MethodInvoker.invoke(MethodInvoker.java:285)
	at org.springframework.batch.item.data.RepositoryItemReader.doInvoke(RepositoryItemReader.java:279)
	at org.springframework.batch.item.data.RepositoryItemReader.do', '2026-03-17 16:45:41.355193');
INSERT INTO public.batch_step_execution VALUES (7, 2, 'settlementStep', 20, '2026-03-18 06:42:18.492359', '2026-03-18 06:42:19.133249', '2026-03-18 06:42:20.628955', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:42:20.629711');
INSERT INTO public.batch_step_execution VALUES (2, 3, 'settlementStep', 6, '2026-03-18 05:56:18.188102', '2026-03-18 05:56:18.826939', '2026-03-18 05:56:20.773382', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-18 05:56:20.774303');
INSERT INTO public.batch_step_execution VALUES (3, 3, 'aggregationStep', 6, '2026-03-18 05:56:22.198752', '2026-03-18 05:56:22.831616', '2026-03-18 05:56:24.898807', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-18 05:56:24.89945');
INSERT INTO public.batch_step_execution VALUES (8, 2, 'settlementStep', 21, '2026-03-18 06:43:17.40227', '2026-03-18 06:43:18.037417', '2026-03-18 06:43:19.516327', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:43:19.51717');
INSERT INTO public.batch_step_execution VALUES (4, 3, 'erpUploadStep', 6, '2026-03-18 05:56:26.329361', '2026-03-18 05:56:26.965787', '2026-03-18 05:56:28.870469', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-18 05:56:28.871089');
INSERT INTO public.batch_step_execution VALUES (46, 3, 'aggregationStep', 58, '2026-03-20 17:41:38.708963', '2026-03-20 17:41:39.301629', '2026-03-20 17:41:41.244425', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-20 17:41:41.244425');
INSERT INTO public.batch_step_execution VALUES (5, 2, 'settlementStep', 18, '2026-03-18 06:40:54.14015', '2026-03-18 06:40:54.776299', '2026-03-18 06:40:56.313259', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:40:56.314004');
INSERT INTO public.batch_step_execution VALUES (47, 3, 'erpUploadStep', 58, '2026-03-20 17:41:42.58548', '2026-03-20 17:41:43.189927', '2026-03-20 17:41:57.573553', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-20 17:41:57.573553');
INSERT INTO public.batch_step_execution VALUES (6, 2, 'settlementStep', 19, '2026-03-18 06:41:29.734519', '2026-03-18 06:41:30.340486', '2026-03-18 06:41:31.80638', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:41:31.807323');
INSERT INTO public.batch_step_execution VALUES (63, 3, 'settlementStep', 77, '2026-03-28 13:26:21.569309', '2026-03-28 13:26:22.153048', '2026-03-28 13:26:28.436022', 'COMPLETED', 1, 5, 0, 5, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:26:28.437547');
INSERT INTO public.batch_step_execution VALUES (9, 2, 'settlementStep', 22, '2026-03-18 06:44:36.195557', '2026-03-18 06:44:36.828772', '2026-03-18 06:44:38.315761', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:44:38.316521');
INSERT INTO public.batch_step_execution VALUES (40, 2, 'settlementStep', 53, '2026-03-20 08:35:00.139396', '2026-03-20 08:35:00.742512', '2026-03-20 08:35:04.032385', 'FAILED', 0, 19, 0, 0, 0, 0, 0, 1, 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:35:04.033158');
INSERT INTO public.batch_step_execution VALUES (10, 2, 'settlementStep', 23, '2026-03-18 06:46:44.699501', '2026-03-18 06:46:45.3349', '2026-03-18 06:46:46.852467', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:46:46.853377');
INSERT INTO public.batch_step_execution VALUES (11, 2, 'settlementStep', 24, '2026-03-18 06:48:16.0102', '2026-03-18 06:48:16.643859', '2026-03-18 06:48:18.138453', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:48:18.139591');
INSERT INTO public.batch_step_execution VALUES (12, 2, 'settlementStep', 25, '2026-03-18 06:48:53.470978', '2026-03-18 06:48:54.078067', '2026-03-18 06:48:55.498731', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:48:55.500215');
INSERT INTO public.batch_step_execution VALUES (50, 3, 'erpUploadStep', 59, '2026-03-20 17:48:16.470078', '2026-03-20 17:48:17.067167', '2026-03-20 17:48:31.880669', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-20 17:48:31.881668');
INSERT INTO public.batch_step_execution VALUES (48, 4, 'settlementStep', 59, '2026-03-20 17:47:28.626925', '2026-03-20 17:47:29.227019', '2026-03-20 17:48:11.211464', 'COMPLETED', 2, 100, 0, 100, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-20 17:48:11.212469');
INSERT INTO public.batch_step_execution VALUES (49, 3, 'aggregationStep', 59, '2026-03-20 17:48:12.561274', '2026-03-20 17:48:13.159063', '2026-03-20 17:48:15.116358', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-20 17:48:15.117869');
INSERT INTO public.batch_step_execution VALUES (51, 3, 'settlementStep', 71, '2026-03-27 15:19:39.249556', '2026-03-27 15:19:39.886424', '2026-03-27 15:19:41.827209', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-27 15:19:41.827209');
INSERT INTO public.batch_step_execution VALUES (52, 3, 'aggregationStep', 71, '2026-03-27 15:19:43.256572', '2026-03-27 15:19:43.88645', '2026-03-27 15:19:45.936748', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-27 15:19:45.936748');
INSERT INTO public.batch_step_execution VALUES (53, 3, 'erpUploadStep', 71, '2026-03-27 15:19:47.359439', '2026-03-27 15:19:47.988045', '2026-03-27 15:19:49.929197', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-27 15:19:49.929712');
INSERT INTO public.batch_step_execution VALUES (64, 3, 'aggregationStep', 77, '2026-03-28 13:26:29.711199', '2026-03-28 13:26:30.278027', '2026-03-28 13:26:32.136178', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:26:32.136836');
INSERT INTO public.batch_step_execution VALUES (13, 2, 'settlementStep', 26, '2026-03-18 06:49:46.46525', '2026-03-18 06:49:47.098195', '2026-03-18 06:49:48.586481', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:49:48.587633');
INSERT INTO public.batch_step_execution VALUES (41, 2, 'settlementStep', 54, '2026-03-20 08:35:55.381897', '2026-03-20 08:35:55.962064', '2026-03-20 08:35:59.141251', 'FAILED', 0, 19, 0, 0, 0, 0, 0, 1, 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:35:59.142098');
INSERT INTO public.batch_step_execution VALUES (14, 2, 'settlementStep', 27, '2026-03-18 06:50:56.871541', '2026-03-18 06:50:57.51147', '2026-03-18 06:50:58.998552', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:50:58.999504');
INSERT INTO public.batch_step_execution VALUES (15, 2, 'settlementStep', 28, '2026-03-18 06:52:28.10387', '2026-03-18 06:52:28.744118', '2026-03-18 06:52:30.239403', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:52:30.240485');
INSERT INTO public.batch_step_execution VALUES (56, 3, 'erpUploadStep', 74, '2026-03-28 13:13:11.77923', '2026-03-28 13:13:12.388713', '2026-03-28 13:13:14.164711', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:13:14.16517');
INSERT INTO public.batch_step_execution VALUES (16, 2, 'settlementStep', 29, '2026-03-18 06:54:54.273958', '2026-03-18 06:54:54.906392', '2026-03-18 06:54:56.388358', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:54:56.389104');
INSERT INTO public.batch_step_execution VALUES (54, 3, 'settlementStep', 74, '2026-03-28 13:13:04.07916', '2026-03-28 13:13:04.67486', '2026-03-28 13:13:06.518738', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:13:06.519468');
INSERT INTO public.batch_step_execution VALUES (55, 3, 'aggregationStep', 74, '2026-03-28 13:13:07.847476', '2026-03-28 13:13:08.448918', '2026-03-28 13:13:10.372735', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:13:10.373329');
INSERT INTO public.batch_step_execution VALUES (65, 3, 'erpUploadStep', 77, '2026-03-28 13:26:33.415235', '2026-03-28 13:26:33.999498', '2026-03-28 13:26:38.43681', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:26:38.437291');
INSERT INTO public.batch_step_execution VALUES (17, 2, 'settlementStep', 30, '2026-03-18 06:55:32.358449', '2026-03-18 06:55:33.000119', '2026-03-18 06:55:34.546193', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:55:34.547035');
INSERT INTO public.batch_step_execution VALUES (42, 2, 'settlementStep', 55, '2026-03-20 08:37:01.06085', '2026-03-20 08:37:01.644008', '2026-03-20 08:37:04.820377', 'FAILED', 0, 19, 0, 0, 0, 0, 0, 1, 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:37:04.821109');
INSERT INTO public.batch_step_execution VALUES (18, 2, 'settlementStep', 31, '2026-03-18 06:56:22.519544', '2026-03-18 06:56:23.158507', '2026-03-18 06:56:24.633119', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:56:24.63384');
INSERT INTO public.batch_step_execution VALUES (19, 2, 'settlementStep', 32, '2026-03-18 06:57:27.973498', '2026-03-18 06:57:28.593442', '2026-03-18 06:57:30.008573', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:57:30.009554');
INSERT INTO public.batch_step_execution VALUES (59, 3, 'erpUploadStep', 75, '2026-03-28 13:18:26.636262', '2026-03-28 13:18:27.22226', '2026-03-28 13:18:28.993813', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:18:28.994286');
INSERT INTO public.batch_step_execution VALUES (20, 2, 'settlementStep', 33, '2026-03-18 06:58:46.305556', '2026-03-18 06:58:46.937255', '2026-03-18 06:58:48.416132', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 06:58:48.416899');
INSERT INTO public.batch_step_execution VALUES (57, 3, 'settlementStep', 75, '2026-03-28 13:18:19.172906', '2026-03-28 13:18:19.7489', '2026-03-28 13:18:21.527208', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:18:21.527994');
INSERT INTO public.batch_step_execution VALUES (58, 3, 'aggregationStep', 75, '2026-03-28 13:18:22.827865', '2026-03-28 13:18:23.401169', '2026-03-28 13:18:25.280997', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:18:25.281556');
INSERT INTO public.batch_step_execution VALUES (66, 3, 'settlementStep', 81, '2026-03-28 13:50:08.266732', '2026-03-28 13:50:08.883432', '2026-03-28 13:50:15.347514', 'COMPLETED', 1, 5, 0, 5, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:50:15.348596');
INSERT INTO public.batch_step_execution VALUES (67, 3, 'aggregationStep', 81, '2026-03-28 13:50:16.637336', '2026-03-28 13:50:17.219177', '2026-03-28 13:50:19.12944', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:50:19.130086');
INSERT INTO public.batch_step_execution VALUES (21, 2, 'settlementStep', 34, '2026-03-18 07:00:46.058624', '2026-03-18 07:00:46.654559', '2026-03-18 07:00:48.15774', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:00:48.158769');
INSERT INTO public.batch_step_execution VALUES (43, 2, 'settlementStep', 56, '2026-03-20 08:38:32.969547', '2026-03-20 08:38:33.552236', '2026-03-20 08:38:36.714521', 'FAILED', 0, 19, 0, 0, 0, 0, 0, 1, 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:38:36.715261');
INSERT INTO public.batch_step_execution VALUES (22, 2, 'settlementStep', 35, '2026-03-18 07:07:46.530734', '2026-03-18 07:07:47.148882', '2026-03-18 07:07:48.596042', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:07:48.596872');
INSERT INTO public.batch_step_execution VALUES (23, 2, 'settlementStep', 36, '2026-03-18 07:08:24.677318', '2026-03-18 07:08:25.296322', '2026-03-18 07:08:26.731267', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:08:26.73212');
INSERT INTO public.batch_step_execution VALUES (24, 2, 'settlementStep', 37, '2026-03-18 07:09:17.755121', '2026-03-18 07:09:18.388328', '2026-03-18 07:09:19.867664', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:09:19.868691');
INSERT INTO public.batch_step_execution VALUES (60, 3, 'settlementStep', 76, '2026-03-28 13:22:34.685134', '2026-03-28 13:22:35.274148', '2026-03-28 13:22:41.585144', 'COMPLETED', 1, 5, 0, 5, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:22:41.586372');
INSERT INTO public.batch_step_execution VALUES (61, 3, 'aggregationStep', 76, '2026-03-28 13:22:42.896655', '2026-03-28 13:22:43.47337', '2026-03-28 13:22:45.402782', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:22:45.403505');
INSERT INTO public.batch_step_execution VALUES (25, 2, 'settlementStep', 38, '2026-03-18 07:10:20.533163', '2026-03-18 07:10:21.142224', '2026-03-18 07:10:22.56107', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:10:22.561845');
INSERT INTO public.batch_step_execution VALUES (44, 2, 'settlementStep', 57, '2026-03-20 08:40:42.08198', '2026-03-20 08:40:42.64316', '2026-03-20 08:40:45.712395', 'FAILED', 0, 19, 0, 0, 0, 0, 0, 1, 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:40:45.713209');
INSERT INTO public.batch_step_execution VALUES (26, 2, 'settlementStep', 39, '2026-03-18 07:11:49.571782', '2026-03-18 07:11:50.208414', '2026-03-18 07:11:51.692918', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:11:51.693802');
INSERT INTO public.batch_step_execution VALUES (62, 2, 'erpUploadStep', 76, '2026-03-28 13:22:46.720291', '2026-03-28 13:22:47.293567', '2026-03-28 13:22:48.854285', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'software.amazon.awssdk.services.s3.model.S3Exception: The bucket you are attempting to access must be addressed using the specified endpoint. Please send all future requests to this endpoint. (Service: S3, Status Code: 301, Request ID: V3F6YF7E3X668Q3Q, Extended Request ID: zIXC43oTJlW9QtOV6V4rUq9S4Da9xq8+XQLCQupFc0M8hCnFRFuLmeeWjkRRqiMP70r7oEtOtMw=)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleErrorResponse(AwsXmlPredicatedResponseHandler.java:156)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleResponse(AwsXmlPredicatedResponseHandler.java:108)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:85)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:43)
	at software.amazon.awssdk.awscore.client.handler.AwsSyncClientHandler$Crc32ValidationResponseHandler.handle(AwsSyncClientHandler.java:93)
	at software.amazon.awssdk.core.internal.handler.BaseClientHandler.lambda$successTransformationResponseHandler$7(BaseClientHandler.java:279)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:50)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:38)
	at software.amazon.awssdk.core.internal.http.pipeline.RequestPipelineBuilder$ComposingRequestPipelineStage.execute(RequestPipelineBuilder.java:206)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:72)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:42)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:78)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:40)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:55)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:39)
	at software.am', '2026-03-28 13:22:48.855116');
INSERT INTO public.batch_step_execution VALUES (27, 2, 'settlementStep', 40, '2026-03-18 07:13:59.493573', '2026-03-18 07:14:00.139045', '2026-03-18 07:14:01.651372', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:14:01.652534');
INSERT INTO public.batch_step_execution VALUES (28, 2, 'settlementStep', 41, '2026-03-18 07:26:51.850821', '2026-03-18 07:26:52.486665', '2026-03-18 07:26:53.971828', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:26:53.972546');
INSERT INTO public.batch_step_execution VALUES (29, 2, 'settlementStep', 42, '2026-03-18 07:27:31.745086', '2026-03-18 07:27:32.382338', '2026-03-18 07:27:33.917824', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:27:33.918631');
INSERT INTO public.batch_step_execution VALUES (39, 2, 'settlementStep', 52, '2026-03-20 08:34:17.936626', '2026-03-20 08:34:18.541758', '2026-03-20 08:34:21.820961', 'FAILED', 0, 19, 0, 0, 0, 0, 0, 1, 'FAILED', 'java.lang.NullPointerException: Cannot invoke "com.compay.batch.domain.Department.getId()" because the return value of "com.compay.batch.domain.Card.getDepartment()" is null
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:27)
	at com.compay.batch.job.SettlementProcessor.process(SettlementProcessor.java:13)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.doProcess(SimpleChunkProcessor.java:146)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.transform(SimpleChunkProcessor.java:322)
	at org.springframework.batch.core.step.item.SimpleChunkProcessor.process(SimpleChunkProcessor.java:220)
	at org.springframework.batch.core.step.item.ChunkOrientedTasklet.execute(ChunkOrientedTasklet.java:75)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:388)
	at org.springframework.batch.core.step.tasklet.TaskletStep$ChunkTransactionCallback.doInTransaction(TaskletStep.java:312)
	at org.springframework.transaction.support.TransactionTemplate.execute(TransactionTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep$2.doInChunkContext(TaskletStep.java:255)
	at org.springframework.batch.core.scope.context.StepContextRepeatCallback.doInIteration(StepContextRepeatCallback.java:82)
	at org.springframework.batch.repeat.support.RepeatTemplate.getNextResult(RepeatTemplate.java:369)
	at org.springframework.batch.repeat.support.RepeatTemplate.executeInternal(RepeatTemplate.java:206)
	at org.springframework.batch.repeat.support.RepeatTemplate.iterate(RepeatTemplate.java:140)
	at org.springframework.batch.core.step.tasklet.TaskletStep.doExecute(TaskletStep.java:240)
	at org.springframework.batch.core.step.AbstractStep.execute(AbstractStep.java:229)
	at org.springframework.batch.core.job.SimpleStepHandler.handleStep(SimpleStepHandler.java:153)
	at org.springframework.batch.core.job.AbstractJob.handleStep(AbstractJob.java:418)
	at org.springframework.batch.core.job.SimpleJob.doExecute(SimpleJob.java:132)
	at org.springframework.batch.core.job.AbstractJob.execute(AbstractJob.java:317)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher$1.run(SimpleJobLauncher.java:157)
	at org.springframework.core.task.SyncTaskExecutor.execute(SyncTaskExecutor.java:50)
	at org.springframework.batch.core.launch.support.SimpleJobLauncher.run(SimpleJobLauncher.java:148)
	at org.springframework.batch.core.launch.support.TaskExecutorJobLaunc', '2026-03-20 08:34:21.821775');
INSERT INTO public.batch_step_execution VALUES (30, 2, 'settlementStep', 43, '2026-03-18 07:28:24.790802', '2026-03-18 07:28:25.422536', '2026-03-18 07:28:26.895057', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:28:26.89586');
INSERT INTO public.batch_step_execution VALUES (36, 3, 'settlementStep', 50, '2026-03-19 05:46:40.762886', '2026-03-19 05:46:41.340049', '2026-03-19 05:46:43.165638', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-19 05:46:43.166565');
INSERT INTO public.batch_step_execution VALUES (31, 2, 'settlementStep', 44, '2026-03-18 07:29:29.778412', '2026-03-18 07:29:30.395074', '2026-03-18 07:29:31.83031', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:29:31.831145');
INSERT INTO public.batch_step_execution VALUES (34, 3, 'aggregationStep', 46, '2026-03-18 07:33:39.839611', '2026-03-18 07:33:40.444824', '2026-03-18 07:33:42.428486', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-18 07:33:42.429017');
INSERT INTO public.batch_step_execution VALUES (32, 2, 'settlementStep', 45, '2026-03-18 07:31:00.824443', '2026-03-18 07:31:01.512932', '2026-03-18 07:31:03.011004', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'org.springframework.dao.InvalidDataAccessResourceUsageException: JDBC exception executing SQL [select t1_0.transaction_id,t1_0.amount,t1_0.approved_at,t1_0.card_id,t1_0.created_at,t1_0.is_personal,t1_0.request_id,t1_0.settled_at,t1_0.status from transaction t1_0 where t1_0.status=? and t1_0.approved_at between ? and ? order by t1_0.transaction_id offset ? rows fetch first ? rows only] [ERROR: operator does not exist: transaction_status = character varying
  Hint: No operator matches the given name and argument types. You might need to add explicit type casts.
  Position: 186] [n/a]; SQL [n/a]
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.convertHibernateAccessException(HibernateJpaDialect.java:277)
	at org.springframework.orm.jpa.vendor.HibernateJpaDialect.translateExceptionIfPossible(HibernateJpaDialect.java:241)
	at org.springframework.orm.jpa.AbstractEntityManagerFactoryBean.translateExceptionIfPossible(AbstractEntityManagerFactoryBean.java:550)
	at org.springframework.dao.support.ChainedPersistenceExceptionTranslator.translateExceptionIfPossible(ChainedPersistenceExceptionTranslator.java:61)
	at org.springframework.dao.support.DataAccessUtils.translateIfNecessary(DataAccessUtils.java:335)
	at org.springframework.dao.support.PersistenceExceptionTranslationInterceptor.invoke(PersistenceExceptionTranslationInterceptor.java:152)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.data.jpa.repository.support.CrudMethodMetadataPostProcessor$CrudMethodMetadataPopulatingMethodInterceptor.invoke(CrudMethodMetadataPostProcessor.java:135)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.interceptor.ExposeInvocationInterceptor.invoke(ExposeInvocationInterceptor.java:97)
	at org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)
	at org.springframework.aop.framework.JdkDynamicAopProxy.invoke(JdkDynamicAopProxy.java:220)
	at jdk.proxy2/jdk.proxy2.$Proxy110.findByStatusAndApprovedAtBetween(Unknown Source)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(Unknown Source)
	at java.base/java.lang.reflect.Method.invoke(Unknown Source)
	at org.springframewor', '2026-03-18 07:31:03.012298');
INSERT INTO public.batch_step_execution VALUES (33, 3, 'settlementStep', 46, '2026-03-18 07:33:36.012457', '2026-03-18 07:33:36.621732', '2026-03-18 07:33:38.476171', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-18 07:33:38.477191');
INSERT INTO public.batch_step_execution VALUES (35, 3, 'erpUploadStep', 46, '2026-03-18 07:33:43.792701', '2026-03-18 07:33:44.396901', '2026-03-18 07:33:46.243914', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-18 07:33:46.244433');
INSERT INTO public.batch_step_execution VALUES (38, 3, 'erpUploadStep', 50, '2026-03-19 05:46:48.187885', '2026-03-19 05:46:48.760895', '2026-03-19 05:46:50.501426', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-19 05:46:50.501935');
INSERT INTO public.batch_step_execution VALUES (37, 3, 'aggregationStep', 50, '2026-03-19 05:46:44.456366', '2026-03-19 05:46:45.029083', '2026-03-19 05:46:46.900316', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-19 05:46:46.900865');
INSERT INTO public.batch_step_execution VALUES (45, 4, 'settlementStep', 58, '2026-03-20 17:40:55.393729', '2026-03-20 17:40:55.989385', '2026-03-20 17:41:37.374077', 'COMPLETED', 2, 100, 0, 100, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-20 17:41:37.375085');
INSERT INTO public.batch_step_execution VALUES (68, 2, 'erpUploadStep', 81, '2026-03-28 13:50:20.494404', '2026-03-28 13:50:21.085977', '2026-03-28 13:50:24.098934', 'FAILED', 0, 0, 0, 0, 0, 0, 0, 1, 'FAILED', 'software.amazon.awssdk.services.s3.model.S3Exception: The request signature we calculated does not match the signature you provided. Check your key and signing method. (Service: S3, Status Code: 403, Request ID: YRZET0JW1GV37PQM, Extended Request ID: yL24F2iB5+sSMig/VyqdwKoTIlohvz0Zl0ne0o2LrBAV8ld6Glr0xX99ZVrvZBJxit+CNNgR8vvgbus/sqvrtWbCRuItO/ty)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleErrorResponse(AwsXmlPredicatedResponseHandler.java:156)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handleResponse(AwsXmlPredicatedResponseHandler.java:108)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:85)
	at software.amazon.awssdk.protocols.xml.internal.unmarshall.AwsXmlPredicatedResponseHandler.handle(AwsXmlPredicatedResponseHandler.java:43)
	at software.amazon.awssdk.awscore.client.handler.AwsSyncClientHandler$Crc32ValidationResponseHandler.handle(AwsSyncClientHandler.java:93)
	at software.amazon.awssdk.core.internal.handler.BaseClientHandler.lambda$successTransformationResponseHandler$7(BaseClientHandler.java:279)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:50)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.HandleResponseStage.execute(HandleResponseStage.java:38)
	at software.amazon.awssdk.core.internal.http.pipeline.RequestPipelineBuilder$ComposingRequestPipelineStage.execute(RequestPipelineBuilder.java:206)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:72)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptTimeoutTrackingStage.execute(ApiCallAttemptTimeoutTrackingStage.java:42)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:78)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.TimeoutExceptionHandlingStage.execute(TimeoutExceptionHandlingStage.java:40)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:55)
	at software.amazon.awssdk.core.internal.http.pipeline.stages.ApiCallAttemptMetricCollectionStage.execute(ApiCallAttemptMetricCollectionStage.java:39)
	at software.amazon', '2026-03-28 13:50:24.09949');
INSERT INTO public.batch_step_execution VALUES (77, 3, 'erpUploadStep', 84, '2026-03-28 14:15:05.330973', '2026-03-28 14:15:05.915904', '2026-03-28 14:15:10.370699', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 14:15:10.37126');
INSERT INTO public.batch_step_execution VALUES (69, 3, 'settlementStep', 82, '2026-03-28 13:51:53.156657', '2026-03-28 13:51:53.758822', '2026-03-28 13:52:00.401008', 'COMPLETED', 1, 5, 0, 5, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:52:00.402104');
INSERT INTO public.batch_step_execution VALUES (70, 3, 'aggregationStep', 82, '2026-03-28 13:52:01.698472', '2026-03-28 13:52:02.28353', '2026-03-28 13:52:04.304837', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:52:04.305535');
INSERT INTO public.batch_step_execution VALUES (78, 3, 'settlementStep', 85, '2026-03-28 23:37:44.909692', '2026-03-28 23:37:45.469814', '2026-03-28 23:37:47.278981', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 23:37:47.279598');
INSERT INTO public.batch_step_execution VALUES (71, 3, 'erpUploadStep', 82, '2026-03-28 13:52:05.82075', '2026-03-28 13:52:06.444497', '2026-03-28 13:52:11.102019', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 13:52:11.102513');
INSERT INTO public.batch_step_execution VALUES (72, 3, 'settlementStep', 83, '2026-03-28 14:12:25.260697', '2026-03-28 14:12:25.842711', '2026-03-28 14:12:27.596246', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 14:12:27.597339');
INSERT INTO public.batch_step_execution VALUES (79, 3, 'aggregationStep', 85, '2026-03-28 23:37:48.54453', '2026-03-28 23:37:49.101094', '2026-03-28 23:37:50.936251', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 23:37:50.93725');
INSERT INTO public.batch_step_execution VALUES (73, 3, 'aggregationStep', 83, '2026-03-28 14:12:28.945562', '2026-03-28 14:12:29.535007', '2026-03-28 14:12:31.381138', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 14:12:31.381786');
INSERT INTO public.batch_step_execution VALUES (74, 3, 'erpUploadStep', 83, '2026-03-28 14:12:32.684871', '2026-03-28 14:12:33.265964', '2026-03-28 14:12:38.083333', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 14:12:38.08387');
INSERT INTO public.batch_step_execution VALUES (80, 3, 'erpUploadStep', 85, '2026-03-28 23:37:52.261216', '2026-03-28 23:37:52.81996', '2026-03-28 23:37:57.580342', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 23:37:57.581336');
INSERT INTO public.batch_step_execution VALUES (75, 3, 'settlementStep', 84, '2026-03-28 14:14:53.145016', '2026-03-28 14:14:53.75566', '2026-03-28 14:15:00.179582', 'COMPLETED', 1, 5, 0, 5, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 14:15:00.180669');
INSERT INTO public.batch_step_execution VALUES (76, 3, 'aggregationStep', 84, '2026-03-28 14:15:01.510422', '2026-03-28 14:15:02.118447', '2026-03-28 14:15:04.03413', 'COMPLETED', 1, 0, 0, 0, 0, 0, 0, 0, 'COMPLETED', '', '2026-03-28 14:15:04.034897');


--
-- TOC entry 4619 (class 0 OID 17033)
-- Dependencies: 243
-- Data for Name: batch_step_execution_context; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.batch_step_execution_context VALUES (12, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (1, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (6, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (2, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (9, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (7, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (3, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (4, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (8, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (5, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (11, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (10, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (13, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (14, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (61, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (15, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (16, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (17, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (20, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (18, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (19, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (21, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (23, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (22, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (24, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (25, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (26, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (27, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (28, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (29, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (33, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (30, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (31, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (32, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (37, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (34, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (40, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (35, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (38, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (36, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (41, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (39, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (42, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (43, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (44, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAAdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (48, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAABldAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (59, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (45, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAABldAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (52, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (49, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (46, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (47, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (60, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAGdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (50, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (55, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (53, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (51, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (57, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (54, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (56, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (58, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (62, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (71, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (68, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (63, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAGdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (64, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (75, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAGdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (69, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAGdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (65, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (66, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAAGdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (72, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (70, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (67, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (74, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (76, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (73, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (77, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (79, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACdjb20uY29tcGF5LmJhdGNoLmpvYi5BZ2dyZWdhdGlvblRhc2tsZXR0AA1iYXRjaC52ZXJzaW9udAAFNS4xLjF0AA5iYXRjaC5zdGVwVHlwZXQAN29yZy5zcHJpbmdmcmFtZXdvcmsuYmF0Y2guY29yZS5zdGVwLnRhc2tsZXQuVGFza2xldFN0ZXB4', NULL);
INSERT INTO public.batch_step_execution_context VALUES (78, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAAEdAARYmF0Y2gudGFza2xldFR5cGV0AD1vcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC5pdGVtLkNodW5rT3JpZW50ZWRUYXNrbGV0dAAcdHJhbnNhY3Rpb25SZWFkZXIucmVhZC5jb3VudHNyABFqYXZhLmxhbmcuSW50ZWdlchLioKT3gYc4AgABSQAFdmFsdWV4cgAQamF2YS5sYW5nLk51bWJlcoaslR0LlOCLAgAAeHAAAAABdAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);
INSERT INTO public.batch_step_execution_context VALUES (80, 'rO0ABXNyABFqYXZhLnV0aWwuSGFzaE1hcAUH2sHDFmDRAwACRgAKbG9hZEZhY3RvckkACXRocmVzaG9sZHhwP0AAAAAAAAx3CAAAABAAAAADdAARYmF0Y2gudGFza2xldFR5cGV0ACVjb20uY29tcGF5LmJhdGNoLmpvYi5FcnBVcGxvYWRUYXNrbGV0dAANYmF0Y2gudmVyc2lvbnQABTUuMS4xdAAOYmF0Y2guc3RlcFR5cGV0ADdvcmcuc3ByaW5nZnJhbWV3b3JrLmJhdGNoLmNvcmUuc3RlcC50YXNrbGV0LlRhc2tsZXRTdGVweA==', NULL);


--
-- TOC entry 4599 (class 0 OID 16850)
-- Dependencies: 223
-- Data for Name: card; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.card VALUES (168, 2, NULL, '[법인] 싸피 대금융 카드', '1001914294162115', '20310326', '213', 'ACTIVE', '2026-03-26 23:36:43.462762', '2026-03-26 23:36:43.462794', '1001914294162115', true, '2026-03-26 23:36:43.454001');
INSERT INTO public.card VALUES (169, 3, NULL, '[법인] 싸피 대금융 카드', '1001716803543721', '20310326', '645', 'ACTIVE', '2026-03-26 23:36:44.331258', '2026-03-26 23:36:44.331271', '1001716803543721', true, '2026-03-26 23:36:44.330672');
INSERT INTO public.card VALUES (170, 1, NULL, '[법인] 싸피 대금융 카드', '1001867553716996', '20310326', '399', 'ACTIVE', '2026-03-26 23:36:46.242546', '2026-03-26 23:36:46.242562', '1001867553716996', true, '2026-03-26 23:36:46.241979');
INSERT INTO public.card VALUES (171, 4, NULL, '[법인] 싸피 대금융 카드', '1001995722263245', '20310326', '990', 'ACTIVE', '2026-03-26 23:36:47.090468', '2026-03-26 23:36:47.090476', '1001995722263245', true, '2026-03-26 23:36:47.090163');
INSERT INTO public.card VALUES (172, 5, NULL, '[법인] 싸피 대금융 카드', '1001252104884578', '20310326', '327', 'ACTIVE', '2026-03-26 23:36:48.050606', '2026-03-26 23:36:48.050631', '1001252104884578', true, '2026-03-26 23:36:48.049634');
INSERT INTO public.card VALUES (173, NULL, 11, '[개인] 싸피 대금융 카드', '1001883246349130', '20310326', '606', 'ACTIVE', '2026-03-26 23:36:48.994518', '2026-03-26 23:36:48.994528', '1001883246349130', true, '2026-03-26 23:36:48.993997');
INSERT INTO public.card VALUES (174, NULL, 21, '[개인] 싸피 대금융 카드', '1001524711802903', '20310326', '770', 'ACTIVE', '2026-03-26 23:36:50.155247', '2026-03-26 23:36:50.155258', '1001524711802903', true, '2026-03-26 23:36:50.154695');
INSERT INTO public.card VALUES (175, NULL, 7, '[개인] 싸피 대금융 카드', '1001207995787796', '20310326', '251', 'ACTIVE', '2026-03-26 23:36:51.216383', '2026-03-26 23:36:51.21639', '1001207995787796', true, '2026-03-26 23:36:51.216117');
INSERT INTO public.card VALUES (176, NULL, 12, '[개인] 싸피 대금융 카드', '1001334655467339', '20310326', '822', 'ACTIVE', '2026-03-26 23:36:52.341469', '2026-03-26 23:36:52.341486', '1001334655467339', true, '2026-03-26 23:36:52.340473');
INSERT INTO public.card VALUES (177, NULL, 13, '[개인] 싸피 대금융 카드', '1001129389314107', '20310326', '411', 'ACTIVE', '2026-03-26 23:36:53.390298', '2026-03-26 23:36:53.39031', '1001129389314107', true, '2026-03-26 23:36:53.389724');
INSERT INTO public.card VALUES (178, NULL, 14, '[개인] 싸피 대금융 카드', '1001610561702615', '20310326', '587', 'ACTIVE', '2026-03-26 23:36:54.438965', '2026-03-26 23:36:54.438983', '1001610561702615', true, '2026-03-26 23:36:54.437953');
INSERT INTO public.card VALUES (179, NULL, 15, '[개인] 싸피 대금융 카드', '1001201841931613', '20310326', '404', 'ACTIVE', '2026-03-26 23:36:55.459791', '2026-03-26 23:36:55.459804', '1001201841931613', true, '2026-03-26 23:36:55.459203');
INSERT INTO public.card VALUES (180, NULL, 16, '[개인] 싸피 대금융 카드', '1001622442700561', '20310326', '771', 'ACTIVE', '2026-03-26 23:36:56.509214', '2026-03-26 23:36:56.509225', '1001622442700561', true, '2026-03-26 23:36:56.508627');
INSERT INTO public.card VALUES (181, NULL, 17, '[개인] 싸피 대금융 카드', '1001532555705293', '20310326', '853', 'ACTIVE', '2026-03-26 23:36:57.554119', '2026-03-26 23:36:57.554125', '1001532555705293', true, '2026-03-26 23:36:57.553851');
INSERT INTO public.card VALUES (182, NULL, 18, '[개인] 싸피 대금융 카드', '1001652924711787', '20310326', '772', 'ACTIVE', '2026-03-26 23:36:58.610155', '2026-03-26 23:36:58.61016', '1001652924711787', true, '2026-03-26 23:36:58.609912');
INSERT INTO public.card VALUES (183, NULL, 19, '[개인] 싸피 대금융 카드', '1001509718347244', '20310326', '594', 'ACTIVE', '2026-03-26 23:36:59.708901', '2026-03-26 23:36:59.708925', '1001509718347244', true, '2026-03-26 23:36:59.707836');
INSERT INTO public.card VALUES (184, NULL, 20, '[개인] 싸피 대금융 카드', '1001688387932535', '20310326', '276', 'ACTIVE', '2026-03-26 23:37:00.929241', '2026-03-26 23:37:00.929264', '1001688387932535', true, '2026-03-26 23:37:00.928159');
INSERT INTO public.card VALUES (185, NULL, 22, '[개인] 싸피 대금융 카드', '1001997777275322', '20310326', '633', 'ACTIVE', '2026-03-26 23:37:02.104622', '2026-03-26 23:37:02.104648', '1001997777275322', true, '2026-03-26 23:37:02.103492');
INSERT INTO public.card VALUES (186, NULL, 23, '[개인] 싸피 대금융 카드', '1001482397385246', '20310326', '730', 'ACTIVE', '2026-03-26 23:37:03.229589', '2026-03-26 23:37:03.229619', '1001482397385246', true, '2026-03-26 23:37:03.228555');
INSERT INTO public.card VALUES (187, NULL, 24, '[개인] 싸피 대금융 카드', '1001664593462419', '20310326', '926', 'ACTIVE', '2026-03-26 23:37:04.175715', '2026-03-26 23:37:04.175751', '1001664593462419', true, '2026-03-26 23:37:04.175127');
INSERT INTO public.card VALUES (188, NULL, 25, '[개인] 싸피 대금융 카드', '1001742476190227', '20310326', '368', 'ACTIVE', '2026-03-26 23:37:05.358729', '2026-03-26 23:37:05.358747', '1001742476190227', true, '2026-03-26 23:37:05.35762');
INSERT INTO public.card VALUES (189, NULL, 26, '[개인] 싸피 대금융 카드', '1001327170644565', '20310326', '317', 'ACTIVE', '2026-03-26 23:37:06.358624', '2026-03-26 23:37:06.358633', '1001327170644565', true, '2026-03-26 23:37:06.358178');
INSERT INTO public.card VALUES (190, NULL, 27, '[개인] 싸피 대금융 카드', '1001247239832308', '20310326', '618', 'ACTIVE', '2026-03-26 23:37:07.327999', '2026-03-26 23:37:07.328009', '1001247239832308', true, '2026-03-26 23:37:07.327559');
INSERT INTO public.card VALUES (191, NULL, 28, '[개인] 싸피 대금융 카드', '1001327414839793', '20310326', '524', 'ACTIVE', '2026-03-26 23:37:08.270078', '2026-03-26 23:37:08.270094', '1001327414839793', true, '2026-03-26 23:37:08.269132');
INSERT INTO public.card VALUES (192, NULL, 29, '[개인] 싸피 대금융 카드', '1001111350520310', '20310326', '907', 'ACTIVE', '2026-03-26 23:37:09.21766', '2026-03-26 23:37:09.217676', '1001111350520310', true, '2026-03-26 23:37:09.216551');
INSERT INTO public.card VALUES (193, NULL, 30, '[개인] 싸피 대금융 카드', '1001289285107940', '20310326', '432', 'ACTIVE', '2026-03-26 23:37:10.141587', '2026-03-26 23:37:10.141595', '1001289285107940', true, '2026-03-26 23:37:10.141023');
INSERT INTO public.card VALUES (194, NULL, 33, '[개인] 싸피 대금융 카드', '1001939440933435', '20310326', '270', 'ACTIVE', '2026-03-26 23:37:11.181258', '2026-03-26 23:37:11.181262', '1001939440933435', true, '2026-03-26 23:37:11.180997');
INSERT INTO public.card VALUES (195, NULL, 34, '[개인] 싸피 대금융 카드', '1001476314478798', '20310326', '316', 'ACTIVE', '2026-03-26 23:37:12.261588', '2026-03-26 23:37:12.261603', '1001476314478798', true, '2026-03-26 23:37:12.260645');
INSERT INTO public.card VALUES (196, NULL, 35, '[개인] 싸피 대금융 카드', '1001794582047029', '20310326', '564', 'ACTIVE', '2026-03-26 23:37:13.319806', '2026-03-26 23:37:13.319822', '1001794582047029', true, '2026-03-26 23:37:13.318774');
INSERT INTO public.card VALUES (197, NULL, 36, '[개인] 싸피 대금융 카드', '1001186832405169', '20310326', '618', 'ACTIVE', '2026-03-26 23:37:14.339542', '2026-03-26 23:37:14.339559', '1001186832405169', true, '2026-03-26 23:37:14.338416');
INSERT INTO public.card VALUES (198, NULL, 37, '[개인] 싸피 대금융 카드', '1001841715481287', '20310326', '200', 'ACTIVE', '2026-03-26 23:37:15.424946', '2026-03-26 23:37:15.42496', '1001841715481287', true, '2026-03-26 23:37:15.424002');
INSERT INTO public.card VALUES (199, NULL, 38, '[개인] 싸피 대금융 카드', '1001256814233748', '20310326', '400', 'ACTIVE', '2026-03-26 23:37:16.476097', '2026-03-26 23:37:16.476112', '1001256814233748', true, '2026-03-26 23:37:16.475087');
INSERT INTO public.card VALUES (200, NULL, 39, '[개인] 싸피 대금융 카드', '1001539150942285', '20310326', '645', 'ACTIVE', '2026-03-26 23:37:17.521222', '2026-03-26 23:37:17.521229', '1001539150942285', true, '2026-03-26 23:37:17.520691');
INSERT INTO public.card VALUES (201, NULL, 40, '[개인] 싸피 대금융 카드', '1001426063648435', '20310326', '372', 'ACTIVE', '2026-03-26 23:37:18.622619', '2026-03-26 23:37:18.622636', '1001426063648435', true, '2026-03-26 23:37:18.621649');
INSERT INTO public.card VALUES (202, NULL, 5, '[개인] 싸피 대금융 카드', '1001554599575025', '20310326', '171', 'ACTIVE', '2026-03-26 23:37:19.803763', '2026-03-26 23:37:19.80378', '1001554599575025', true, '2026-03-26 23:37:19.802641');
INSERT INTO public.card VALUES (203, NULL, 6, '[개인] 싸피 대금융 카드', '1001642301715486', '20310326', '673', 'ACTIVE', '2026-03-26 23:37:20.851136', '2026-03-26 23:37:20.851152', '1001642301715486', true, '2026-03-26 23:37:20.850085');
INSERT INTO public.card VALUES (204, NULL, 31, '[개인] 싸피 대금융 카드', '1001500532469435', '20310326', '809', 'ACTIVE', '2026-03-26 23:37:21.899617', '2026-03-26 23:37:21.899643', '1001500532469435', true, '2026-03-26 23:37:21.898577');
INSERT INTO public.card VALUES (205, NULL, 4, '[개인] 싸피 대금융 카드', '1001266881002262', '20310326', '633', 'ACTIVE', '2026-03-26 23:37:23.12586', '2026-03-26 23:37:23.125867', '1001266881002262', true, '2026-03-26 23:37:23.125182');
INSERT INTO public.card VALUES (206, NULL, 32, '[개인] 싸피 대금융 카드', '1001739798976017', '20310326', '643', 'ACTIVE', '2026-03-26 23:37:24.095107', '2026-03-26 23:37:24.095124', '1001739798976017', true, '2026-03-26 23:37:24.093355');
INSERT INTO public.card VALUES (207, NULL, 8, '[개인] 싸피 대금융 카드', '1001950080575703', '20310326', '706', 'ACTIVE', '2026-03-26 23:37:25.04389', '2026-03-26 23:37:25.043909', '1001950080575703', true, '2026-03-26 23:37:25.042926');
INSERT INTO public.card VALUES (208, NULL, 9, '[개인] 싸피 대금융 카드', '1001679517672921', '20310326', '186', 'ACTIVE', '2026-03-26 23:37:25.993993', '2026-03-26 23:37:25.994', '1001679517672921', true, '2026-03-26 23:37:25.99345');
INSERT INTO public.card VALUES (209, NULL, 10, '[개인] 싸피 대금융 카드', '1001454926692561', '20310326', '567', 'ACTIVE', '2026-03-26 23:37:27.149289', '2026-03-26 23:37:27.149296', '1001454926692561', true, '2026-03-26 23:37:27.148798');
INSERT INTO public.card VALUES (210, NULL, 54, '[개인] 싸피 대금융 카드', '1001584331954038', '20310326', '360', 'ACTIVE', '2026-03-26 23:37:28.196477', '2026-03-26 23:37:28.196489', '1001584331954038', true, '2026-03-26 23:37:28.195661');
INSERT INTO public.card VALUES (211, NULL, 55, '[개인] 싸피 대금융 카드', '1001237676040562', '20310326', '262', 'ACTIVE', '2026-03-26 23:37:32.412602', '2026-03-26 23:37:32.412607', '1001237676040562', true, '2026-03-26 23:37:32.412194');
INSERT INTO public.card VALUES (212, NULL, 3, '[개인] 싸피 대금융 카드', '1001298446526830', '20310326', '974', 'ACTIVE', '2026-03-26 23:37:33.460997', '2026-03-26 23:37:33.46101', '1001298446526830', true, '2026-03-26 23:37:33.459995');
INSERT INTO public.card VALUES (213, NULL, 2, '[개인] 싸피 대금융 카드', '1001681350922040', '20310326', '149', 'ACTIVE', '2026-03-26 23:37:34.48557', '2026-03-26 23:37:34.485584', '1001681350922040', true, '2026-03-26 23:37:34.484918');
INSERT INTO public.card VALUES (214, NULL, 57, '[개인] 싸피 대금융 카드', '1001687308630014', '20310329', '551', 'ACTIVE', '2026-03-29 21:45:42.351488', '2026-03-29 21:45:42.351543', '1001687308630014', true, '2026-03-29 21:45:42.339751');
INSERT INTO public.card VALUES (215, NULL, 101, '[개인] 싸피 대금융 카드', '1001768502160899', '20310329', '649', 'ACTIVE', '2026-03-29 21:45:43.219832', '2026-03-29 21:45:43.219855', '1001768502160899', true, '2026-03-29 21:45:43.218794');
INSERT INTO public.card VALUES (216, NULL, 102, '[개인] 싸피 대금융 카드', '1001729047018668', '20310329', '103', 'ACTIVE', '2026-03-29 21:45:44.100988', '2026-03-29 21:45:44.10101', '1001729047018668', true, '2026-03-29 21:45:44.100003');
INSERT INTO public.card VALUES (219, NULL, 105, '[개인] 싸피 대금융 카드', '1001513872941735', '20310329', '203', 'ACTIVE', '2026-03-29 21:45:46.679535', '2026-03-29 21:45:46.67956', '1001513872941735', true, '2026-03-29 21:45:46.678389');
INSERT INTO public.card VALUES (220, NULL, 106, '[개인] 싸피 대금융 카드', '1001961648201857', '20310329', '473', 'ACTIVE', '2026-03-29 21:45:47.704208', '2026-03-29 21:45:47.704234', '1001961648201857', true, '2026-03-29 21:45:47.702947');
INSERT INTO public.card VALUES (221, NULL, 107, '[개인] 싸피 대금융 카드', '1001457493528409', '20310329', '860', 'ACTIVE', '2026-03-29 21:45:48.708831', '2026-03-29 21:45:48.708856', '1001457493528409', true, '2026-03-29 21:45:48.707794');
INSERT INTO public.card VALUES (222, NULL, 108, '[개인] 싸피 대금융 카드', '1001918297583449', '20310329', '882', 'ACTIVE', '2026-03-29 21:45:49.77511', '2026-03-29 21:45:49.775123', '1001918297583449', true, '2026-03-29 21:45:49.774458');
INSERT INTO public.card VALUES (224, NULL, 110, '[개인] 싸피 대금융 카드', '1001109996313275', '20310329', '781', 'ACTIVE', '2026-03-29 21:45:51.756455', '2026-03-29 21:45:51.756463', '1001109996313275', true, '2026-03-29 21:45:51.756103');
INSERT INTO public.card VALUES (228, NULL, 114, '[개인] 싸피 대금융 카드', '1001373181951670', '20310329', '757', 'ACTIVE', '2026-03-29 21:45:55.740808', '2026-03-29 21:45:55.740822', '1001373181951670', true, '2026-03-29 21:45:55.740127');
INSERT INTO public.card VALUES (230, NULL, 116, '[개인] 싸피 대금융 카드', '1001516453458547', '20310329', '529', 'ACTIVE', '2026-03-29 21:45:57.660642', '2026-03-29 21:45:57.660663', '1001516453458547', true, '2026-03-29 21:45:57.659706');
INSERT INTO public.card VALUES (231, NULL, 117, '[개인] 싸피 대금융 카드', '1001427049772385', '20310329', '167', 'ACTIVE', '2026-03-29 21:45:58.673987', '2026-03-29 21:45:58.673997', '1001427049772385', true, '2026-03-29 21:45:58.673536');
INSERT INTO public.card VALUES (232, NULL, 118, '[개인] 싸피 대금융 카드', '1001955956757819', '20310329', '640', 'ACTIVE', '2026-03-29 21:45:59.66464', '2026-03-29 21:45:59.664659', '1001955956757819', true, '2026-03-29 21:45:59.663282');
INSERT INTO public.card VALUES (233, NULL, 119, '[개인] 싸피 대금융 카드', '1001419089815827', '20310329', '754', 'ACTIVE', '2026-03-29 21:46:00.816664', '2026-03-29 21:46:00.816686', '1001419089815827', true, '2026-03-29 21:46:00.81406');
INSERT INTO public.card VALUES (234, NULL, 120, '[개인] 싸피 대금융 카드', '1001183683631525', '20310329', '660', 'ACTIVE', '2026-03-29 21:46:01.84196', '2026-03-29 21:46:01.841979', '1001183683631525', true, '2026-03-29 21:46:01.841026');
INSERT INTO public.card VALUES (235, NULL, 121, '[개인] 싸피 대금융 카드', '1001824697771683', '20310329', '452', 'ACTIVE', '2026-03-29 21:46:02.865987', '2026-03-29 21:46:02.865991', '1001824697771683', true, '2026-03-29 21:46:02.865718');
INSERT INTO public.card VALUES (236, NULL, 122, '[개인] 싸피 대금융 카드', '1001672030293478', '20310329', '848', 'ACTIVE', '2026-03-29 21:46:03.869093', '2026-03-29 21:46:03.869114', '1001672030293478', true, '2026-03-29 21:46:03.867688');
INSERT INTO public.card VALUES (237, NULL, 123, '[개인] 싸피 대금융 카드', '1001184675887683', '20310329', '568', 'ACTIVE', '2026-03-29 21:46:04.858742', '2026-03-29 21:46:04.858755', '1001184675887683', true, '2026-03-29 21:46:04.857833');
INSERT INTO public.card VALUES (238, NULL, 124, '[개인] 싸피 대금융 카드', '1001745829030940', '20310329', '666', 'ACTIVE', '2026-03-29 21:46:05.835536', '2026-03-29 21:46:05.835541', '1001745829030940', true, '2026-03-29 21:46:05.835195');
INSERT INTO public.card VALUES (239, NULL, 125, '[개인] 싸피 대금융 카드', '1001638794525395', '20310329', '276', 'ACTIVE', '2026-03-29 21:46:06.821921', '2026-03-29 21:46:06.821937', '1001638794525395', true, '2026-03-29 21:46:06.820776');
INSERT INTO public.card VALUES (240, NULL, 126, '[개인] 싸피 대금융 카드', '1001403841886431', '20310329', '888', 'ACTIVE', '2026-03-29 21:46:07.790649', '2026-03-29 21:46:07.790656', '1001403841886431', true, '2026-03-29 21:46:07.790145');
INSERT INTO public.card VALUES (242, NULL, 128, '[개인] 싸피 대금융 카드', '1001954897990141', '20310329', '294', 'ACTIVE', '2026-03-29 21:46:09.795527', '2026-03-29 21:46:09.795548', '1001954897990141', true, '2026-03-29 21:46:09.794482');
INSERT INTO public.card VALUES (243, NULL, 129, '[개인] 싸피 대금융 카드', '1001277089399813', '20310329', '110', 'ACTIVE', '2026-03-29 21:46:10.772596', '2026-03-29 21:46:10.772614', '1001277089399813', true, '2026-03-29 21:46:10.771659');
INSERT INTO public.card VALUES (244, NULL, 130, '[개인] 싸피 대금융 카드', '1001220558581385', '20310329', '837', 'ACTIVE', '2026-03-29 21:46:11.744553', '2026-03-29 21:46:11.744575', '1001220558581385', true, '2026-03-29 21:46:11.742673');
INSERT INTO public.card VALUES (245, NULL, 131, '[개인] 싸피 대금융 카드', '1001316452750993', '20310329', '306', 'ACTIVE', '2026-03-29 21:46:12.731616', '2026-03-29 21:46:12.731632', '1001316452750993', true, '2026-03-29 21:46:12.731133');
INSERT INTO public.card VALUES (246, NULL, 132, '[개인] 싸피 대금융 카드', '1001651417899139', '20310329', '740', 'ACTIVE', '2026-03-29 21:46:13.715606', '2026-03-29 21:46:13.715628', '1001651417899139', true, '2026-03-29 21:46:13.714507');
INSERT INTO public.card VALUES (247, NULL, 133, '[개인] 싸피 대금융 카드', '1001160852329891', '20310329', '117', 'ACTIVE', '2026-03-29 21:46:14.702688', '2026-03-29 21:46:14.702708', '1001160852329891', true, '2026-03-29 21:46:14.701478');
INSERT INTO public.card VALUES (248, NULL, 134, '[개인] 싸피 대금융 카드', '1001361058310451', '20310329', '357', 'ACTIVE', '2026-03-29 21:46:15.710134', '2026-03-29 21:46:15.710151', '1001361058310451', true, '2026-03-29 21:46:15.709083');
INSERT INTO public.card VALUES (249, NULL, 135, '[개인] 싸피 대금융 카드', '1001382089795074', '20310329', '475', 'ACTIVE', '2026-03-29 21:46:16.702115', '2026-03-29 21:46:16.702132', '1001382089795074', true, '2026-03-29 21:46:16.701091');
INSERT INTO public.card VALUES (250, NULL, 136, '[개인] 싸피 대금융 카드', '1001238532543970', '20310329', '577', 'ACTIVE', '2026-03-29 21:46:17.673417', '2026-03-29 21:46:17.673429', '1001238532543970', true, '2026-03-29 21:46:17.672513');
INSERT INTO public.card VALUES (251, NULL, 137, '[개인] 싸피 대금융 카드', '1001721594711199', '20310329', '336', 'ACTIVE', '2026-03-29 21:46:18.625451', '2026-03-29 21:46:18.625467', '1001721594711199', true, '2026-03-29 21:46:18.624526');
INSERT INTO public.card VALUES (252, NULL, 138, '[개인] 싸피 대금융 카드', '1001546354227196', '20310329', '771', 'ACTIVE', '2026-03-29 21:46:19.630504', '2026-03-29 21:46:19.630518', '1001546354227196', true, '2026-03-29 21:46:19.629655');
INSERT INTO public.card VALUES (253, NULL, 139, '[개인] 싸피 대금융 카드', '1001994062868716', '20310329', '973', 'ACTIVE', '2026-03-29 21:46:20.619196', '2026-03-29 21:46:20.619212', '1001994062868716', true, '2026-03-29 21:46:20.618273');
INSERT INTO public.card VALUES (254, NULL, 140, '[개인] 싸피 대금융 카드', '1001545652454541', '20310329', '682', 'ACTIVE', '2026-03-29 21:46:21.587061', '2026-03-29 21:46:21.587077', '1001545652454541', true, '2026-03-29 21:46:21.586092');
INSERT INTO public.card VALUES (255, NULL, 141, '[개인] 싸피 대금융 카드', '1001308199247401', '20310329', '382', 'ACTIVE', '2026-03-29 21:46:22.579526', '2026-03-29 21:46:22.579539', '1001308199247401', true, '2026-03-29 21:46:22.578678');
INSERT INTO public.card VALUES (256, NULL, 142, '[개인] 싸피 대금융 카드', '1001896876277699', '20310329', '541', 'ACTIVE', '2026-03-29 21:46:23.563478', '2026-03-29 21:46:23.563498', '1001896876277699', true, '2026-03-29 21:46:23.56251');
INSERT INTO public.card VALUES (257, NULL, 143, '[개인] 싸피 대금융 카드', '1001216055836640', '20310329', '880', 'ACTIVE', '2026-03-29 21:46:24.58067', '2026-03-29 21:46:24.580763', '1001216055836640', true, '2026-03-29 21:46:24.579751');
INSERT INTO public.card VALUES (258, NULL, 144, '[개인] 싸피 대금융 카드', '1001766376612533', '20310329', '992', 'ACTIVE', '2026-03-29 21:46:25.566232', '2026-03-29 21:46:25.566246', '1001766376612533', true, '2026-03-29 21:46:25.565288');
INSERT INTO public.card VALUES (259, NULL, 145, '[개인] 싸피 대금융 카드', '1001673099494242', '20310329', '740', 'ACTIVE', '2026-03-29 21:46:26.554621', '2026-03-29 21:46:26.554635', '1001673099494242', true, '2026-03-29 21:46:26.553662');
INSERT INTO public.card VALUES (260, NULL, 146, '[개인] 싸피 대금융 카드', '1001551929578445', '20310329', '771', 'ACTIVE', '2026-03-29 21:46:27.524427', '2026-03-29 21:46:27.524439', '1001551929578445', true, '2026-03-29 21:46:27.523547');
INSERT INTO public.card VALUES (261, NULL, 147, '[개인] 싸피 대금융 카드', '1001876243376534', '20310329', '892', 'ACTIVE', '2026-03-29 21:46:28.484768', '2026-03-29 21:46:28.484781', '1001876243376534', true, '2026-03-29 21:46:28.483841');
INSERT INTO public.card VALUES (217, NULL, 103, '[개인] 싸피 대금융 카드', '1001389572057271', '20310329', '667', 'TERMINATED', '2026-03-29 21:45:44.942554', '2026-03-29 13:13:41.953547', '1001389572057271', true, '2026-03-29 21:45:44.941652');
INSERT INTO public.card VALUES (218, NULL, 104, '[개인] 싸피 대금융 카드', '1001538077951627', '20310329', '440', 'TERMINATED', '2026-03-29 21:45:45.810236', '2026-03-29 13:18:58.634501', '1001538077951627', true, '2026-03-29 21:45:45.809556');
INSERT INTO public.card VALUES (226, NULL, 112, '[개인] 싸피 대금융 카드', '1001835979598768', '20310329', '586', 'TERMINATED', '2026-03-29 21:45:53.775983', '2026-03-29 13:24:51.784436', '1001835979598768', true, '2026-03-29 21:45:53.775325');
INSERT INTO public.card VALUES (223, NULL, 109, '[개인] 싸피 대금융 카드', '1001573161987277', '20310329', '159', 'TERMINATED', '2026-03-29 21:45:50.777264', '2026-03-29 13:39:43.312275', '1001573161987277', true, '2026-03-29 21:45:50.77659');
INSERT INTO public.card VALUES (227, NULL, 113, '[개인] 싸피 대금융 카드', '1001688792020178', '20310329', '888', 'TERMINATED', '2026-03-29 21:45:54.784089', '2026-03-29 13:49:14.743501', '1001688792020178', true, '2026-03-29 21:45:54.783119');
INSERT INTO public.card VALUES (229, NULL, 115, '[개인] 싸피 대금융 카드', '1001194378286773', '20310329', '962', 'TERMINATED', '2026-03-29 21:45:56.692118', '2026-03-29 13:55:07.896363', '1001194378286773', true, '2026-03-29 21:45:56.691859');
INSERT INTO public.card VALUES (241, NULL, 127, '[개인] 싸피 대금융 카드', '1001232460864671', '20310329', '843', 'TERMINATED', '2026-03-29 21:46:08.789476', '2026-03-29 23:01:55.490044', '1001232460864671', true, '2026-03-29 21:46:08.788302');
INSERT INTO public.card VALUES (263, NULL, 149, '[개인] 싸피 대금융 카드', '1001967641522065', '20310329', '120', 'ACTIVE', '2026-03-29 21:46:30.463785', '2026-03-29 21:46:30.463798', '1001967641522065', true, '2026-03-29 21:46:30.462749');
INSERT INTO public.card VALUES (264, NULL, 150, '[개인] 싸피 대금융 카드', '1001613551058973', '20310329', '817', 'ACTIVE', '2026-03-29 21:46:31.408433', '2026-03-29 21:46:31.408446', '1001613551058973', true, '2026-03-29 21:46:31.407497');
INSERT INTO public.card VALUES (265, NULL, 151, '[개인] 싸피 대금융 카드', '1001573472973563', '20310329', '374', 'ACTIVE', '2026-03-29 21:46:32.382392', '2026-03-29 21:46:32.382404', '1001573472973563', true, '2026-03-29 21:46:32.38147');
INSERT INTO public.card VALUES (266, NULL, 152, '[개인] 싸피 대금융 카드', '1001968567115747', '20310329', '592', 'ACTIVE', '2026-03-29 21:46:33.322439', '2026-03-29 21:46:33.322453', '1001968567115747', true, '2026-03-29 21:46:33.321469');
INSERT INTO public.card VALUES (267, NULL, 153, '[개인] 싸피 대금융 카드', '1001901230497720', '20310329', '242', 'ACTIVE', '2026-03-29 21:46:34.316376', '2026-03-29 21:46:34.316379', '1001901230497720', true, '2026-03-29 21:46:34.316136');
INSERT INTO public.card VALUES (268, NULL, 154, '[개인] 싸피 대금융 카드', '1001571842143772', '20310329', '354', 'ACTIVE', '2026-03-29 21:46:35.310482', '2026-03-29 21:46:35.310496', '1001571842143772', true, '2026-03-29 21:46:35.30951');
INSERT INTO public.card VALUES (269, NULL, 155, '[개인] 싸피 대금융 카드', '1001538831143673', '20310329', '928', 'ACTIVE', '2026-03-29 21:46:36.277884', '2026-03-29 21:46:36.277907', '1001538831143673', true, '2026-03-29 21:46:36.277061');
INSERT INTO public.card VALUES (270, NULL, 156, '[개인] 싸피 대금융 카드', '1001612066208918', '20310329', '353', 'ACTIVE', '2026-03-29 21:46:37.273062', '2026-03-29 21:46:37.273067', '1001612066208918', true, '2026-03-29 21:46:37.272826');
INSERT INTO public.card VALUES (271, NULL, 157, '[개인] 싸피 대금융 카드', '1001276028094868', '20310329', '949', 'ACTIVE', '2026-03-29 21:46:38.24507', '2026-03-29 21:46:38.245091', '1001276028094868', true, '2026-03-29 21:46:38.243337');
INSERT INTO public.card VALUES (272, NULL, 158, '[개인] 싸피 대금융 카드', '1001309760362346', '20310329', '256', 'ACTIVE', '2026-03-29 21:46:39.227988', '2026-03-29 21:46:39.228001', '1001309760362346', true, '2026-03-29 21:46:39.227019');
INSERT INTO public.card VALUES (273, NULL, 159, '[개인] 싸피 대금융 카드', '1001992394138144', '20310329', '788', 'ACTIVE', '2026-03-29 21:46:40.239974', '2026-03-29 21:46:40.239987', '1001992394138144', true, '2026-03-29 21:46:40.238933');
INSERT INTO public.card VALUES (275, NULL, 161, '[개인] 싸피 대금융 카드', '1001515825947893', '20310329', '834', 'ACTIVE', '2026-03-29 21:46:42.211611', '2026-03-29 21:46:42.211623', '1001515825947893', true, '2026-03-29 21:46:42.210767');
INSERT INTO public.card VALUES (276, NULL, 162, '[개인] 싸피 대금융 카드', '1001766589503619', '20310329', '862', 'ACTIVE', '2026-03-29 21:46:43.182169', '2026-03-29 21:46:43.182182', '1001766589503619', true, '2026-03-29 21:46:43.181152');
INSERT INTO public.card VALUES (277, NULL, 163, '[개인] 싸피 대금융 카드', '1001188277329976', '20310329', '520', 'ACTIVE', '2026-03-29 21:46:44.194065', '2026-03-29 21:46:44.194072', '1001188277329976', true, '2026-03-29 21:46:44.193143');
INSERT INTO public.card VALUES (278, NULL, 164, '[개인] 싸피 대금융 카드', '1001641341234144', '20310329', '294', 'ACTIVE', '2026-03-29 21:46:45.18512', '2026-03-29 21:46:45.185128', '1001641341234144', true, '2026-03-29 21:46:45.184615');
INSERT INTO public.card VALUES (279, NULL, 165, '[개인] 싸피 대금융 카드', '1001598612269519', '20310329', '886', 'ACTIVE', '2026-03-29 21:46:46.152136', '2026-03-29 21:46:46.152147', '1001598612269519', true, '2026-03-29 21:46:46.151081');
INSERT INTO public.card VALUES (280, NULL, 166, '[개인] 싸피 대금융 카드', '1001298037232219', '20310329', '332', 'ACTIVE', '2026-03-29 21:46:47.122409', '2026-03-29 21:46:47.122416', '1001298037232219', true, '2026-03-29 21:46:47.121497');
INSERT INTO public.card VALUES (281, NULL, 167, '[개인] 싸피 대금융 카드', '1001244661343133', '20310329', '886', 'ACTIVE', '2026-03-29 21:46:48.114025', '2026-03-29 21:46:48.114038', '1001244661343133', true, '2026-03-29 21:46:48.113158');
INSERT INTO public.card VALUES (282, NULL, 168, '[개인] 싸피 대금융 카드', '1001827421131429', '20310329', '492', 'ACTIVE', '2026-03-29 21:46:49.09652', '2026-03-29 21:46:49.09653', '1001827421131429', true, '2026-03-29 21:46:49.095963');
INSERT INTO public.card VALUES (283, NULL, 169, '[개인] 싸피 대금융 카드', '1001215144348196', '20310329', '131', 'ACTIVE', '2026-03-29 21:46:50.05441', '2026-03-29 21:46:50.054426', '1001215144348196', true, '2026-03-29 21:46:50.05348');
INSERT INTO public.card VALUES (284, NULL, 170, '[개인] 싸피 대금융 카드', '1001631486648048', '20310329', '610', 'ACTIVE', '2026-03-29 21:46:51.038475', '2026-03-29 21:46:51.038489', '1001631486648048', true, '2026-03-29 21:46:51.037564');
INSERT INTO public.card VALUES (285, NULL, 171, '[개인] 싸피 대금융 카드', '1001811425786576', '20310329', '625', 'ACTIVE', '2026-03-29 21:46:52.031016', '2026-03-29 21:46:52.031028', '1001811425786576', true, '2026-03-29 21:46:52.030162');
INSERT INTO public.card VALUES (286, NULL, 172, '[개인] 싸피 대금융 카드', '1001294271601369', '20310329', '310', 'ACTIVE', '2026-03-29 21:46:53.014616', '2026-03-29 21:46:53.014622', '1001294271601369', true, '2026-03-29 21:46:53.014239');
INSERT INTO public.card VALUES (287, NULL, 173, '[개인] 싸피 대금융 카드', '1001247216914348', '20310329', '236', 'ACTIVE', '2026-03-29 21:46:53.986597', '2026-03-29 21:46:53.986613', '1001247216914348', true, '2026-03-29 21:46:53.985532');
INSERT INTO public.card VALUES (288, NULL, 174, '[개인] 싸피 대금융 카드', '1001111000857854', '20310329', '179', 'ACTIVE', '2026-03-29 21:46:54.944755', '2026-03-29 21:46:54.944769', '1001111000857854', true, '2026-03-29 21:46:54.943927');
INSERT INTO public.card VALUES (289, NULL, 175, '[개인] 싸피 대금융 카드', '1001328029503965', '20310329', '915', 'ACTIVE', '2026-03-29 21:46:55.906628', '2026-03-29 21:46:55.906642', '1001328029503965', true, '2026-03-29 21:46:55.905809');
INSERT INTO public.card VALUES (290, NULL, 176, '[개인] 싸피 대금융 카드', '1001676878393321', '20310329', '536', 'ACTIVE', '2026-03-29 21:46:56.9088', '2026-03-29 21:46:56.908814', '1001676878393321', true, '2026-03-29 21:46:56.907697');
INSERT INTO public.card VALUES (291, NULL, 177, '[개인] 싸피 대금융 카드', '1001150335125250', '20310329', '198', 'ACTIVE', '2026-03-29 21:46:57.884759', '2026-03-29 21:46:57.884762', '1001150335125250', true, '2026-03-29 21:46:57.884546');
INSERT INTO public.card VALUES (292, NULL, 178, '[개인] 싸피 대금융 카드', '1001777788804776', '20310329', '116', 'ACTIVE', '2026-03-29 21:46:58.847963', '2026-03-29 21:46:58.847978', '1001777788804776', true, '2026-03-29 21:46:58.847171');
INSERT INTO public.card VALUES (293, NULL, 179, '[개인] 싸피 대금융 카드', '1001196341040854', '20310329', '794', 'ACTIVE', '2026-03-29 21:46:59.830688', '2026-03-29 21:46:59.830705', '1001196341040854', true, '2026-03-29 21:46:59.829762');
INSERT INTO public.card VALUES (294, NULL, 180, '[개인] 싸피 대금융 카드', '1001105379815843', '20310329', '199', 'ACTIVE', '2026-03-29 21:47:00.891326', '2026-03-29 21:47:00.891334', '1001105379815843', true, '2026-03-29 21:47:00.890811');
INSERT INTO public.card VALUES (295, NULL, 181, '[개인] 싸피 대금융 카드', '1001434688680698', '20310329', '719', 'ACTIVE', '2026-03-29 21:47:01.91438', '2026-03-29 21:47:01.914394', '1001434688680698', true, '2026-03-29 21:47:01.913472');
INSERT INTO public.card VALUES (296, NULL, 182, '[개인] 싸피 대금융 카드', '1001731692831935', '20310329', '874', 'ACTIVE', '2026-03-29 21:47:02.906299', '2026-03-29 21:47:02.906303', '1001731692831935', true, '2026-03-29 21:47:02.906045');
INSERT INTO public.card VALUES (297, NULL, 183, '[개인] 싸피 대금융 카드', '1001287537879708', '20310329', '696', 'ACTIVE', '2026-03-29 21:47:03.895073', '2026-03-29 21:47:03.895088', '1001287537879708', true, '2026-03-29 21:47:03.894188');
INSERT INTO public.card VALUES (298, NULL, 184, '[개인] 싸피 대금융 카드', '1001315569727304', '20310329', '904', 'ACTIVE', '2026-03-29 21:47:04.868159', '2026-03-29 21:47:04.868175', '1001315569727304', true, '2026-03-29 21:47:04.867317');
INSERT INTO public.card VALUES (299, NULL, 185, '[개인] 싸피 대금융 카드', '1001884716598675', '20310329', '724', 'ACTIVE', '2026-03-29 21:47:05.87163', '2026-03-29 21:47:05.871646', '1001884716598675', true, '2026-03-29 21:47:05.870758');
INSERT INTO public.card VALUES (300, NULL, 186, '[개인] 싸피 대금융 카드', '1001288060090167', '20310329', '737', 'ACTIVE', '2026-03-29 21:47:06.829236', '2026-03-29 21:47:06.82925', '1001288060090167', true, '2026-03-29 21:47:06.828294');
INSERT INTO public.card VALUES (301, NULL, 187, '[개인] 싸피 대금융 카드', '1001796783299217', '20310329', '222', 'ACTIVE', '2026-03-29 21:47:07.782854', '2026-03-29 21:47:07.782872', '1001796783299217', true, '2026-03-29 21:47:07.781736');
INSERT INTO public.card VALUES (302, NULL, 188, '[개인] 싸피 대금융 카드', '1001300385778713', '20310329', '824', 'ACTIVE', '2026-03-29 21:47:08.777506', '2026-03-29 21:47:08.77751', '1001300385778713', true, '2026-03-29 21:47:08.777299');
INSERT INTO public.card VALUES (303, NULL, 189, '[개인] 싸피 대금융 카드', '1001330668671510', '20310329', '542', 'ACTIVE', '2026-03-29 21:47:09.77884', '2026-03-29 21:47:09.778844', '1001330668671510', true, '2026-03-29 21:47:09.778604');
INSERT INTO public.card VALUES (304, NULL, 190, '[개인] 싸피 대금융 카드', '1001420112472902', '20310329', '389', 'ACTIVE', '2026-03-29 21:47:10.754482', '2026-03-29 21:47:10.754495', '1001420112472902', true, '2026-03-29 21:47:10.753297');
INSERT INTO public.card VALUES (305, NULL, 191, '[개인] 싸피 대금융 카드', '1001230230762010', '20310329', '723', 'ACTIVE', '2026-03-29 21:47:11.731093', '2026-03-29 21:47:11.731102', '1001230230762010', true, '2026-03-29 21:47:11.730607');
INSERT INTO public.card VALUES (307, NULL, 193, '[개인] 싸피 대금융 카드', '1001200167849382', '20310329', '385', 'ACTIVE', '2026-03-29 21:47:13.662031', '2026-03-29 21:47:13.662039', '1001200167849382', true, '2026-03-29 21:47:13.661526');
INSERT INTO public.card VALUES (308, NULL, 194, '[개인] 싸피 대금융 카드', '1001877132238923', '20310329', '728', 'ACTIVE', '2026-03-29 21:47:14.657228', '2026-03-29 21:47:14.65728', '1001877132238923', true, '2026-03-29 21:47:14.656231');
INSERT INTO public.card VALUES (274, NULL, 160, '[개인] 싸피 대금융 카드', '1001583943557290', '20310329', '819', 'TERMINATED', '2026-03-29 21:46:41.227373', '2026-03-29 13:46:17.050885', '1001583943557290', true, '2026-03-29 21:46:41.226102');
INSERT INTO public.card VALUES (262, NULL, 148, '[개인] 싸피 대금융 카드', '1001260444215316', '20310329', '572', 'TERMINATED', '2026-03-29 21:46:29.459076', '2026-03-29 13:59:14.188226', '1001260444215316', true, '2026-03-29 21:46:29.458717');
INSERT INTO public.card VALUES (309, NULL, 195, '[개인] 싸피 대금융 카드', '1001218007112076', '20310329', '792', 'ACTIVE', '2026-03-29 21:47:15.64249', '2026-03-29 21:47:15.642497', '1001218007112076', true, '2026-03-29 21:47:15.641984');
INSERT INTO public.card VALUES (310, NULL, 196, '[개인] 싸피 대금융 카드', '1001704628883931', '20310329', '871', 'ACTIVE', '2026-03-29 21:47:16.627884', '2026-03-29 21:47:16.627895', '1001704628883931', true, '2026-03-29 21:47:16.627103');
INSERT INTO public.card VALUES (311, NULL, 197, '[개인] 싸피 대금융 카드', '1001291628186272', '20310329', '630', 'ACTIVE', '2026-03-29 21:47:17.570533', '2026-03-29 21:47:17.570538', '1001291628186272', true, '2026-03-29 21:47:17.570275');
INSERT INTO public.card VALUES (312, NULL, 198, '[개인] 싸피 대금융 카드', '1001485935707622', '20310329', '747', 'ACTIVE', '2026-03-29 21:47:18.555509', '2026-03-29 21:47:18.555516', '1001485935707622', true, '2026-03-29 21:47:18.555122');
INSERT INTO public.card VALUES (313, NULL, 199, '[개인] 싸피 대금융 카드', '1001126830368135', '20310329', '239', 'ACTIVE', '2026-03-29 21:47:19.560487', '2026-03-29 21:47:19.560491', '1001126830368135', true, '2026-03-29 21:47:19.560245');
INSERT INTO public.card VALUES (314, NULL, 200, '[개인] 싸피 대금융 카드', '1001742341121193', '20310329', '688', 'ACTIVE', '2026-03-29 21:47:20.523485', '2026-03-29 21:47:20.523489', '1001742341121193', true, '2026-03-29 21:47:20.523208');
INSERT INTO public.card VALUES (306, NULL, 192, '[개인] 싸피 대금융 카드', '1001650825516351', '20310329', '317', 'TERMINATED', '2026-03-29 21:47:12.701611', '2026-03-29 12:53:27.902043', '1001650825516351', true, '2026-03-29 21:47:12.700658');
INSERT INTO public.card VALUES (225, NULL, 111, '[개인] 싸피 대금융 카드', '1001667145815931', '20310329', '884', 'TERMINATED', '2026-03-29 21:45:52.758413', '2026-03-29 13:10:20.973622', '1001667145815931', true, '2026-03-29 21:45:52.757937');
INSERT INTO public.card VALUES (325, NULL, 127, '싸피 대금융 카드', '1001232460864671', '03/31', '843', 'ACTIVE', '2026-03-29 23:01:55.343818', '2026-03-29 23:01:55.343885', '1001232460864671', true, '2026-03-29 23:01:55.3417');
INSERT INTO public.card VALUES (320, NULL, 109, '[개인] 싸피 대금융 카드', '1001573161987277', '03/31', '159', 'ACTIVE', '2026-03-29 13:39:43.176854', '2026-03-29 13:39:43.176867', '1001573161987277', true, '2026-03-29 13:39:43.176417');
INSERT INTO public.card VALUES (321, NULL, 160, '[개인] 싸피 대금융 카드', '1001583943557290', '03/31', '819', 'ACTIVE', '2026-03-29 13:46:16.916202', '2026-03-29 13:46:16.916214', '1001583943557290', true, '2026-03-29 13:46:16.915845');
INSERT INTO public.card VALUES (322, NULL, 113, '[개인] 싸피 대금융 카드', '1001688792020178', '03/31', '888', 'ACTIVE', '2026-03-29 13:49:14.608855', '2026-03-29 13:49:14.608867', '1001688792020178', true, '2026-03-29 13:49:14.608491');
INSERT INTO public.card VALUES (319, NULL, 112, '[개인] 싸피 대금융 카드', '1001835979598768', '03/31', '586', 'ACTIVE', '2026-03-29 13:24:51.648398', '2026-03-29 13:24:51.64841', '1001835979598768', true, '2026-03-29 13:24:51.647989');
INSERT INTO public.card VALUES (323, NULL, 115, '[개인] 싸피 대금융 카드', '1001194378286773', '03/31', '962', 'ACTIVE', '2026-03-29 13:55:07.759428', '2026-03-29 13:55:07.759441', '1001194378286773', true, '2026-03-29 13:55:07.759057');
INSERT INTO public.card VALUES (324, NULL, 148, '[개인] 싸피 대금융 카드', '1001260444215316', '03/31', '572', 'ACTIVE', '2026-03-29 13:59:14.052238', '2026-03-29 13:59:14.052253', '1001260444215316', true, '2026-03-29 13:59:14.051823');
INSERT INTO public.card VALUES (315, NULL, 192, '[개인] 싸피 대금융 카드', '1001650825516351', '03/31', '317', 'ACTIVE', '2026-03-29 12:53:27.765795', '2026-03-29 12:53:27.765808', '1001650825516351', true, '2026-03-29 12:53:27.765089');
INSERT INTO public.card VALUES (316, NULL, 111, '[개인] 싸피 대금융 카드', '1001667145815931', '03/31', '884', 'ACTIVE', '2026-03-29 13:10:20.836613', '2026-03-29 13:10:20.836629', '1001667145815931', true, '2026-03-29 13:10:20.835918');
INSERT INTO public.card VALUES (317, NULL, 103, '[개인] 싸피 대금융 카드', '1001389572057271', '03/31', '667', 'ACTIVE', '2026-03-29 13:13:41.817444', '2026-03-29 13:13:41.817457', '1001389572057271', true, '2026-03-29 13:13:41.816988');
INSERT INTO public.card VALUES (318, NULL, 104, '[개인] 싸피 대금융 카드', '1001538077951627', '03/31', '440', 'ACTIVE', '2026-03-29 13:18:58.498303', '2026-03-29 13:18:58.498315', '1001538077951627', true, '2026-03-29 13:18:58.497892');


--
-- TOC entry 4608 (class 0 OID 16929)
-- Dependencies: 232
-- Data for Name: card_consent; Type: TABLE DATA; Schema: public; Owner: root
--



--
-- TOC entry 4596 (class 0 OID 16831)
-- Dependencies: 220
-- Data for Name: category; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.category VALUES (1, '식대', 'FOOD');
INSERT INTO public.category VALUES (2, '교통', 'TRANSPORT');
INSERT INTO public.category VALUES (3, '접대', 'ENTERTAIN');


--
-- TOC entry 4593 (class 0 OID 16801)
-- Dependencies: 217
-- Data for Name: company; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.company VALUES (1, '컴페이 주식회사', '123-45-67890', '서울 강남구 테헤란로 123', '02-1234-5678', 37.5000000, 127.0360000, '2026-03-12 12:33:10.095633', '2026-03-12 12:33:10.095633');


--
-- TOC entry 4604 (class 0 OID 16893)
-- Dependencies: 228
-- Data for Name: company_category_policy; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.company_category_policy VALUES (1, 2, 2, 100000, '2026-03-27 06:34:33.220943', '2026-03-27 06:34:33.220943');


--
-- TOC entry 4613 (class 0 OID 16957)
-- Dependencies: 237
-- Data for Name: cron_job_runs; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.cron_job_runs VALUES (71, 5, 'SUCCESS', '2026-03-28 14:14:52.117919', '2026-03-28 14:15:11.225954', 5, NULL, '2026-03-28 14:14:51.910883', NULL, NULL);
INSERT INTO public.cron_job_runs VALUES (72, 5, 'SUCCESS', '2026-03-28 23:37:43.868295', '2026-03-28 23:37:58.748836', 0, NULL, '2026-03-28 23:37:43.667481', '2026-03-27', '[{"isMatch": true, "cardTotal": 13000, "employeeTotal": 13000, "departmentName": "테스트팀"}]');
INSERT INTO public.cron_job_runs VALUES (73, 5, 'SUCCESS', '2026-03-29 02:00:49.650098', '2026-03-29 02:00:52.160187', 0, NULL, '2026-03-29 02:00:49.356101', NULL, NULL);


--
-- TOC entry 4611 (class 0 OID 16946)
-- Dependencies: 235
-- Data for Name: cron_jobs; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.cron_jobs VALUES (5, 'settle_confirmed_transactions', false, '2026-03-29 02:00:49.640247', '2026-03-29 02:00:52.297448', '2026-03-17 16:45:37.494664');


--
-- TOC entry 4594 (class 0 OID 16808)
-- Dependencies: 218
-- Data for Name: department; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.department VALUES (1, 1, 'IT개발팀', '2026-03-12 12:33:10.249716', '2026-03-12 12:33:10.249716');
INSERT INTO public.department VALUES (2, 1, '영업팀', '2026-03-12 12:33:10.249716', '2026-03-12 12:33:10.249716');
INSERT INTO public.department VALUES (3, 1, '인사팀', '2026-03-12 12:33:10.249716', '2026-03-12 12:33:10.249716');
INSERT INTO public.department VALUES (4, 1, '마케팅팀', '2026-03-12 12:33:10.249716', '2026-03-12 12:33:10.249716');
INSERT INTO public.department VALUES (5, 1, '테스트팀', '2026-03-26 10:04:53.820634', '2026-03-26 10:04:53.820634');


--
-- TOC entry 4595 (class 0 OID 16815)
-- Dependencies: 219
-- Data for Name: employee; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.employee VALUES (54, 1, 5, 'test100', 'd27c5b2db7dc392a0cfeb18b9782f34709d1dea7bdb8dd7209f6d4c7387c7910', '테스트계정', 'test100@compay.com', '사원', false, false, 'ACTIVE', '2026-03-20 08:22:33.343037', '2026-03-24 07:55:28.982098');
INSERT INTO public.employee VALUES (55, 1, 1, 'compay', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '법인카드 관리자', 'compay@compay.com', '부장', true, false, 'ACTIVE', '2026-03-26 14:13:40.60862', '2026-03-26 14:13:40.60862');
INSERT INTO public.employee VALUES (57, 1, 3, 'byeongseok', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '김병석', 'byeongseok@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 11:55:41.146923', '2026-03-29 11:55:41.146923');
INSERT INTO public.employee VALUES (101, 1, 1, 'kimyoungsoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '김영수', 'kimyoungsoo@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (102, 1, 2, 'leeyounghee', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '이영희', 'leeyounghee@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (105, 1, 1, 'jungchangho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '정창호', 'jungchangho@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (106, 1, 2, 'kangsungho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '강성호', 'kangsungho@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (107, 1, 3, 'chojungsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '조정숙', 'chojungsook@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (108, 1, 4, 'yoonkyungsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '윤경숙', 'yoonkyungsook@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (110, 1, 2, 'immyungsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '임명숙', 'immyungsook@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (114, 1, 2, 'shinboowoong', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '신부웅', 'shinboowoong@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (116, 1, 4, 'hwangdoopyo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '황두표', 'hwangdoopyo@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (117, 1, 1, 'songsangchul', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '송상철', 'songsangchul@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (118, 1, 2, 'ahnoksoon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '안옥순', 'ahnoksoon@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (119, 1, 3, 'jeonbongsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '전봉숙', 'jeonbongsook@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (120, 1, 4, 'yookwangho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '유광호', 'yookwangho@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (121, 1, 1, 'kimchulsoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '김철수', 'kimchulsoo@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (122, 1, 2, 'leejihye', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '이지혜', 'leejihye@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (123, 1, 3, 'parkjihyeon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '박지현', 'parkjihyeon@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (124, 1, 4, 'choihyunwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '최현우', 'choihyunwoo@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (125, 1, 1, 'jungsungmin', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '정성민', 'jungsungmin@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (126, 1, 2, 'kanghyungjun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '강형준', 'kanghyungjun@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (128, 1, 4, 'yooneunjung', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '윤은정', 'yooneunjung@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (129, 1, 1, 'jangmiyoung', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '장미영', 'jangmiyoung@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (130, 1, 2, 'imhyunjung', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '임현정', 'imhyunjung@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (131, 1, 3, 'hanjunghyun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '한정현', 'hanjunghyun@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (132, 1, 4, 'ohsunghun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '오성훈', 'ohsunghun@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (133, 1, 1, 'seojinseok', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '서진석', 'seojinseok@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (134, 1, 2, 'shinseungwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '신승우', 'shinseungwoo@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (135, 1, 3, 'kwondongjun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '권동준', 'kwondongjun@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (136, 1, 4, 'hwangsooyeon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '황수연', 'hwangsooyeon@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (137, 1, 1, 'songhyekyung', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '송혜경', 'songhyekyung@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (138, 1, 2, 'ahneuna', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '안은아', 'ahneuna@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (139, 1, 3, 'jeonsangjin', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '전상진', 'jeonsangjin@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (140, 1, 4, 'yooyounghun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '유영훈', 'yooyounghun@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (141, 1, 1, 'kimminjun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '김민준', 'kimminjun@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (142, 1, 2, 'leeseojun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '이서준', 'leeseojun@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (143, 1, 3, 'parkdoyun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '박도윤', 'parkdoyun@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (144, 1, 4, 'choiyejun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '최예준', 'choiyejun@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (103, 1, 3, 'parksookja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '박숙자', 'parksookja@compay.com', '과장', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:12:45.169376');
INSERT INTO public.employee VALUES (104, 1, 4, 'choijungja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '최정자', 'choijungja@compay.com', '대리', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:18:22.187634');
INSERT INTO public.employee VALUES (112, 1, 4, 'ohgilja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '오길자', 'ohgilja@compay.com', '주임', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:24:05.828899');
INSERT INTO public.employee VALUES (109, 1, 1, 'jangyoungchul', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '장영철', 'jangyoungchul@compay.com', '차장', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:39:04.1128');
INSERT INTO public.employee VALUES (113, 1, 1, 'seointae', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '서인태', 'seointae@compay.com', '사원', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:48:42.725612');
INSERT INTO public.employee VALUES (115, 1, 3, 'kwonkiseok', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '권기석', 'kwonkiseok@compay.com', '부장', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:54:47.319805');
INSERT INTO public.employee VALUES (127, 1, 3, 'chosangho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '조상호', 'chosangho@compay.com', '사원', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 23:01:19.289978');
INSERT INTO public.employee VALUES (145, 1, 1, 'jungsiwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '정시우', 'jungsiwoo@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (146, 1, 2, 'kanghajun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '강하준', 'kanghajun@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (147, 1, 3, 'chojuwon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '조주원', 'chojuwon@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (149, 1, 1, 'jangjihu', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '장지후', 'jangjihu@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (150, 1, 2, 'imjunwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '임준우', 'imjunwoo@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (151, 1, 3, 'hanseoyeon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '한서연', 'hanseoyeon@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (152, 1, 4, 'ohseoyun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '오서윤', 'ohseoyun@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (153, 1, 1, 'seojiwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '서지우', 'seojiwoo@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (154, 1, 2, 'shinseohyeon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '신서현', 'shinseohyeon@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (155, 1, 3, 'kwonhaeun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '권하은', 'kwonhaeun@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (156, 1, 4, 'hwanghayun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '황하윤', 'hwanghayun@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (157, 1, 1, 'songminseo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '송민서', 'songminseo@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (158, 1, 2, 'ahnjiyu', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '안지유', 'ahnjiyu@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (159, 1, 3, 'jeonyunseo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '전윤서', 'jeonyunseo@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (161, 1, 1, 'kimdohyun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '김도현', 'kimdohyun@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (162, 1, 2, 'leegeonwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '이건우', 'leegeonwoo@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (163, 1, 3, 'parkwoojin', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '박우진', 'parkwoojin@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (164, 1, 4, 'choijihun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '최지훈', 'choijihun@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (165, 1, 1, 'jungjian', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '정지안', 'jungjian@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (166, 1, 2, 'kangharin', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '강하린', 'kangharin@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (167, 1, 3, 'chodaeun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '조다은', 'chodaeun@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (168, 1, 4, 'yoonchaewon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '윤채원', 'yoonchaewon@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (169, 1, 1, 'jangsua', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '장수아', 'jangsua@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (170, 1, 2, 'imeunwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '임은우', 'imeunwoo@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (171, 1, 3, 'hanyoungsoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '한영수', 'hanyoungsoo@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (172, 1, 4, 'ohyounghee', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '오영희', 'ohyounghee@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (173, 1, 1, 'seosookja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '서숙자', 'seosookja@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (174, 1, 2, 'shinjungja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '신정자', 'shinjungja@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (175, 1, 3, 'kwonchangho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '권창호', 'kwonchangho@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (176, 1, 4, 'hwangsungho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '황성호', 'hwangsungho@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (177, 1, 1, 'songjungsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '송정숙', 'songjungsook@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (178, 1, 2, 'ahnkyungsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '안경숙', 'ahnkyungsook@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (179, 1, 3, 'jeonyoungchul', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '전영철', 'jeonyoungchul@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (180, 1, 4, 'yoomyungsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '유명숙', 'yoomyungsook@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (181, 1, 1, 'kimsoonja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '김순자', 'kimsoonja@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (182, 1, 2, 'leegilja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '이길자', 'leegilja@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (183, 1, 3, 'parkintae', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '박인태', 'parkintae@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (184, 1, 4, 'choiboowoong', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '최부웅', 'choiboowoong@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (185, 1, 1, 'jungkiseok', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '정기석', 'jungkiseok@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (186, 1, 2, 'kangdoopyo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '강두표', 'kangdoopyo@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (148, 1, 4, 'yoonjiho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '윤지호', 'yoonjiho@compay.com', '사원', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:58:36.684861');
INSERT INTO public.employee VALUES (187, 1, 3, 'chosangchul', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '조상철', 'chosangchul@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (188, 1, 4, 'yoonoksoon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '윤옥순', 'yoonoksoon@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (189, 1, 1, 'jangbongsook', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '장봉숙', 'jangbongsook@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (190, 1, 2, 'imkwangho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '임광호', 'imkwangho@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (191, 1, 3, 'hanchulsoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '한철수', 'hanchulsoo@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (193, 1, 1, 'seojihyeon', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '서지현', 'seojihyeon@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (194, 1, 2, 'shinhyunwoo', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '신현우', 'shinhyunwoo@compay.com', '과장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (195, 1, 3, 'kwonsungmin', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '권성민', 'kwonsungmin@compay.com', '대리', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (196, 1, 4, 'hwanghyungjun', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '황형준', 'hwanghyungjun@compay.com', '주임', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (197, 1, 1, 'songsangho', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '송상호', 'songsangho@compay.com', '사원', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (198, 1, 2, 'ahneunjung', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '안은정', 'ahneunjung@compay.com', '인턴', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (199, 1, 3, 'jeonmiyoung', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '전미영', 'jeonmiyoung@compay.com', '부장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (200, 1, 4, 'yoohyunjung', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '유현정', 'yoohyunjung@compay.com', '차장', true, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 21:31:17.424658');
INSERT INTO public.employee VALUES (192, 1, 4, 'ohjihye', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '오지혜', 'ohjihye@compay.com', '부장', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 12:51:25.620361');
INSERT INTO public.employee VALUES (111, 1, 3, 'hansoonja', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '한순자', 'hansoonja@compay.com', '대리', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:09:32.786985');
INSERT INTO public.employee VALUES (160, 1, 4, 'yoojimin', '922ca2fb7d47f4bd720d0341ff50e8019f56070d11c06cf22bb60c728ed66cf5', '유지민', 'yoojimin@compay.com', '대리', false, false, 'ACTIVE', '2026-03-29 21:31:17.424658', '2026-03-29 13:45:33.54713');


--
-- TOC entry 4606 (class 0 OID 16910)
-- Dependencies: 230
-- Data for Name: fds_log; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.fds_log VALUES (825400950629473258, 54, 'AMOUNT_ANOMALY', 'HIGH', 'AI FDS Model Detect: Prediction 1, Score 0.986', 9500, NULL, NULL, '2026-03-28 01:08:41.842558', 825259582307324397);
INSERT INTO public.fds_log VALUES (825691408247584751, 54, 'BLOCKED_MCC', 'HIGH', 'FDS BLOCK detected at merchant 39155', 3000000, NULL, NULL, '2026-03-28 20:22:52.331459', 825691405466760496);
INSERT INTO public.fds_log VALUES (825807409469510064, 54, 'AMOUNT_ANOMALY', 'HIGH', 'AI FDS Model Detect: Prediction 1, Score 0.995', 40000, NULL, NULL, '2026-03-29 04:03:49.3355', 825698670995339971);
INSERT INTO public.fds_log VALUES (825811156251558993, 54, 'AMOUNT_ANOMALY', 'HIGH', 'AI FDS Model Detect: Prediction 1, Score 0.995', 1200, NULL, NULL, '2026-03-29 04:18:42.659857', 825265084147354161);
INSERT INTO public.fds_log VALUES (825814767981342637, 54, 'AMOUNT_ANOMALY', 'HIGH', 'AI FDS Model Detect: Prediction 1, Score 0.995', 1200, NULL, NULL, '2026-03-29 04:33:03.744141', 825265084147354161);
INSERT INTO public.fds_log VALUES (826007967936859775, 54, 'BLOCKED_MCC', 'HIGH', 'FDS BLOCK detected at merchant 39162', 100000, NULL, NULL, '2026-03-29 17:20:46.04669', 826007965986507566);
INSERT INTO public.fds_log VALUES (826023942373616040, 54, 'BLOCKED_MCC', 'HIGH', 'FDS BLOCK detected at merchant 39154', 250000, NULL, NULL, '2026-03-29 18:24:14.651486', 826023941165654402);
INSERT INTO public.fds_log VALUES (826035984155329152, 54, 'BLOCKED_MCC', 'HIGH', 'FDS BLOCK detected at merchant 39153', 1500000, NULL, NULL, '2026-03-29 19:12:05.639747', 826035982259504206);


--
-- TOC entry 4598 (class 0 OID 16843)
-- Dependencies: 222
-- Data for Name: merchant; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.merchant VALUES (16416, '현대오일뱅크', NULL, 'CG-3fa85f6425e811e', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16417, 'SK엔크린', NULL, 'CG-3fa85f6425e811e', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16418, 'GS칼텍스', NULL, 'CG-3fa85f6425e811e', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16419, '이마트 은평점', NULL, 'CG-4fa85f6425ad1d3', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16420, '롯데마트 강변점', NULL, 'CG-4fa85f6425ad1d3', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16421, '코스트코', NULL, 'CG-4fa85f6425ad1d3', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16422, '카카오택시', NULL, 'CG-4fa85f6455cad4a', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16423, '코레일', NULL, 'CG-4fa85f6455cad4a', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16424, '한국철도공사', NULL, 'CG-4fa85f6455cad4a', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16425, '타요키즈카페 대전둔산점', NULL, 'CG-6dd85f6425ez11o', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16426, '메가스터디교육(주)', NULL, 'CG-6dd85f6425ez11o', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16427, '가온누리 어린이집', NULL, 'CG-6dd85f6425ez11o', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16428, 'SK텔레콤', NULL, 'CG-7fa85f6425bc311', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16429, '(주)KT', NULL, 'CG-7fa85f6425bc311', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16430, '엘지유플러스', NULL, 'CG-7fa85f6425bc311', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16431, '알리익스프레스', NULL, 'CG-8fa85f6425e1123', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16432, '아마존 코리아', NULL, 'CG-8fa85f6425e1123', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16433, 'Temu', NULL, 'CG-8fa85f6425e1123', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16434, '스타벅스 서울역점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16435, '버거킹 신촌점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (16436, '24시 아이스크림 할인점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39151, '코스트코', NULL, 'CG-4fa85f6425ad1d3', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39152, '빽다방 한밭대점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39153, '고급 주점 (룸싸롱)', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39154, '빠(스탠드)', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39155, '클럽(나이트클럽)', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39156, '외국인전용유흥음식점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39157, '생맥주집', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39158, '기타유흥주점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39159, '단란주점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39160, '서양식주점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39161, '토속주점', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39162, '소주방', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');
INSERT INTO public.merchant VALUES (39163, '홀덤펍', NULL, 'CG-9ca85f66311a23d', NULL, NULL, NULL, '2026-03-26 20:25:55.159479', '2026-03-26 20:25:55.159479');


--
-- TOC entry 4597 (class 0 OID 16836)
-- Dependencies: 221
-- Data for Name: merchant_category; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.merchant_category VALUES (1, '5812', 'Restaurant', NULL);
INSERT INTO public.merchant_category VALUES (2, '5814', 'Fast Food', NULL);
INSERT INTO public.merchant_category VALUES (3, '5499', 'Convenience', NULL);
INSERT INTO public.merchant_category VALUES (4, '5813', 'Bar', NULL);


--
-- TOC entry 4607 (class 0 OID 16920)
-- Dependencies: 231
-- Data for Name: notification; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.notification VALUES (825097199060722014, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '이상거래 감지 안내', '이상 거래가 의심되어 추가 인증이 필요합니다. 앱에서 확인해 주세요.', false, '2026-03-27 05:01:42.015215');
INSERT INTO public.notification VALUES (825097746767329889, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '이상거래 감지 안내', '이상 거래가 의심되어 추가 인증이 필요합니다. 앱에서 확인해 주세요.', false, '2026-03-27 05:03:52.563645');
INSERT INTO public.notification VALUES (825098121922657879, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '이상거래 감지 안내', '이상 거래가 의심되어 추가 인증이 필요합니다. 앱에서 확인해 주세요.', false, '2026-03-27 05:05:21.997567');
INSERT INTO public.notification VALUES (825102476656162678, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '결제 차단 안내', '허용되지 않은 가맹점이거나 이상 결제로 판단되어 결제가 차단되었습니다.', false, '2026-03-27 05:22:40.250476');
INSERT INTO public.notification VALUES (825103089462914147, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '결제 차단 안내', '허용되지 않은 가맹점이거나 이상 결제로 판단되어 결제가 차단되었습니다.', false, '2026-03-27 05:25:06.355669');
INSERT INTO public.notification VALUES (825103602690532894, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '결제 차단 안내', '허용되지 않은 가맹점이거나 이상 결제로 판단되어 결제가 차단되었습니다.', false, '2026-03-27 05:27:08.718184');
INSERT INTO public.notification VALUES (825104888185989447, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '결제 차단 안내', '허용되지 않은 가맹점이거나 이상 결제로 판단되어 결제가 차단되었습니다.', false, '2026-03-27 05:32:15.202541');
INSERT INTO public.notification VALUES (825105717848679444, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '이상거래 감지 안내', '평소와 다른 결제 패턴이 감지되었습니다. 본인이 아닐 경우 신고해 주세요.', false, '2026-03-27 05:35:33.016948');
INSERT INTO public.notification VALUES (825108878314126972, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 05:48:06.519253');
INSERT INTO public.notification VALUES (825111699652347017, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 05:59:19.189213');
INSERT INTO public.notification VALUES (825112066687504206, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 06:00:46.690962');
INSERT INTO public.notification VALUES (825113321400961956, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 06:05:45.850564');
INSERT INTO public.notification VALUES (825113643846468022, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 06:07:02.720638');
INSERT INTO public.notification VALUES (825115137378034622, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 06:12:58.797386');
INSERT INTO public.notification VALUES (825116141855136848, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 06:16:58.285768');
INSERT INTO public.notification VALUES (825117307561267484, 'EMPLOYEE', 54, NULL, 'FDS_ALERT', '추가 인증 필요', '이상 거래가 감지되었습니다. 앱에서 결제를 승인해 주세요.', false, '2026-03-27 06:21:36.20729');


--
-- TOC entry 4609 (class 0 OID 16936)
-- Dependencies: 233
-- Data for Name: passkey; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.passkey VALUES (24, 109, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:39:03.977878', '2026-03-29 13:39:03.977895', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (25, 160, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:45:33.412368', '2026-03-29 13:45:33.412385', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (26, 113, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:48:42.590864', '2026-03-29 13:48:42.590883', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (27, 115, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:54:47.182599', '2026-03-29 13:54:47.182616', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (28, 148, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:58:36.54793', '2026-03-29 13:58:36.547948', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (29, 127, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 23:01:19.121508', '2026-03-29 23:01:19.121557', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (13, 54, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-24 13:26:01.721059', '2026-03-24 13:26:01.721059', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (14, 54, 'BIOMETRIC', 'BIOMETRIC_KEY', false, '2026-03-25 01:13:17.884473', '2026-03-29 17:31:58.770656', '549bd84ccfcc2cec', 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwTA2MpMKbTVepI0Z9nA0Yn7SDHBod+eUHKFalCEBLmBeJjnUn+Qje/Xp6qzQjWIM9A1ETjRBayqTzD7VxsohOjh+y8OExwdTR/UICx0xb2GULMb4v5P0BKvTJtrdbJgoylwYLyNRvIeCh2TV4SQ42L+tvvEh+hbr8L38j4GU5TLvLcHW0tWetq2hSTy7FfDnTCdRV71r+ka9Wy8lNUVqwsmJYYiUDLnfKK2dAQcyY9T9BgzTMRoNomUczWACiTIpuo3+NkhEyOx4bvIDeXyikCLE0Ivfk6lsCfUPT9IZoQrCY7aVkQJwzcLx09EK46A0tX2MULvzURC9cip69dhXvwIDAQAB', '병수의 S22 Ultra');
INSERT INTO public.passkey VALUES (15, 54, 'BIOMETRIC', 'BIOMETRIC_KEY', false, '2026-03-29 17:31:58.600967', '2026-03-29 10:40:31.009843', 'c7556e70b0aa2e7b', 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAkaxMe7t5ujjwaVzHpgXC+vY/PQLl1YlVtPOdebyTC7plaG/b240ggx8S6YugrjPWjZ00lyxpG8LnMX6+/Q5tRGTJRQ4W3oxY5TrQvLkqaG+Hm8FCUZdXAaHRkNBece6nD74p60zNPfwX4sPKDCBChY02GP6MGtoFqabwbpNUIEIyM0kh8FOnsvN87oOXM5kfVCwXwfvDJDwecRnCD0qJuyTd20YlAGY8LLCVLveTFsp6fXHUqzGjwWYpFJBNU4sKR6yn/h7KJawdBQJmfplBvo0E1XYhPsOvU+6NRpFTaZ0MdHmgXw/AKDJCFd2QznpgiyCgbBK2IMwO26QnGy6GYwIDAQAB', '종구의 S23 Ultra');
INSERT INTO public.passkey VALUES (17, 54, 'BIOMETRIC', 'BIOMETRIC_KEY', true, '2026-03-29 10:44:52.548403', '2026-03-29 10:44:52.548426', '514da922ee59bb43', 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyeweQ5Bi1dng8ybGqhmbb5FaJQi2dtSWIrk+KK+HsPL4dyH2IGUSEaLjb5APWZU+KGpa/QqP4Dd5u9Fod4V9vmluMAbqlOVDzKyMbaIKGdleYtcLNH6RM1bzWT0AZNcRWo/GDcSCTK3c43lkxwinHQChrp2glQnLZChbfJGTaeIsot0/5giSortkpcvp4FSFACZJV0WrMaYvmgrwVhbhk6e8iaZUOwYrhxzHSEX7kIhmSqRb/pa3s/9vG68EWNcKxKi0J+Dm391s7ONxqDhoP+gKh1IghTbH+bSx45QE+ohX9DWAQyFV4l7UgFeQutNIGAkxIA0WIvwrjx5hYY3+uwIDAQAB', '채원의 S21');
INSERT INTO public.passkey VALUES (16, 54, 'BIOMETRIC', 'BIOMETRIC_KEY', false, '2026-03-29 10:40:30.848876', '2026-03-29 10:44:52.684234', '354b09dc37fa58d5', 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoRUQItWl1AJkT0hZ9FaHUl4pPRak8e+Y/GyFByUE99Ii5xjKgm3pkCga0bVPVplPooX1QcxB9MBT7lNXfL+XRFhRTRhKuu19ErnWt8YT+CnZAeEA+U2BXD9e+qhfjEOU/82MgW8a+4X5MzSxt7jQj2At8TVr8p3JCcewasg/4YTlw6MWlIHPg4hWJQdlogcXgfk9XH/5eSB69yi2NO7hRAMl8WDu3n9L1CLSuAE+qzHYsMQ+dK9WgpgSa0dnkYLubkfWRC1Moa26haDCn4Gpl5FA1lf+o6lU7laoBQhsueWnVbVO7DLe0bJbA9putgxO+oQGU+c+vUmmQmFhZ1jZcQIDAQAB', '병수의 S22 Ultra');
INSERT INTO public.passkey VALUES (18, 192, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 12:51:25.484027', '2026-03-29 12:51:25.484054', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (19, 192, 'BIOMETRIC', 'BIOMETRIC_KEY', true, '2026-03-29 12:51:29.827575', '2026-03-29 12:51:29.827598', 'c7556e70b0aa2e7b', 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA4XuRbxIgAwj5N0UZ4bDBGKtSn1ilOFGA90MK2Wgfro0i8kgvjUnKOfk5lyTNxOmjQoaXVOz/gnpl4Tg1Q9Bhak8j202kRKnJqQm9uxbMZ0PjbDOQAkVdoxOgT76QA2TFaICUK5ufXdXTRu7GFgOPkoSkgvaUme12z/Q7nQgtIQBzEMlYj1nw970KvFzIF8mPT9iHvv0CokVc0M//+I5NOGTjZotJhrt88zHpiWTHuH2On+0+LOw2CbqeCPq91GXC4MG3g4wsvVsSmdRjVbmLiTMxf5Yq4gT8sQ1KlEUvc68IMtlCqbYShJIHledVNOkKIU2fMjPgMAaaTqgNrAnWiwIDAQAB', '종구의 S23 Ultra');
INSERT INTO public.passkey VALUES (20, 111, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:09:32.648162', '2026-03-29 13:09:32.648181', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (21, 103, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:12:45.031541', '2026-03-29 13:12:45.031556', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (22, 104, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:18:22.051664', '2026-03-29 13:18:22.051683', NULL, NULL, NULL);
INSERT INTO public.passkey VALUES (23, 112, 'PIN', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', true, '2026-03-29 13:24:05.694509', '2026-03-29 13:24:05.694536', NULL, NULL, NULL);


--
-- TOC entry 4627 (class 0 OID 17584)
-- Dependencies: 251
-- Data for Name: payment_outbox; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.payment_outbox VALUES (3, 825777240859477444, 'payment-cancel-topic', '{"transactionId":825777240859477444,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35970}', 'DONE', '2026-03-29 02:03:56.577243');
INSERT INTO public.payment_outbox VALUES (4, 825779761181219233, 'payment-cancel-topic', '{"transactionId":825779761181219233,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35972}', 'DONE', '2026-03-29 02:13:57.480915');
INSERT INTO public.payment_outbox VALUES (5, 825780806988879771, 'payment-cancel-topic', '{"transactionId":825780806988879771,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35973,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 02:18:06.834381');
INSERT INTO public.payment_outbox VALUES (6, 825782975546511044, 'payment-cancel-topic', '{"transactionId":825782975546511044,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35976,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 02:26:43.86701');
INSERT INTO public.payment_outbox VALUES (13, 825813874727318499, 'payment-cancel-topic', '{"transactionId":825813874727318499,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35983,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 04:29:30.965757');
INSERT INTO public.payment_outbox VALUES (7, 825785584225357183, 'payment-cancel-topic', '{"transactionId":825785584225357183,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35977,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 02:37:05.826041');
INSERT INTO public.payment_outbox VALUES (8, 825788907815755713, 'payment-cancel-topic', '{"transactionId":825788907815755713,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35978,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 02:50:18.244349');
INSERT INTO public.payment_outbox VALUES (9, 825791443429596096, 'payment-cancel-topic', '{"transactionId":825791443429596096,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35979,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 03:00:22.92454');
INSERT INTO public.payment_outbox VALUES (10, 825792362850391382, 'payment-cancel-topic', '{"transactionId":825792362850391382,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35980,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 03:04:02.126698');
INSERT INTO public.payment_outbox VALUES (11, 825794579171808160, 'payment-cancel-topic', '{"transactionId":825794579171808160,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35981,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 03:12:50.545915');
INSERT INTO public.payment_outbox VALUES (12, 825811679187026630, 'payment-cancel-topic', '{"transactionId":825811679187026630,"cardNo":"1001252104884578","cvc":"327","transactionUniqueNo":35982,"userKey":"d5e00d7f-df95-4b86-b2b9-e57c347f3c28"}', 'DONE', '2026-03-29 04:20:47.499837');


--
-- TOC entry 4602 (class 0 OID 16872)
-- Dependencies: 226
-- Data for Name: receipt; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.receipt VALUES (130, 825259576259138974, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-28/825259576259138974/d0f5a803-3e52-4302-aee4-5580b4e5bc65.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표: 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의: 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-28 20:17:46.80782', '2026-03-28 20:17:46.807867', '2026-03-28 20:17:47.849658', 0, NULL);
INSERT INTO public.receipt VALUES (133, 825766038138474632, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/825766038138474632/5e24ffa8-4e46-4b7f-ae04-aa62a2f412da.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표 : 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의: 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-29 03:37:42.071686', '2026-03-29 03:37:42.071758', '2026-03-29 03:37:42.197783', 0, NULL);
INSERT INTO public.receipt VALUES (137, 825265084147354161, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/825265084147354161/81c55ffe-733f-4870-b4a1-d3d0ad623b2b.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표: 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의: 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-29 04:18:40.545571', '2026-03-29 04:18:40.545661', '2026-03-29 04:18:40.705499', 0, NULL);
INSERT INTO public.receipt VALUES (138, 826036403124357976, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/826036403124357976/acc63553-5115-4393-8714-8f4679c66e71.jpeg', 'SUCCESS', '24시 아이스크림 할인점', 1200, '2026-03-29 07:11:00', '{"status": "success", "ai_data": {"location": "서울시 관악구 남부순환로 123", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:11:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}, "log_data": {"items": [{"price": 1200, "quantity": 1, "item_name": "콘 아이스크림", "unit_price": 1200}], "location": "서울시 관악구 남부순환로 123", "raw_text": "가맹점\n코스트코\n경기도 광명시 일직로 40\n사장님: 최코스트\n가맹점\n빽다방 한발대\n점\n영수증\n닫기\n24시 아이스크림 할인점\n서울시 관악구 남부순환로 123\n사장님: 이빙과\n거래시간: 2026. 03. 29. 오후 07:11\n콘 아이스크림\n1,200원\n합계\n1,200원\n콘 아이스크림\n선택 내역 합계\n1,200원\nQR 스캔\nN 카메라로 QR을 스캔해주세요\n스캔 시작\nMCC CG-4fa85f6425ad1d3\nMCC CG-\n9ca85f66311a23d", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:11:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}}', '2026-03-29 19:16:10.338175', '2026-03-29 19:16:10.338196', '2026-03-29 19:16:09.84251', 0, NULL);
INSERT INTO public.receipt VALUES (131, 825272912854333930, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-28/825272912854333930/d7915ada-139c-4e59-ab3d-d6234f5e90ea.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표 : 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의 : 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-28 20:18:28.066577', '2026-03-28 20:18:28.066609', '2026-03-28 20:18:29.668692', 0, NULL);
INSERT INTO public.receipt VALUES (134, 825698670995339971, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/825698670995339971/26477761-c80f-4d16-86c9-6d91591e387e.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표 : 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의: 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-29 04:03:47.91735', '2026-03-29 04:03:47.91739', '2026-03-29 04:03:48.065868', 0, NULL);
INSERT INTO public.receipt VALUES (135, 825695061318594643, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/825695061318594643/47e600d6-6fc0-45a4-a88e-21b41132e359.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표: 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의: 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-29 04:04:25.421449', '2026-03-29 04:04:25.421485', '2026-03-29 04:04:25.563772', 0, NULL);
INSERT INTO public.receipt VALUES (141, 826066293743548977, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/826066293743548977/97f07c9e-f639-4bb3-97e8-df0d00d036f9.jpeg', 'SUCCESS', '24시 아이스크림 할인점', 1200, '2026-03-29 07:58:00', '{"status": "success", "ai_data": {"location": "서울시 관악구 남부순환로 123", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:58:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}, "log_data": {"items": [{"price": 1200, "quantity": null, "item_name": "콘 아이스크림", "unit_price": null}], "location": "서울시 관악구 남부순환로 123", "raw_text": "영수증\n24시 아이스크림 할인점\n서울시 관악구 남부순환로 123\n사장님: 이방과\n거래시간: 2026. 03. 29. 오후 07:58\n콘 아이스크림\n1,200원\n합계\n1,200원\nQR을 스캔해주세요", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:58:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}}', '2026-03-29 12:13:12.076593', '2026-03-29 12:13:12.076616', '2026-03-29 12:13:12.14674', 0, NULL);
INSERT INTO public.receipt VALUES (132, 825782518007457970, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/825782518007457970/8986f88b-e7b5-4691-84c9-3b2bac69a47b.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표: 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의: 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-29 03:29:10.419618', '2026-03-29 03:29:10.419655', '2026-03-29 03:29:10.538108', 0, NULL);
INSERT INTO public.receipt VALUES (136, 825774053668089836, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/825774053668089836/2970fa44-903a-440c-bd0d-0ab405d3bf02.jpeg', 'SUCCESS', 'STARBUCKS', 5400, '2022-09-26 11:26:31', '{"status": "success", "ai_data": {"location": "영등포구청역점 서울 영등포구 국회대로 558", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}, "log_data": {"items": [{"price": 5400, "quantity": 1, "item_name": "G)골드브루", "unit_price": 5400}], "location": "영등포구청역점 서울 영등포구 국회대로 558", "raw_text": "STARBUCKS\n현금(지출증빙)\n영등포구청역점\n서울 영등포구 국회대로 558\n대표: 송데이비드호섭\n[매장#3892, POS 01]\nT:1522-3232\n201-81-21515\n2022-09-26 11:26:31\n뚜뚜호 (A-50)\nG)골드브루\n5,400 1 5,400\n합계 STARBUCKS 5,400\n결제금액\n5,400\n(부가세포함)\n(491)\n스타벅스카드\n1,400\n스타벅스카드\n61997317****554*\n승인번호: 304799\n카드잔액: 42,300\n제휴할인(KT)\n4,000\n카드 종류\nKT 멤버십\n카드 번호\n29171008****964*\n승인번호(가맹점) 3123488336 (AD60133581)\n스타벅스 리워드 (CPAJ**)\n*골드레벨(~2024/05/12 까지 유지)\n*쿠폰:0 별:4(무료음료까지 8개 필요)\n현금영수증 발급\n22****0017\n승인금액\n1,400\n승인번호\n177887156\n현금영수증 문의: 126-1-1", "access_num": "3123488336", "card_last4": "554", "access_date": "2022-09-26 11:26:31", "merchant_name": "STARBUCKS", "payment_amount": 5400, "receipt_total_amount": 5400}}', '2026-03-29 04:11:43.75048', '2026-03-29 04:11:43.750513', '2026-03-29 04:11:43.897712', 0, NULL);
INSERT INTO public.receipt VALUES (139, 826048858295327446, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/826048858295327446/6b7d6568-4746-4c61-8656-7dada56d5d34.jpeg', 'SUCCESS', '24시 아이스크림 할인점', 1200, '2026-03-29 07:58:00', '{"status": "success", "ai_data": {"location": "서울시 관악구 남부순환로 123", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:58:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}, "log_data": {"items": [{"price": 1200, "quantity": 1, "item_name": "콘 아이스크림", "unit_price": 1200}], "location": "서울시 관악구 남부순환로 123", "raw_text": "영수증 닫기 24시 아이스크림 할인점 서울시 관악구 남부순환로 123 사장님: 이병과 거래시간: 2026. 03. 29. 오후 07:58 콘 아이스크림 1,200원 합계 1,200원 카메라를 시작하면 사용으로 QR을 인식합니다. 주세요.", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:58:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}}', '2026-03-29 11:27:55.751772', '2026-03-29 11:27:55.751832', '2026-03-29 11:27:55.969046', 0, NULL);
INSERT INTO public.receipt VALUES (140, 826044890551031555, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/826044890551031555/203ee744-afd5-429f-b5c6-e638115d8e47.jpeg', 'SUCCESS', '24시 아이스크림 할인점', 1200, '2026-03-29 07:58:00', '{"status": "success", "ai_data": {"location": "서울시 관악구 남부순환로 123", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:58:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": null, "receipt_total_amount": 1200}, "log_data": {"items": [{"price": 1200, "quantity": null, "item_name": "콘아이스크림", "unit_price": 1200}], "location": "서울시 관악구 남부순환로 123", "raw_text": "영수증 닫기 24시 아이스크림 할인점 서울시 관악구 남부순환로 123 사장님: 이병과 거래시간: 2026. 03. 29. 오후 07:58 콘아이스크림 1,200원 합계 1,200원 카메라를 시작하면 사용으로 QR을 인식합니다.", "access_num": null, "card_last4": null, "access_date": "2026-03-29 07:58:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": null, "receipt_total_amount": 1200}}', '2026-03-29 11:41:17.115954', '2026-03-29 11:41:17.115986', '2026-03-29 11:41:17.184011', 0, NULL);
INSERT INTO public.receipt VALUES (142, 826071058007324583, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/826071058007324583/c42e74f8-79e3-4d36-aa97-263764b22eb8.jpeg', 'SUCCESS', '24시 아이스크림 할인점', 1200, '2026-03-29 09:30:00', '{"status": "success", "ai_data": {"location": "서울시 관악구 낙성대역로 123", "access_num": null, "card_last4": null, "access_date": "2026-03-29 09:30:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}, "log_data": {"items": [{"price": 1200, "quantity": 1, "item_name": "콘 아이스크림", "unit_price": 1200}, {"price": 1200, "quantity": null, "item_name": "합계", "unit_price": null}], "location": "서울시 관악구 낙성대역로 123", "raw_text": "영수증\n닫기\n24시 아이스크림 할인점\n서울시 관악구 낙성대역로 123\n사장님: 이범화\n거래시간: 2026. 03. 29. 오후 09:30\n콘 아이스크림\n1,200원\n합계\n1,200원", "access_num": null, "card_last4": null, "access_date": "2026-03-29 09:30:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": 1200, "receipt_total_amount": 1200}}', '2026-03-29 12:31:54.538638', '2026-03-29 12:31:54.538659', '2026-03-29 12:31:54.607024', 0, NULL);
INSERT INTO public.receipt VALUES (143, 826079384082540336, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/826079384082540336/f0268dbe-f08f-4885-82fc-7e8bdce62915.jpeg', 'SUCCESS', '24시 아이스크림 할인점', 1200, '2026-03-29 09:59:00', '{"status": "success", "ai_data": {"location": "서울시 관악구 남부순환로 123", "access_num": null, "card_last4": null, "access_date": "2026-03-29 09:59:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": null, "receipt_total_amount": 1200}, "log_data": {"items": [{"price": 1200, "quantity": 1, "item_name": "콘 아이스크림", "unit_price": 1200}], "location": "서울시 관악구 남부순환로 123", "raw_text": "하세요\n영수증\n담기\n24시 아이스크림 할인점\n서울시 관악구 남부순환로 123\n사장님: 이밤과\n거래시간: 2026. 03. 29. 오후 09:59\n콘 아이스크림\n1,200원\n합계\n1,200원\n를 스캔해주세요\n카메라를 시작하면 자동으로 QR을 인식합니다.", "access_num": null, "card_last4": null, "access_date": "2026-03-29 09:59:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": null, "receipt_total_amount": 1200}}', '2026-03-29 13:06:19.772194', '2026-03-29 13:06:19.772248', '2026-03-29 13:06:19.842688', 0, NULL);
INSERT INTO public.receipt VALUES (144, 826086283179944555, 'https://compay-erp-bucket-905081188162-ap-southeast-2-an.s3.ap-southeast-2.amazonaws.com/receipts/2026-03-29/826086283179944555/b0f55d85-d8cc-4c86-92c5-0d284988ab67.jpeg', 'SUCCESS', '24시 아이스크림 할인점', 1200, '2026-03-29 10:28:00', '{"status": "success", "ai_data": {"location": "서울특별시 관악구 남부순환로 123", "access_num": null, "card_last4": null, "access_date": "2026-03-29 10:28:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": null, "receipt_total_amount": 1200}, "log_data": {"items": [{"price": 1200, "quantity": null, "item_name": "콘 아이스크림", "unit_price": null}], "location": "서울특별시 관악구 남부순환로 123", "raw_text": "대점\n성구 학하서로 123\n영수증\n닫기\n24시 아이스크림 할인점\n서울특별시 관악구 남부순환로 123\n사장님: 이병과\n거래시간: 2026. 03. 29. 오후 10:28\n콘 아이스크림\n1,200원\n합계\n1,200원\n원\n로 QR을 스캔해주세요\n스", "access_num": null, "card_last4": null, "access_date": "2026-03-29 10:28:00", "merchant_name": "24시 아이스크림 할인점", "payment_amount": null, "receipt_total_amount": 1200}}', '2026-03-29 13:32:43.275682', '2026-03-29 13:32:43.275702', '2026-03-29 13:32:43.478116', 0, NULL);


--
-- TOC entry 4600 (class 0 OID 16858)
-- Dependencies: 224
-- Data for Name: request; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.request VALUES (825766038138474632, 54, 39152, 1, 2000, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825766497569898922, 54, 39152, 1, 2000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825767737501352836, 54, 39152, 1, 2000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825770666430915643, 54, 39152, 1, 2000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825774053668089836, 54, 16435, 1, 9500, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825777233515251721, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825779754269006560, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825780799028090679, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825782518007457970, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825782968072258381, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825253460277433006, 54, 16435, 1, 9500, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825785576889519584, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825254898995008132, 54, 16435, 1, 9500, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825255384229845704, 54, 16435, 1, 9500, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825259576259138974, 54, 16435, 1, 9500, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825261138430196006, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825272912854333930, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825691405466760496, 54, 39155, 1, 3000000, 'CANCELED', NULL, NULL, true);
INSERT INTO public.request VALUES (825691596764770533, 54, 39152, 1, 2000, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825695061318594643, 54, 39152, 1, 2000, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825719242168418327, 54, 16434, 1, 5000, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (825788899053853005, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825748789939832196, 54, 39152, 1, 2000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825750205366438079, 54, 39152, 1, 2000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825791435452026906, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825753667944743619, 54, 39152, 1, 2000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825792357175498967, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825794571571729793, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825794792712213524, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825698670995339971, 54, 16419, 1, 40000, 'COMPLETED', NULL, NULL, true);
INSERT INTO public.request VALUES (825811672748770500, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825813865537601235, 54, 16420, 1, 42000, 'CANCELED', NULL, NULL, false);
INSERT INTO public.request VALUES (825265084147354161, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, true);
INSERT INTO public.request VALUES (826007965986507566, 54, 39162, 1, 100000, 'CANCELED', NULL, NULL, true);
INSERT INTO public.request VALUES (826023807270887935, 54, 39152, 1, 2000, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (826023941165654402, 54, 39154, 1, 250000, 'CANCELED', NULL, NULL, true);
INSERT INTO public.request VALUES (826035982259504206, 54, 39153, 1, 1500000, 'CANCELED', NULL, NULL, true);
INSERT INTO public.request VALUES (826036403124357976, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (826044890551031555, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (826048858295327446, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (826066293743548977, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (826071058007324583, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (826079384082540336, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);
INSERT INTO public.request VALUES (826086283179944555, 54, 16436, 1, 1200, 'COMPLETED', NULL, NULL, false);


--
-- TOC entry 4629 (class 0 OID 17598)
-- Dependencies: 253
-- Data for Name: settlement_result; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.settlement_result VALUES (21, 825259586782647227, 71, 'SETTLED_VIOLATION', '2026-03-28 14:14:56.004234', 'OCR 영수증 금액 불일치 (영수증합계: 5400, 요청총액: 9500)', NULL, '2026-03-28 14:14:54.668807');
INSERT INTO public.settlement_result VALUES (22, 825261149364744322, 71, 'SETTLED', '2026-03-28 14:14:56.611023', NULL, NULL, '2026-03-28 14:14:54.668807');
INSERT INTO public.settlement_result VALUES (23, 825265096096926306, 71, 'SETTLED', '2026-03-28 14:14:57.186776', NULL, NULL, '2026-03-28 14:14:54.668807');
INSERT INTO public.settlement_result VALUES (24, 825272924594192109, 71, 'SETTLED_VIOLATION', '2026-03-28 14:14:57.777855', 'OCR 영수증 금액 불일치 (영수증합계: 5400, 요청총액: 1200)', NULL, '2026-03-28 14:14:54.668807');
INSERT INTO public.settlement_result VALUES (25, 825272924598386110, 71, 'SETTLED', '2026-03-28 14:14:57.778567', NULL, NULL, '2026-03-28 14:14:54.668807');


--
-- TOC entry 4603 (class 0 OID 16882)
-- Dependencies: 227
-- Data for Name: spending_limit; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.spending_limit VALUES (54, 1, 13000, 300000, 4600, 51500, '2026-03-29 01:51:17.574614', '2026-03-24 17:18:32.64372', '2026-03-24 17:17:12.344342', '2026-03-29 13:31:59.735861');
INSERT INTO public.spending_limit VALUES (101, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (102, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (103, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (104, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (105, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (106, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (107, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (108, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (109, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (110, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (111, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (112, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (113, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (114, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (115, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (116, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (117, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (118, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (119, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (120, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (121, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (122, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (123, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (124, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (125, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (126, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (127, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (128, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (129, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (130, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (131, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (132, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (133, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (134, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (135, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (136, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (137, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (138, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (139, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (140, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (141, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (142, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (143, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (144, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (145, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (146, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (147, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (148, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (149, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (150, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (151, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (152, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (153, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (154, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (155, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (156, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (157, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (158, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (159, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (160, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (161, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (162, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (163, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (164, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (165, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (166, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (167, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (168, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (169, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (170, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (171, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (172, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (173, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (174, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (175, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (176, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (177, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (178, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (179, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (180, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (181, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (182, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (183, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (184, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (185, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (186, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (187, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (188, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (189, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (190, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (191, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (192, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (193, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (194, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (195, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (196, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (197, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (198, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (199, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');
INSERT INTO public.spending_limit VALUES (200, 1, 13000, 300000, 0, 0, NULL, NULL, '2026-03-29 21:31:17.584414', '2026-03-29 21:31:17.584414');


--
-- TOC entry 4601 (class 0 OID 16864)
-- Dependencies: 225
-- Data for Name: transaction; Type: TABLE DATA; Schema: public; Owner: root
--

INSERT INTO public.transaction VALUES (825253466157846876, 825253460277433006, 172, 9500, 'PENDING', NULL, '2026-03-27 06:22:38.802896', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825253470381512831, 825253460277433006, 172, 9500, 'CANCELED', NULL, '2026-03-27 06:22:39.806895', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825254904711845341, 825254898995008132, 172, 9500, 'PENDING', NULL, '2026-03-27 06:28:21.778186', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825254908268617506, 825254898995008132, 172, 9500, 'CANCELED', NULL, '2026-03-27 06:28:22.626067', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825255389309147575, 825255384229845704, 172, 9500, 'PENDING', NULL, '2026-03-27 06:30:17.315117', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825255392861723632, 825255384229845704, 172, 9500, 'CANCELED', NULL, '2026-03-27 06:30:18.162079', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825259582307324397, 825259576259138974, 172, 9500, 'PENDING', NULL, '2026-03-27 15:46:57.006144', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825261144566462654, 825261138430196006, 172, 1200, 'PENDING', NULL, '2026-03-27 15:53:09.47796', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825265090631746081, 825265084147354161, 172, 1200, 'PENDING', NULL, '2026-03-27 16:08:50.292159', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825272918957043838, 825272912854333930, 172, 1100, 'PENDING', NULL, '2026-03-27 16:39:56.711339', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825272918957043839, 825272912854333930, 210, 100, 'PENDING', NULL, '2026-03-27 16:39:56.867001', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825690130049026450, 825259576259138974, 172, 9500, 'APPROVED', '2026-03-28 20:17:47.580044', '2026-03-28 20:17:48.176534', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825690301071770368, 825272912854333930, 172, 1100, 'APPROVED', '2026-03-28 20:18:28.359485', '2026-03-28 20:18:28.94348', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825690301071770369, 825272912854333930, 210, 100, 'APPROVED', '2026-03-28 20:18:28.359497', '2026-03-28 20:18:29.088756', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825691601735023032, 825691596764770533, 210, 2000, 'PENDING', NULL, '2026-03-28 20:23:38.463815', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825691606080320328, 825691596764770533, 210, 2000, 'COMPLETED', '2026-03-28 20:23:39.497279', '2026-03-28 20:23:39.499115', true, NULL, 35940);
INSERT INTO public.transaction VALUES (825695067312257524, 825695061318594643, 172, 2000, 'PENDING', NULL, '2026-03-28 20:37:24.724824', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825695071741441187, 825695061318594643, 172, 2000, 'COMPLETED', '2026-03-28 20:37:25.775032', '2026-03-28 20:37:25.777097', false, NULL, 35941);
INSERT INTO public.transaction VALUES (825698677618145827, 825698670995339971, 172, 11000, 'PENDING', NULL, '2026-03-28 20:51:45.484567', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825698677618145828, 825698670995339971, 210, 29000, 'PENDING', NULL, '2026-03-28 20:51:45.660922', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825698684152870983, 825698670995339971, 172, 11000, 'COMPLETED', '2026-03-28 20:51:46.813831', '2026-03-28 20:51:47.042985', false, NULL, 35943);
INSERT INTO public.transaction VALUES (825698684157063854, 825698670995339971, 210, 29000, 'COMPLETED', '2026-03-28 20:51:47.04138', '2026-03-28 20:51:47.234188', true, NULL, 35944);
INSERT INTO public.transaction VALUES (825719248757673349, 825719242168418327, 210, 5000, 'PENDING', NULL, '2026-03-28 22:13:30.043807', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825719253874723649, 825719242168418327, 210, 5000, 'COMPLETED', '2026-03-28 22:13:31.245117', '2026-03-28 22:13:31.246932', true, NULL, 35948);
INSERT INTO public.transaction VALUES (825779761181219233, 825779754269006560, 172, 3500, 'COMPLETED', '2026-03-29 02:13:57.311519', '2026-03-29 02:13:57.341721', false, NULL, 35972);
INSERT INTO public.transaction VALUES (825780804690403322, 825780799028090679, 172, 3500, 'PENDING', NULL, '2026-03-29 02:18:06.106712', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825780804694597473, 825780799028090679, 210, 38500, 'PENDING', NULL, '2026-03-29 02:18:06.108011', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825780806988879771, 825780799028090679, 172, 3500, 'COMPLETED', '2026-03-29 02:18:06.651443', '2026-03-29 02:18:06.706596', false, NULL, 35973);
INSERT INTO public.transaction VALUES (825780822516192968, 825780799028090679, 172, 3500, 'CANCELED', NULL, '2026-03-29 02:18:10.353817', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825782523304861698, 825782518007457970, 172, 1200, 'PENDING', NULL, '2026-03-28 17:24:55.854348', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825782527369145891, 825782518007457970, 172, 1200, 'COMPLETED', '2026-03-29 02:24:56.821849', '2026-03-28 17:24:56.823054', false, NULL, 35975);
INSERT INTO public.transaction VALUES (825782973327722030, 825782968072258381, 172, 2300, 'PENDING', NULL, '2026-03-29 02:26:43.150265', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825782973327722031, 825782968072258381, 210, 39700, 'PENDING', NULL, '2026-03-29 02:26:43.151395', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825782975546511044, 825782968072258381, 172, 2300, 'COMPLETED', '2026-03-29 02:26:43.676011', '2026-03-29 02:26:43.73304', false, NULL, 35976);
INSERT INTO public.transaction VALUES (825782988028759828, 825782968072258381, 172, 2300, 'CANCELED', NULL, '2026-03-29 02:26:47.171532', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825785581977210666, 825785576889519584, 172, 4600, 'PENDING', NULL, '2026-03-29 02:37:05.099845', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825785581977210667, 825785576889519584, 210, 37400, 'PENDING', NULL, '2026-03-29 02:37:05.100926', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825785584225357183, 825785576889519584, 172, 4600, 'COMPLETED', '2026-03-29 02:37:05.632941', '2026-03-29 02:37:05.695675', false, NULL, 35977);
INSERT INTO public.transaction VALUES (825788904758106576, 825788899053853005, 172, 4600, 'PENDING', NULL, '2026-03-29 02:50:17.313936', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825259586782647227, 825259576259138974, 172, 9500, 'COMPLETED', '2026-03-27 15:46:58.070242', '2026-03-27 15:46:58.071059', false, '2026-03-28 14:14:56.004234', 35855);
INSERT INTO public.transaction VALUES (825261149364744322, 825261138430196006, 172, 1200, 'COMPLETED', '2026-03-27 15:53:10.618776', '2026-03-27 15:53:10.61965', false, '2026-03-28 14:14:56.611023', 35857);
INSERT INTO public.transaction VALUES (825265096096926306, 825265084147354161, 172, 1200, 'COMPLETED', '2026-03-27 16:08:51.592996', '2026-03-27 16:08:51.59347', false, '2026-03-28 14:14:57.186776', 35858);
INSERT INTO public.transaction VALUES (825272924594192109, 825272912854333930, 172, 1100, 'COMPLETED', '2026-03-27 16:39:57.914743', '2026-03-27 16:39:58.054468', false, '2026-03-28 14:14:57.777855', 35864);
INSERT INTO public.transaction VALUES (825272924598386110, 825272912854333930, 210, 100, 'COMPLETED', '2026-03-27 16:39:58.052284', '2026-03-27 16:39:58.212495', true, '2026-03-28 14:14:57.778567', 35865);
INSERT INTO public.transaction VALUES (825788904762298615, 825788899053853005, 210, 37400, 'PENDING', NULL, '2026-03-29 02:50:17.31531', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825788907815755713, 825788899053853005, 172, 4600, 'COMPLETED', '2026-03-29 02:50:18.038469', '2026-03-29 02:50:18.102287', false, NULL, 35978);
INSERT INTO public.transaction VALUES (825788924806878610, 825788899053853005, 172, 4600, 'CANCELED', NULL, '2026-03-29 02:50:22.630205', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825791441072394301, 825791435452026906, 172, 9200, 'PENDING', NULL, '2026-03-29 03:00:22.016771', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825791441072394302, 825791435452026906, 210, 32800, 'PENDING', NULL, '2026-03-29 03:00:22.017995', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825748796709438530, 825748789939832196, 210, 2000, 'PENDING', NULL, '2026-03-28 15:10:54.807182', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825748800723389453, 825748789939832196, 210, 2000, 'CANCELED', NULL, '2026-03-28 15:10:55.764159', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825750211569812587, 825750205366438079, 210, 2000, 'PENDING', NULL, '2026-03-28 15:16:32.136611', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825750214866537850, 825750205366438079, 210, 2000, 'CANCELED', NULL, '2026-03-28 15:16:32.922442', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825753672495563889, 825753667944743619, 210, 2000, 'PENDING', NULL, '2026-03-28 15:30:17.285374', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825753675796481445, 825753667944743619, 210, 2000, 'CANCELED', NULL, '2026-03-28 15:30:18.072202', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825766043674959516, 825766038138474632, 172, 2000, 'PENDING', NULL, '2026-03-29 01:19:26.806084', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825766048695540104, 825766038138474632, 172, 2000, 'COMPLETED', '2026-03-29 01:19:28.0004', '2026-03-29 01:19:28.001327', false, NULL, 35960);
INSERT INTO public.transaction VALUES (825766502686950296, 825766497569898922, 172, 2000, 'PENDING', NULL, '2026-03-28 16:21:16.241593', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825766506516352845, 825766497569898922, 172, 2000, 'CANCELED', NULL, '2026-03-28 16:21:17.15371', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825767743960583901, 825767737501352836, 172, 2000, 'PENDING', NULL, '2026-03-28 16:26:12.183697', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825767747945170088, 825767737501352836, 172, 2000, 'CANCELED', NULL, '2026-03-28 16:26:13.133391', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825770673074693463, 825770666430915643, 172, 2000, 'PENDING', NULL, '2026-03-28 16:37:50.540012', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825770677088642933, 825770666430915643, 172, 2000, 'CANCELED', NULL, '2026-03-28 16:37:51.495856', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825774060353808163, 825774053668089836, 172, 9500, 'PENDING', NULL, '2026-03-28 16:51:18.130904', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825774065114345437, 825774053668089836, 172, 9500, 'COMPLETED', '2026-03-28 16:51:19.262596', '2026-03-28 16:51:19.263801', false, NULL, 35965);
INSERT INTO public.transaction VALUES (825777238623915637, 825777233515251721, 172, 3500, 'PENDING', NULL, '2026-03-29 02:03:55.889516', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825777238623915638, 825777233515251721, 210, 38500, 'PENDING', NULL, '2026-03-29 02:03:55.890769', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825777240859477444, 825777233515251721, 172, 3500, 'COMPLETED', '2026-03-29 02:03:56.420523', '2026-03-29 02:03:56.449202', false, NULL, 35970);
INSERT INTO public.transaction VALUES (825779758584944833, 825779754269006560, 172, 3500, 'PENDING', NULL, '2026-03-29 02:13:56.695045', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825779758589138604, 825779754269006560, 210, 38500, 'PENDING', NULL, '2026-03-29 02:13:56.696396', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825791443429596096, 825791435452026906, 172, 9200, 'COMPLETED', '2026-03-29 03:00:22.576017', '2026-03-29 03:00:22.783467', false, NULL, 35979);
INSERT INTO public.transaction VALUES (825791444293620634, 825791435452026906, 172, 9200, 'CANCEL_PENDING', NULL, '2026-03-29 03:00:22.78403', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825792113780039023, 825791435452026906, 172, 9200, 'CANCELED', NULL, '2026-03-29 03:03:02.687662', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825792360757432553, 825792357175498967, 172, 9200, 'PENDING', NULL, '2026-03-29 03:04:01.286003', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825792360757432554, 825792357175498967, 210, 32800, 'PENDING', NULL, '2026-03-29 03:04:01.286412', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825792362850391382, 825792357175498967, 172, 9200, 'COMPLETED', '2026-03-29 03:04:01.782799', '2026-03-29 03:04:01.986898', false, NULL, 35980);
INSERT INTO public.transaction VALUES (825792363701837011, 825792357175498967, 172, 9200, 'CANCEL_PENDING', NULL, '2026-03-29 03:04:01.987318', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825794452566741751, 825792357175498967, 172, 9200, 'CANCELED', NULL, '2026-03-29 03:12:20.304952', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825794576944633162, 825794571571729793, 172, 9200, 'PENDING', NULL, '2026-03-29 03:12:49.666908', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825794576944633163, 825794571571729793, 210, 32800, 'PENDING', NULL, '2026-03-29 03:12:49.667435', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825794579171808160, 825794571571729793, 172, 9200, 'COMPLETED', '2026-03-29 03:12:50.19502', '2026-03-29 03:12:50.401677', false, NULL, 35981);
INSERT INTO public.transaction VALUES (825794580031642303, 825794571571729793, 172, 9200, 'CANCELED', NULL, '2026-03-29 03:12:50.402217', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825794796256403309, 825794792712213524, 210, 42000, 'PENDING', NULL, '2026-03-29 03:13:41.954525', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825798691893810082, 825782518007457970, 172, 1200, 'APPROVED', '2026-03-29 03:29:10.742', '2026-03-29 03:29:11.035071', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825800837862746567, 825766038138474632, 172, 2000, 'APPROVED', '2026-03-29 03:37:42.380973', '2026-03-29 03:37:42.687919', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825807405489115161, 825698670995339971, 172, 11000, 'APPROVED', '2026-03-29 04:03:48.224136', '2026-03-29 04:03:48.521607', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825807405493312217, 825698670995339971, 210, 29000, 'APPROVED', '2026-03-29 04:03:48.22415', '2026-03-29 04:03:48.525032', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825807562674854880, 825695061318594643, 172, 2000, 'APPROVED', '2026-03-29 04:04:25.70458', '2026-03-29 04:04:25.99076', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825809401176709854, 825774053668089836, 172, 9500, 'APPROVED', '2026-03-29 04:11:44.037157', '2026-03-29 04:11:44.32791', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825811149454820280, 825265084147354161, 172, 1200, 'APPROVED', '2026-03-29 04:18:40.854413', '2026-03-29 04:18:41.150474', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825811677035350697, 825811672748770500, 172, 3000, 'PENDING', NULL, '2026-03-29 04:20:46.648635', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825811677035350698, 825811672748770500, 210, 39000, 'PENDING', NULL, '2026-03-29 04:20:46.649419', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825811679187026630, 825811672748770500, 172, 3000, 'COMPLETED', '2026-03-29 04:20:47.156787', '2026-03-29 04:20:47.358127', false, NULL, 35982);
INSERT INTO public.transaction VALUES (825811680025887396, 825811672748770500, 172, 3000, 'CANCEL_PENDING', NULL, '2026-03-29 04:20:47.35859', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825813872273651186, 825813865537601235, 172, 3000, 'PENDING', NULL, '2026-03-29 04:29:30.032462', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825813872273651187, 825813865537601235, 210, 39000, 'PENDING', NULL, '2026-03-29 04:29:30.033634', true, NULL, NULL);
INSERT INTO public.transaction VALUES (825813874727318499, 825813865537601235, 172, 3000, 'COMPLETED', '2026-03-29 04:29:30.61419', '2026-03-29 04:29:30.82333', false, NULL, 35983);
INSERT INTO public.transaction VALUES (825813875599736414, 825813865537601235, 172, 3000, 'CANCEL_PENDING', NULL, '2026-03-29 04:29:30.823827', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825814770011382315, 825811672748770500, 172, 3000, 'CANCELED', NULL, '2026-03-29 04:33:04.639362', false, NULL, NULL);
INSERT INTO public.transaction VALUES (825814779364682271, 825813865537601235, 172, 3000, 'CANCELED', NULL, '2026-03-29 04:33:06.580926', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826023811536497764, 826023807270887935, 172, 2000, 'PENDING', NULL, '2026-03-29 18:23:43.455037', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826023813780450636, 826023807270887935, 172, 2000, 'COMPLETED', '2026-03-29 18:23:43.985078', '2026-03-29 18:23:44.135609', false, NULL, 35998);
INSERT INTO public.transaction VALUES (826036408065246331, 826036403124357976, 172, 1200, 'PENDING', NULL, '2026-03-29 19:13:46.702327', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826036411676542699, 826036403124357976, 172, 1200, 'COMPLETED', '2026-03-29 19:13:47.557212', '2026-03-29 19:13:47.707383', false, NULL, 36005);
INSERT INTO public.transaction VALUES (826037013764688740, 826036403124357976, 172, 1200, 'APPROVED', '2026-03-29 19:16:11.107412', '2026-03-29 19:16:11.401109', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826044894611118943, 826044890551031555, 172, 1200, 'PENDING', NULL, '2026-03-29 10:47:30.050115', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826044896972509622, 826044890551031555, 172, 1200, 'COMPLETED', '2026-03-29 19:47:30.610512', '2026-03-29 10:47:30.751749', false, NULL, 36009);
INSERT INTO public.transaction VALUES (826048863601119459, 826048858295327446, 172, 1200, 'PENDING', NULL, '2026-03-29 11:03:16.33148', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826048866004457447, 826048858295327446, 172, 1200, 'COMPLETED', '2026-03-29 20:03:16.900812', '2026-03-29 11:03:17.044018', false, NULL, 36010);
INSERT INTO public.transaction VALUES (826055071931464837, 826048858295327446, 172, 1200, 'APPROVED', '2026-03-29 20:27:56.504307', '2026-03-29 11:27:57.071723', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826058431074040215, 826044890551031555, 172, 1200, 'APPROVED', '2026-03-29 20:41:17.391688', '2026-03-29 11:41:17.667994', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826066300227942807, 826066293743548977, 172, 1200, 'PENDING', NULL, '2026-03-29 12:12:33.547337', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826066302744526051, 826066293743548977, 172, 1200, 'COMPLETED', '2026-03-29 21:12:34.143742', '2026-03-29 12:12:34.287981', false, NULL, 36012);
INSERT INTO public.transaction VALUES (826066463063408544, 826066293743548977, 172, 1200, 'APPROVED', '2026-03-29 21:13:12.366936', '2026-03-29 12:13:12.644675', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826071062067410176, 826071058007324583, 172, 1200, 'PENDING', NULL, '2026-03-29 12:31:28.85669', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826071063799656998, 826071058007324583, 172, 1200, 'COMPLETED', '2026-03-29 21:31:29.268571', '2026-03-29 12:31:29.407855', false, NULL, 36013);
INSERT INTO public.transaction VALUES (826071170951541151, 826071058007324583, 172, 1200, 'APPROVED', '2026-03-29 21:31:54.814774', '2026-03-29 12:31:55.362042', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826079389493193547, 826079384082540336, 172, 1200, 'PENDING', NULL, '2026-03-29 13:04:34.270744', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826079391917502208, 826079384082540336, 172, 1200, 'COMPLETED', '2026-03-29 22:04:34.845874', '2026-03-29 13:04:34.991833', false, NULL, 36014);
INSERT INTO public.transaction VALUES (826079833217001207, 826079384082540336, 172, 1200, 'APPROVED', '2026-03-29 22:06:20.059841', '2026-03-29 13:06:20.337794', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826086288271829017, 826086283179944555, 172, 1200, 'PENDING', NULL, '2026-03-29 13:31:59.066923', false, NULL, NULL);
INSERT INTO public.transaction VALUES (826086289945356430, 826086283179944555, 172, 1200, 'COMPLETED', '2026-03-29 22:31:59.464242', '2026-03-29 13:31:59.601181', false, NULL, 36020);
INSERT INTO public.transaction VALUES (826086476528970562, 826086283179944555, 172, 1200, 'APPROVED', '2026-03-29 22:32:43.949408', '2026-03-29 13:32:44.221002', false, NULL, NULL);


--
-- TOC entry 4639 (class 0 OID 0)
-- Dependencies: 246
-- Name: batch_job_execution_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.batch_job_execution_seq', 86, true);


--
-- TOC entry 4640 (class 0 OID 0)
-- Dependencies: 247
-- Name: batch_job_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.batch_job_seq', 16, true);


--
-- TOC entry 4641 (class 0 OID 0)
-- Dependencies: 245
-- Name: batch_step_execution_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.batch_step_execution_seq', 80, true);


--
-- TOC entry 4642 (class 0 OID 0)
-- Dependencies: 248
-- Name: card_card_id_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.card_card_id_seq', 325, true);


--
-- TOC entry 4643 (class 0 OID 0)
-- Dependencies: 236
-- Name: cron_job_runs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.cron_job_runs_id_seq', 73, true);


--
-- TOC entry 4644 (class 0 OID 0)
-- Dependencies: 234
-- Name: cron_jobs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.cron_jobs_id_seq', 5, true);


--
-- TOC entry 4645 (class 0 OID 0)
-- Dependencies: 238
-- Name: passkey_passkey_id_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.passkey_passkey_id_seq', 29, true);


--
-- TOC entry 4646 (class 0 OID 0)
-- Dependencies: 250
-- Name: payment_outbox_id_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.payment_outbox_id_seq', 13, true);


--
-- TOC entry 4647 (class 0 OID 0)
-- Dependencies: 249
-- Name: receipt_receipt_id_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.receipt_receipt_id_seq', 144, true);


--
-- TOC entry 4648 (class 0 OID 0)
-- Dependencies: 252
-- Name: settlement_result_settlement_result_id_seq; Type: SEQUENCE SET; Schema: public; Owner: root
--

SELECT pg_catalog.setval('public.settlement_result_settlement_result_id_seq', 25, true);


--
-- TOC entry 4396 (class 2606 OID 16909)
-- Name: admin admin_email_key; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.admin
    ADD CONSTRAINT admin_email_key UNIQUE (email);


--
-- TOC entry 4398 (class 2606 OID 16907)
-- Name: admin admin_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.admin
    ADD CONSTRAINT admin_pkey PRIMARY KEY (admin_id);


--
-- TOC entry 4426 (class 2606 OID 17051)
-- Name: batch_job_execution_context batch_job_execution_context_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_job_execution_context
    ADD CONSTRAINT batch_job_execution_context_pkey PRIMARY KEY (job_execution_id);


--
-- TOC entry 4420 (class 2606 OID 17005)
-- Name: batch_job_execution batch_job_execution_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_job_execution
    ADD CONSTRAINT batch_job_execution_pkey PRIMARY KEY (job_execution_id);


--
-- TOC entry 4416 (class 2606 OID 16996)
-- Name: batch_job_instance batch_job_instance_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_job_instance
    ADD CONSTRAINT batch_job_instance_pkey PRIMARY KEY (job_instance_id);


--
-- TOC entry 4424 (class 2606 OID 17039)
-- Name: batch_step_execution_context batch_step_execution_context_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_step_execution_context
    ADD CONSTRAINT batch_step_execution_context_pkey PRIMARY KEY (step_execution_id);


--
-- TOC entry 4422 (class 2606 OID 17027)
-- Name: batch_step_execution batch_step_execution_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_step_execution
    ADD CONSTRAINT batch_step_execution_pkey PRIMARY KEY (step_execution_id);


--
-- TOC entry 4405 (class 2606 OID 16935)
-- Name: card_consent card_consent_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.card_consent
    ADD CONSTRAINT card_consent_pkey PRIMARY KEY (consent_id);


--
-- TOC entry 4381 (class 2606 OID 16857)
-- Name: card card_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.card
    ADD CONSTRAINT card_pkey PRIMARY KEY (card_id);


--
-- TOC entry 4375 (class 2606 OID 16835)
-- Name: category category_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.category
    ADD CONSTRAINT category_pkey PRIMARY KEY (category_id);


--
-- TOC entry 4394 (class 2606 OID 16900)
-- Name: company_category_policy company_category_policy_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.company_category_policy
    ADD CONSTRAINT company_category_policy_pkey PRIMARY KEY (policy_id);


--
-- TOC entry 4365 (class 2606 OID 16807)
-- Name: company company_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.company
    ADD CONSTRAINT company_pkey PRIMARY KEY (company_id);


--
-- TOC entry 4413 (class 2606 OID 16967)
-- Name: cron_job_runs cron_job_runs_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.cron_job_runs
    ADD CONSTRAINT cron_job_runs_pkey PRIMARY KEY (id);


--
-- TOC entry 4409 (class 2606 OID 16955)
-- Name: cron_jobs cron_jobs_job_name_key; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.cron_jobs
    ADD CONSTRAINT cron_jobs_job_name_key UNIQUE (job_name);


--
-- TOC entry 4411 (class 2606 OID 16953)
-- Name: cron_jobs cron_jobs_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.cron_jobs
    ADD CONSTRAINT cron_jobs_pkey PRIMARY KEY (id);


--
-- TOC entry 4367 (class 2606 OID 16814)
-- Name: department department_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.department
    ADD CONSTRAINT department_pkey PRIMARY KEY (department_id);


--
-- TOC entry 4369 (class 2606 OID 16830)
-- Name: employee employee_email_key; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.employee
    ADD CONSTRAINT employee_email_key UNIQUE (email);


--
-- TOC entry 4371 (class 2606 OID 16828)
-- Name: employee employee_login_id_key; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.employee
    ADD CONSTRAINT employee_login_id_key UNIQUE (login_id);


--
-- TOC entry 4373 (class 2606 OID 16826)
-- Name: employee employee_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.employee
    ADD CONSTRAINT employee_pkey PRIMARY KEY (employee_id);


--
-- TOC entry 4400 (class 2606 OID 16919)
-- Name: fds_log fds_log_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.fds_log
    ADD CONSTRAINT fds_log_pkey PRIMARY KEY (fds_log_id);


--
-- TOC entry 4418 (class 2606 OID 16998)
-- Name: batch_job_instance job_inst_un; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_job_instance
    ADD CONSTRAINT job_inst_un UNIQUE (job_name, job_key);


--
-- TOC entry 4377 (class 2606 OID 16842)
-- Name: merchant_category merchant_category_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.merchant_category
    ADD CONSTRAINT merchant_category_pkey PRIMARY KEY (mcc_id);


--
-- TOC entry 4379 (class 2606 OID 16849)
-- Name: merchant merchant_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.merchant
    ADD CONSTRAINT merchant_pkey PRIMARY KEY (merchant_id);


--
-- TOC entry 4403 (class 2606 OID 16928)
-- Name: notification notification_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.notification
    ADD CONSTRAINT notification_pkey PRIMARY KEY (notification_id);


--
-- TOC entry 4407 (class 2606 OID 16943)
-- Name: passkey passkey_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.passkey
    ADD CONSTRAINT passkey_pkey PRIMARY KEY (passkey_id);


--
-- TOC entry 4428 (class 2606 OID 17593)
-- Name: payment_outbox payment_outbox_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.payment_outbox
    ADD CONSTRAINT payment_outbox_pkey PRIMARY KEY (id);


--
-- TOC entry 4390 (class 2606 OID 16881)
-- Name: receipt receipt_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.receipt
    ADD CONSTRAINT receipt_pkey PRIMARY KEY (receipt_id);


--
-- TOC entry 4383 (class 2606 OID 16863)
-- Name: request request_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.request
    ADD CONSTRAINT request_pkey PRIMARY KEY (request_id);


--
-- TOC entry 4432 (class 2606 OID 17607)
-- Name: settlement_result settlement_result_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.settlement_result
    ADD CONSTRAINT settlement_result_pkey PRIMARY KEY (settlement_result_id);


--
-- TOC entry 4392 (class 2606 OID 16892)
-- Name: spending_limit spending_limit_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.spending_limit
    ADD CONSTRAINT spending_limit_pkey PRIMARY KEY (employee_id, category_id);


--
-- TOC entry 4387 (class 2606 OID 16871)
-- Name: transaction transaction_pkey; Type: CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.transaction
    ADD CONSTRAINT transaction_pkey PRIMARY KEY (transaction_id);


--
-- TOC entry 4414 (class 1259 OID 16973)
-- Name: idx_cron_job_runs_latest; Type: INDEX; Schema: public; Owner: root
--

CREATE INDEX idx_cron_job_runs_latest ON public.cron_job_runs USING btree (job_id, started_at DESC);


--
-- TOC entry 4401 (class 1259 OID 16971)
-- Name: idx_notification_recipient_unread; Type: INDEX; Schema: public; Owner: root
--

CREATE INDEX idx_notification_recipient_unread ON public.notification USING btree (recipient_id, is_read) WHERE (is_read = false);


--
-- TOC entry 4388 (class 1259 OID 16970)
-- Name: idx_receipt_request_id; Type: INDEX; Schema: public; Owner: root
--

CREATE INDEX idx_receipt_request_id ON public.receipt USING btree (request_id);


--
-- TOC entry 4429 (class 1259 OID 17609)
-- Name: idx_settlement_result_job_run; Type: INDEX; Schema: public; Owner: root
--

CREATE INDEX idx_settlement_result_job_run ON public.settlement_result USING btree (job_run_id);


--
-- TOC entry 4430 (class 1259 OID 17608)
-- Name: idx_settlement_result_tx_latest; Type: INDEX; Schema: public; Owner: root
--

CREATE INDEX idx_settlement_result_tx_latest ON public.settlement_result USING btree (transaction_id, settled_at DESC);


--
-- TOC entry 4384 (class 1259 OID 16968)
-- Name: idx_transaction_card_approved; Type: INDEX; Schema: public; Owner: root
--

CREATE INDEX idx_transaction_card_approved ON public.transaction USING btree (card_id, approved_at DESC);


--
-- TOC entry 4385 (class 1259 OID 16969)
-- Name: idx_transaction_request_id; Type: INDEX; Schema: public; Owner: root
--

CREATE INDEX idx_transaction_request_id ON public.transaction USING btree (request_id);


--
-- TOC entry 4439 (class 2606 OID 17073)
-- Name: fds_log fk3q9x3pteu00k9dcbbx3d8vmlw; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.fds_log
    ADD CONSTRAINT fk3q9x3pteu00k9dcbbx3d8vmlw FOREIGN KEY (employee_id) REFERENCES public.employee(employee_id);


--
-- TOC entry 4436 (class 2606 OID 17083)
-- Name: request fk7684nk68s5p2oh2f009vq692o; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.request
    ADD CONSTRAINT fk7684nk68s5p2oh2f009vq692o FOREIGN KEY (employee_id) REFERENCES public.employee(employee_id);


--
-- TOC entry 4440 (class 2606 OID 16984)
-- Name: cron_job_runs fk_cron_runs_job; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.cron_job_runs
    ADD CONSTRAINT fk_cron_runs_job FOREIGN KEY (job_id) REFERENCES public.cron_jobs(id) ON DELETE CASCADE;


--
-- TOC entry 4433 (class 2606 OID 16974)
-- Name: department fk_dept_company; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.department
    ADD CONSTRAINT fk_dept_company FOREIGN KEY (company_id) REFERENCES public.company(company_id);


--
-- TOC entry 4446 (class 2606 OID 17615)
-- Name: settlement_result fk_settlement_result_job_run; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.settlement_result
    ADD CONSTRAINT fk_settlement_result_job_run FOREIGN KEY (job_run_id) REFERENCES public.cron_job_runs(id) ON DELETE CASCADE;


--
-- TOC entry 4447 (class 2606 OID 17610)
-- Name: settlement_result fk_settlement_result_tx; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.settlement_result
    ADD CONSTRAINT fk_settlement_result_tx FOREIGN KEY (transaction_id) REFERENCES public.transaction(transaction_id);


--
-- TOC entry 4437 (class 2606 OID 16979)
-- Name: transaction fk_trans_card; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.transaction
    ADD CONSTRAINT fk_trans_card FOREIGN KEY (card_id) REFERENCES public.card(card_id);


--
-- TOC entry 4434 (class 2606 OID 17068)
-- Name: employee fkbejtwvg9bxus2mffsm3swj3u9; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.employee
    ADD CONSTRAINT fkbejtwvg9bxus2mffsm3swj3u9 FOREIGN KEY (department_id) REFERENCES public.department(department_id);


--
-- TOC entry 4438 (class 2606 OID 17088)
-- Name: transaction fkbf2o2jo1mdnd99ghmk8lu6on8; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.transaction
    ADD CONSTRAINT fkbf2o2jo1mdnd99ghmk8lu6on8 FOREIGN KEY (request_id) REFERENCES public.request(request_id);


--
-- TOC entry 4435 (class 2606 OID 17063)
-- Name: card fkmi1i2pivjc4f2w160udmrgugd; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.card
    ADD CONSTRAINT fkmi1i2pivjc4f2w160udmrgugd FOREIGN KEY (department_id) REFERENCES public.department(department_id);


--
-- TOC entry 4445 (class 2606 OID 17052)
-- Name: batch_job_execution_context job_exec_ctx_fk; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_job_execution_context
    ADD CONSTRAINT job_exec_ctx_fk FOREIGN KEY (job_execution_id) REFERENCES public.batch_job_execution(job_execution_id);


--
-- TOC entry 4442 (class 2606 OID 17016)
-- Name: batch_job_execution_params job_exec_params_fk; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_job_execution_params
    ADD CONSTRAINT job_exec_params_fk FOREIGN KEY (job_execution_id) REFERENCES public.batch_job_execution(job_execution_id);


--
-- TOC entry 4443 (class 2606 OID 17028)
-- Name: batch_step_execution job_exec_step_fk; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_step_execution
    ADD CONSTRAINT job_exec_step_fk FOREIGN KEY (job_execution_id) REFERENCES public.batch_job_execution(job_execution_id);


--
-- TOC entry 4441 (class 2606 OID 17006)
-- Name: batch_job_execution job_inst_exec_fk; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_job_execution
    ADD CONSTRAINT job_inst_exec_fk FOREIGN KEY (job_instance_id) REFERENCES public.batch_job_instance(job_instance_id);


--
-- TOC entry 4444 (class 2606 OID 17040)
-- Name: batch_step_execution_context step_exec_ctx_fk; Type: FK CONSTRAINT; Schema: public; Owner: root
--

ALTER TABLE ONLY public.batch_step_execution_context
    ADD CONSTRAINT step_exec_ctx_fk FOREIGN KEY (step_execution_id) REFERENCES public.batch_step_execution(step_execution_id);


-- Completed on 2026-03-29 23:14:17 KST

--
-- PostgreSQL database dump complete
--

\unrestrict Fxj9avCJcrAkzAP63wzL9a9qmrlICK4Y1TqNY8eghR5yx68M4xTEdF0cMCdt5bG

