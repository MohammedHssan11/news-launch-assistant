from fastapi import APIRouter, HTTPException
from api.gemini import generate
from utils.json_cleaner import extract_json

router = APIRouter()

PLANNER_PROMPT = """
You are a launch planning assistant.

Given a project idea, output STRICT JSON with this schema ONLY:

{
  "plan": [
    {"step": string, "description": string}
  ],
  "risks": [
    {"risk": string, "impact": "low|medium|high"}
  ],
  "owners": [
    {"area": string, "owner": string}
  ],
  "metrics": [
    {"metric": string, "target": string}
  ]
}

Do not include any text outside JSON.
"""

@router.post("/planner/validate")
def validate_plan(payload: dict):
    idea = payload.get("idea")
    if not idea:
        raise HTTPException(status_code=400, detail="idea is required")

    try:
        
        response_text = generate(
            PLANNER_PROMPT + "\nProject idea:\n" + idea
        )

        structured = extract_json(response_text)

        return {
            "validated_plan": structured
        }

    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
