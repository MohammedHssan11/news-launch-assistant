from sqlalchemy import Column, Integer, String, JSON, DateTime
from datetime import datetime
from db.session import Base

class AgentRun(Base):
    __tablename__ = "agent_runs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)   # 👈 NEW
    input_plan = Column(JSON, nullable=False)
    result = Column(JSON, nullable=False)
    evidence = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
