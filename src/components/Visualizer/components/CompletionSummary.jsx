import React from 'react';
import './CompletionSummary.css';

export default function CompletionSummary({ name, complexity = {}, bullets = [], onReset }) {
  return (
    <div className="cs-container animate-fade-in">
      <div className="cs-badge-row">
        <span className="cs-complete-badge">SANDBOX COMPLETE</span>
      </div>

      <h1 className="cs-title">You've finished {name}!</h1>

      {/* Complexity Card */}
      <div className="cs-grid">
        <div className="cs-metric-card">
          <span className="cs-metric-lbl">TIME COMPLEXITY</span>
          <span className="cs-metric-val text-accent">{complexity.time || 'O(n)'}</span>
        </div>
        <div className="cs-metric-card">
          <span className="cs-metric-lbl">SPACE COMPLEXITY</span>
          <span className="cs-metric-val text-emerald">{complexity.space || 'O(1)'}</span>
        </div>
      </div>

      {/* Learning Takeaways Card */}
      <div className="cs-card">
        <h3 className="cs-card-title">KEY TAKEAWAYS</h3>
        <ul className="cs-bullets">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="cs-bullet-item">
              <span className="cs-bullet-num">0{idx + 1}</span>
              <p className="cs-bullet-txt">{bullet}</p>
            </li>
          ))}
        </ul>
      </div>

      <button className="cs-reset-btn" onClick={onReset}>
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path fill="currentColor" d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
        </svg>
        <span>Restart Laboratory Sandbox</span>
      </button>
    </div>
  );
}
