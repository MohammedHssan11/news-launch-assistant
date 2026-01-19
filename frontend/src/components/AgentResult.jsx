import React from "react";

/**
 * AgentResult - The Intelligence Output Layer
 * Features: Adaptive color-coding, geometric score visualization, 
 * and high-fidelity recommendation cards.
 */
export default function AgentResult({ result }) {
  if (!result) return null;

  // Logic to determine theme color based on readiness
  const isReady = result.readiness?.toLowerCase().includes("ready") || result.score > 70;
  const themeColor = isReady ? "#10b981" : "#f59e0b"; // Success Green vs Warning Gold

  return (
    <div className="result-container fade-in">
      <div className="result-header">
        <div className="readiness-brief">
          <span className="label">AUDIT COMPLETE</span>
          <h2 className="readiness-title">Launch Readiness Report</h2>
        </div>
        <div className="status-badge" style={{ borderColor: themeColor, color: themeColor }}>
          <span className="status-dot" style={{ backgroundColor: themeColor }}></span>
          {result.readiness?.toUpperCase()}
        </div>
      </div>

      <div className="metrics-grid">
        {/* SCORE GAUGE: A 3D-inspired circular readout */}
        <div className="metric-card score-card">
          <div className="score-circle" style={{ '--accent': themeColor }}>
            <div className="score-value">
              <span className="number">{result.score}</span>
              <span className="percent">%</span>
            </div>
            <svg className="score-svg">
              <circle cx="50" cy="50" r="45" className="bg"></circle>
              <circle 
                cx="50" cy="50" r="45" 
                className="progress" 
                style={{ strokeDasharray: `${result.score * 2.8} 283`, stroke: themeColor }}
              ></circle>
            </svg>
          </div>
          <div className="metric-info">
            <h4>Confidence Score</h4>
            <p>Based on retrieved context & market analysis</p>
          </div>
        </div>

        {/* SUMMARY: Key take-away area */}
        <div className="metric-card summary-card">
          <h4 className="card-subtitle">Executive Summary</h4>
          <p className="summary-text">
            The AI agent has processed your launch plan against current aggregator benchmarks. 
            The current trajectory is marked as <strong style={{ color: themeColor }}>{result.readiness}</strong>.
          </p>
        </div>
      </div>

      <div className="recommendations-section">
        <h3 className="section-title">Strategic Recommendations</h3>
        <div className="recommendations-grid">
          {result.recommendations?.map((r, i) => (
            <div key={i} className="rec-card" style={{ '--delay': `${i * 0.1}s` }}>
              <div className="rec-index">0{i + 1}</div>
              <p className="rec-text">{r}</p>
              <div className="rec-accent"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx="true">{`
        .result-container {
          margin-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .result-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .label {
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.4);
          font-weight: 700;
        }

        .readiness-title {
          font-size: 1.5rem;
          margin: 0.5rem 0 0 0;
          font-weight: 300;
          letter-spacing: -0.02em;
        }

        .status-badge {
          padding: 6px 12px;
          border-radius: 100px;
          border: 1px solid;
          font-size: 0.7rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.02);
          backdrop-filter: blur(4px);
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          box-shadow: 0 0 10px currentColor;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 1rem;
        }

        .metric-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .score-circle {
          position: relative;
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .score-svg {
          position: absolute;
          transform: rotate(-90deg);
          width: 100%;
          height: 100%;
        }

        .score-svg circle {
          fill: none;
          stroke-width: 6;
        }

        .score-svg .bg { stroke: rgba(255,255,255,0.05); }
        .score-svg .progress { 
          stroke-linecap: round; 
          transition: stroke-dasharray 1s ease-out;
        }

        .score-value {
          display: flex;
          align-items: baseline;
        }

        .score-value .number { font-size: 1.8rem; font-weight: 800; }
        .score-value .percent { font-size: 0.8rem; opacity: 0.5; }

        .metric-info h4 { font-size: 0.9rem; margin-bottom: 4px; }
        .metric-info p { font-size: 0.75rem; color: rgba(255,255,255,0.4); margin: 0; }

        .summary-card { flex-direction: column; align-items: flex-start; }
        .card-subtitle { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.5); }
        .summary-text { font-size: 0.95rem; line-height: 1.6; color: rgba(255,255,255,0.8); }

        .section-title { font-size: 0.8rem; text-transform: uppercase; color: rgba(255,255,255,0.3); margin-top: 1rem; }

        .recommendations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1rem;
        }

        .rec-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 1.25rem;
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          animation: cardSlideIn 0.5s ease-out forwards;
          animation-delay: var(--delay);
          opacity: 0;
        }

        .rec-card:hover {
          background: rgba(255,255,255,0.05);
          transform: translateY(-5px);
          border-color: rgba(255,255,255,0.1);
        }

        .rec-index {
          font-size: 0.6rem;
          font-weight: 800;
          color: #3b82f6;
          margin-bottom: 10px;
        }

        .rec-text { font-size: 0.85rem; line-height: 1.5; color: rgba(255,255,255,0.9); margin: 0; }

        .rec-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background: #3b82f6;
          transition: width 0.3s ease;
        }

        .rec-card:hover .rec-accent { width: 100%; }

        @keyframes cardSlideIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}