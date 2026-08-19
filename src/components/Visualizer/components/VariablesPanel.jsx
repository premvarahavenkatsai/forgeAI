import React from 'react';
import './VariablesPanel.css';

export default function VariablesPanel({ variables = {}, log = [] }) {
  const varKeys = Object.keys(variables);

  return (
    <div className="vp-container">
      <div className="vp-section">
        <div className="vp-header">
          <span className="vp-header-title">VARIABLES</span>
          <span className="vp-count-badge">{varKeys.length} active</span>
        </div>

        {varKeys.length === 0 ? (
          <div className="vp-empty">No active variables</div>
        ) : (
          <div className="vp-table">
            <div className="vp-row vp-row--head">
              <span>VARIABLE</span>
              <span>VALUE</span>
            </div>
            {varKeys.map(key => {
              const val = variables[key];
              // Format nicely if boolean or object
              let displayVal = val;
              if (typeof val === 'boolean') displayVal = val ? 'true' : 'false';
              else if (val === null) displayVal = 'null';
              else if (typeof val === 'object') displayVal = JSON.stringify(val);

              return (
                <div className="vp-row" key={key}>
                  <span className="vp-key mono">{key}</span>
                  <span className="vp-val mono">{String(displayVal)}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="vp-section vp-section--log">
        <div className="vp-header">
          <span className="vp-header-title">TRACE LOG</span>
        </div>

        <div className="vp-log-list">
          {log.length === 0 ? (
            <div className="vp-empty">Empty log</div>
          ) : (
            [...log].reverse().map((entry, idx) => (
              <div className="vp-log-item" key={idx}>
                <span className="vp-log-step">#{entry.step + 1}</span>
                <span className={`vp-log-op-type vp-log-op-type--${entry.operationType}`}>
                  {entry.operationType}
                </span>
                <span className="vp-log-desc">{entry.operation}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
