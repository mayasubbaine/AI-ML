# Docker Setup Guide for AI/ML Assignment

This guide explains how to run the AI/ML Assignment project using Docker containers.

## 🏗️ **Architecture Overview**

The project consists of the following containerized services:

| Service | Port | Description |
|---------|------|-------------|
| **Frontend** | 3001 | React application with Vite and TailwindCSS |
| **Main API** | 8000 | FastAPI gateway service |
| **Flowise** | 3000 | Visual AI workflow orchestration |
| **Text Summarization** | 8001 | LangChain-based text summarization service |
| **Q&A Documents** | 8002 | Document question answering service |
| **Learning Path** | 8003 | Dynamic learning path suggestion service |

## 🚀 **Quick Start**

### Prerequisites
- Docker (version 20.10+)
- Docker Compose (version 1.29+)
- 8GB+ RAM recommended
- 10GB+ free disk space

### Option 1: Using Startup Scripts (Recommended)

**Windows:**
```cmd
.\\start-docker.bat
```

**Linux/Mac:**
```bash
chmod +x start-docker.sh
./start-docker.sh
```

### Option 2: Using Make Commands

```bash
# Build and start all services
make quick-start

# Or step by step
make build
make up
```

### Option 3: Manual Docker Compose

```bash
# Build all images
docker-compose build

# Start all services
docker-compose up -d

# Check status
docker-compose ps
```

## 📊 **Service Management**

### Starting Services
```bash
# Start all services
docker-compose up -d

# Start specific service
docker-compose up -d frontend
```

### Stopping Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Viewing Logs
```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f frontend
docker-compose logs -f main-api
```

### Health Checks
```bash
# Check service status
make health

# Or manually
curl http://localhost:8000/health
curl http://localhost:8001/health
curl http://localhost:8002/health
curl http://localhost:8003/health
```

## 🔧 **Configuration**

### Environment Variables

Create or modify `.env` file:

```env
# Flowise Configuration
FLOWISE_USERNAME=admin
FLOWISE_PASSWORD=admin123
FLOWISE_API_URL=http://localhost:3000

# LLM Provider Configuration
LLM_PROVIDER=openrouter
LLM_MODEL=gpt-3.5-turbo
LLM_API_KEY=your_api_key_here

# Frontend Configuration
VITE_API_URL=http://localhost:8000
VITE_FLOWISE_API_URL=http://localhost:3000
```

### Volume Mounts

- `./uploads:/app/uploads` - Document uploads persistence
- `./chroma_db:/app/chroma_db` - Vector database persistence
- `flowise_data:/root/.flowise` - Flowise configuration persistence

## 🌐 **Access Points**

Once all services are running:

- **Frontend Application**: http://localhost:3001
- **Main API Documentation**: http://localhost:8000/docs
- **Flowise UI**: http://localhost:3000
- **Text Summarization API**: http://localhost:8001/docs
- **Q&A Documents API**: http://localhost:8002/docs
- **Learning Path API**: http://localhost:8003/docs

## 🛠️ **Development Workflow**

### Development Mode

For development with live reload:

```bash
# Frontend development
cd client
npm run dev

# Backend services (in separate terminals)
uvicorn main:app --reload --port 8000
cd services/text-summarization && uvicorn api:app --reload --port 8001
cd services/qa-documents && uvicorn api:app --reload --port 8002
cd services/learning-path && uvicorn api:app --reload --port 8003
```

### Building Images

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build frontend

# Build without cache
docker-compose build --no-cache
```

### Debugging

```bash
# Enter running container
docker-compose exec frontend sh
docker-compose exec main-api bash

# View container resource usage
docker stats

# Inspect container
docker-compose exec frontend env
```

## 🧪 **Testing**

### API Testing

```bash
# Run health checks
make test

# Test specific endpoints
curl -X POST http://localhost:8001/summarize \\n  -H \"Content-Type: application/json\" \\n  -d '{\"text\": \"Your text here\", \"max_length\": 100}'

curl -X POST http://localhost:8002/ask \\n  -H \"Content-Type: application/json\" \\n  -d '{\"question\": \"What is this about?\", \"document_id\": \"doc1\"}'
```

### Integration Testing

```bash
# Upload a document
curl -X POST http://localhost:8002/upload \\n  -F \"file=@/path/to/document.pdf\"

# Ask a question about it
curl -X POST http://localhost:8002/ask \\n  -H \"Content-Type: application/json\" \\n  -d '{\"question\": \"Summarize this document\", \"document_id\": \"document\"}'
```

## 📦 **Production Deployment**

### Docker Hub Images

To deploy to production, you can push images to Docker Hub:

```bash
# Tag images
docker tag aimlassignment_frontend:latest your-repo/aiml-frontend:latest
docker tag aimlassignment_main-api:latest your-repo/aiml-main-api:latest

# Push images
docker push your-repo/aiml-frontend:latest
docker push your-repo/aiml-main-api:latest
```

### Production Configuration

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'
services:
  frontend:
    environment:
      - NODE_ENV=production
      - VITE_API_URL=https://your-api-domain.com
  
  main-api:
    environment:
      - ENV=production
      - DEBUG=false
```

Deploy:
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## 🔍 **Troubleshooting**

### Common Issues

**Port conflicts:**
```bash
# Check what's using ports
netstat -tulpn | grep :3000
lsof -i :8000

# Kill processes
sudo kill -9 $(lsof -t -i:3000)
```

**Service not responding:**
```bash
# Restart specific service
docker-compose restart frontend

# Rebuild and restart
docker-compose up -d --build frontend
```

**Memory issues:**
```bash
# Check container resource usage
docker stats

# Increase Docker memory limit in Docker Desktop
# Or add to docker-compose.yml:
# mem_limit: 2g
```

**Volume permission issues:**
```bash
# Fix permissions
sudo chown -R $USER:$USER ./uploads
sudo chown -R $USER:$USER ./chroma_db
```

### Cleanup

```bash
# Clean up everything
make clean

# Or manually
docker-compose down -v --remove-orphans
docker system prune -f
docker volume prune -f
```

## 📈 **Monitoring**

### Service Health

```bash
# Check all service health
make health

# Check Docker container status
docker-compose ps

# Check resource usage
docker stats
```

### Logs Management

```bash
# Follow all logs
docker-compose logs -f

# Logs for specific service
docker-compose logs -f --tail=100 frontend

# Save logs to file
docker-compose logs > docker-logs.txt
```

## 🤝 **Contributing**

When adding new services:

1. Create service directory under `services/`
2. Add `Dockerfile` to the service directory
3. Update `docker-compose.yml` with new service
4. Update this README with new service information
5. Add health check endpoint to new service
6. Update `Makefile` with new service commands

---

**Need help?** Check the main [README.md](./README.md) or open an issue!