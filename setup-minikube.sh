#!/usr/bin/env bash
# CyberNews - Minikube Setup Script
# Run: chmod +x setup-minikube.sh && ./setup-minikube.sh

set -euo pipefail

NAMESPACE="cyber-news"
RELEASE="cyber-news"
DOCKERHUB_USERNAME="${DOCKERHUB_USERNAME:-your-dockerhub-username}"

GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

info()    { echo -e "${CYAN}[INFO]${NC} $*"; }
success() { echo -e "${GREEN}[OK]${NC} $*"; }
warn()    { echo -e "${YELLOW}[WARN]${NC} $*"; }
error()   { echo -e "${RED}[ERROR]${NC} $*"; exit 1; }

echo ""
echo -e "${CYAN}╔════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║   CyberNews - Minikube Deploy Setup    ║${NC}"
echo -e "${CYAN}╚════════════════════════════════════════╝${NC}"
echo ""

# ── Prerequisites check ──────────────────────
info "Checking prerequisites..."

for cmd in minikube kubectl helm docker; do
  if ! command -v "$cmd" &>/dev/null; then
    error "$cmd is not installed. Please install it first."
  fi
  success "$cmd found: $(command -v "$cmd")"
done

# ── Start Minikube ───────────────────────────
info "Starting Minikube..."
if minikube status | grep -q "Running"; then
  success "Minikube already running."
else
  minikube start \
    --driver=docker \
    --cpus=4 \
    --memory=4096 \
    --disk-size=20g \
    --addons=ingress,metrics-server
  success "Minikube started."
fi

# Enable ingress addon
minikube addons enable ingress 2>/dev/null || true
success "Ingress addon enabled."

# ── Install ArgoCD ───────────────────────────
info "Installing ArgoCD..."
kubectl create namespace argocd --dry-run=client -o yaml | kubectl apply -f -
kubectl apply -n argocd \
  -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml

info "Waiting for ArgoCD to be ready (this may take 2-3 minutes)..."
kubectl wait --for=condition=available --timeout=300s \
  deployment/argocd-server -n argocd
success "ArgoCD ready."

# Get ArgoCD initial admin password
ARGOCD_PASS=$(kubectl -n argocd get secret argocd-initial-admin-secret \
  -o jsonpath="{.data.password}" | base64 -d)

# ── Create application namespace ─────────────
info "Creating application namespace: ${NAMESPACE}"
kubectl create namespace "${NAMESPACE}" --dry-run=client -o yaml | kubectl apply -f -

# ── Deploy via Helm ──────────────────────────
info "Deploying CyberNews with Helm..."

helm upgrade --install "${RELEASE}" ./helm/cyber-news \
  --namespace "${NAMESPACE}" \
  --set frontend.image.repository="${DOCKERHUB_USERNAME}/cyber-news-frontend" \
  --set backend.image.repository="${DOCKERHUB_USERNAME}/cyber-news-backend" \
  --set database.image.repository="${DOCKERHUB_USERNAME}/cyber-news-database" \
  --wait \
  --timeout 5m

success "Helm deployment complete."

# ── Apply ArgoCD Application ─────────────────
info "Applying ArgoCD application manifest..."
warn "Make sure to update argocd/application.yaml with your GitHub repo URL first!"
# kubectl apply -f argocd/application.yaml

# ── Port forwarding ──────────────────────────
MINIKUBE_IP=$(minikube ip)

echo ""
echo -e "${GREEN}╔════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║        CyberNews Deployment Complete!      ║${NC}"
echo -e "${GREEN}╠════════════════════════════════════════════╣${NC}"
echo -e "${GREEN}║${NC}                                            ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  Minikube IP:  ${CYAN}${MINIKUBE_IP}${NC}              ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}                                            ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  To access the app, add to /etc/hosts:     ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  ${YELLOW}${MINIKUBE_IP}  cyber-news.local${NC}       ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}                                            ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  Frontend:  http://cyber-news.local        ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  Backend:   http://cyber-news.local/api    ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}                                            ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  ArgoCD UI: https://${MINIKUBE_IP}:8080      ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  ArgoCD user: admin                        ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}  ArgoCD pass: ${CYAN}${ARGOCD_PASS}${NC}          ${GREEN}║${NC}"
echo -e "${GREEN}║${NC}                                            ${GREEN}║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${CYAN}Port-forward ArgoCD UI:${NC}"
echo "  kubectl port-forward svc/argocd-server -n argocd 8080:443 &"
echo ""
echo -e "${CYAN}Port-forward Frontend (alternative):${NC}"
echo "  kubectl port-forward svc/cyber-news-frontend -n ${NAMESPACE} 3000:80 &"
echo ""
echo -e "${CYAN}Check pod status:${NC}"
echo "  kubectl get pods -n ${NAMESPACE}"
echo ""
