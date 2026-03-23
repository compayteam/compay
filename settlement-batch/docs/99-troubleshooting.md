# 99. K3s 트러블슈팅 가이드

K3s 환경 구성 중 발생하는 빈번한 오류들과 그 해결 방법을 정리한 문서입니다.

---

## 1. TLS 인증서 오류 (x509)
### ❌ 증상
`kubectl get nodes` 실행 시 `x509: certificate is valid for ..., not kubernetes.docker.internal` 에러 발생.
### ✅ 해결
- **원인**: API 서버 인증서에 공인 IP가 등록되지 않음.
- **해결**: `/etc/systemd/system/k3s.service` 에 `--tls-san <IP>` 추가 후 서비스 재시작.

## 2. 로그 확인 실패 (502 Bad Gateway)
### ❌ 증상
`kubectl logs -f` 실행 시 `code 502` 또는 내부 IP 타임아웃 발생.
### ✅ 해결
- **해결**: `/etc/systemd/system/k3s.service` 에 `--node-external-ip <IP>` 추가.
- **체크**: 보안 그룹에서 `10250` 포트가 열려 있는지 확인.

## 3. 파드 내부 DNS 해석 실패 (UnknownHostException) ★
### ❌ 증상
컨테이너 실행 시 RDS 주소를 찾지 못해 `java.net.UnknownHostException` 발생. (하지만 EC2 호스트에서 `nslookup`은 성공함)
### ✅ 해결
1. **서비스 설정 수정**: 마스터(`k3s.service`) 및 워커(`k3s-agent.service`)에 아래 옵션 추가.
   ```bash
   --resolv-conf /run/systemd/resolve/resolv.conf
   ```
2. **반드시 수행**: 서비스 재시작 후 **CoreDNS 파드 강제 삭제** (`kubectl delete pod -n kube-system -l k8s-app=kube-dns`)

## 4. 프라이빗 이미지 Pull 실패 (ImagePullBackOff)
### ❌ 증상
`failed to pull image` 에러 발생.
### ✅ 해결
- **해결**: K8s Secret(`regcred`) 생성 후 YAML 파일 `spec`에 `imagePullSecrets` 추가.

## 5. API 서버 연결 실패 (8080 Connection Refused)
### ❌ 증상
EC2에서 `kubectl` 실행 시 `localhost:8080: connect: connection refused` 발생.
### ✅ 해결
- **해결**: `ubuntu` 계정에 Kubeconfig 경로 주입.
  ```bash
  echo "export KUBECONFIG=/etc/rancher/k3s/k3s.yaml" >> ~/.bashrc
  source ~/.bashrc
  ```

---

💡 **팁: DNS 상태 수동 검증**
파드 내부의 DNS 해석이 의심된다면 아래 명령어로 즉시 테스트하세요.
```bash
sudo k3s kubectl run dns-test --image=busybox:1.28 --rm -it --restart=Never -- nslookup <RDS_ENDPOINT>
```
