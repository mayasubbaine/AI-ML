@echo off
REM ECR Build and Push Script for AI/ML Assignment (Windows)
REM This script builds and pushes all Docker images to Amazon ECR

setlocal enabledelayedexpansion

REM Configuration - Update these values for your AWS setup
set AWS_REGION=us-east-1
set AWS_ACCOUNT_ID=
set ECR_REGISTRY=
set PROJECT_NAME=aiml-assignment

echo ========================================
echo    AI/ML Assignment ECR Build Script
echo ========================================
echo.

REM Check if AWS CLI is installed
aws --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] AWS CLI is not installed
    echo Please install AWS CLI: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html
    pause
    exit /b 1
)

REM Check if AWS is configured
aws sts get-caller-identity >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] AWS CLI is not configured
    echo Please run: aws configure
    pause
    exit /b 1
)

REM Get AWS Account ID
for /f "tokens=*" %%i in ('aws sts get-caller-identity --query Account --output text') do set AWS_ACCOUNT_ID=%%i
set ECR_REGISTRY=%AWS_ACCOUNT_ID%.dkr.ecr.%AWS_REGION%.amazonaws.com

echo [INFO] AWS Account ID: %AWS_ACCOUNT_ID%
echo [INFO] ECR Registry: %ECR_REGISTRY%
echo.

REM Check if Docker is running
docker info >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Docker is not running
    echo Please start Docker Desktop
    pause
    exit /b 1
)

echo [INFO] Docker is running
echo.

REM Authenticate with ECR
echo [INFO] Authenticating with ECR...
aws ecr get-login-password --region %AWS_REGION% | docker login --username AWS --password-stdin %ECR_REGISTRY%
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to authenticate with ECR
    pause
    exit /b 1
)
echo [SUCCESS] Authenticated with ECR
echo.

REM Create ECR repositories
echo [INFO] Creating ECR repositories...

set "repositories=frontend main-api text-summarization qa-documents learning-path"

for %%r in (%repositories%) do (
    set repo_name=%PROJECT_NAME%-%%r
    echo [INFO] Checking repository: !repo_name!
    
    aws ecr describe-repositories --repository-names !repo_name! --region %AWS_REGION% >nul 2>&1
    if !ERRORLEVEL! NEQ 0 (
        echo [INFO] Creating repository: !repo_name!
        aws ecr create-repository --repository-name !repo_name! --region %AWS_REGION% --image-scanning-configuration scanOnPush=true --encryption-configuration encryptionType=AES256
        if !ERRORLEVEL! EQU 0 (
            echo [SUCCESS] Created repository: !repo_name!
        ) else (
            echo [ERROR] Failed to create repository: !repo_name!
            pause
            exit /b 1
        )
    ) else (
        echo [SUCCESS] Repository !repo_name! already exists
    )
)
echo.

REM Build and tag images
echo [INFO] Building Docker images...
echo.

REM Frontend
echo [INFO] Building frontend image...
docker build -f client\Dockerfile -t %PROJECT_NAME%-frontend:latest client
if %ERRORLEVEL% EQU 0 (
    docker tag %PROJECT_NAME%-frontend:latest %ECR_REGISTRY%/%PROJECT_NAME%-frontend:latest
    docker tag %PROJECT_NAME%-frontend:latest %ECR_REGISTRY%/%PROJECT_NAME%-frontend:%date:~-4,4%%date:~-10,2%%date:~-7,2%-%time:~0,2%%time:~3,2%%time:~6,2%
    echo [SUCCESS] Built frontend image
) else (
    echo [ERROR] Failed to build frontend image
    pause
    exit /b 1
)
echo.

REM Main API
echo [INFO] Building main API image...
docker build -f Dockerfile.main -t %PROJECT_NAME%-main-api:latest .
if %ERRORLEVEL% EQU 0 (
    docker tag %PROJECT_NAME%-main-api:latest %ECR_REGISTRY%/%PROJECT_NAME%-main-api:latest
    docker tag %PROJECT_NAME%-main-api:latest %ECR_REGISTRY%/%PROJECT_NAME%-main-api:%date:~-4,4%%date:~-10,2%%date:~-7,2%-%time:~0,2%%time:~3,2%%time:~6,2%
    echo [SUCCESS] Built main API image
) else (
    echo [ERROR] Failed to build main API image
    pause
    exit /b 1
)
echo.

REM Text Summarization
echo [INFO] Building text summarization image...
docker build -f services\text-summarization\Dockerfile -t %PROJECT_NAME%-text-summarization:latest services\text-summarization
if %ERRORLEVEL% EQU 0 (
    docker tag %PROJECT_NAME%-text-summarization:latest %ECR_REGISTRY%/%PROJECT_NAME%-text-summarization:latest
    echo [SUCCESS] Built text summarization image
) else (
    echo [ERROR] Failed to build text summarization image
    pause
    exit /b 1
)
echo.

REM Q&A Documents
echo [INFO] Building Q&A documents image...
docker build -f services\qa-documents\Dockerfile -t %PROJECT_NAME%-qa-documents:latest services\qa-documents
if %ERRORLEVEL% EQU 0 (
    docker tag %PROJECT_NAME%-qa-documents:latest %ECR_REGISTRY%/%PROJECT_NAME%-qa-documents:latest
    echo [SUCCESS] Built Q&A documents image
) else (
    echo [ERROR] Failed to build Q&A documents image
    pause
    exit /b 1
)
echo.

REM Learning Path
echo [INFO] Building learning path image...
docker build -f services\learning-path\Dockerfile -t %PROJECT_NAME%-learning-path:latest services\learning-path
if %ERRORLEVEL% EQU 0 (
    docker tag %PROJECT_NAME%-learning-path:latest %ECR_REGISTRY%/%PROJECT_NAME%-learning-path:latest
    echo [SUCCESS] Built learning path image
) else (
    echo [ERROR] Failed to build learning path image
    pause
    exit /b 1
)
echo.

REM Push images to ECR
echo [INFO] Pushing images to ECR...
echo.

set "services=frontend main-api text-summarization qa-documents learning-path"

for %%s in (%services%) do (
    echo [INFO] Pushing %%s image...
    docker push %ECR_REGISTRY%/%PROJECT_NAME%-%%s:latest
    if !ERRORLEVEL! EQU 0 (
        echo [SUCCESS] Pushed %%s image
    ) else (
        echo [ERROR] Failed to push %%s image
    )
    echo.
)

REM Display image URIs
echo ========================================
echo        Image URIs for Deployment
echo ========================================
for %%s in (%services%) do (
    echo %%s: %ECR_REGISTRY%/%PROJECT_NAME%-%%s:latest
)
echo ========================================
echo.

REM Generate deployment commands
echo [INFO] Generating deployment information...
echo.

echo To deploy these images to ECS, use the following URIs:
echo.
echo Frontend: %ECR_REGISTRY%/%PROJECT_NAME%-frontend:latest
echo Main API: %ECR_REGISTRY%/%PROJECT_NAME%-main-api:latest
echo Text Summarization: %ECR_REGISTRY%/%PROJECT_NAME%-text-summarization:latest
echo Q^&A Documents: %ECR_REGISTRY%/%PROJECT_NAME%-qa-documents:latest
echo Learning Path: %ECR_REGISTRY%/%PROJECT_NAME%-learning-path:latest
echo.

echo [SUCCESS] ECR build and push completed!
echo.
echo Next steps:
echo 1. Create ECS cluster
echo 2. Create task definitions using the image URIs above
echo 3. Create ECS services
echo 4. Configure load balancer
echo.
pause