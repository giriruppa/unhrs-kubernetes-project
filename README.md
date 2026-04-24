# UNHRS — Universal National Health Record System

> A production-grade, cloud-native healthcare platform built on 
> Kubernetes running on Microsoft Azure.

![Kubernetes](https://img.shields.io/badge/Kubernetes-v1.29-blue?logo=kubernetes)
![Docker](https://img.shields.io/badge/Docker-Containerized-blue?logo=docker)
![React](https://img.shields.io/badge/Frontend-React_18-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js_20-green?logo=nodedotjs)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL_15-blue?logo=postgresql)
![Prometheus](https://img.shields.io/badge/Monitoring-Prometheus-orange?logo=prometheus)
![Grafana](https://img.shields.io/badge/Dashboard-Grafana-orange?logo=grafana)
![Azure](https://img.shields.io/badge/Cloud-Microsoft_Azure-blue?logo=microsoftazure)

---

## Live Application

| Service | URL |
|---------|-----|
| UNHRS App | http://20.198.85.162:30080 |
| Grafana Dashboard | http://20.198.85.162:32000 |
| Prometheus UI | http://20.198.85.162:30900 |
| AlertManager | http://20.198.85.162:32001 |
| Backend Health | http://20.198.85.162:30500/health |

> **Demo credentials:**
> Admin: `admin@unhrs.com` / `Admin@123`
> Doctor: `doctor@unhrs.com` / `Doctor@123`
> Patient: `patient@unhrs.com` / `Patient@123`

---

## Project Overview

UNHRS is a full-stack healthcare web application demonstrating 
real-world DevOps practices:

- **Full-Stack App** — React frontend + Node.js/Express backend 
  + PostgreSQL database
- **Containerised** — Docker multi-stage builds + Docker Compose 
  for local testing
- **Orchestrated** — 2-node Kubernetes cluster on Azure VMs 
  using kubeadm + Flannel CNI
- **Monitored** — Prometheus + Grafana + AlertManager + Node Exporter
- **Auto-scaled** — HPA scales backend (1–3 pods) and frontend 
  (1–2 pods) based on CPU/memory
- **Infrastructure as Code** — Azure VMs provisioned with Terraform

---

## Architecture---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Material UI, Recharts, React Router |
| Backend | Node.js 20, Express.js, JWT, bcrypt, pg |
| Database | PostgreSQL 15 (5 tables) |
| Containerisation | Docker, Docker Compose |
| Orchestration | Kubernetes v1.29, kubeadm, Flannel CNI |
| IaC | Terraform (Azure VMs, NSG, VNet) |
| Monitoring | Prometheus, Grafana, AlertManager, Node Exporter |
| Scaling | HPA (Horizontal Pod Autoscaler), Metrics Server |
| Registry | Docker Hub (giridharruppa) |

---
## Screenshots

### Login Page
![Login](screenshots/01-login-page.png)

### Admin Dashboard
![Dashboard](screenshots/02-admin-dashboard.png)

### Grafana Monitoring
![Grafana](screenshots/04-grafana-dashboard.png)

###  Prometheus
![Prometheus](screenshots/05-prometheus-query.png)

### Kubernetes Pods Running
![Pods](screenshots/06-kubectl-pods-running1.png)
![Pods](screenshots/06-kubectl-pods-running2.png)

---
## Project Structure---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Material UI, Recharts, React Router |
| Backend | Node.js 20, Express.js, JWT, bcrypt, pg |
| Database | PostgreSQL 15 (5 tables) |
| Containerisation | Docker, Docker Compose |
| Orchestration | Kubernetes v1.29, kubeadm, Flannel CNI |
| IaC | Terraform (Azure VMs, NSG, VNet) |
| Monitoring | Prometheus, Grafana, AlertManager, Node Exporter |
| Scaling | HPA (Horizontal Pod Autoscaler), Metrics Server |
| Registry | Docker Hub (giridharruppa) |

---

## Project Structure---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Material UI, Recharts, React Router |
| Backend | Node.js 20, Express.js, JWT, bcrypt, pg |
| Database | PostgreSQL 15 (5 tables) |
| Containerisation | Docker, Docker Compose |
| Orchestration | Kubernetes v1.29, kubeadm, Flannel CNI |
| IaC | Terraform (Azure VMs, NSG, VNet) |
| Monitoring | Prometheus, Grafana, AlertManager, Node Exporter |
| Scaling | HPA (Horizontal Pod Autoscaler), Metrics Server |
| Registry | Docker Hub (giridharruppa) |

---

## Project Structureunhrs-project/
unhrs-project/
├── backend/                  # Node.js Express API
│   ├── Dockerfile
│   ├── server.js
│   └── src/
│       ├── config/           # database.js, createTables.js
│       ├── controllers/      # auth, patient, record, appointment
│       ├── middleware/        # auth.js, errorHandler.js
│       └── routes/           # all API routes
├── frontend/                 # React application
│   ├── Dockerfile
│   ├── nginx.conf            # K8s-compatible NGINX config
│   └── src/
│       ├── components/       # Layout, Sidebar, Navbar, common
│       ├── context/          # AuthContext (JWT state)
│       ├── pages/            # auth, dashboard, patients, records
│       ├── services/         # api.js (axios calls)
│       └── utils/            # constants.js
├── k8s/                      # Kubernetes manifests
│   ├── namespace/
│   ├── database/             # postgres secret, PVC, deployment, svc
│   ├── backend/              # configmap, secret, deployment, svc, HPA
│   └── frontend/             # deployment, svc, HPA
├── monitoring/               # PrometheusRule alert rules
├── terraform/                # Azure VM provisioning (main.tf, nsg.tf)
├── docker-compose.yml        # Local development stack
└── README.md

---

## Quick Start — Local Development

### Prerequisites
- Node.js v20+
- Docker Desktop
- Git

### Run locally with Docker Compose

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/unhrs-kubernetes-project.git
cd unhrs-kubernetes-project

# Start all services (backend + frontend + postgres)
docker-compose up --build

# Access the app
open http://localhost:80
```

### Run backend only (for development)

```bash
cd backend
npm install
# Create .env file with your database credentials
npm run dev
```

---

## Kubernetes Deployment

### Prerequisites
- 2 Azure VMs with Ubuntu 22.04
- kubectl installed locally
- Docker Hub account

### Deploy to cluster

```bash
# Copy manifests to Master VM
scp -r k8s/ azureuser@MASTER_IP:~/

# SSH into Master VM
ssh azureuser@MASTER_IP

# Apply in order
kubectl apply -f ~/k8s/namespace/
kubectl apply -f ~/k8s/database/
kubectl apply -f ~/k8s/backend/
kubectl apply -f ~/k8s/frontend/

# Verify
kubectl get pods -n unhrs
kubectl get services -n unhrs
kubectl get hpa -n unhrs
```

---

## Monitoring

```bash
# Check all monitoring pods
kubectl get pods -n monitoring

# View Grafana password
kubectl get secret prometheus-stack-grafana \
  -n monitoring \
  -o jsonpath="{.data.admin-password}" | base64 -d

# Access Grafana
open http://MASTER_IP:32000

# Access Prometheus
open http://MASTER_IP:30900
```

### Active Alert Rules

| Alert | Severity | Trigger |
|-------|----------|---------|
| PodCrashLoopBackOff | Critical | Pod crash looping |
| NodeMemoryCritical | Critical | VM memory < 10% |
| BackendDown | Critical | All backend pods down |
| NodeMemoryWarning | Warning | VM memory < 20% |
| DeploymentMismatch | Warning | Replicas mismatch |

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register user |
| POST | /api/auth/login | No | Login + get JWT |
| GET | /api/auth/profile | JWT | Get own profile |
| GET | /api/patients | Doctor/Admin | List all patients |
| GET | /api/records/patient/:id | JWT | Patient records |
| POST | /api/records | Doctor/Admin | Create record |
| DELETE | /api/records/:id | Admin | Delete record |
| GET | /api/appointments | Doctor/Admin | All appointments |
| POST | /api/appointments | JWT | Book appointment |
| GET | /health | No | Health check |

---

## Docker Hub Images
giridharruppa/unhrs-backend:v1
giridharruppa/unhrs-frontend:v3

---

## Key Challenges Solved

**1. Frontend CrashLoopBackOff**
NGINX config used Docker container name `backend` instead of
Kubernetes Service DNS name `backend-service`. Fixed by updating
`proxy_pass http://backend-service:5000` in nginx.conf.

**2. Worker VM Memory (894 MB)**
Used `nodeSelector` to force all monitoring pods (Prometheus,
Grafana, AlertManager) onto the Master VM exclusively.

**3. Metrics Server TLS Error**
Patched Metrics Server with `--kubelet-insecure-tls` flag to
accept kubeadm self-signed certificates.

---

## Author

**Giridhar Ruppa**
Lovely Professional University
Docker Hub: [giridharruppa](https://hub.docker.com/u/giridharruppa)

---

## License

This project is submitted as academic coursework at
Lovely Professional University.