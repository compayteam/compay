# 05. 원격 Admin 서버 연동 가이드

이 문서는 클러스터 외부에 있는 Admin 서버에서 Kubernetes 배치를 수동으로 트리거하기 위한 Java Client 설정 방법을 다룹니다.

---

## 1. 인증 파일(Kubeconfig) 준비

Admin 서버가 클러스터에 접속할 수 있도록 제한된 권한의 전용 인증 파일을 생성해야 합니다.

1. **RBAC 리소스 배포**: `kubectl apply -f infra/k8s/settlement-batch/base/admin-rbac.yaml`
2. **인증 파일 생성**:
   ```bash
   chmod +x infra/k8s/settlement-batch/base/generate-kubeconfig.sh
   bash infra/k8s/settlement-batch/base/generate-kubeconfig.sh
   ```
3. **복사**: 생성된 `admin.kubeconfig`를 Admin EC2의 안전한 경로(`~/.kube/`)로 전달합니다.

## 2. Admin 서버 보안 그룹 설정
- **기존 K3s 마스터 노드**의 보안 그룹에서 **Admin EC2의 IP**로부터 오는 `6443` 포트 인바운드를 허용해야 합니다.

## 3. Java 애플리케이션 구현

### 3.1 의존성 추가 (build.gradle)
```gradle
implementation 'io.kubernetes:client-java:18.0.0'
```

### 3.2 수동 트리거 코드 예시
```java
public void triggerManualSettlement(String targetDate) {
    // 1. Kubeconfig 기반 API 클라이언트 초기화
    String kubeConfigPath = "/home/ubuntu/.kube/admin.kubeconfig";
    ApiClient client = ClientBuilder.kubeconfig(KubeConfig.loadKubeConfig(new FileReader(kubeConfigPath))).build();
    Configuration.setDefaultApiClient(client);

    BatchV1Api api = new BatchV1Api();

    // 2. 기존 CronJob 템플릿을 복사하여 Job 객체 구성
    V1CronJob cronJob = api.readNamespacedCronJob("settlement-batch", "default", null);
    V1Job job = new V1Job()
        .metadata(new V1ObjectMeta().generateName("manual-settlement-" + targetDate + "-"))
        .spec(cronJob.getSpec().getJobTemplate().getSpec());

    // 3. Job 실행
    api.createNamespacedJob("default", job, null, null, null, null);
}
```

## 4. 프라이빗 이미지 설정 (Optional)
도커 허브의 프라이빗 저장소를 사용하는 경우, `imagePullSecrets`를 워크로드에 적용해야 합니다. (자세한 작업 내용은 `04. EC2 K3s 구축 가이드` 5번 항목 참고)
```yaml
spec:
  template:
    spec:
      imagePullSecrets:
        - name: regcred
```
