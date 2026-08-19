import React from 'react';

export default function SortingRenderer({ state }) {
  const { array, comparing, swapping, sortedIndices } = state;
  const maxVal = Math.max(...array, 1);

  return (
    <div className="viz-canvas viz-canvas--sorting">
      <div className="sorting-bars-container">
        {array.map((val, idx) => {
          const isComp = comparing && comparing.includes(idx);
          const isSwap = swapping && swapping.includes(idx);
          const isSorted = sortedIndices && sortedIndices.includes(idx);
          const heightPercent = Math.max((val / maxVal) * 100, 15);

          return (
            <div key={idx} className="sort-bar-column">
              <span className="sort-bar-val">{val}</span>
              <div
                className={`sort-bar ${isSwap ? 'sort-bar--swap' : isComp ? 'sort-bar--comp' : isSorted ? 'sort-bar--sorted' : ''}`}
                style={{ height: `${heightPercent}%` }}
              />
              <span className="sort-bar-idx">[{idx}]</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
