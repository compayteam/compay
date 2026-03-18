# Settlement Batch 로직 로컬 실행 및 테스트 가이드

이 문서는 `settlement-batch` 모듈을 로컬 개발 환경에서 실행하고 테스트하기 위한 방법을 정리합니다.

## 1. 사전 준비 사항
- **Java**: 17 버전 이상
- **Docker**: DB(PostgreSQL) 및 S3(선택 사항) 실행용
- **IDE**: IntelliJ IDEA (권장)

## 2. 로컬 인프라 설정 (Docker)

로컬에서 배치를 실행하려면 PostgreSQL 데이터베이스가 필요합니다. `settlement-batch` 디렉토리에 있는 `docker-compose-local.yml`을 사용하여 필요한 인프라를 실행하세요.

```bash
# 기본 실행
docker-compose -f docker-compose-local.yml up -d

# (선택) 환경 변수 파일(.env)을 명시하여 실행
docker-compose --env-file .env -f docker-compose-local.yml up -d

# (선택) 특정 환경 변수를 직접 주입하여 실행
POSTGRES_PASSWORD=custom_pw docker-compose -f docker-compose-local.yml up -d
```

이 커맨드는 다음 서비스를 실행합니다:
- **PostgreSQL**: `localhost:5432` (ID: `postgres`, PW: `postgres`, DB: `compay`)
- **LocalStack**: S3Mock용 (선택 사항, 호출 시 에러 방지용)

## 3. 환경 변수 설정

로컬 실행을 위해 다음과 같은 환경 변수가 필요합니다. IDE의 Run Configuration, 터미널(`export` 혹은 `set`), 또는 `.env` 파일을 활용해 설정하세요.

### 3.1 터미널에서 설정 (Linux/macOS)
```bash
export DB_HOST=localhost
export DB_PORT=5432
# ... 기타 변수 설정 후 애플리케이션 실행
```

### 3.2 터미널에서 설정 (Windows CMD)
```cmd
set DB_HOST=localhost
set DB_PORT=5432
```

### 3.3 환경 변수 목록 (기본값)
| `DB_HOST` | `localhost` | 데이터베이스 호스트 |
| `DB_PORT` | `5432` | 데이터베이스 포트 |
| `DB_NAME` | `compay` | 데이터베이스 이름 |
| `DB_USER` | `postgres` | DB 계정명 |
| `DB_PASSWORD` | `postgres` | DB 비밀번호 |
| `S3_BUCKET` | `compay-erp-bucket` | S3 버킷 명 |
| `AWS_REGION` | `ap-northeast-2` | AWS 리전 |
| `AWS_ACCESS_KEY` | `test` | AWS Access Key (LocalStack 사용 시 `test`) |
| `AWS_SECRET_KEY` | `test` | AWS Secret Key (LocalStack 사용 시 `test`) |

## 4. 배치 실행 및 테스트

### 4.1 전체 테스트 실행
모든 단위/통합 테스트를 실행하여 로직을 검증합니다.
```bash
./gradlew clean test
```

### 4.2 배치 작업 직접 기동
Spring Batch 작업을 로컬에서 강제로 기동하려면 `jobParameters`에 오늘 날짜(`targetDate`)를 포함하여 실행해야 합니다.

```bash
# Gradle을 통한 실행
./gradlew bootRun --args='targetDate=2026-03-10 time=12345'
```

> [!IMPORTANT]
> `targetDate` 파라미터가 없으면 기본적으로 `LocalDate.now()`를 기준으로 데이터를 조회합니다. 테스트 데이터를 특정 날짜에 넣었다면 해당 날짜를 파라미터로 넘겨주세요.

## 5. 데이터 준비 (필수)

배치 작업은 `Transaction` 테이블에서 `status='CONFIRMED'` 인 데이터를 읽어옵니다. 테스트를 위해 최소한 다음 상위 데이터들이 DB에 존재해야 합니다:
1. `department` (부서)
2. `employee` (사원)
3. `card` (법인카드)
4. `request` (사전 승인 요청)
5. `transaction` (결제 내역 - **상태가 CONFIRMED여야 함**)

## 6. 결과 확인
1. **DB**: `transaction` 테이블의 `status`가 `SETTLED` 혹은 `SETTLED_VIOLATION`으로 변경되었는지 확인합니다.
2. **S3**: LocalStack 혹은 실제 S3의 `erp-trans/` 경로에 CSV 파일이 생성되었는지 확인합니다.
3. **Log**: `fds_log` 테이블에 정책 위반 사유가 기록되었는지 확인합니다.

---

## 7. RDS로 테스트하기 (테스트 DB)

로컬 DB 대신 실제 RDS(테스트용)에 연결하여 배치를 실행하고 싶다면 `rds` 프로필을 사용하세요.

### 7.1 환경 변수 설정
다음 환경 변수들을 RDS 접속 정보에 맞게 설정해야 합니다.

- `RDS_HOST`: RDS 엔드포인트
- `RDS_USER`: DB 계정
- `RDS_PASSWORD`: DB 비밀번호
- `RDS_DB`: DB 이름 (`compay`)

### 7.2 실행 명령어
```bash
# Gradle을 통한 RDS 프로필 실행
./gradlew bootRun --args='--spring.profiles.active=rds'
```

> [!CAUTION]
> RDS를 사용할 때는 실제 데이터를 건드릴 수 있으므로 반드시 테스트용 데이터베이스인지 확인 후 실행하세요.
