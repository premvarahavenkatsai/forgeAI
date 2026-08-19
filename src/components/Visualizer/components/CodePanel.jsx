import React, { useRef, useEffect } from 'react';
import './CodePanel.css';

export default function CodePanel({ code = [], activeLine = null, codeExpression = '', codeValue = '' }) {
  const lineRefs = useRef({});

  // Auto-scroll active line into view smoothly
  useEffect(() => {
    if (activeLine && lineRefs.current[activeLine]) {
      lineRefs.current[activeLine].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeLine]);

  return (
    <div className="cp-container">
      <div className="cp-header">
        <span className="cp-header-title">SOURCE CODE</span>
        {activeLine != null ? (
          <span className="cp-line-badge">Line {activeLine}</span>
        ) : (
          <span className="cp-line-badge cp-line-badge--none">Overview</span>
        )}
      </div>

      {codeExpression && (
        <div className="cp-expression-bar">
          <span className="cp-expr-label">EXECUTING:</span>
          <code className="cp-expr-code">{codeExpression}</code>
          {codeValue && <span className="cp-expr-val">→ {codeValue}</span>}
        </div>
      )}

      <div className="cp-editor">
        <div className="cp-gutter" aria-hidden="true">
          {code.map((_, idx) => (
            <span
              key={idx}
              className={`cp-linenum ${activeLine === idx + 1 ? 'cp-linenum--active' : ''}`}
            >
              {idx + 1}
            </span>
          ))}
        </div>

        <div className="cp-lines">
          {code.map((lineStr, idx) => {
            const lineNum = idx + 1;
            const isActive = activeLine === lineNum;

            return (
              <div
                key={idx}
                ref={el => (lineRefs.current[lineNum] = el)}
                className={`cp-line ${isActive ? 'cp-line--active' : activeLine ? 'cp-line--inactive' : ''}`}
              >
                <span>{lineStr || ' '}</span>
                {isActive && codeExpression && (
                  <span className="cp-inline-tag">{codeExpression}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
