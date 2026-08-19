import React from 'react';

export default function ArrayPointerRenderer({ state }) {
  const { array, pointers, eliminated, isMatch } = state;
  const left = pointers?.left;
  const right = pointers?.right;
  const mid = pointers?.mid;

  return (
    <div className="viz-canvas viz-canvas--array">
      <div className="viz-array-container">
        <div className="viz-pointers-row top-pointers">
          {array.map((_, i) => (
            <div key={i} className="pointer-cell">
              {mid === i && <span className="viz-badge badge-amber animate-bounce">MID</span>}
            </div>
          ))}
        </div>

        <div className="viz-cells-row">
          {array.map((val, i) => {
            const isElim = eliminated && eliminated[i];
            const isMid = mid === i;
            const isBoundLeft = left === i;
            const isBoundRight = right === i;
            const isTargetMatch = isMatch && isMid;

            return (
              <div
                key={i}
                className={`viz-cell ${isElim ? 'viz-cell--eliminated' : ''} ${isMid ? 'viz-cell--mid' : ''} ${isTargetMatch ? 'viz-cell--match' : ''}`}
              >
                <span className="viz-cell-val">{val}</span>
                <span className="viz-cell-idx">[{i}]</span>
              </div>
            );
          })}
        </div>

        <div className="viz-pointers-row bottom-pointers">
          {array.map((_, i) => (
            <div key={i} className="pointer-cell">
              {left === i && <span className="viz-badge badge-blue">LEFT</span>}
              {right === i && <span className="viz-badge badge-red">RIGHT</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
