# ECR Deployment Guide for AI/ML Assignment

This guide explains how to build and deploy Docker images to Amazon Elastic Container Registry (ECR) for the AI/ML Assignment project.

## 📋 Prerequisites

Before building images for ECR, ensure you have:

1. **AWS CLI** installed and configured with appropriate credentials
2. **Docker** installed and running
3. **Appropriate IAM permissions** for ECR operations
4. **AWS Account ID** (12-digit number)

## 🛠️ Setup and Configuration

### 1. Configure AWS CLI

```bash
# Configure your AWS credentials
aws configure

# Verify configuration
aws sts get-caller-identity
```

### 2. Install Required Tools

**Linux/macOS:**
```bash
# Install AWS CLI (if not already installed)
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

**Windows:**
Download and install AWS CLI from: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html

## 🚀 Building and Pushing Images to ECR

### Option 1: Using Build Scripts (Recommended)

**Linux/macOS:**
```bash
# Make script executable
chmod +x build-ecr.sh

# Build and push all images
./build-ecr.sh

# Build specific service only
./build-ecr.sh --service frontend

# Build without pushing
./build-ecr.sh --no-push
```

**Windows:**
```cmd
# Build and push all images
build-ecr.bat
```

### Option 2: Manual Process

1. **Authenticate with ECR:**
```bash
# Replace with your AWS region and account ID
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789012.dkr.ecr.us-east-1.amazonaws.com
```

2. **Create ECR Repositories:**
```bash
aws ecr create-repository --repository-name aiml-assignment-frontend --region us-east-1
aws ecr create-repository --repository-name aiml-assignment-main-api --region us-east-1
aws ecr create-repository --repository-name aiml-assignment-text-summarization --region us-east-1
aws ecr create-repository --repository-name aiml-assignment-qa-documents --region us-east-1
aws ecr create-repository --repository-name aiml-assignment-learning-path --region us-east-1
```

3. **Build Images:**
```bash
# Frontend
docker build -f client/Dockerfile -t aiml-assignment-frontend:latest client

# Main API
docker build -f Dockerfile.main -t aiml-assignment-main-api:latest .

# Text Summarization
docker build -f services/text-summarization/Dockerfile -t aiml-assignment-text-summarization:latest services/text-summarization

# Q&A Documents
docker build -f services/qa-documents/Dockerfile -t aiml-assignment-qa-documents:latest services/qa-documents

# Learning Path
docker build -f services/learning-path/Dockerfile -t aiml-assignment-learning-path:latest services/learning-path
```

4. **Tag Images for ECR:**
```bash
# Replace with your AWS account ID and region
ECR_REGISTRY=123456789012.dkr.ecr.us-east-1.amazonaws.com

docker tag aiml-assignment-frontend:latest $ECR_REGISTRY/aiml-assignment-frontend:latest
docker tag aiml-assignment-main-api:latest $ECR_REGISTRY/aiml-assignment-main-api:latest
docker tag aiml-assignment-text-summarization:latest $ECR_REGISTRY/aiml-assignment-text-summarization:latest
docker tag aiml-assignment-qa-documents:latest $ECR_REGISTRY/aiml-assignment-qa-documents:latest
docker tag aiml-assignment-learning-path:latest $ECR_REGISTRY/aiml-assignment-learning-path:latest
```

5. **Push Images to ECR:**
```bash
docker push $ECR_REGISTRY/aiml-assignment-frontend:latest
docker push $ECR_REGISTRY/aiml-assignment-main-api:latest
docker push $ECR_REGISTRY/aiml-assignment-text-summarization:latest
docker push $ECR_REGISTRY/aiml-assignment-qa-documents:latest
docker push $ECR_REGISTRY/aiml-assignment-learning-path:latest
```

## 📦 ECR Repository Structure

The following repositories will be created in your ECR:

| Repository Name | Service | Description |
|----------------|---------|-------------|
| `aiml-assignment-frontend` | Frontend | React application with Vite |
| `aiml-assignment-main-api` | Main API | FastAPI gateway service |
| `aiml-assignment-text-summarization` | Text Summarization | LangChain-based text summarization |
| `aiml-assignment-qa-documents` | Q&A Documents | Document question answering service |
| `aiml-assignment-learning-path` | Learning Path | Dynamic learning path suggestions |

## 🏷️ Image Tagging Strategy

Images are tagged with:
- `latest` - Most recent build
- `YYYYMMDD-HHMMSS` - Timestamped version for rollbacks

Example:
```
123456789012.dkr.ecr.us-east-1.amazonaws.com/aiml-assignment-frontend:latest
123456789012.dkr.ecr.us-east-1.amazonaws.com/aiml-assignment-frontend:20231201-143022
```

## 🔐 IAM Permissions Required

Your AWS user/role needs these permissions:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "ecr:CreateRepository",
                "ecr:DescribeRepositories",
                "ecr:GetAuthorizationToken",
                "ecr:BatchCheckLayerAvailability",
                "ecr:GetDownloadUrlForLayer",
                "ecr:BatchGetImage",
                "ecr:PutImage",
                "ecr:InitiateLayerUpload",
                "ecr:UploadLayerPart",
                "ecr:CompleteLayerUpload"
            ],
            "Resource": "*"
        }
    ]
}
```

## 🌐 Network and Security Configuration

### VPC Considerations
- ECR repositories are accessible over the public internet
- For private access, configure VPC endpoints for ECR
- Ensure ECS tasks have internet access or VPC endpoints

### Image Scanning
- All repositories are configured with `scanOnPush=true`
- Check findings in the ECR console
- Address critical/high severity issues

## 🚨 Troubleshooting

### Common Issues

**1. Authentication Failed**
```bash
# Ensure you're using the correct region
aws ecr get-login-password --region YOUR_REGION | docker login --username AWS --password-stdin YOUR_REGISTRY
```

**2. Repository Already Exists**
```bash
# Use describe-repositories to check if it exists
aws ecr describe-repositories --repository-names aiml-assignment-frontend
```

**3. Permission Denied**
```bash
# Verify IAM permissions for ECR operations
aws sts get-caller-identity
```

**4. Large Image Upload Failures**
```bash
# Check Docker daemon resources
# Increase timeout in Docker daemon configuration
```

## 📊 Monitoring and Management

### View Repositories
```bash
aws ecr describe-repositories --region us-east-1
```

### List Images
```bash
aws ecr list-images --repository-name aiml-assignment-frontend --region us-east-1
```

### Delete Images (Use with caution)
```bash
aws ecr batch-delete-image --repository-name aiml-assignment-frontend --image-ids imageTag=old-version --region us-east-1
```

## 🚀 Deployment to ECS

After pushing images to ECR, you can deploy them to ECS:

1. **Create ECS Cluster**
2. **Create Task Definitions** with ECR image URIs
3. **Create ECS Services**
4. **Configure Load Balancer**

Example task definition snippet:
```json
{
  "containerDefinitions": [
    {
      "name": "frontend",
      "image": "123456789012.dkr.ecr.us-east-1.amazonaws.com/aiml-assignment-frontend:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ]
    }
  ]
}
```

## 🧼 Cleanup

To remove ECR repositories:
```bash
aws ecr delete-repository --repository-name aiml-assignment-frontend --force --region us-east-1
aws ecr delete-repository --repository-name aiml-assignment-main-api --force --region us-east-1
# ... repeat for other repositories
```

## 📚 Additional Resources

- [AWS ECR Documentation](https://docs.aws.amazon.com/AmazonECR/latest/userguide/)
- [Docker Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [ECS Deployment Guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/)