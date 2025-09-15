#!/bin/bash
# ECR Build and Push Script for AI/ML Assignment
# This script builds and pushes all Docker images to Amazon ECR

set -e

# Configuration - Update these values for your AWS setup
AWS_REGION="us-east-1"
AWS_ACCOUNT_ID=""  # Your AWS Account ID (12 digits)
ECR_REGISTRY=""    # Will be set automatically: ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com
PROJECT_NAME="aiml-assignment"

# Service configurations
declare -A SERVICES=(
    ["frontend"]="client"
    ["main-api"]="."
    ["text-summarization"]="services/text-summarization"
    ["qa-documents"]="services/qa-documents"
    ["learning-path"]="services/learning-path"
)

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if AWS CLI is installed and configured
check_aws_setup() {
    print_status "Checking AWS CLI setup..."
    
    if ! command -v aws &> /dev/null; then
        print_error "AWS CLI is not installed. Please install it first."
        echo "Installation guide: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
        exit 1
    fi
    
    if ! aws sts get-caller-identity &> /dev/null; then
        print_error "AWS CLI is not configured. Please run 'aws configure' first."
        exit 1
    fi
    
    # Get AWS Account ID automatically
    AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
    ECR_REGISTRY="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
    
    print_success "AWS CLI configured. Account ID: ${AWS_ACCOUNT_ID}"
}

# Function to check if Docker is running
check_docker() {
    print_status "Checking Docker setup..."
    
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed."
        exit 1
    fi
    
    if ! docker info &> /dev/null; then
        print_error "Docker daemon is not running."
        exit 1
    fi
    
    print_success "Docker is running"
}

# Function to authenticate Docker with ECR
ecr_login() {
    print_status "Authenticating Docker with ECR..."
    
    aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ECR_REGISTRY
    
    if [ $? -eq 0 ]; then
        print_success "Successfully authenticated with ECR"
    else
        print_error "Failed to authenticate with ECR"
        exit 1
    fi
}

# Function to create ECR repositories if they don't exist
create_ecr_repositories() {
    print_status "Creating ECR repositories if they don't exist..."
    
    for service in "${!SERVICES[@]}"; do
        repo_name="${PROJECT_NAME}-${service}"
        
        if aws ecr describe-repositories --repository-names $repo_name --region $AWS_REGION &> /dev/null; then
            print_success "Repository $repo_name already exists"
        else
            print_status "Creating repository: $repo_name"
            aws ecr create-repository \
                --repository-name $repo_name \
                --region $AWS_REGION \
                --image-scanning-configuration scanOnPush=true \
                --encryption-configuration encryptionType=AES256
            
            if [ $? -eq 0 ]; then
                print_success "Created repository: $repo_name"
            else
                print_error "Failed to create repository: $repo_name"
                exit 1
            fi
        fi
    done
}

# Function to build Docker image
build_image() {
    local service=$1
    local context=$2
    local dockerfile=""
    
    # Determine Dockerfile path
    case $service in
        "frontend")
            dockerfile="$context/Dockerfile"
            ;;
        "main-api")
            dockerfile="Dockerfile.main"
            ;;
        *)
            dockerfile="$context/Dockerfile"
            ;;
    esac
    
    if [ ! -f "$dockerfile" ]; then
        print_error "Dockerfile not found: $dockerfile"
        return 1
    fi
    
    local image_name="${PROJECT_NAME}-${service}"
    local local_tag="${image_name}:latest"
    local ecr_tag="${ECR_REGISTRY}/${image_name}:latest"
    local version_tag="${ECR_REGISTRY}/${image_name}:$(date +%Y%m%d-%H%M%S)"
    
    print_status "Building image: $local_tag"
    
    # Build the image
    docker build -f $dockerfile -t $local_tag $context
    
    if [ $? -eq 0 ]; then
        # Tag for ECR
        docker tag $local_tag $ecr_tag
        docker tag $local_tag $version_tag
        
        print_success "Built and tagged: $local_tag"
        echo "  ECR tags: $ecr_tag, $version_tag"
        
        # Store tags for pushing
        echo "$ecr_tag" >> /tmp/ecr_tags_to_push.txt
        echo "$version_tag" >> /tmp/ecr_tags_to_push.txt
    else
        print_error "Failed to build image: $local_tag"
        return 1
    fi
}

# Function to push images to ECR
push_images() {
    print_status "Pushing images to ECR..."
    
    if [ ! -f /tmp/ecr_tags_to_push.txt ]; then
        print_error "No images to push"
        return 1
    fi
    
    while read -r tag; do
        print_status "Pushing: $tag"
        docker push $tag
        
        if [ $? -eq 0 ]; then
            print_success "Pushed: $tag"
        else
            print_error "Failed to push: $tag"
        fi
    done < /tmp/ecr_tags_to_push.txt
    
    # Clean up temp file
    rm -f /tmp/ecr_tags_to_push.txt
}

# Function to display image URIs
display_image_uris() {
    print_success "Image URIs for deployment:"
    echo "=================================="
    
    for service in "${!SERVICES[@]}"; do
        repo_name="${PROJECT_NAME}-${service}"
        image_uri="${ECR_REGISTRY}/${repo_name}:latest"
        echo "$service: $image_uri"
    done
    
    echo "=================================="
}

# Function to generate ECS task definition
generate_ecs_task_definition() {
    print_status "Generating ECS task definition..."
    
    cat > ecs-task-definition.json << EOF
{
  "family": "aiml-assignment",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "2048",
  "memory": "4096",
  "executionRoleArn": "arn:aws:iam::${AWS_ACCOUNT_ID}:role/ecsTaskExecutionRole",
  "containerDefinitions": [
    {
      "name": "frontend",
      "image": "${ECR_REGISTRY}/${PROJECT_NAME}-frontend:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "essential": true,
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/aiml-assignment",
          "awslogs-region": "${AWS_REGION}",
          "awslogs-stream-prefix": "frontend"
        }
      }
    },
    {
      "name": "main-api",
      "image": "${ECR_REGISTRY}/${PROJECT_NAME}-main-api:latest",
      "portMappings": [
        {
          "containerPort": 8000,
          "protocol": "tcp"
        }
      ],
      "essential": true,
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/aiml-assignment",
          "awslogs-region": "${AWS_REGION}",
          "awslogs-stream-prefix": "main-api"
        }
      }
    },
    {
      "name": "text-summarization",
      "image": "${ECR_REGISTRY}/${PROJECT_NAME}-text-summarization:latest",
      "portMappings": [
        {
          "containerPort": 8001,
          "protocol": "tcp"
        }
      ],
      "essential": true,
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/aiml-assignment",
          "awslogs-region": "${AWS_REGION}",
          "awslogs-stream-prefix": "text-summarization"
        }
      }
    }
  ]
}
EOF
    
    print_success "Generated ecs-task-definition.json"
}

# Main execution
main() {
    echo "========================================"
    echo "   AI/ML Assignment ECR Build Script"
    echo "========================================"
    echo
    
    # Parse command line arguments
    PUSH_IMAGES=true
    SERVICES_TO_BUILD=()
    
    while [[ $# -gt 0 ]]; do
        case $1 in
            --no-push)
                PUSH_IMAGES=false
                shift
                ;;
            --service)
                SERVICES_TO_BUILD+=("$2")
                shift 2
                ;;
            --region)
                AWS_REGION="$2"
                shift 2
                ;;
            --help)
                echo "Usage: $0 [OPTIONS]"
                echo "Options:"
                echo "  --no-push                Build images but don't push to ECR"
                echo "  --service SERVICE_NAME   Build only specific service"
                echo "  --region REGION         Set AWS region (default: us-east-1)"
                echo "  --help                  Show this help"
                echo
                echo "Available services: ${!SERVICES[@]}"
                exit 0
                ;;
            *)
                print_error "Unknown option: $1"
                exit 1
                ;;
        esac
    done
    
    # If no specific services selected, build all
    if [ ${#SERVICES_TO_BUILD[@]} -eq 0 ]; then
        SERVICES_TO_BUILD=(${!SERVICES[@]})
    fi
    
    # Clear previous build artifacts
    rm -f /tmp/ecr_tags_to_push.txt
    
    # Run checks
    check_aws_setup
    check_docker
    
    if [ "$PUSH_IMAGES" = true ]; then
        ecr_login
        create_ecr_repositories
    fi
    
    # Build images
    print_status "Building ${#SERVICES_TO_BUILD[@]} services: ${SERVICES_TO_BUILD[*]}"
    
    for service in "${SERVICES_TO_BUILD[@]}"; do
        if [[ -n "${SERVICES[$service]}" ]]; then
            build_image "$service" "${SERVICES[$service]}"
        else
            print_error "Unknown service: $service"
            exit 1
        fi
    done
    
    # Push images if requested
    if [ "$PUSH_IMAGES" = true ]; then
        push_images
        display_image_uris
        generate_ecs_task_definition
    else
        print_warning "Images built but not pushed (--no-push flag used)"
    fi
    
    print_success "ECR build process completed!"
}

# Run main function with all arguments
main "$@"