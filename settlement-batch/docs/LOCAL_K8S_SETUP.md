# 로컬 Kubernetes 환경 구축 및 테스트 가이드

이 문서는 로컬 개발 환경(Windows)에서 Kubernetes 클러스터를 구축하고 `settlement-batch` 관련 리소스를 테스트하는 방법을 설명합니다.

## 1. 클러스터 구축 방법

### 방법 1: Docker Desktop (권장)
가장 설정이 간편하며 UI를 통해 상태를 확인할 수 있습니다.
1. Docker Desktop 설정(Settings) -> **Kubernetes** 메뉴 이동.
2. **Enable Kubernetes** 체크 후 **Apply & Restart** 클릭.
3. 설치 완료 후 터미널에서 확인:
   ```bash
   kubectl config use-context docker-desktop
   kubectl get nodes
   ```

### 방법 2: Kind (Kubernetes in Docker)
Docker Desktop의 K8s가 무거운 경우 대안으로 사용합니다.
1. [Kind](https://kind.sigs.k8s.io/) 설치 확인.
2. 클러스터 생성:
   ```bash
   kind create cluster --name compay-test
   ```
3. 설치 완료 후 터미널에서 확인:
   ```bash
   kubectl cluster-info --context kind-compay-test
   ```

## 2. 권한 및 인증 테스트

클러스터가 준비되면 다음 단계에 따라 설정을 적용하고 테스트합니다. 이 프로젝트는 **Kustomize**를 사용하여 로컬과 운영 환경의 설정을 분리하여 관리합니다.

### 2.1 RBAC 및 기본 리소스 적용 (Local Overlay)
로컬 환경에 최적화된 설정(이미지 태그, Pull Policy 등)을 한 번에 배포합니다.
```bash
# Kustomize를 이용한 배포 (-k 옵션)
kubectl apply -k infra/k8s/settlement-batch/overlays/local
```

### 2.2 환경 변수 동기화 (.env.local -> Secret)
로컬에 있는 `.env.local` 파일을 쿠버네티스 Secret으로 변환하여 배치가 설정을 읽을 수 있게 합니다.
```bash
# 기존 시크릿이 있다면 삭제 후 재생성
kubectl delete secret settlement-batch-env --ignore-not-found
kubectl create secret generic settlement-batch-env --from-env-file=settlement-batch/.env.local
```

### 2.3 RBAC 적용
Admin 서버가 Job을 생성할 수 있는 권한을 클러스터에 배포합니다.
```bash
kubectl apply -f infra/k8s/settlement-batch/base/admin-rbac.yaml
```

### 2.4 인증 파일(Kubeconfig) 생성
```bash
# Git Bash 등 bash 환경에서 실행
chmod +x infra/k8s/settlement-batch/base/generate-kubeconfig.sh
bash infra/k8s/settlement-batch/base/generate-kubeconfig.sh
```
실행 후 `admin.kubeconfig` 파일이 생성됩니다.

### 2.5 인증 파일 검증
생성된 `admin.kubeconfig`를 사용하여 권한이 정상적으로 작동하는지 확인합니다. (프로젝트 루트 기준)
```bash
kubectl --kubeconfig=infra/k8s/settlement-batch/base/admin.kubeconfig get jobs
```
에러 없이 결과가 출력되면(혹은 No resources found) 성공입니다.

## 3. 트러블슈팅

### "error: current-context is not set"
`kubectl`이 어떤 클러스터를 바라볼지 정해지지 않은 상태입니다. 다음 명령어로 컨텍스트를 지정하세요.
```bash
# Docker Desktop 사용 시
kubectl config use-context docker-desktop

# 컨텍스트 목록 확인
kubectl config get-contexts
```

### "ServiceAccount/Secret not found"
RBAC 설정(`admin-rbac.yaml`)이 먼저 적용되었는지 확인하세요.
