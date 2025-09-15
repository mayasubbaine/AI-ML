from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import uvicorn

app = FastAPI(
    title="Text Summarization Service",
    description="AI-powered text summarization using LangChain",
    version="1.0.0"
)

class TextRequest(BaseModel):
    text: str
    max_length: int = 150

class SummaryResponse(BaseModel):
    summary: str
    original_length: int
    summary_length: int

@app.get("/")
def read_root():
    """Root endpoint for text summarization service"""
    return {
        "service": "Text Summarization",
        "version": "1.0.0",
        "status": "healthy",
        "endpoints": {
            "summarize": "/summarize",
            "health": "/health"
        }
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "text-summarization"}

@app.post("/summarize", response_model=SummaryResponse)
async def summarize_text(request: TextRequest):
    """Summarize the provided text"""
    try:
        # Mock summarization for now - replace with actual LangChain implementation
        text = request.text
        if len(text) < 50:
            raise HTTPException(status_code=400, detail="Text too short for summarization")
        
        # Simple mock summary (first few sentences)
        sentences = text.split('. ')
        summary = '. '.join(sentences[:2]) + '.'
        
        return SummaryResponse(
            summary=summary,
            original_length=len(text),
            summary_length=len(summary)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Summarization failed: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)