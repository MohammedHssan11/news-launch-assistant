from pathlib import Path
import os
import faiss
import pickle
from sentence_transformers import SentenceTransformer

# =========================
# PATH SETUP (FIX)
# =========================
BASE_DIR = Path(__file__).resolve().parent.parent   # backend/
DOCS_PATH = BASE_DIR / "seeds" / "news_docs"
RAG_DIR = BASE_DIR / "rag"

INDEX_PATH = RAG_DIR / "index.faiss"
META_PATH = RAG_DIR / "meta.pkl"

# =========================
# MODEL
# =========================
model = SentenceTransformer("all-MiniLM-L6-v2")

def build_index():
    docs = []
    sources = []

    for fname in os.listdir(DOCS_PATH):
        with open(DOCS_PATH / fname, "r", encoding="utf-8") as f:
            text = f.read()
            docs.append(text)
            sources.append(fname)

    embeddings = model.encode(docs)

    index = faiss.IndexFlatL2(embeddings.shape[1])
    index.add(embeddings)

    faiss.write_index(index, str(INDEX_PATH))

    with open(META_PATH, "wb") as f:
        pickle.dump({"docs": docs, "sources": sources}, f)

    print("✅ FAISS index built successfully")

if __name__ == "__main__":
    build_index()
