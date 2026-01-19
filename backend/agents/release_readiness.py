from api.gemini import generate
from rag.retriever import retrieve

AGENT_PROMPT = """
You are a Release Readiness Evaluation Agent.

Return STRICT JSON ONLY.
NO markdown.
NO explanations.

JSON schema:
{
  "readiness": "LOW | MEDIUM | HIGH",
  "score": number,
  "recommendations": [string]
}
"""

def run_agent(plan: dict):
    # =========================
    # Build RAG query
    # =========================
    query = " ".join(
        step.get("description", "")
        for step in plan.get("plan", [])
    ) or "news aggregator privacy scalability licensing"

    evidence = retrieve(query)

    evidence_text = "\n".join(
        f"- {e['snippet']}" for e in evidence
    )

    prompt = (
        AGENT_PROMPT
        + "\nPLAN:\n"
        + str(plan)
        + "\nEVIDENCE:\n"
        + (evidence_text or "No external evidence available.")
    )

    response_text = generate(prompt)


    return {
        "agent_output": response_text,
        "evidence": evidence
    }
