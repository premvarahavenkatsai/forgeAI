import React from 'react';

export default function HashMapRenderer({ state }) {
  const { array, mapEntries, currentIndex, searchingKey, matchedKey, matchedIndices, insertedKey, isMatch } = state;

  return (
    <div className="viz-canvas viz-canvas--hashmap">
      {/* Top Array Row */}
      <div className="hm-array-section">
        <span className="hm-section-title">INPUT ARRAY</span>
        <div className="hm-array-row">
          {array.map((val, idx) => {
            const isCurrent = idx === currentIndex;
            const isMatched = matchedIndices && matchedIndices.includes(idx);

            return (
              <div
                key={idx}
                className={`hm-cell ${isCurrent ? 'hm-cell--current' : ''} ${isMatched ? 'hm-cell--matched' : ''}`}
              >
                <span className="cell-val">{val}</span>
                <span className="cell-idx">[{idx}]</span>
                {isCurrent && <span className="cell-badge badge-amber">i</span>}
                {isMatched && <span className="cell-badge badge-emerald">MATCH</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Visual Hash Table */}
      <div className="hm-table-section">
        <div className="hm-table-header">
          <span className="hm-table-title">HASH MAP TABLE (Value → Index)</span>
          {searchingKey !== undefined && (
            <span className="badge badge-accent">Searching Complement Key: {searchingKey}</span>
          )}
        </div>

        {mapEntries.length === 0 ? (
          <div className="hm-empty-msg">[ Hash Map is empty ]</div>
        ) : (
          <div className="hm-grid">
            <div className="hm-row hm-row--head">
              <span>KEY (Value)</span>
              <span>VALUE (Index)</span>
              <span>STATUS</span>
            </div>

            {mapEntries.map((entry, idx) => {
              const isSearchHit = searchingKey === entry.key;
              const isMatchHit = matchedKey === entry.key;
              const isNewInsert = insertedKey === entry.key;

              return (
                <div
                  key={idx}
                  className={`hm-row ${isMatchHit ? 'hm-row--match' : isSearchHit ? 'hm-row--search' : isNewInsert ? 'hm-row--insert' : ''}`}
                >
                  <span className="mono font-semibold">{entry.key}</span>
                  <span className="mono text-accent">index [{entry.value}]</span>
                  <span>
                    {isMatchHit && <span className="badge badge-emerald">MATCH HIT</span>}
                    {isSearchHit && !isMatchHit && <span className="badge badge-amber">LOOKUP</span>}
                    {isNewInsert && <span className="badge badge-blue">INSERTED</span>}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
