# DevOps & Cloud Portfolio

A collection of hands-on DevOps, Cloud Infrastructure, Containerization, and Monitoring projects built using AWS, Docker, Terraform, Jenkins, Prometheus, and Grafana.

## Projects

### 1. `myflix-app/` — Containerized Web Application
- Full-stack application configured for containerized deployment with AWS S3 and RDS integration.
- Externalized environment variables using `.env.example` templates for secure configuration management.

### 2. `terraform_demo/` — AWS Infrastructure as Code (IaC) & CI/CD
- Modular Terraform setup (`modules/vpc`, `modules/ec2`) provisioning VPC, Subnets, Route Tables, Security Groups, and EC2 instances in `ap-south-1`.
- Configured with S3 remote state backend, `sensitive = true` variable handling, `terraform.tfvars.example`, and a `Jenkinsfile` pipeline.

### 3. `monitoring-stack/` — Prometheus & Grafana Observability
- Docker Compose stack running **Prometheus**, **Grafana**, and **Node Exporter** with persistent Grafana storage.
- Configured to scrape local host metrics and remote AWS EC2 instances.

### 4. `docker-testapp/` — Multi-Container Node.js & MongoDB App
- Custom `Dockerfile` and Docker Compose stack (`tahsin.yaml`) orchestrating a Node.js app, MongoDB 8.0 with persistent volumes, and Mongo Express.

---

## Security & Usage
- All real credentials, `.env` files, `*.tfvars`, and Terraform state files are excluded via `.gitignore`.
- Before running any project locally, copy the corresponding `.env.example` (or `terraform.tfvars.example`) and fill in your own values.

> **Upcoming:** Kubernetes manifests & Helm charts (`k8s-practice`) will be added next.