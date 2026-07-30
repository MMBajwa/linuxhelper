from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys
sys.path.append("..")

from ml.reteriver import search_command
from ml.response_enhancer import add_contextual_tips

app = FastAPI(title="LinuxLab AI API", version="1.0.0")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    query: str

class CommandResponse(BaseModel):
    command: str
    description: str
    category: str
    example_output: str = ""
    man_reference: str = ""

@app.get("/")
def home():
    return {
        "message": "LinuxLab AI Assistant Running",
        "version": "1.0.0",
        "endpoints": {
            "health": "GET /",
            "ask": "POST /ask"
        }
    }

@app.post("/ask")
def ask_command(request: QueryRequest):
    """
    Search for relevant Linux commands based on natural language query
    with intelligent suggestions
    """
    try:
        if not request.query or len(request.query.strip()) == 0:
            raise HTTPException(status_code=400, detail="Query cannot be empty")
        
        results = search_command(request.query)
        
        if not results:
            return {
                "query": request.query,
                "results": [],
                "tips": [],
                "message": "No matching commands found"
            }
        
        # Enhance results with AI suggestions
        enhanced = add_contextual_tips(request.query, results)
        
        return {
            "query": request.query,
            "results": enhanced['results'],
            "tips": enhanced['tips'],
            "has_suggestions": enhanced['has_suggestions'],
            "count": len(results)
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}")