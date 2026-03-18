# Kubernetes 로컬 환경 정산 배치 테스트 가이드

이 문서는 로컬 환경(Docker Desktop, Minikube, Kind 등)에서 `settlement-batch` CronJob을 배포하고 테스트하는 방법을 설명합니다.

## 1. 사전 준비
- **Kubernetes 클러스터**: Docker Desktop(K8s 활성화), Minikube, 혹은 Kind 가 설치되어 있어야 합니다.
- **kubectl**: 클러스터 제어 도구

# 이미지 빌드 및 공유 (Docker Hub)

다른 팀원이나 운영 환경과 이미지를 공유하려면 Docker Hub를 사용합니다.

```bash
# 1. 이미지 빌드
docker build -t <DOCKER_HUB_USERNAME>/settlement-batch:latest .

# 2. Docker Hub 로그인
docker login

# 3. 이미지 푸시
docker push <DOCKER_HUB_USERNAME>/settlement-batch:latest
```

## 3. 클러스터에 이미지 로드 (로컬 테스트 시)
로컬 클러스터에 푸시 없이 직접 로드하여 테스트하고 싶을 때 사용합니다.

## 3. 필수 리소스 설정 (Secret & DB)

`cronjob.yaml`이 참조하는 Secret과 DB 연결 정보를 설정해야 합니다.

### 3.1 DB 설정 (PostgreSQL)
배치가 K8s 내부에서 실행되므로, `postgres-service`라는 이름의 Service가 필요합니다. 만약 로컬 Docker로 띄운 DB를 사용하고 싶다면, 아래와 같이 ExternalName 서비스를 생성하거나 `cronjob.yaml`의 `DB_HOST`를 수정하세요.

```yaml
# 예시: 로컬 호스트 DB를 가리키는 서비스 (Docker Desktop 기준)
apiVersion: v1
kind: Service
metadata:
  name: postgres-service
spec:
  type: ExternalName
  externalName: host.docker.internal
```

### 3.2 Secret 생성
```bash
# DB 계정 정보
kubectl create secret generic db-secret \
  --from-literal=username=postgres \
  --from-literal=password=postgres

# AWS 계정 정보 (Dummy 혹은 개인키)
kubectl create secret generic aws-secret \
  --from-literal=access-key=test \
  --from-literal=secret-key=test
```

## 4. `cronjob.yaml` 로컬용 수정
로컬 환경에서는 `nodeSelector`나 특정 레지스트리 설정이 맞지 않을 수 있습니다. 테스트를 위해 다음 부분을 수정하세요:

1. **image**: 빌드한 태그로 수정 (`settlement-batch:local`)
2. **nodeSelector**: 로컬 환경에 맞지 않으면 삭제 혹은 주석 처리
3. **imagePullPolicy**: `Never` 혹은 `IfNotPresent`로 설정

## 5. 배포 및 테스트 실행

### 5.1 배포
```bash
kubectl apply -f cronjob.yaml
```

### 5.2 즉시 실행 (Manual Trigger)
스케줄(새벽 2시)까지 기다리지 않고 즉시 로직을 검증하려면 아래 명령어를 사용합니다.

```bash
# CronJob으로부터 일시적인 Job 생성
kubectl create job --from=cronjob/settlement-batch manual-test-job
```

### 5.3 로그 확인
```bash
# 실행된 Pod 찾기
kubectl get pods

# 로그 출력
kubectl logs -f <POD_NAME>
```

## 6. 리소스 정리
```bash
kubectl delete cronjob settlement-batch
kubectl delete job manual-test-job
```
