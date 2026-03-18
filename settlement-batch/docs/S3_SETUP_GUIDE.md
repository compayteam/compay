# AWS S3 버킷 (`compay-erp-bucket`) 설정 가이드

이 문서는 정산 배치 작업에서 생성된 ERP 전송 파일을 저장하기 위한 S3 버킷 및 권한 설정 방법을 안내합니다.

## 1. 버킷 생성 (AWS Console/CLI)

- **버킷 이름**: `compay-erp-bucket-905081188162-ap-southeast-2-an` (전역 중복 시 서비스명 등을 접미사로 추가 권장)
- **리전**: `ap-northeast-2` (서울)
- **객체 소유권**: `모든 퍼블릭 액세스 차단` (필수)
- **기본 암호화**: `SSE-S3` (Amazon S3 관리형 키를 사용한 서버 측 암호화)

## 2. 권한(IAM) 설정 가이드

정산 시스템은 **파일 생성자(Batch)**와 **파일 소비자(Admin)** 두 가지 역할로 나뉩니다. 환경(로컬 vs 클라우드)에 따라 적절한 인증 방식을 선택하세요.

### 2.1 로컬 개발용 (IAM User)
개인 PC에서 로컬 Docker나 IDE를 통해 개발할 때 필요한 설정입니다.

- **`compay-batch-user`**: 배치 로직 개발용 (S3 업로드 권한 필요)
- **`compay-admin-user`**: 어드민 기능 개발용 (S3 조회 권한 필요)

> [!TIP]
> 로컬에서는 편의상 하나의 User에 아래 [연결할 정책 JSON]을 모두 부여하여 사용해도 무방합니다.

### 2.2 운영/EKS 환경용 (IAM Role) - 권장
EC2 인스턴스나 Kubernetes Pod에 신분증(Role)을 직접 부여하는 방식입니다. **액세스 키 관리가 필요 없어 가장 안전합니다.**

1.  **배치용 역할 (`compay-batch-role`)**: 배치가 실행되는 EC2 또는 Pod(IRSA)에 연결. (`PutObject` 권한)
2.  **어드민용 역할 (`compay-admin-role`)**: Admin 서버가 실행되는 EC2에 연결. (`GetObject` 권한)

---

### 2.3 연결할 정책 JSON

각 역할에 맞는 최소 권한을 부여하세요.

#### A. 배치 생성자 전용 (Writer Policy)
CompayBatchS3WriterPolicy
배치 애플리케이션에 연결합니다.
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": ["s3:PutObject", "s3:PutObjectAcl", "s3:ListBucket"],
            "Resource": [
                "arn:aws:s3:::compay-erp-bucket-905081188162-ap-southeast-2-an",
				"arn:aws:s3:::compay-erp-bucket-905081188162-ap-southeast-2-an/*"
                ]
        }
    ]
}
```

#### B. 어드민 서버 전용 (Reader Policy)
CompayAdminS3ReaderPolicy
어드민 백엔드 서버에 연결합니다.
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": ["s3:GetObject", "s3:ListBucket"],
            "Resource": [
                "arn:aws:s3:::compay-erp-bucket-905081188162-ap-southeast-2-an",
				"arn:aws:s3:::compay-erp-bucket-905081188162-ap-southeast-2-an/*"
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
