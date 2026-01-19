import { useEffect, useState, useCallback } from "react";
import { api } from "./api/client";

// Component Imports
import AgentForm from "./components/AgentForm";
import AgentResult from "./components/AgentResult";
import EvidenceList from "./components/EvidenceList";
import HistorySidebar from "./components/HistorySidebar";
import Loader from "./components/Loader";

/**
 * ARCHITECTURAL NOTE: 
 * Using a 2027+ "Zen" Layout. 
 * Sidebar is locked for navigational stability. 
 * Workspace uses a responsive flex-column with high-end glassmorphism.
 */

export default function App() {
  const [history, setHistory] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [evidence, setEvidence] = useState([]);

  // Fetch history with memoized callback for performance
  const loadHistory = useCallback(async () => {
    try {
      const res = await api.get("/history?limit=20");
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to sync history metrics:", err);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const selectHistory = async (run) => {
    if (loading) return;
    setLoading(true);
    setSelectedId(run.id);

    try {
      const res = await api.get(`/history/${run.id}`);
      setResult(res.data.result);
      setEvidence(res.data.evidence);
    } catch (err) {
      console.error("Trace retrieval error:", err);
    } finally {
      setLoading(false);
    }
  };

  const runAgent = async (payload) => {
    setLoading(true);
    setSelectedId(null);
    setResult(null);
    setEvidence([]);

    try {
      const res = await api.post("/agent/run", payload);
      setResult(res.data.result);
      setEvidence(res.data.evidence);
      await loadHistory();
    } catch (err) {
      // Soft-UI notification would go here
      console.error("Agent execution failed");
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setSelectedId(null);
    setResult(null);
    setEvidence([]);
  };

  return (
    <div className="app-shell">
      {/* SIDEBAR: Glass-morphic nav with blurred backdrop 
      */}
      <aside className="sidebar-container">
        <HistorySidebar
          history={history}
          selected={selectedId}
          onSelect={selectHistory}
          onNewChat={newChat}
        />
      </aside>

      {/* MAIN WORKSPACE: High-contrast, depth-focused area
      */}
      <main className="workspace">
        <header className="workspace-header">
          <div className="brand-glitch" data-text="LAUNCH ASSISTANT">
            LAUNCH ASSISTANT <span className="version-tag">v2.0.27</span>
          </div>
        </header>

        <section className="content-scroller">
          <div className="content-width-container">
            
            {/* Input Layer: Always present but adjusts position based on result state */}
            <div className={`form-stage ${result ? 'minimized' : 'centered'}`}>
              <AgentForm onSubmit={runAgent} loading={loading} />
            </div>

            {/* Response Layer: Using conditional rendering with CSS transitions */}
            <div className="response-stage">
              {loading && (
                <div className="loader-overlay">
                  <Loader label="Synthesizing Agent Intelligence..." />
                </div>
              )}

              {!loading && !result && (
                <div className="hero-state">
                  <div className="hero-icon">✦</div>
                  <h1>Ready for Liftoff?</h1>
                  <p>Input your aggregator parameters to begin a deep-readiness audit.</p>
                </div>
              )}

              {result && !loading && (
                <div className="fade-in-up">
                  <AgentResult result={result} />
                  
                  {evidence.length > 0 && (
                    <div className="evidence-section">
                      <h3 className="section-label">Source Evidence & RAG Trace</h3>
                      <EvidenceList evidence={evidence} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* GLOBAL STYLES/3D EFFECTS 
        (In a production environment, these tokens are handled via CSS modules or styled-components)
      */}
      <style jsx="true">{`
        .app-shell {
          display: flex;
          height: 100vh;
          background-color: #050505;
          color: #e4e4e7;
          overflow: hidden;
          font-family: 'Inter', system-ui, sans-serif;
        }

        .workspace {
          flex: 1;
          display: flex;
          flex-direction: column;
          position: relative;
          background: radial-gradient(circle at 50% 0%, #111 0%, #050505 100%);
        }

        .workspace-header {
          padding: 1.5rem 3rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .brand-glitch {
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.2em;
          color: #3b82f6;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .version-tag {
          font-size: 0.6rem;
          padding: 2px 6px;
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 4px;
          opacity: 0.6;
        }

        .content-scroller {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
          perspective: 1000px; /* Prepares for 3D interactions */
        }

        .content-width-container {
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
        }

        .hero-state {
          text-align: center;
          margin-top: 15vh;
          animation: fadeInUp 0.8s ease-out;
        }

        .hero-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #3b82f6;
          text-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
        }

        .section-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          margin: 3rem 0 1rem 0;
          color: rgba(255,255,255,0.4);
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .fade-in-up {
          animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}