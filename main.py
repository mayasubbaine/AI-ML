from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI(
    title="AI/ML Assignment Main API",
    description="Main API Gateway for AI/ML Microservices",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    """Root endpoint providing service information"""
    return {
        "message": "AI/ML Assignment API Gateway",
        "services": {
            "text_summarization": "http://localhost:8001",
            "qa_documents": "http://localhost:8002", 
            "learning_path": "http://localhost:8003",
            "flowise": "http://localhost:3000"
        },
        "status": "healthy"
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)