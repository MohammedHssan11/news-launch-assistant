import React from "react";

/**
 * HistorySidebar - The Intelligence Archive
 * Features: High-depth glassmorphism, kinetic selection indicators,
 * and industrial-grade typography.
 */
export default function HistorySidebar({
  history,
  selected,
  onSelect,
  onNewChat,
}) {
  return (
    <aside className="sidebar-shell">
      {/* BRANDING SECTION */}
      <div className="branding">
        <div className="logo-mark">
          <div className="pixel-grid">
            {[...Array(4)].map((_, i) => <span key={i} className="pixel"></span>)}
          </div>
          <span className="brand-name">AGGREGATOR<span className="accent">.AI</span></span>
        </div>
      </div>

      {/* NEW ACTION */}
      <div className="sidebar-action">
        <button className="new-analysis-btn" onClick={onNewChat}>
          <span className="plus-icon">+</span>
          <span className="btn-text">NEW ANALYSIS</span>
          <div className="btn-glow"></div>
        </button>
      </div>

      {/* CHRONOLOGICAL LOG */}
      <div className="history-viewport">
        <h4 className="sidebar-label">RECENT LOGS</h4>
        
        <div className="history-list">
          {history.length === 0 ? (
            <div className="empty-state">
              <p>NO TRACES FOUND</p>
              <div className="divider"></div>
            </div>
          ) : (
            history.map((run) => (
              <div
                key={run.id}
                className={`history-entry ${selected === run.id ? "is-active" : ""}`}
                onClick={() => onSelect(run)}
              >
                <div className="active-indicator"></div>
                
                <div className="entry-content">
                  <div className="entry-title">
                    {run.title || "UNTITLED_ANALYSIS_TRACE"}
                  </div>
                  <div className="entry-meta">
                    <span className="meta-prefix">TS //</span>
                    {new Date(run.created_at).toLocaleDateString([], {
                      month: 'short',
                      day: '2-digit',
                      year: '2-digit'
                    })}
                  </div>
                </div>

                <div className="entry-chevron">›</div>
              </div>
            ))
          )}
        </div>
      </div>

      <style jsx="true">{`
        .sidebar-shell {
          width: 280px;
          height: 100%;
          background: rgba(10, 10, 12, 0.8);
          backdrop-filter: blur(24px);
          border-right: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          z-index: 100;
        }

        .branding {
          padding: 2rem 1.5rem;
        }

        .logo-mark {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pixel-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }

        .pixel {
          width: 5px;
          height: 5px;
          background: #3b82f6;
          border-radius: 1px;
          box-shadow: 0 0 8px #3b82f6;
        }

        .brand-name {
          font-weight: 900;
          font-size: 0.85rem;
          letter-spacing: 0.15em;
          color: #fff;
        }

        .brand-name .accent {
          color: #3b82f6;
          opacity: 0.8;
        }

        .sidebar-action {
          padding: 0 1.5rem 2rem;
        }

        .new-analysis-btn {
          width: 100%;
          padding: 14px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
          border-radius: 8px;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .new-analysis-btn:hover {
          border-color: #3b82f6;
          background: rgba(59, 130, 246, 0.05);
        }

        .btn-glow {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
          transition: 0.5s;
        }

        .new-analysis-btn:hover .btn-glow {
          left: 100%;
        }

        .sidebar-label {
          font-size: 0.6rem;
          color: rgba(255, 255, 255, 0.2);
          letter-spacing: 0.2em;
          padding: 0 1.5rem 1rem;
          margin: 0;
        }

        .history-viewport {
          flex: 1;
          overflow-y: auto;
          scrollbar-width: none;
        }

        .history-list {
          display: flex;
          flex-direction: column;
        }

        .history-entry {
          position: relative;
          padding: 1rem 1.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all 0.2s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.02);
        }

        .history-entry:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .active-indicator {
          position: absolute;
          left: 0;
          width: 3px;
          height: 0%;
          background: #3b82f6;
          transition: height 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 0 10px #3b82f6;
        }

        .history-entry.is-active .active-indicator {
          height: 60%;
        }

        .history-entry.is-active {
          background: rgba(59, 130, 246, 0.05);
        }

        .entry-content {
          flex: 1;
        }

        .entry-title {
          font-size: 0.85rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.7);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }

        .entry-meta {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          color: rgba(255, 255, 255, 0.2);
        }

        .meta-prefix {
          color: #3b82f6;
          margin-right: 6px;
          opacity: 0.5;
        }

        .entry-chevron {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.1);
          transition: transform 0.3s ease;
        }

        .history-entry:hover .entry-chevron {
          transform: translateX(4px);
          color: #3b82f6;
        }

        .empty-state {
          padding: 2rem 1.5rem;
          text-align: center;
          opacity: 0.3;
        }

        .empty-state p {
          font-size: 0.6rem;
          letter-spacing: 0.1em;
        }
      `}</style>
    </aside>
  );
}