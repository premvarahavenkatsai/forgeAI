import React from 'react';

export default function StackRenderer({ state }) {
  const { stack, poppedElement, animatingElement, animType } = state;

  return (
    <div className="viz-canvas viz-canvas--stack">
      <div className="stack-container">
        <div className="stack-top-indicator">
          <span>TOP OF STACK</span>
          <span className="down-arrow">↓</span>
        </div>

        {poppedElement !== undefined && animType === 'pop' && (
          <div className="stack-popped-item animate-pop">
            <span>POP →</span>
            <div className="stack-item stack-item--popped">{poppedElement}</div>
          </div>
        )}

        <div className="stack-frame-box">
          {stack.length === 0 ? (
            <div className="stack-empty-msg">[ Stack is Empty ]</div>
          ) : (
            stack.slice().reverse().map((item, reverseIdx) => {
              const actualIdx = stack.length - 1 - reverseIdx;
              const isTop = reverseIdx === 0;
              const isNewPush = isTop && animType === 'push';

              return (
                <div
                  key={actualIdx}
                  className={`stack-item ${isTop ? 'stack-item--top' : ''} ${isNewPush ? 'animate-push' : ''}`}
                >
                  <span className="item-val">{item}</span>
                  {isTop && <span className="top-badge">TOP</span>}
                </div>
              );
            })
          )}
        </div>

        <div className="stack-base">
          <span>BOTTOM OF STACK</span>
        </div>
      </div>
    </div>
  );
}
