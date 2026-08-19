import React from 'react';

export default function SlidingWindowRenderer({ state }) {
  const { array, window, windowSum, maxSum, enteringIndex, leavingIndex, isNewMax } = state;
  const left = window?.left;
  const right = window?.right;

  return (
    <div className="viz-canvas viz-canvas--sliding-window">
      <div className="sw-stats-bar">
        <div className="sw-stat-box">
          <span className="sw-lbl">CURRENT WINDOW SUM</span>
          <span className="sw-val text-accent">{windowSum}</span>
        </div>
        <div className={`sw-stat-box ${isNewMax ? 'sw-stat-box--newmax' : ''}`}>
          <span className="sw-lbl">MAXIMUM SUBARRAY SUM</span>
          <span className="sw-val text-emerald">{maxSum} {isNewMax ? '🔥' : ''}</span>
        </div>
      </div>

      <div className="sw-array-row">
        {array.map((val, i) => {
          const inWindow = left !== undefined && i >= left && i <= right;
          const isEntering = i === enteringIndex;
          const isLeaving = i === leavingIndex;

          return (
            <div
              key={i}
              className={`sw-cell ${inWindow ? 'sw-cell--in-window' : ''} ${isEntering ? 'sw-cell--entering' : ''} ${isLeaving ? 'sw-cell--leaving' : ''}`}
            >
              <span className="cell-val">{val}</span>
              <span className="cell-idx">[{i}]</span>

              {isEntering && <span className="sw-badge sw-badge--add">+ADD</span>}
              {isLeaving && <span className="sw-badge sw-badge--sub">-SUB</span>}
            </div>
          );
        })}
      </div>

      {left !== undefined && (
        <div className="sw-window-indicator">
          <span>WINDOW REGION [INDEX {left} ... {right}]</span>
        </div>
      )}
    </div>
  );
}
