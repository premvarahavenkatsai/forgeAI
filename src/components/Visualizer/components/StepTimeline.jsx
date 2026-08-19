import React, { useRef, useEffect } from 'react';
import './StepTimeline.css';

export default function StepTimeline({ currentStep, totalSteps, states = [], onJumpToStep }) {
  const containerRef = useRef(null);

  // Auto-scroll the timeline to keep the active step centered
  useEffect(() => {
    if (containerRef.current) {
      const activeEl = containerRef.current.querySelector('.st-dot-wrap--active');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentStep]);

  return (
    <div className="st-container">
      <div className="st-scroll-area" ref={containerRef}>
        <div className="st-track">
          {states.map((state, idx) => {
            const isActive = idx === currentStep;
            const isCompleted = idx < currentStep;
            const isPhaseTransition = state.isTransition;
            const isAlgComplete = state.isComplete;

            // Get dot class
            let dotClass = '';
            if (isActive) dotClass = 'st-dot--active';
            else if (isAlgComplete) dotClass = 'st-dot--complete';
            else if (isPhaseTransition) dotClass = 'st-dot--transition';
            else if (isCompleted) dotClass = 'st-dot--passed';

            return (
              <button
                key={idx}
                className={`st-dot-wrap ${isActive ? 'st-dot-wrap--active' : ''}`}
                onClick={() => onJumpToStep(idx)}
                title={`Jump to Step ${idx + 1}: ${state.operation}`}
                aria-label={`Step ${idx + 1}`}
              >
                <span className="st-dot-num">{idx + 1}</span>
                <div className={`st-dot ${dotClass}`} />
                <span className="st-dot-label">
                  {state.isComplete ? 'Complete' : state.operationType.toUpperCase()}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
