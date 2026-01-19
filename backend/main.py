from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.gemini import router as gemini_router
from api.planner import router as planner_router
from api.agent import router as agent_router
from api.history import router as history_router
from api.features import router as features_router

app = FastAPI(title="News Aggregator Launch Assistant")

# =========================
# CORS (🔥 REQUIRED)
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],        # dev mode
    allow_credentials=True,
    allow_methods=["*"],       
    allow_headers=["*"],
)

# =========================
# Health & echo
# =========================
@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/echo")
def echo(data: dict):
    return {"received": data}

# =========================
# Routers
# =========================
app.include_router(gemini_router)
app.include_router(planner_router)
app.include_router(agent_router)
app.include_router(history_router)
app.include_router(features_router)
