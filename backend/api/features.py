from fastapi import APIRouter

router = APIRouter()

@router.get("/features")
def features():
    return {
        "capabilities": [
            "Gemini proxy",
            "Planner validation",
            "FAISS RAG retrieval",
            "Release-readiness agent",
            "Agent run persistence",
            "History listing",
            "Evidence-backed recommendations"
        ]
    }

