

# 🚀 K3s 하이브리드 클러스터 구축 가이드

본 프로젝트는 **AWS EC2 프리티어**를 마스터 노드(관리용)로 사용하고, **고성능 EC2**를 워커 노드(실제 배치 작업용)로 구성하여 리소스 효율을 극대화한 쿠버네티스 환경입니다.

## 1. 시스템 아키텍처

| 노드 구분 | 인스턴스 타입 | 역할 | 주요 설정 |
| --- | --- | --- | --- |
| **Master** | t2.micro (Free Tier) | 클러스터 관리 (Control Plane) | Swap 2GB, Traefik 제외 설치 |
| **Worker** | 고성능 EC2 | 배치 작업 및 기존 서비스 실행 | Docker 런타임 공유, 리소스 격리 |

---

## 2. 노드별 세부 설정
NOTE: kube-master.pem 등의 파일은 노션에 있습니다.

### **A. 마스터 노드 (Master Node)**

1. **Swap 메모리 설정 (1GB RAM 보완)**
```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

```


2. **K3s Server 설치 (리소스 최적화)**
```bash
curl -sfL https://get.k3s.io | sh -s - server \
  --disable traefik \
  --disable servicelb \
  --write-kubeconfig-mode 644

```


3. **접속 토큰 확인**
```bash
sudo cat /var/lib/rancher/k3s/server/node-token

```



### **B. 워커 노드 (Worker Node)**

1. **K3s Agent 설치 (Docker 모드)**
* 기존 FE/BE 도커 컨테이너와 공존하기 위해 `--docker` 옵션 사용


```bash
curl -sfL https://get.k3s.io | K3S_URL=https://<MASTER_IP>:6443 \
  K3S_TOKEN=<NODE_TOKEN> \
  sh -s - agent --docker

```



---

## 3. 리소스 격리 및 스케줄링 전략

기존에 돌아가는 FE/BE 서비스의 안정성을 위해 다음과 같은 설정을 적용했습니다.

### **① 노드 라벨링**

배치 작업이 마스터 노드로 가지 않도록 워커 노드에 명확한 역할을 부여합니다.

```bash
kubectl label node <워커노드-호스트이름> node-role.kubernetes.io/worker=worker

```

### **② 리소스 제한 (CronJob YAML)**

모든 CronJob에는 반드시 `resources.limits`를 설정하여 워커 노드의 자원 독점을 방지합니다.

```yaml
spec:
  template:
    spec:
      nodeSelector:
        kubernetes.io/hostname: <워커노드-호스트이름>
      containers:
      - name: batch-job
        resources:
          requests:
            cpu: "500m"
            memory: "1Gi"
          limits:
            cpu: "1000m"
            memory: "2Gi"

```

---

## 4. 유지보수 명령어

* **노드 상태 확인:** `kubectl get nodes`
* **Pod 상태 확인:** `kubectl get pods -A`
* **K3s 에이전트 로그 확인 (워커):** `sudo journalctl -u k3s-agent -f`
* **Docker 컨테이너 확인:** `sudo docker ps`

---

## ⚠️ 주의사항 및 팁

* **보안 그룹:** 마스터 노드의 **TCP 6443** 포트는 워커 노드의 IP에 대해 반드시 열려 있어야 합니다.
* **디스크 관리:** 프리티어 마스터 노드는 **20~30GB**, 워커 노드는 **50GB 이상**의 용량을 권장합니다.
* **업데이트:** K3s 업데이트 시 설치 스크립트를 다시 실행하면 최신 버전으로 갱신됩니다.
