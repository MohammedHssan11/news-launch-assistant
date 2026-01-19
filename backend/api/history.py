from fastapi import APIRouter, HTTPException
from db.session import SessionLocal
from db.models import AgentRun

router = APIRouter()


# ===============================
# GET /history
# ===============================
@router.get("/history")
def list_history(limit: int = 20):
    """
    Return recent agent runs (for sidebar)
    """
    db = SessionLocal()
    try:
        runs = (
            db.query(AgentRun)
            .order_by(AgentRun.created_at.desc())
            .limit(limit)
            .all()
        )

        return [
            {
                "id": r.id,
                "title": r.title,
                "created_at": r.created_at,
                "readiness": r.result.get("readiness"),
                "score": r.result.get("score"),
            }
            for r in runs
        ]

    finally:
        db.close()


# ===============================
# GET /history/{id}
# ===============================
@router.get("/history/{run_id}")
def get_history_item(run_id: int):
    """
    Load full agent run (when user clicks a history item)
    """
    db = SessionLocal()
    try:
        run = db.query(AgentRun).filter(AgentRun.id == run_id).first()

        if not run:
            raise HTTPException(status_code=404, detail="History item not found")

        return {
            "id": run.id,
            "title": run.title,
            "created_at": run.created_at,
            "input_plan": run.input_plan,
            "result": run.result,
            "evidence": run.evidence,
        }

    finally:
        db.close()
