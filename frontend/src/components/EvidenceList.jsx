import React from "react";

/**
 * EvidenceList - The RAG Trace Layer
 * Features: Monospace data visualization, source metadata tagging,
 * and high-fidelity "Archive" cards.
 */
export default function EvidenceList({ evidence }) {
  if (!evidence?.length) return null;

  return (
    <div className="evidence-container fade-in">
      <div className="evidence-header">
        <h4 className="evidence-title">
          <span className="icon">◈</span> SOURCE CONTEXT RETRIEVAL
        </h4>
        <div className="evidence-count">{evidence.length} Entries Synthesized</div>
      </div>

      <div className="evidence-stack">
        {evidence.map((item, i) => (
          <div 
            key={i} 
            className="evidence-card" 
            style={{ '--delay': `${i * 0.12}s` }}
          >
            <div className="card-left">
              <div className="source-tag">
                <span className="tag-hex">0x{i.toString(16).toUpperCase()}</span>
                <span className="tag-label">{item.source || "External Intelligence"}</span>
              </div>
              <div className="integrity-line"></div>
            </div>

            <div className="card-right">
              <div className="snippet-box">
                <p className="snippet-text">
                  <span className="quote-mark">“</span>
                  {item.snippet}
                  <span className="quote-mark">”</span>
                </p>
              </div>
              
              <div className="card-footer">
                <span className="timestamp">RAG VERIFIED DATA POINT</span>
                <div className="status-indicator">
                  <span className="pulse-bit"></span> STABLE
                </div>
              </div>
            </div>

            {/* Subtle scan-line effect for futuristic feel */}
            <div className="scan-line"></div>
          </div>
        ))}
      </div>

      <style jsx="true">{`
        .evidence-container {
          margin-top: 1rem;
          padding-bottom: 4rem;
        }

        .evidence-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding: 0 4px;
        }

        .evidence-title {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          color: #3b82f6;
          font-weight: 800;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .evidence-count {
          font-size: 0.65rem;
          color: rgba(255, 255, 255, 0.3);
          font-family: 'JetBrains Mono', monospace;
        }

        .evidence-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .evidence-card {
          display: grid;
          grid-template-columns: 140px 1fr;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          opacity: 0;
          animation: slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: var(--delay);
        }

        .card-left {
          background: rgba(255, 255, 255, 0.02);
          padding: 1rem;
          border-right: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .source-tag {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .tag-hex {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          color: rgba(255, 255, 255, 0.2);
        }

        .tag-label {
          font-size: 0.7rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.8);
          word-break: break-all;
        }

        .card-right {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .snippet-text {
          font-family: 'JetBrains Mono', 'Courier New', monospace;
          font-size: 0.85rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.6);
          margin: 0;
          position: relative;
        }

        .quote-mark {
          color: #3b82f6;
          font-weight: bold;
          font-size: 1.2rem;
          margin: 0 4px;
          opacity: 0.4;
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 8px;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
        }

        .timestamp {
          font-size: 0.6rem;
          letter-spacing: 0.05em;
          color: rgba(255, 255, 255, 0.2);
        }

        .status-indicator {
          font-size: 0.6rem;
          font-weight: 800;
          color: #10b981;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .pulse-bit {
          width: 4px;
          height: 4px;
          background: #10b981;
          border-radius: 50%;
          animation: bitPulse 1.5s infinite;
        }

        .scan-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
          animation: scanMove 4s linear infinite;
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes bitPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.2); }
        }

        @keyframes scanMove {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
}