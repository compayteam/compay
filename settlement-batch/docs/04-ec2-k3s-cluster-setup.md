# 04. EC2 K3s 클러스터 구축 가이드

상용 환경(AWS EC2)을 위한 K3s 클러스터 설치 및 멀티 노드(Master-Worker) 구성 가이드입니다.

---

## 1. 보안 그룹(Security Group) 설정
- **Master Node**: 
  - `6443` (API Server) - 본인 IP 허용 필수
  - `10250` (Kubelet API) - 내부 노드 간 허용
- **Worker Node**:
  - `10250` (Kubelet API) - 내부 통보용 허용

## 2. 마스터 노드 (Master EC2) 설치

마스터 노드에 접속하여 k3s 서버를 기동합니다.

```bash
# 1. K3s 설치 (TLS SAN 및 DNS 설정 포함 권장)
# <EC2_PUBLIC_IP>는 실제 마스터의 공인 IP로 대체
curl -sfL https://get.k3s.io | sh -s - server \
  --tls-san <EC2_PUBLIC_IP> \
  --write-kubeconfig-mode 644 \
  --node-external-ip <EC2_PUBLIC_IP> \
  --resolv-conf /run/systemd/resolve/resolv.conf

# 2. 연동용 토큰 확인 (복사 필요)
sudo cat /var/lib/rancher/k3s/server/node-token
```

## 3. 로컬 PC에서 마스터 연결 (원격 제어)

EC2 마스터의 `/etc/rancher/k3s/k3s.yaml` 내용을 로컬 PC 파일(예: `ec2-ks.yaml`)로 복사합니다.

1. `server: https://127.0.0.1:6443` -> `server: https://<MASTER_PUBLIC_IP>:6443`로 수정.
2. **주의**: 이 파일은 절대 깃허브에 올리지 마세요! (`.gitignore` 확인)
3. **환경변수 설정 (Windows)**:
   ```powershell
   $env:KUBECONFIG="C:\path\to\ec2-ks.yaml"
   kubectl get nodes
   ```

## 4. 워커 노드 (Worker EC2) 조인

워커 노드에 접속하여 에이전트를 설치합니다.

```bash
# 마스터의 Private IP와 토큰 사용
curl -sfL https://get.k3s.io | K3S_URL=https://<MASTER_PRIVATE_IP>:6443 \
  K3S_TOKEN=<NODE_TOKEN> sh -s - agent \
  --resolv-conf /run/systemd/resolve/resolv.conf
```

## 5. 클러스터 환경 설정 (로컬 PC에서 수행)

```bash
# 1. 노드 라벨링 (배치 전용 노드 지정)
kubectl label node <WORKER_NAME> node-role.kubernetes.io/worker=worker

# 2. 운영용 Secret 주입 (.env.local 기반)
kubectl create secret generic settlement-batch-env --from-env-file=.env.local

# 3. 도커 허브 프라이빗 시크릿 (필요 시)
kubectl create secret docker-registry regcred \
  --docker-server=https://index.docker.io/v1/ \
  --docker-username=<ID> --docker-password=<TOKEN>
```

## 6. 배포 실행
```bash
# 운영 오버레이(prod) 적용
kubectl apply -k infra/k8s/settlement-batch/overlays/prod

# 수동 실행 로그 확인
kubectl create job --from=cronjob/settlement-batch manual-test-run
kubectl logs -f job/manual-test-run
```
