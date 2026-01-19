from pathlib import Path
import faiss, pickle
from sentence_transformers import SentenceTransformer

BASE_DIR = Path(__file__).resolve().parent.parent
RAG_DIR = BASE_DIR / "rag"

INDEX_PATH = RAG_DIR / "index.faiss"
META_PATH = RAG_DIR / "meta.pkl"

model = SentenceTransformer("all-MiniLM-L6-v2")

index = faiss.read_index(str(INDEX_PATH))
with open(META_PATH, "rb") as f:
    meta = pickle.load(f)

def retrieve(query, k=3):
    q_emb = model.encode([query])
    _, I = index.search(q_emb, k)

    results = []
    for idx in I[0]:
        results.append({
            "source": meta["sources"][idx],
            "snippet": meta["docs"][idx][:200]
        })

    return results
