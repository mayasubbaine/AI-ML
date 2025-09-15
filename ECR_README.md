# ECR Deployment for AI/ML Assignment

This directory contains all the necessary files and scripts to build and deploy your AI/ML Assignment project to Amazon Elastic Container Registry (ECR).

## 📁 Files Included

| File | Purpose |
|------|---------|
| `build-ecr.sh` | Linux/macOS script to build and push Docker images to ECR |
| `build-ecr.bat` | Windows script to build and push Docker images to ECR |
| `ECR_DEPLOYMENT.md` | Comprehensive guide for ECR deployment |
| `ecs-frontend-container.json` | ECS container definition for frontend |
| `ecs-backend-task-definition.json` | Complete ECS task definition for backend services |

## 🚀 Quick Start

### For Windows Users:
```cmd
build-ecr.bat
```

### For Linux/macOS Users:
```bash
chmod +x build-ecr.sh
./build-ecr.sh
```

## 📋 Prerequisites

Before running the deployment scripts, ensure you have:

1. **AWS CLI** installed and configured:
   ```bash
   aws configure
   ```

2. **Docker** installed and running

3. **Appropriate IAM permissions** for ECR operations

## 🛠️ What the Scripts Do

1. **Authenticate** with Amazon ECR
2. **Create ECR repositories** if they don't exist
3. **Build Docker images** for all services:
   - Frontend (React + Vite)
   - Main API (FastAPI)
   - Text Summarization Service
   - Q&A Documents Service
   - Learning Path Service
4. **Tag images** with both `latest` and timestamped versions
5. **Push images** to your ECR repositories

## 📖 Documentation

For detailed instructions, refer to:
- [ECR_DEPLOYMENT.md](ECR_DEPLOYMENT.md) - Complete deployment guide

## 🎯 Next Steps After ECR Deployment

1. Create ECS cluster
2. Create task definitions using the provided JSON files
3. Create ECS services
4. Configure Application Load Balancer
5. Set up domain and SSL certificates

## 🔧 Troubleshooting

If you encounter issues:

1. **Check AWS credentials**: `aws sts get-caller-identity`
2. **Verify Docker is running**: `docker info`
3. **Ensure IAM permissions**: Check ECR access policies
4. **Review logs**: Scripts provide detailed output

For detailed troubleshooting, see the [ECR_DEPLOYMENT.md](ECR_DEPLOYMENT.md) guide.