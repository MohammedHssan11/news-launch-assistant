import React from "react";

/**
 * Loader - The Intelligence Synthesis Visualization
 * Features: Triple-orbital rotation, glowing core pulse, 
 * and high-fidelity status labeling.
 */
export default function Loader({ label = "PROCESSING DATA..." }) {
  return (
    <div className="loader-container fade-in">
      <div className="loader-visual">
        {/* Triple Orbital System */}
        <div className="orbit outer"></div>
        <div className="orbit mid"></div>
        <div className="orbit inner"></div>
        
        {/* The Intelligence Core */}
        <div className="core">
          <div className="core-glow"></div>
        </div>
      </div>

      <div className="loader-text-group">
        <span className="loader-label">{label}</span>
        <div className="progress-bar-container">
          <div className="progress-bar-shimmer"></div>
        </div>
      </div>

      <style jsx="true">{`
        .loader-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          padding: 3rem;
          height: 300px;
        }

        .loader-visual {
          position: relative;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .orbit {
          position: absolute;
          border-radius: 50%;
          border: 1px solid transparent;
        }

        .orbit.outer {
          width: 100%;
          height: 100%;
          border-top-color: #3b82f6;
          animation: spin 2s linear infinite;
        }

        .orbit.mid {
          width: 70%;
          height: 70%;
          border-right-color: rgba(59, 130, 246, 0.4);
          animation: spin 1.5s linear infinite reverse;
        }

        .orbit.inner {
          width: 40%;
          height: 40%;
          border-bottom-color: #10b981;
          animation: spin 1s cubic-bezier(0.5, 0, 0.5, 1) infinite;
        }

        .core {
          width: 12px;
          height: 12px;
          background: #fff;
          border-radius: 50%;
          position: relative;
          box-shadow: 0 0 15px #3b82f6;
        }

        .core-glow {
          position: absolute;
          top: -100%;
          left: -100%;
          width: 300%;
          height: 300%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
          animation: pulse 2s ease-in-out infinite;
        }

        .loader-text-group {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .loader-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.3em;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
        }

        .progress-bar-container {
          width: 120px;
          height: 2px;
          background: rgba(255, 255, 255, 0.05);
          position: relative;
          overflow: hidden;
          margin: 0 auto;
        }

        .progress-bar-shimmer {
          position: absolute;
          width: 40%;
          height: 100%;
          background: linear-gradient(90deg, transparent, #3b82f6, transparent);
          animation: loadingSlide 1.5s infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 1; }
        }

        @keyframes loadingSlide {
          from { left: -50%; }
          to { left: 150%; }
        }
      `}</style>
    </div>
  );
}