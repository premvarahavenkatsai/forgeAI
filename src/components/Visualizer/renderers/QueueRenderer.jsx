import React from 'react';

export default function QueueRenderer({ state }) {
  const { queue, dequeuedElement } = state;

  return (
    <div className="viz-canvas viz-canvas--queue">
      <div className="queue-container">
        <div className="queue-direction-labels">
          <span className="badge badge-emerald">FRONT (DEQUEUE EXITS HERE)</span>
          <span className="badge badge-accent">REAR (ENQUEUE ENTERS HERE)</span>
        </div>

        <div className="queue-track">
          {dequeuedElement !== undefined && (
            <div className="queue-item queue-item--dequeued animate-dequeue">
              <span>DEQUEUED</span>
              <span className="item-val">{dequeuedElement}</span>
            </div>
          )}

          {queue.length === 0 ? (
            <div className="queue-empty-msg">[ Queue is Empty ]</div>
          ) : (
            queue.map((item, idx) => {
              const isFront = idx === 0;
              const isRear = idx === queue.length - 1;

              return (
                <div
                  key={idx}
                  className={`queue-item ${isFront ? 'queue-item--front' : ''} ${isRear ? 'queue-item--rear' : ''}`}
                >
                  <span className="item-val">{item}</span>
                  <div className="queue-badge-col">
                    {isFront && <span className="cell-badge badge-emerald">FRONT</span>}
                    {isRear && <span className="cell-badge badge-accent">REAR</span>}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
