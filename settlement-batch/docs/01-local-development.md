# 01. 로컬 개발 환경 구축 가이드

이 문서는 `settlement-batch` 모듈을 로컬 개발 환경에서 실행하고 테스트하기 위한 기초 설정을 다룹니다.

---

## 1. 사전 준비 사항
- **Java**: 17 버전 이상 필수
- **Docker**: DB(PostgreSQL) 및 S3Mock 실행용
- **IDE**: IntelliJ IDEA (권장)

## 2. 로컬 인프라 설정 (Docker)

정산 배치는 PostgreSQL 데이터베이스를 기반으로 작동합니다. `settlement-batch` 디렉토리에 있는 `docker-compose-local.yml`을 사용하여 인프라를 실행하세요.

```bash
# settlement-batch 폴더에서 실행
docker-compose -f docker-compose-local.yml up -d
```

### 실행되는 서비스 정보
- **PostgreSQL**: `localhost:5432` (ID: `postgres`, PW: `postgres`, DB: `compay`)
- **LocalStack**: S3Mock용 (실제 AWS 환경 구성 전 호출 에러 방지용)

## 3. 환경 변수 설정

애플리케이션 실행을 위해 다음 변수들이 설정되어야 합니다. `.env` 파일을 만들거나 IDE의 Run Configuration에 추가하세요.

| 변수명 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `DB_HOST` | `localhost` | 데이터베이스 호스트 |
| `DB_PORT` | `5432` | 데이터베이스 포트 |
| `DB_NAME` | `compay` | 데이터베이스 이름 |
| `DB_USER` | `postgres` | DB 계정명 |
| `DB_PASSWORD` | `postgres` | DB 비밀번호 |
| `S3_BUCKET` | `compay-erp-bucket` | S3 버킷 명 |
| `AWS_REGION` | `ap-northeast-2` | AWS 리전 |
| `AWS_ACCESS_KEY` | `test` | Access Key (LocalStack 사용 시 `test`) |
| `AWS_SECRET_KEY` | `test` | Secret Key (LocalStack 사용 시 `test`) |

## 4. 배치 실행 및 테스트

### 4.1 전체 테스트 실행 (JUnit)
```bash
./gradlew clean test
```

### 4.2 배치 작업 직접 기동
Spring Batch 작업을 로컬에서 수동으로 실행할 때는 `targetDate` 파라미터를 넘겨주어야 합니다.
```bash
# 2026-03-10 날짜의 정산 건을 처리
./gradlew bootRun --args='targetDate=2026-03-10 time=12345'
```
> [!IMPORTANT]
> `targetDate`가 없으면 `LocalDate.now()`를 기준으로 데이터를 조회합니다. 테스트 데이터를 특정 날짜에 넣었다면 해당 날짜를 명시하세요.

## 5. 정산 데이터 준비 (DB)
배치 작업은 `Transaction` 테이블에서 `status='CONFIRMED'` 인 데이터를 읽어옵니다. 
테스트를 위해 최소한 `department`, `employee`, `card`, `request`, `transaction` 테이블에 상위 데이터가 존재해야 합니다.

## 6. 결과 확인
1. **DB**: `transaction` 테이블의 `status`가 `SETTLED` 혹은 `SETTLED_VIOLATION`으로 변경되었는지 확인.
2. **S3**: LocalStack의 `erp-trans/` 경로에 CSV 가 생성되었는지 확인.
3. **Log**: `fds_log` 테이블에 정책 위반 사유가 기록되었는지 확인.

---

## 7. (추가) 실제 RDS 연동 테스트
로컬 DB 대신 테스트용 RDS에 연결하고 싶다면 `rds` 프로필을 사용하세요.
```bash
# RDS 접속 정보 설정 후 실행
./gradlew bootRun --args='--spring.profiles.active=rds'
```
> [!CAUTION]
> RDS 사용 시 실제 데이터를 수정하므로 반드시 테스트용 데이터베이스인지 확인하세요.
