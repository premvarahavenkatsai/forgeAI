import React from 'react';

export default function RecursionRenderer({ state }) {
  const { callStack } = state;

  return (
    <div className="viz-canvas viz-canvas--recursion">
      <div className="rec-container">
        <div className="rec-header">
          <span className="badge badge-accent">CALL STACK FRAMES (DEPTH: {callStack.length})</span>
          <span className="mono text-muted">Base Case Termination & Stack Unwinding</span>
        </div>

        <div className="rec-stack-list">
          {callStack.slice().reverse().map((frame, idx) => {
            const isTop = idx === 0;
            const isResolved = frame.returnVal !== 'pending';

            return (
              <div
                key={idx}
                className={`rec-frame ${isTop ? 'rec-frame--top' : ''} ${isResolved ? 'rec-frame--resolved' : ''}`}
              >
                <div className="rec-frame-header">
                  <span className="rec-fn mono">{frame.fn}</span>
                  {isTop && <span className="badge badge-amber">ACTIVE FRAME</span>}
                </div>
                <div className="rec-frame-body">
                  <span>n = {frame.n}</span>
                  <span className="rec-ret">Return Value: <strong>{frame.returnVal}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
