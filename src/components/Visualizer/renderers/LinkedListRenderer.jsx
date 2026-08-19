import React from 'react';

export default function LinkedListRenderer({ state }) {
  const { nodes, links, pointers } = state;
  const prev = pointers?.prev;
  const curr = pointers?.curr;
  const next = pointers?.next;

  return (
    <div className="viz-canvas viz-canvas--linked-list">
      <div className="ll-container">
        <div className="ll-head-label">HEAD POINTER ↓</div>

        <div className="ll-nodes-row">
          {nodes.map((val, idx) => {
            const isPrev = prev === idx;
            const isCurr = curr === idx;
            const isNext = next === idx;

            // Check link direction from this node
            const linkFromThis = links?.find(l => l.from === idx);
            const linkDirection = linkFromThis ? (linkFromThis.to < idx ? '←' : '→') : null;

            return (
              <React.Fragment key={idx}>
                <div className={`ll-node ${isCurr ? 'll-node--curr' : ''} ${isPrev ? 'll-node--prev' : ''} ${isNext ? 'll-node--next' : ''}`}>
                  <div className="ll-node-val">{val}</div>
                  <div className="ll-node-next-box">next</div>

                  <div className="ll-pointers">
                    {isPrev && <span className="cell-badge badge-blue">prev</span>}
                    {isCurr && <span className="cell-badge badge-amber">curr</span>}
                    {isNext && <span className="cell-badge badge-emerald">next</span>}
                  </div>
                </div>

                {idx < nodes.length - 1 && (
                  <div className={`ll-arrow ${linkDirection === '←' ? 'll-arrow--reversed' : ''}`}>
                    {linkDirection === '←' ? '←' : '→'}
                  </div>
                )}
              </React.Fragment>
            );
          })}
          <div className="ll-null-node">NULL</div>
        </div>
      </div>
    </div>
  );
}
