import React from 'react';
import './ProblemOverview.css';

export default function ProblemOverview({ name, category, explanation, whyExpanded, onStart }) {
  return (
    <div className="po-container animate-fade-in">
      <div className="po-badge-row">
        <span className="po-category-badge">{category}</span>
        <span className="po-studio-tag">FORGE ALGO LABORATORY</span>
      </div>

      <h1 className="po-title">{name}</h1>

      <div className="po-card">
        <div className="po-card-glow" />
        <h3 className="po-card-title">THE CORE IDEA</h3>
        <p className="po-card-desc">{explanation}</p>
        {whyExpanded && <p className="po-card-sub">{whyExpanded}</p>}
      </div>

      <div className="po-instructions">
        <h4 className="po-instr-title">Studio Sandbox Controls</h4>
        <ul className="po-instr-list">
          <li>Use <strong>Spacebar</strong> to play or pause the step execution.</li>
          <li>Use <strong>Arrow Keys (← / →)</strong> to step backward and forward.</li>
          <li>Toggle between <strong>Beginner</strong> and <strong>Interview</strong> modes anytime.</li>
        </ul>
      </div>

      <button className="po-start-btn" onClick={onStart}>
        <span>Begin Laboratory Sandbox</span>
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M8 5v14l11-7z"/>
        </svg>
      </button>
    </div>
  );
}
