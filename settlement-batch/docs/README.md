# 📚 Settlement Batch Documentation

이 문서는 `settlement-batch` 시스템의 로컬 개발 환경 구축부터 클라우드 배포 및 운영까지의 전 과정을 안내하는 가이드 맵입니다. 처음 개발 환경을 구성하는 분들은 아래 순서대로 따라해 주세요.

---

## 🚀 가이드 순서

| 순서 | 가이드명 | 주요 내용 |
| :-- | :--- | :--- |
| 1️⃣ | [01. 로컬 개발 환경 구축](./01-local-development.md) | Java, DB(PostgreSQL), Gradle 실행 방법 |
| 2️⃣ | [02. AWS S3 인프라 설정](./02-s3-infrastructure.md) | ERP 전송용 S3 버킷 및 IAM 권한 설정 |
| 3️⃣ | [03. 로컬 K8s 테스트 가이드](./03-local-k8s-testing.md) | Docker Desktop K8s 설정 및 배치 Job 수동 검증 |
| 4️⃣ | [04. EC2 K3s 클러스터 구축](./04-ec2-k3s-cluster-setup.md) | 상용 환경(EC2) K3s 설치 및 마스터-워커 연결 |
| 5️⃣ | [05. 원격 Admin 서버 연동](./05-remote-admin-integration.md) | Admin 서버에서 배치를 트리거하기 위한 Java Client 설정 |
| 🆘 | [99. 트러블슈팅 가이드](./99-troubleshooting.md) | DNS 오류, TLS 인증서, 이미지 Pull 에러 해결법 |

---

## 🛠️ 주요 기술 스택
- **Language**: Java 17 (Spring Boot 3.2.x, Spring Batch 5.x)
- **Infrastructure**: AWS (EC2, S3, RDS)
- **Orchestration**: K3s (Lightweight Kubernetes)
- **CI/CD**: Docker Hub, Kustomize
