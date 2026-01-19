import os
from fastapi import APIRouter, HTTPException
from dotenv import load_dotenv
from google import genai

# =========================
# LOAD ENV
# =========================
load_dotenv()

API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    raise RuntimeError("❌ GOOGLE_API_KEY is not set")

# =========================
# GEMINI CLIENT (NEW SDK)
# =========================
client = genai.Client(api_key=API_KEY)

MODEL_NAME = "gemini-2.5-flash"

router = APIRouter()

# =========================
# SHARED GENERATE FUNCTION
# =========================
def generate(prompt: str) -> str:
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=prompt
    )
    return response.text


@router.post("/ai/gemini")
def gemini_proxy(payload: dict):
    prompt = payload.get("prompt")
    if not prompt:
        raise HTTPException(status_code=400, detail="Prompt is required")

    try:
        return {
            "model": MODEL_NAME,
            "output": generate(prompt)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
