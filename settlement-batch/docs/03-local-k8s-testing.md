# 03. 로컬 K8s 구축 및 테스트 가이드

이 문서는 로컬 개발 환경(Windows)에서 Kubernetes 클러스터를 구축하고 `settlement-batch` 배치를 수동으로 검증하는 방법을 다룹니다.

---

## 1. 클러스터 환경 구축

### 방법 1: Docker Desktop (가장 권장)
1. Docker Desktop 설정 -> **Kubernetes**에서 **Enable Kubernetes** 체크.
2. 터미널 확인: `kubectl config use-context docker-desktop`

### 방법 2: Kind
Docker Desktop이 무거울 경우 대안으로 사용합니다. `kind create cluster --name compay-test` 실행.

## 2. 배포 및 환경 설정

쿠버네티스 리소스를 배포하기 전, 로컬 개발용 `.env.local` 파일의 내용을 Secret으로 등록해야 합니다.

```bash
# 1. 환경 변수 동기화 (Secret 생성)
kubectl delete secret settlement-batch-env --ignore-not-found
kubectl create secret generic settlement-batch-env --from-env-file=settlement-batch/.env.local

# 2. 로컬 오버레이 적용 (Kustomize)
# 로컬에 최적화된 리소스 설정이 적용됩니다.
kubectl apply -k infra/k8s/settlement-batch/overlays/local

# 3. RBAC 적용 (Job 생성 권한)
kubectl apply -f infra/k8s/settlement-batch/base/admin-rbac.yaml
```

## 3. 로컬 이미지 빌드

K8s 오버레이(`local`) 설정이 `imagePullPolicy: Never`를 사용하므로, 수정된 코드를 반영하려면 반드시 **로컬 빌드**가 필요합니다.

```bash
# 1. JAR 빌드
./gradlew bootJar -x test

# 2. Docker 이미지 빌드 (태그를 local로 지정)
docker build -t settlement-batch:local .
```

## 4. 수동 배치 실행 (Job Trigger)

스케줄과 상관없이 로직을 즉시 검증하려면 Job을 수동으로 생성합니다.

```bash
# 4.1 기본 실행 (오늘 날짜)
kubectl create job --from=cronjob/settlement-batch manual-test-job

# 4.2 특정 날짜 파라미터로 실행 (targetDate 지정)
# 주의: 한 번 성공한 파라미터(targetDate, time) 조합은 다시 실행할 수 없습니다. 
# 재실행 시에는 time 값을 변경해야 합니다.

### Bash / Linux / macOS
```bash
kubectl create job manual-test-run --from=cronjob/settlement-batch --dry-run=client -o yaml |
  kubectl patch -f - --local --patch "{\"spec\":{\"template\":{\"spec\":{\"containers\":[{\"name\":\"settlement-batch\",\"args\":[\"targetDate=2026-03-10\",\"time=$(date +%s)\"]}]}}}}" -o yaml | 
  kubectl apply -f -
```

### PowerShell (Windows)
```powershell
$config = "c:\Users\SSAFY\GitHub\S14P21B108\infra\k8s\settlement-batch\master-ec2\ec2-ks.yaml"
$unixTime = [int](Get-Date -UFormat %s)

# JSON 내부의 쌍따옴표를 백틱(`)으로 이스케이프함
$patchJson = "{\`"spec\`":{\`"template\`":{\`"spec\`":{\`"containers\`":[{\`"name\`":\`"settlement-batch\`",\`"args\`":[\`"targetDate=2026-03-10\`",\`"time=$unixTime\`"]}]}}}}"

kubectl --kubeconfig=$config create job manual-test-run --from=cronjob/settlement-batch --dry-run=client -o yaml | `
kubectl --kubeconfig=$config patch -f - --local --patch $patchJson -o yaml | `
kubectl --kubeconfig=$config apply -f -
```

## 5. 결과 및 로그 확인
```bash
# 실시간 로그 확인
kubectl logs -f job/manual-test-run

# 실행 중인 Job 상태 확인
kubectl get jobs
```

---

## 💡 팁: RBAC 검증 (admin.kubeconfig)
생성된 `generate-kubeconfig.sh`를 사용해 `admin.kubeconfig`를 만든 후, 다음 명령어로 권한을 테스트할 수 있습니다.
```bash
kubectl --kubeconfig=infra/k8s/settlement-batch/base/admin.kubeconfig get jobs
```
