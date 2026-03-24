# 02. AWS S3 인프라 설정 가이드

정산 배치 작업에서 생성된 ERP 전송 파일을 저장하기 위한 S3 버킷 시스템 구축 및 권한 설정 방법을 안내합니다.

---

## 1. S3 버킷 생성
- **버킷 이름**: `compay-erp-bucket-905081188162-ap-southeast-2-an` (전역 중복 시 접미사 추가)
- **리전**: `ap-northeast-2` (서울) 권장
- **설정**: 
  - `모든 퍼블릭 액세스 차단` (필수)
  - `기본 암호화`: `SSE-S3` 적용

## 2. IAM 권한 설정

### 2.1 배치 생성자 전용 (Writer)
배치 애플리케이션에 연결합니다. (`PutObject` 권한)
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": ["s3:PutObject", "s3:PutObjectAcl", "s3:ListBucket"],
            "Resource": [
                "arn:aws:s3:::<BUCKET_NAME>",
                "arn:aws:s3:::<BUCKET_NAME>/*"
            ]
        }
    ]
}
```

### 2.2 어드민 서버 전용 (Reader)
Admin 백엔드 서버에 연결합니다. (`GetObject` 권한)
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": ["s3:GetObject", "s3:ListBucket"],
            "Resource": [
                "arn:aws:s3:::<BUCKET_NAME>",
                "arn:aws:s3:::<BUCKET_NAME>/*"
            ]
        }
    ]
}
```

## 3. 버킷 내부 저장 구조
배치 작업은 자동으로 아래 계층 구조로 파일을 저장하여 관리 효율성을 높입니다.
```text
erp-trans/
└── {Year}/
    └── {Month}/
        ├── normal/      # 정상 정산 내역 CSV
        └── violation/   # 정책 위반 내역 CSV
```

## 4. 수명 주기 정책 (Lifecycle Rules)
비용 최적화를 위해 다음 보관 정책 설정을 권장합니다.
- **ArchiveOldErpFiles**:
  - 생성 90일 후: `S3 Standard-IA` 전환
  - 생성 365일 후: `S3 Glacier` 전환
  - 생성 5년 후: 최종 삭제 (회계 규정 준수)

## 5. 애플리케이션 연동
`application.yml` 또는 K8s Secret에 다음 정보를 업데이트하세요.
```yaml
aws:
  s3:
    bucket: <YOUR_BUCKET_NAME>
    region: ap-northeast-2
    access-key: ${AWS_ACCESS_KEY}
    secret-key: ${AWS_SECRET_KEY}
```
