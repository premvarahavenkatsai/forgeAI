import React, { useState } from 'react';
import './StepCard.css';

export default function StepCard({
  currentStep,
  totalSteps,
  operation,
  operationType = 'read',
  explanation,
  whyExpandedContent = '',
  interviewNote = '',
  isBeginnerMode = true,
  onToggleMode,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const getOpBadgeClass = () => {
    switch (operationType) {
      case 'create': return 'sc-op-badge--create';
      case 'insert': return 'sc-op-badge--insert';
      case 'negate': return 'sc-op-badge--negate';
      case 'push': return 'sc-op-badge--push';
      case 'pop': return 'sc-op-badge--pop';
      case 'compare': return 'sc-op-badge--compare';
      case 'swap': return 'sc-op-badge--swap';
      case 'skip': return 'sc-op-badge--skip';
      case 'found': return 'sc-op-badge--found';
      case 'not_found': return 'sc-op-badge--notfound';
      case 'transition': return 'sc-op-badge--transition';
      case 'complete': return 'sc-op-badge--complete';
      default: return 'sc-op-badge--read';
    }
  };

  return (
    <div className="sc-container">
      {/* Top row: step info and study mode toggler */}
      <div className="sc-header">
        <span className="sc-step-count">
          STEP <strong className="text-accent">{currentStep + 1}</strong> OF <strong>{totalSteps}</strong>
        </span>

        <div className="sc-mode-toggle-wrap">
          <span className={`sc-mode-lbl ${isBeginnerMode ? 'active' : ''}`}>Beginner</span>
          <button
            className={`sc-mode-switch ${!isBeginnerMode ? 'switched' : ''}`}
            onClick={onToggleMode}
            aria-label="Toggle learning mode"
          >
            <div className="sc-mode-knob" />
          </button>
          <span className={`sc-mode-lbl ${!isBeginnerMode ? 'active' : ''}`}>Interview</span>
        </div>
      </div>

      {/* Main card content */}
      <div className="sc-main">
        <div className="sc-op-row">
          <span className={`sc-op-badge ${getOpBadgeClass()}`}>{operationType.toUpperCase()}</span>
          <h2 className="sc-op-title">{operation || 'Executing...'}</h2>
        </div>

        {/* Dynamic content depending on study mode */}
        {isBeginnerMode ? (
          <p className="sc-explanation">{explanation || 'Processing algorithm step...'}</p>
        ) : (
          <div className="sc-interview">
            <div className="sc-interview-lead">Interview Insight:</div>
            <p className="sc-interview-note">{interviewNote || explanation || 'Analyzing complexity and state changes.'}</p>
          </div>
        )}

        {/* Why / Deep concept drawer */}
        {whyExpandedContent && isBeginnerMode && (
          <div className="sc-why-wrapper">
            <button
              className={`sc-why-toggle-btn ${isOpen ? 'open' : ''}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              <span>{isOpen ? 'Hide Detail' : 'Why this step?'}</span>
              <svg className="sc-arrow-icon" viewBox="0 0 24 24" width="16" height="16">
                <path fill="currentColor" d="M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6-6-6 1.41-1.41z"/>
              </svg>
            </button>

            {isOpen && (
              <div className="sc-why-drawer animate-slide-down">
                <p>{whyExpandedContent}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
