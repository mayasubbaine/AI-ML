# AI/ML Assignment Makefile
# Comprehensive Docker operations and development commands

# Variables
PYTHON = python
PIP = pip
NPM = npm
DOCKER = docker
DOCKER_COMPOSE = docker-compose

# Default target
.PHONY: help
help:
	@echo "AI/ML Assignment - Available Commands:"
	@echo ""
	@echo "Docker Operations:"
	@echo "  build         - Build all Docker images"
	@echo "  up            - Start all services with Docker Compose"
	@echo "  down          - Stop all services and remove containers"
	@echo "  restart       - Restart all services"
	@echo "  logs          - Show logs from all services"
	@echo "  logs-service  - Show logs from specific service (e.g., make logs-service SERVICE=frontend)"
	@echo ""
	@echo "Development:"
	@echo "  dev           - Start services in development mode"
	@echo "  install       - Install all dependencies"
	@echo "  test          - Run tests for all services"
	@echo "  health        - Check health of all services"
	@echo "  clean         - Clean up Docker resources"
	@echo ""
	@echo "Individual Services:"
	@echo "  run-main      - Run main API service locally"
	@echo "  run-text      - Run text summarization service locally"
	@echo "  run-qa        - Run Q&A documents service locally"
	@echo "  run-learning  - Run learning path service locally"
	@echo "  run-frontend  - Run frontend development server"

# Docker Compose Operations
.PHONY: build
build:
	@echo "Building all Docker images..."
	$(DOCKER_COMPOSE) build --no-cache

.PHONY: up
up:
	@echo "Starting all services..."
	$(DOCKER_COMPOSE) up -d
	@echo "Services are starting up. Use 'make logs' to see output."
	@echo "Access points:"
	@echo "  - Frontend: http://localhost:3001"
	@echo "  - Main API: http://localhost:8000"
	@echo "  - Flowise: http://localhost:3000"
	@echo "  - Text Summarization: http://localhost:8001"
	@echo "  - Q&A Documents: http://localhost:8002"
	@echo "  - Learning Path: http://localhost:8003"

.PHONY: down
down:
	@echo "Stopping all services..."
	$(DOCKER_COMPOSE) down

.PHONY: restart
restart:
	@echo "Restarting all services..."
	$(DOCKER_COMPOSE) restart

.PHONY: logs
logs:
	@echo "Showing logs from all services (Ctrl+C to exit):"
	$(DOCKER_COMPOSE) logs -f

.PHONY: logs-service
logs-service:
	@echo "Showing logs from $(SERVICE) service:"
	$(DOCKER_COMPOSE) logs -f $(SERVICE)

# Development Mode
.PHONY: dev
dev:
	@echo "Starting frontend in development mode..."
	cd client && $(NPM) run dev

.PHONY: install
install:
	@echo "Installing backend dependencies..."
	$(PIP) install -r requirements.txt
	@echo "Installing frontend dependencies..."
	cd client && $(NPM) install

# Testing
.PHONY: test
test:
	@echo "Running health checks for all services..."
	@echo "Make sure services are running first with 'make up'"
	@curl -f http://localhost:8000/health || echo "Main API not responding"
	@curl -f http://localhost:8001/health || echo "Text summarization not responding"
	@curl -f http://localhost:8002/health || echo "Q&A documents not responding"
	@curl -f http://localhost:8003/health || echo "Learning path not responding"

# Health Check
.PHONY: health
health:
	@echo "Checking health of all services..."
	$(DOCKER_COMPOSE) ps
	@echo ""
	@echo "Service health status:"
	@curl -s http://localhost:8000/health | grep -o '"status":"[^"]*"' || echo "Main API: DOWN"
	@curl -s http://localhost:8001/health | grep -o '"status":"[^"]*"' || echo "Text Summarization: DOWN"
	@curl -s http://localhost:8002/health | grep -o '"status":"[^"]*"' || echo "Q&A Documents: DOWN"
	@curl -s http://localhost:8003/health | grep -o '"status":"[^"]*"' || echo "Learning Path: DOWN"

# Cleanup
.PHONY: clean
clean:
	@echo "Cleaning up Docker resources..."
	$(DOCKER_COMPOSE) down -v --remove-orphans
	$(DOCKER) system prune -f
	$(DOCKER) volume prune -f
	rm -rf client/node_modules
	rm -rf client/dist
	rm -rf client/.vite

# Individual Service Development (Local)
.PHONY: run-main
run-main:
	@echo "Starting main API service locally..."
	uvicorn main:app --reload --host 0.0.0.0 --port 8000

.PHONY: run-text
run-text:
	@echo "Starting text summarization service locally..."
	cd services/text-summarization && uvicorn api:app --reload --host 0.0.0.0 --port 8001

.PHONY: run-qa
run-qa:
	@echo "Starting Q&A documents service locally..."
	cd services/qa-documents && uvicorn api:app --reload --host 0.0.0.0 --port 8002

.PHONY: run-learning
run-learning:
	@echo "Starting learning path service locally..."
	cd services/learning-path && uvicorn api:app --reload --host 0.0.0.0 --port 8003

.PHONY: run-frontend
run-frontend:
	@echo "Starting frontend development server..."
	cd client && $(NPM) run dev

# Quick Start
.PHONY: quick-start
quick-start: build up
	@echo "Quick start completed! All services are running."
	@echo "Visit http://localhost:3001 to access the application."