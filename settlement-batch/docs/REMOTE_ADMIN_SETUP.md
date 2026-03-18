# 원격 Admin 서버 정산 배치 트리거 설정 가이드

이 문서는 클러스터 외부에 있는 Admin EC2에서 Kubernetes 배치를 수동으로 트리거하기 위한 설정 방법을 안내합니다.

## 1. Kubernetes 권한 및 인증 설정 (Master Node)

먼저, Admin 서버가 배치를 조작할 수 있는 권한을 부여하고 인증 파일을 생성해야 합니다.

1. **RBAC 리소스 및 배치 기본 설정 배포**:
   ```bash
   # 로컬 또는 운영 환경에 맞는 오버레이를 배포합니다. (예: 로컬)
   kubectl apply -k infra/k8s/settlement-batch/overlays/local
   ```

2. **Kubeconfig 파일 생성**:
   제공된 헬퍼 스크립트를 사용하여 독립 실행형 인증 파일을 생성합니다.
   ```bash
   chmod +x infra/k8s/settlement-batch/base/generate-kubeconfig.sh
   bash infra/k8s/settlement-batch/base/generate-kubeconfig.sh
   ```
   실행 결과로 `admin.kubeconfig` 파일이 생성됩니다.

## 2. Admin EC2 서버 설정

1. **인증 파일 복사**:
   생성된 `admin.kubeconfig` 파일을 Admin EC2의 안전한 경로(예: `~/.kube/admin.kubeconfig`)로 복사합니다.

2. **보안 그룹(Security Group) 설정**:
   - Master Node의 보안 그룹에서 Admin EC2의 IP로부터의 **6443 (또는 443)** 포트 인바운드를 허용합니다.

## 3. Admin 애플리케이션(Java)에서 트리거 구현

Kubernetes Java Client를 사용하여 배치를 실행하는 예시 코드입니다.

### 의존성 추가 (build.gradle)
```gradle
implementation 'io.kubernetes:client-java:18.0.0'
```

### 트리거 로직 예시
```java
public void triggerManualSettlement(String targetDate) {
    // 1. Kubeconfig 로드
    String kubeConfigPath = "/path/to/admin.kubeconfig";
    ApiClient client = ClientBuilder.kubeconfig(KubeConfig.loadKubeConfig(new FileReader(kubeConfigPath))).build();
    Configuration.setDefaultApiClient(client);

    BatchV1Api api = new BatchV1Api();

    // 2. 기존 CronJob에서 템플릿 복사하여 Job 생성
    V1CronJob cronJob = api.readNamespacedCronJob("settlement-batch", "default", null);
    V1Job job = new V1Job()
        .metadata(new V1ObjectMeta().generateName("manual-settlement-"))
        .spec(cronJob.getSpec().getJobTemplate().getSpec());

    // 필요 시 JobParameter(TargetDate 등) 주입 로직 추가 가능
    
    api.createNamespacedJob("default", job, null, null, null, null);
}
```
## 4. 로컬 테스트 방법
상용 환경에 배포하기 전, 생성된 인증 파일을 사용하여 직접 명령어를 날려보세요. (프로젝트 루트 경로 기준)
```bash
kubectl --kubeconfig=infra/k8s/settlement-batch/base/admin.kubeconfig get jobs
```
정산 직원이 수동으로 누른 것과 동일한 효과를 냅니다.

## 5. Docker Hub 프라이빗 이미지 설정 (EC2/K8s)

만약 Docker Hub 레포지토리가 **Private**인 경우, 쿠버네티스 클러스터에서 이미지를 당겨오기 위해 인증 정보(Secret)가 필요합니다.

### 1단계: 인증 Secret 생성
마스터 노드에서 다음 명령어를 실행하여 도커 허브 계정 정보를 등록합니다.
```bash
kubectl create secret docker-registry dockerhub-secret \
  --docker-server=https://index.docker.io/v1/ \
  --docker-username=<DOCKER_HUB_USERNAME> \
  --docker-password=<DOCKER_HUB_PASSWORD_OR_TOKEN> \
  --docker-email=<YOUR_EMAIL>
```

### 2단계: `kustomization.yaml` 또는 `cronjob.yaml`에 추가
생성한 Secret을 사용하도록 설정을 추가해야 합니다. 

1. **`cronjob.yaml` (Base)** 에 추가할 경우:
   ```yaml
   spec:
     jobTemplate:
       spec:
         template:
           spec:
             imagePullSecrets:
               - name: dockerhub-secret
             # ...
   ```
2. **Kustomize**를 사용하는 경우 `infra/k8s/settlement-batch/overlays/prod/kustomization.yaml` 파일의 `patches` 섹션에 다음과 같이 추가합니다.

   ```yaml
   patches:
     - target:
         kind: CronJob
         name: settlement-batch
       patch: |-
         - op: add
           path: /spec/jobTemplate/spec/template/spec/imagePullSecrets
           value:
             - name: dockerhub-secret
   ```

> [!TIP]
> 보안을 위해 도커 허브 비밀번호 대신 **Access Token** 사용을 권장합니다. 토큰 역시 `--docker-password` 옵션에 그대로 입력하면 됩니다.
