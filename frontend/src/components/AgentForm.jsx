import { useState } from "react";

/**
 * AgentForm - 2027 Edition
 * Features: Interactive focus states, kinetic button feedback, 
 * and high-contrast "Command" typography.
 */
export default function AgentForm({ onSubmit, loading }) {
  const [idea, setIdea] = useState("");

  const submit = (e) => {
    e.preventDefault(); // Prevent accidental refresh
    if (!idea.trim() || loading) return;

    onSubmit({
      plan: {
        plan: [{ step: "Launch MVP", description: idea }],
        risks: [],
        owners: [],
        metrics: [],
      },
    });
  };

  return (
    <div className="agent-input-panel">
      <div className="input-header">
        <div className="status-indicator">
          <div className={`dot ${loading ? 'pulse' : 'ready'}`}></div>
          <span className="label">{loading ? "ENGINE ACTIVE" : "SYSTEM READY"}</span>
        </div>
        <h3 className="input-title">Mission Parameters</h3>
      </div>

      <div className={`input-container ${idea.length > 0 ? 'has-content' : ''}`}>
        <textarea
          rows="5"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe your launch strategy, target audience, and aggregator goals..."
          className="futuristic-textarea"
          disabled={loading}
        />
        
        {/* Decorative corner accents for a "HUD" feel */}
        <div className="corner-accent top-left"></div>
        <div className="corner-accent bottom-right"></div>
      </div>

      <div className="action-bar">
        <p className="input-hint">
          {idea.length < 10 ? "Detail your plan for better RAG context..." : "Context depth: Optimal"}
        </p>
        
        <button 
          onClick={submit} 
          disabled={loading || !idea.trim()} 
          className={`launch-btn ${loading ? 'loading' : ''}`}
        >
          {loading ? (
            <div className="btn-content">
              <span className="spinner"></span>
              <span>ANALYZING...</span>
            </div>
          ) : (
            <div className="btn-content">
              <span>EXECUTE AGENT</span>
              <span className="arrow">→</span>
            </div>
          )}
        </button>
      </div>

      <style jsx="true">{`
        .agent-input-panel {
          background: rgba(20, 20, 22, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .input-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .input-title {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: rgba(255, 255, 255, 0.5);
          margin: 0;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }

        .dot.ready { background: #3b82f6; box-shadow: 0 0 10px #3b82f6; }
        .dot.pulse { 
          background: #f59e0b; 
          animation: blink 1s infinite alternate; 
        }

        .label {
          font-size: 0.6rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.3);
        }

        .input-container {
          position: relative;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 12px;
          padding: 2px;
          transition: border-color 0.3s;
        }

        .futuristic-textarea {
          width: 100%;
          background: transparent;
          border: none;
          color: #fff;
          padding: 16px;
          font-size: 1rem;
          line-height: 1.6;
          resize: none;
          outline: none;
          font-family: 'Inter', sans-serif;
        }

        .futuristic-textarea::placeholder {
          color: rgba(255, 255, 255, 0.15);
        }

        .action-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
        }

        .input-hint {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.3);
          margin: 0;
        }

        .launch-btn {
          background: #fff;
          color: #000;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .launch-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(255, 255, 255, 0.1);
          background: #3b82f6;
          color: #fff;
        }

        .launch-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.3);
        }

        .btn-content {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(0,0,0,0.1);
          border-top-color: #000;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .corner-accent {
          position: absolute;
          width: 8px;
          height: 8px;
          border: 1px solid rgba(59, 130, 246, 0.4);
        }
        .top-left { top: 0; left: 0; border-right: none; border-bottom: none; }
        .bottom-right { bottom: 0; right: 0; border-left: none; border-top: none; }

        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes blink { from { opacity: 0.4; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}