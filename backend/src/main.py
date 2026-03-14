"""FastAPI app: /analyze and /health."""

import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .ollama_client import analyze_story
from .schemas import AnalyzeRequest, AnalyzeResponse

load_dotenv()

app = FastAPI(
    title="Story-to-Dev API",
    description="Analyze user stories and produce R&D, steps, and IDE prompt via Ollama.",
)

origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    os.getenv("CORS_ORIGIN", "http://localhost:5173"),
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    """Health check for load balancers and monitoring."""
    return {"status": "ok"}


@app.post("/analyze", response_model=AnalyzeResponse)
def analyze(req: AnalyzeRequest) -> AnalyzeResponse:
    """Analyze user story and return R&D, steps, library steps, IDE prompt."""
    try:
        return analyze_story(
            user_story=req.user_story,
            tech_stack=req.tech_stack,
            context=req.context,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
