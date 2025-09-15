from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import uvicorn

app = FastAPI(
    title="Learning Path Service",
    description="Dynamic learning path suggestions using AI",
    version="1.0.0"
)

class LearningRequest(BaseModel):
    topic: str
    skill_level: str = "beginner"  # beginner, intermediate, advanced
    goals: List[str] = []
    time_commitment: str = "flexible"  # daily, weekly, flexible

class LearningStep(BaseModel):
    step_number: int
    title: str
    description: str
    estimated_time: str
    resources: List[str]

class LearningPathResponse(BaseModel):
    topic: str
    skill_level: str
    total_steps: int
    estimated_duration: str
    learning_path: List[LearningStep]

@app.get("/")
def read_root():
    """Root endpoint for learning path service"""
    return {
        "service": "Learning Path Suggestions",
        "version": "1.0.0",
        "status": "healthy",
        "endpoints": {
            "generate": "/generate",
            "health": "/health"
        }
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "learning-path"}

@app.post("/generate", response_model=LearningPathResponse)
async def generate_learning_path(request: LearningRequest):
    """Generate a personalized learning path"""
    try:
        # Mock learning path generation - replace with actual AI implementation
        topic = request.topic
        skill_level = request.skill_level
        
        # Generate mock learning steps
        mock_steps = [
            LearningStep(
                step_number=1,
                title=f"Introduction to {topic}",
                description=f"Learn the fundamentals of {topic} and its core concepts",
                estimated_time="2-3 hours",
                resources=["Online documentation", "Tutorial videos", "Practice exercises"]
            ),
            LearningStep(
                step_number=2,
                title=f"Hands-on Practice with {topic}",
                description=f"Apply your knowledge through practical {topic} projects",
                estimated_time="4-6 hours",
                resources=["Code examples", "Project templates", "Community forums"]
            ),
            LearningStep(
                step_number=3,
                title=f"Advanced {topic} Concepts",
                description=f"Dive deeper into advanced {topic} topics and best practices",
                estimated_time="6-8 hours",
                resources=["Advanced tutorials", "Research papers", "Expert blogs"]
            )
        ]
        
        return LearningPathResponse(
            topic=topic,
            skill_level=skill_level,
            total_steps=len(mock_steps),
            estimated_duration="2-3 weeks",
            learning_path=mock_steps
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Learning path generation failed: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8003)