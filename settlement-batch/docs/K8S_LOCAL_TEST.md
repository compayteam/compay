# Kubernetes 로컬 환경 정산 배치 테스트 가이드

이 문서는 로컬 환경(Docker Desktop 등)에서 `settlement-batch`를 빌드하고 Kustomize를 통해 배포하여 수동으로 테스트하는 방법을 설명합니다.

## 1. 이미지 빌드 (Local용)

로컬 클러스터에서 사용할 이미지를 빌드합니다. 태그를 `local`로 지정해야 오버레이 설정과 일치합니다.

```bash
# settlement-batch 폴더 내에서 실행
docker build -t settlement-batch:local .
```

## 2. 필수 리소스 설정 (Secret & DB)

배치 실행에 필요한 환경 변수를 `.env.local` 파일로부터 생성합니다.

```bash
# 프로젝트 루트에서 실행
# 기존 시크릿이 있다면 삭제 후 재생성
kubectl delete secret settlement-batch-env --ignore-not-found
kubectl create secret generic settlement-batch-env --from-env-file=settlement-batch/.env.local
```

## 3. 배포 (Kustomize Local Overlay)

로컬 환경에 최적화된 설정을 적용하여 배포합니다. 이 설정에는 `nodeSelector` 제거 및 리소스 하향 조정이 포함되어 있습니다.

```bash
# 프로젝트 루트에서 실행 (C:\Users\SSAFY\GitHub\S14P21B108)
kubectl apply -k infra/k8s/settlement-batch/overlays/local
```

## 4. 수동 트리거 및 테스트

스케줄(새벽 2시)에 상관없이 로직을 즉시 검증합니다.

### 4.1 기존 리소스 정리 (재실행 시)
```bash
kubectl delete job settlement-test-final --ignore-not-found
```

### 4.2 수동 Job 생성 (기본값)
```bash
# CronJob의 설정을 그대로 사용하여 실행 (기본적으로 오늘 날짜 기준)
kubectl create job --from=cronjob/settlement-batch manual-test-job
```

### 4.3 특정 날짜로 실행 (Custom Parameters)
정산 대상 날짜(`targetDate`)를 지정하여 테스트하고 싶을 때 사용합니다. 아래 명령어를 통해 Job 설정을 실시간으로 패치하여 실행할 수 있습니다.

```bash
# targetDate=2026-03-10 로 정산 실행
kubectl create job settlement-test-final --from=cronjob/settlement-batch --dry-run=client -o yaml | \
  kubectl patch -f - --local --patch '{"spec":{"template":{"spec":{"containers":[{"name":"settlement-batch","args":["targetDate=2026-03-10","time=99999"]}]}}}}' -o yaml | \
  kubectl apply -f -
```

> [!TIP]
> `time=99999`와 같은 임의의 파라미터를 함께 전달하면 Spring Batch가 중복 실행으로 판단하지 않고 즉시 새롭게 작업을 시작합니다.

### 4.4 로그 및 상태 확인
```bash
# 상태 확인
kubectl get jobs

# 로그 확인 (실시간 피드)
kubectl logs -f job/settlement-test-final

# 로그 파일로 저장
kubectl logs job/settlement-test-final > logs.txt
```

## 5. 코드 수정 후 재배포 절차

> [!IMPORTANT]
> 소스 코드를 수정한 경우, **반드시 아래 순서대로 재빌드 후 재실행**해야 합니다.
> K8s는 `imagePullPolicy: Never` 설정으로 로컬 캐시 이미지를 사용하기 때문에, 이미지를 새로 빌드하지 않으면 수정 내용이 반영되지 않습니다.

```bash
# 1. JAR 빌드 (settlement-batch 폴더 내에서 실행)
./gradlew bootJar -x test

# 2. Docker 이미지 재빌드 (settlement-batch 폴더 내에서 실행)
docker build -t settlement-batch:local .

# 3. 기존 Job 삭제 (프로젝트 루트에서 실행)
kubectl delete job settlement-test-final --ignore-not-found

# 4. 새 이미지로 Job 재실행
kubectl create job settlement-test-final --from=cronjob/settlement-batch --dry-run=client -o yaml | \
  kubectl patch -f - --local --patch '{"spec":{"template":{"spec":{"containers":[{"name":"settlement-batch","args":["targetDate=2026-03-10","time=99999"]}]}}}}' -o yaml | \
  kubectl apply -f -

# 5. 로그 확인
kubectl logs -f job/settlement-test-final
```

## 6. 리소스 정리 (로컬 가비지 제거)
```bash
kubectl delete cronjob settlement-batch
kubectl delete job settlement-test-final
```
