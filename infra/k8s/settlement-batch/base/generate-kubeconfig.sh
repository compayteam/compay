#!/bin/bash

# Configuration
SERVICE_ACCOUNT_NAME="admin-trigger-sa"
SECRET_NAME="admin-trigger-token"
NAMESPACE="default"
# Get the directory of the script
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
OUTPUT_FILE="$SCRIPT_DIR/admin.kubeconfig"

# Get the API Server URL
# Docker Desktop이나 로컬 k8s 환경에 따라 다를 수 있으므로 현재 컨텍스트에서 추출
APISERVER=$(kubectl config view --minify -o jsonpath='{.clusters[0].cluster.server}')

# Extract the CA certificate from the Secret
CA_CERT=$(kubectl get secret $SECRET_NAME -n $NAMESPACE -o jsonpath='{.data.ca\.crt}')

# Extract the Token from the Secret
TOKEN=$(kubectl get secret $SECRET_NAME -n $NAMESPACE -o jsonpath='{.data.token}' | base64 --decode)

# Generate the kubeconfig file
cat <<EOF > $OUTPUT_FILE
apiVersion: v1
kind: Config
clusters:
- name: default-cluster
  cluster:
    certificate-authority-data: $CA_CERT
    server: $APISERVER
contexts:
- name: default-context
  context:
    cluster: default-cluster
    namespace: $NAMESPACE
    user: $SERVICE_ACCOUNT_NAME
current-context: default-context
users:
- name: $SERVICE_ACCOUNT_NAME
  user:
    token: $TOKEN
EOF

echo "Standalone kubeconfig generated: $OUTPUT_FILE"
echo "You can now use this file on the Admin EC2 with: kubectl --kubeconfig=$OUTPUT_FILE get jobs"
