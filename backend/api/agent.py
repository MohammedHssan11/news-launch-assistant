from fastapi import APIRouter, HTTPException
from agents.release_readiness import run_agent
from utils.json_cleaner import extract_json
from db.session import SessionLocal
from db.models import AgentRun
import traceback
from datetime import datetime

router = APIRouter()


# =========================
# Title Generator (NEW)
# =========================
def generate_run_title(plan: dict, result: dict) -> str:
    """
    Generate a human-readable title for the history sidebar
    """
    readiness = result.get("readiness", "UNKNOWN")

    steps = plan.get("plan", [])
    if steps and isinstance(steps, list):
        main_step = steps[0].get("step", "Launch Review")
    else:
        main_step = "Launch Review"

    return f"{main_step} — {readiness}"


@router.post("/agent/run")
def run_release_agent(payload: dict):
    """
    Run Release Readiness Agent
    ---------------------------
    Input:
      {
        "plan": {...}
      }

    Output:
      {
        "result": {
            "readiness": "LOW|MEDIUM|HIGH",
            "score": number,
            "recommendations": [string]
        },
        "evidence": [...]
      }
    """

    plan = payload.get("plan")
    if not plan:
        raise HTTPException(status_code=422, detail="plan is required")

    # =========================
    # Run Agent
    # =========================
    try:
        agent_result = run_agent(plan)
    except Exception:
        print("❌ AGENT EXECUTION FAILED")
        traceback.print_exc()

        fallback = {
            "readiness": "LOW",
            "score": 0,
            "recommendations": [
                "Agent execution failed. Check backend logs."
            ]
        }

        return {
            "result": fallback,
            "evidence": []
        }

    # =========================
    # Parse LLM Output
    # =========================
    try:
        structured = extract_json(agent_result.get("agent_output", ""))
    except Exception:
        structured = {
            "readiness": "LOW",
            "score": 0,
            "recommendations": [
                "AI output could not be parsed into valid JSON."
            ]
        }

    evidence = agent_result.get("evidence", [])

    # =========================
    # Generate History Title
    # =========================
    title = generate_run_title(plan, structured)

    # =========================
    # Persist Agent Run
    # =========================
    try:
        db = SessionLocal()
        db.add(
            AgentRun(
                title=title,                 
                input_plan=plan,
                result=structured,
                evidence=evidence
            )
        )
        db.commit()
    except Exception:
        print("⚠️ Failed to persist agent run")
        traceback.print_exc()
    finally:
        db.close()

    return {
        "result": structured,
        "evidence": evidence,
        "title": title         
    }
