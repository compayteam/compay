# AWS S3 버킷 (`compay-erp-bucket`) 설정 가이드

이 문서는 정산 배치 작업에서 생성된 ERP 전송 파일을 저장하기 위한 S3 버킷 및 권한 설정 방법을 안내합니다.

## 1. 버킷 생성 (AWS Console/CLI)

- **버킷 이름**: `compay-erp-bucket` (전역 중복 시 서비스명 등을 접미사로 추가 권장)
- **리전**: `ap-northeast-2` (서울)
- **객체 소유권**: `모든 퍼블릭 액세스 차단` (필수)
- **기본 암호화**: `SSE-S3` (Amazon S3 관리형 키를 사용한 서버 측 암호화)

## 2. IAM 사용자 및 정책 설정

배치 애플리케이션이 S3에 파일을 업로드하기 위해 필요한 최소한의 권한을 부여합니다.

### 2.1 로컬 개발용: IAM 사용자 및 액세스 키
로컬 개발 환경에서는 애플리케이션이 AWS 계정에 직접 접근해야 하므로 액세스 키가 필요합니다.

1. **IAM 사용자 생성**: `compay-batch-local`
2. **권한 설정**: 아래 [연결할 정책 JSON]을 사용하여 직접 정책 연결.
3. **액세스 유형**: `로컬 코드(Local code)` 선택. 
   - *참고: 여기서 무엇을 선택하든 발급되는 Key의 성능은 동일합니다. AWS가 설정 가이드를 다르게 보여줄 뿐입니다.*
4. **결과**: `Access Key`와 `Secret Key`를 발급받아 환경 변수로 사용.

### 2.2 EC2/운영 환경용 (권장): IAM 역할 (Instance Profile)
EC2 내부에서 실행될 때는 액세스 키를 코드나 설정 파일에 심는 것보다 **IAM 역할(Role)**을 사용하는 것이 훨씬 안전합니다.

1. **IAM 역할 생성**: `compay-batch-role` 생성 (신뢰할 수 있는 엔터티: AWS 서비스 - EC2)
2. **권한 설정**: 아래 [연결할 정책 JSON] 연결.
3. **EC2 연결**: AWS 콘솔에서 배치가 실행될 EC2 인스턴스 선택 -> 작업 -> 보안 -> 지원되는 IAM 역할 수정 -> `compay-batch-role` 선택.
   - *이 방식을 쓰면 애플리케이션에서 별도의 Access Key 설정 없이도 S3에 접근 가능합니다.*

### 2.3 연결할 정책 JSON (`CompayS3UploadPolicy`)
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:PutObject",
                "s3:PutObjectAcl",
                "s3:ListBucket"
            ],
            "Resource": [
                "arn:aws:s3:::compay-erp-bucket",
                "arn:aws:s3:::compay-erp-bucket/*"
            ]
        }
    ]
}
```

## 3. 버킷 내부 구조 (데이터 거버넌스)

배치 작업은 자동으로 아래와 같은 계층 구조로 파일을 저장합니다.

```text
compay-erp-bucket/
└── erp-trans/
    └── 2026/          # 연도 (Year)
        └── 03/        # 월 (Month)
            ├── normal/      # 정상 정산 내역 건
            │   └── erp_normal_2026-03-17.csv
            └── violation/   # 정책 위반 정산 내역 건
                └── erp_violation_2026-03-17.csv
```

## 4. 수명 주기 정책 (Lifecycle Rules)

ERP 전송 파일은 시간이 흐름에 따라 참조 빈도가 낮아지므로 비용 최적화를 위해 다음 설정을 권장합니다.

- **규칙 이름**: `ArchiveOldErpFiles`
- **대상**: `erp-trans/` 접두사(Prefix) 아래의 모든 객체
- **동작**:
    - **생성 후 90일**: `S3 Standard-IA` (자주 사용하지 않는 데이터)로 전환
    - **생성 후 365일**: `S3 Glacier Flexible Retrieval` (장기 보관)로 전환
    - **생성 후 5년**: 완전 삭제 (선택 사항, 회계 규정에 따라 설정)

## 5. 애플리케이션 연동

설정이 완료되면 `settlement-batch/src/main/resources/application.yml` 혹은 K8s Secret에 액세스 정보를 업데이트하세요.

```yaml
aws:
  s3:
    bucket: compay-erp-bucket
    region: ap-northeast-2
    access-key: ${AWS_ACCESS_KEY}
    secret-key: ${AWS_SECRET_KEY}
```
