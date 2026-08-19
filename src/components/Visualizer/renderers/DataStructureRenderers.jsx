import React from 'react';
import './renderers.css';

// ── Array Renderer ─────────────────────────────────────────────────
export function ArrayRenderer({ array, activeIndex, eliminated, pointers = {}, label }) {
  if (!array) return null;
  return (
    <div className="r-array-wrap">
      {label && <div className="r-section-label">{label}</div>}
      {/* Pointer badges above */}
      <div className="r-pointer-row top">
        {array.map((_, i) => (
          <div key={i} className="r-pointer-cell">
            {pointers.mid === i && <span className="r-ptr r-ptr--mid">MID</span>}
          </div>
        ))}
      </div>

      {/* Array cells */}
      <div className="r-array-row">
        {array.map((val, i) => {
          const isActive = activeIndex === i;
          const isEliminated = eliminated && eliminated[i];
          const isLeft = pointers.left === i;
          const isRight = pointers.right === i;
          const isMid = pointers.mid === i;
          const isFound = pointers.foundIdx === i;
          const isWindow = pointers.left != null && i >= pointers.left && i <= pointers.right && !pointers.foundIdx;
          const isEntering = pointers.enteringIdx === i;
          const isLeaving = pointers.leavingIdx === i;

          return (
            <div key={i}
              className={[
                'r-cell',
                isActive ? 'r-cell--active' : '',
                isEliminated ? 'r-cell--elim' : '',
                isMid ? 'r-cell--mid' : '',
                isFound ? 'r-cell--found' : '',
                isWindow ? 'r-cell--window' : '',
                isEntering ? 'r-cell--entering' : '',
                isLeaving ? 'r-cell--leaving' : '',
              ].filter(Boolean).join(' ')}
            >
              {isEntering && <span className="r-cell-badge r-badge--add">+add</span>}
              {isLeaving && <span className="r-cell-badge r-badge--sub">-sub</span>}
              <span className="r-cell-val">{val}</span>
              <span className="r-cell-idx">[{i}]</span>
            </div>
          );
        })}
      </div>

      {/* Pointer badges below */}
      <div className="r-pointer-row bottom">
        {array.map((_, i) => (
          <div key={i} className="r-pointer-cell">
            {pointers.left === i && <span className="r-ptr r-ptr--left">L</span>}
            {pointers.right === i && <span className="r-ptr r-ptr--right">R</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Set Renderer ───────────────────────────────────────────────────
export function SetRenderer({ values = [], insertedValue, duplicateValue, checkingValue, label }) {
  return (
    <div className="r-set-wrap">
      {label && <div className="r-section-label">{label}</div>}
      <div className="r-set-label-row">
        <span className="r-ds-type-badge">SET</span>
        <span className="r-ds-meta">{values.length} element{values.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="r-set-row">
        {values.length === 0 && (
          <div className="r-set-empty">empty</div>
        )}
        {values.map((v, i) => {
          const isInserted = v === insertedValue;
          const isDuplicate = v === duplicateValue;
          const isChecked = v === checkingValue;
          return (
            <div key={i}
              className={[
                'r-set-bubble',
                isInserted ? 'r-set-bubble--inserted' : '',
                isDuplicate ? 'r-set-bubble--dupe' : '',
                isChecked ? 'r-set-bubble--check' : '',
              ].filter(Boolean).join(' ')}
            >
              {v}
            </div>
          );
        })}
        {duplicateValue != null && !values.includes(duplicateValue) === false && (
          <div className="r-dupe-indicator">
            {duplicateValue} already exists ✓
          </div>
        )}
      </div>
    </div>
  );
}

// ── Set Complete (first-pass summary) ─────────────────────────────
export function SetCompleteRenderer({ values = [], range }) {
  const rangeArr = Array.from({ length: range }, (_, i) => i + 1);
  return (
    <div className="r-set-complete-wrap">
      <SetRenderer values={values} label="SEEN SET" />
      <div className="r-range-compare">
        <div className="r-section-label">RANGE 1 → {range}</div>
        <div className="r-range-row">
          {rangeArr.map(n => {
            const inSet = values.includes(n);
            return (
              <div key={n} className={`r-range-cell ${inSet ? 'r-range-cell--found' : 'r-range-cell--missing'}`}>
                <span className="r-range-num">{n}</span>
                <span className="r-range-mark">{inSet ? '✓' : '✕'}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Binary Search Renderer ─────────────────────────────────────────
export function BinarySearchRenderer({ array, left, right, mid, target, eliminated, foundIdx }) {
  if (!array) return null;
  return (
    <div className="r-bs-wrap">
      <div className="r-section-label">TARGET: <strong>{target}</strong></div>
      <ArrayRenderer
        array={array}
        activeIndex={mid != null ? mid : foundIdx}
        eliminated={eliminated}
        pointers={{ left, right, mid, foundIdx }}
      />
      <div className="r-bs-legend">
        <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--viz-amber)' }} />MID</span>
        <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--viz-accent)' }} />LEFT</span>
        <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--viz-red)' }} />RIGHT</span>
        <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--viz-muted)' }} />ELIMINATED</span>
      </div>
    </div>
  );
}

// ── Hash Map Renderer ──────────────────────────────────────────────
export function HashMapRenderer({ entries = [], current, searching, insertedKey, missedKey, matchedKey }) {
  return (
    <div className="r-hm-wrap">
      <div className="r-ds-type-badge" style={{ marginBottom: '0.5rem' }}>MAP</div>
      {entries.length === 0 ? (
        <div className="r-set-empty">empty</div>
      ) : (
        <div className="r-hm-table">
          <div className="r-hm-row r-hm-row--head">
            <span>KEY (value)</span>
            <span>VALUE (index)</span>
            <span>STATUS</span>
          </div>
          {entries.map((e, i) => {
            const isMatch = e.key === matchedKey;
            const isNew = e.key === insertedKey;
            const isSearching = e.key === searching;
            return (
              <div key={i}
                className={[
                  'r-hm-row',
                  isMatch ? 'r-hm-row--match' : '',
                  isNew ? 'r-hm-row--new' : '',
                  isSearching ? 'r-hm-row--search' : '',
                ].filter(Boolean).join(' ')}
              >
                <span className="mono">{e.key}</span>
                <span className="mono text-accent">→ [{e.value}]</span>
                <span>
                  {isMatch && <span className="r-badge r-badge--found">MATCH</span>}
                  {isNew && <span className="r-badge r-badge--insert">NEW</span>}
                  {isSearching && !isMatch && <span className="r-badge r-badge--check">LOOKUP</span>}
                </span>
              </div>
            );
          })}
        </div>
      )}
      {searching != null && (
        <div className="r-hm-searching">
          Searching for complement: <strong>{searching}</strong>
          {missedKey != null && <span className="r-badge r-badge--miss" style={{ marginLeft: '0.5rem' }}>MISS</span>}
        </div>
      )}
    </div>
  );
}

// ── Sliding Window Renderer ────────────────────────────────────────
export function SlidingWindowRenderer({ array, left, right, windowSum, maxSum, k, enteringIdx, leavingIdx, isMax }) {
  if (!array) return null;
  return (
    <div className="r-sw-wrap">
      <div className="r-sw-stats">
        <div className="r-sw-stat">
          <span className="r-sw-stat-lbl">WINDOW SUM</span>
          <span className="r-sw-stat-val text-accent">{windowSum ?? '—'}</span>
        </div>
        <div className={`r-sw-stat ${isMax ? 'r-sw-stat--max' : ''}`}>
          <span className="r-sw-stat-lbl">MAX SUM</span>
          <span className="r-sw-stat-val text-emerald">{maxSum ?? '—'}{isMax ? ' 🔥' : ''}</span>
        </div>
        <div className="r-sw-stat">
          <span className="r-sw-stat-lbl">WINDOW SIZE K</span>
          <span className="r-sw-stat-val">{k}</span>
        </div>
      </div>
      <ArrayRenderer
        array={array}
        pointers={{ left: left ?? undefined, right: right ?? undefined, enteringIdx, leavingIdx }}
      />
    </div>
  );
}

// ── Stack Renderer ─────────────────────────────────────────────────
export function StackRenderer({ items = [], incoming, leaving }) {
  return (
    <div className="r-stack-wrap">
      <div className="r-ds-type-badge">STACK (LIFO)</div>

      {incoming != null && (
        <div className="r-stack-incoming animate-push-in">
          <div className="r-stack-item r-stack-item--incoming">
            <span className="r-stack-val">{incoming}</span>
            <span className="r-stack-arrow">↓ pushing</span>
          </div>
        </div>
      )}

      <div className="r-stack-frame">
        {items.length === 0 && <div className="r-set-empty">empty stack</div>}
        {[...items].reverse().map((val, i) => {
          const isTop = i === 0;
          const isLeaving = val === leaving && isTop;
          return (
            <div key={i}
              className={[
                'r-stack-item',
                isTop ? 'r-stack-item--top' : '',
                isLeaving ? 'r-stack-item--leaving' : '',
              ].filter(Boolean).join(' ')}
            >
              <span className="r-stack-val">{val}</span>
              {isTop && <span className="r-stack-top-label">← TOP</span>}
            </div>
          );
        })}
      </div>
      <div className="r-stack-base">BOTTOM</div>
    </div>
  );
}

// ── Negation Array Renderer ────────────────────────────────────────
export function NegationArrayRenderer({ values = [], sourceIdx, targetIdx, negatedIdx, skipIdx, checkIdx }) {
  return (
    <div className="r-array-wrap">
      <div className="r-section-label">ARRAY (negation marks)</div>
      <div className="r-array-row">
        {values.map((v, i) => {
          const isNeg = v < 0;
          const isSource = i === sourceIdx;
          const isTarget = i === targetIdx;
          const isNegated = i === negatedIdx;
          const isSkip = i === skipIdx;
          const isCheck = i === checkIdx;
          return (
            <div key={i}
              className={[
                'r-cell',
                isSource ? 'r-cell--active' : '',
                isTarget ? 'r-cell--mid' : '',
                isNeg ? 'r-cell--neg' : '',
                isNegated ? 'r-cell--negate-anim' : '',
                isSkip ? 'r-cell--skip' : '',
                isCheck ? (v > 0 ? 'r-cell--found' : 'r-cell--elim') : '',
              ].filter(Boolean).join(' ')}
            >
              <span className="r-cell-val">{v}</span>
              <span className="r-cell-idx">[{i}]</span>
              {isNeg && <span className="r-cell-neg-mark">✓</span>}
            </div>
          );
        })}
      </div>
      <div className="r-neg-legend">
        <span className="r-neg-lbl">Negative = visited &nbsp;|&nbsp; Positive = missing</span>
      </div>
    </div>
  );
}

// ── Cyclic Array Renderer ──────────────────────────────────────────
export function CyclicArrayRenderer({ values = [], currentIdx, correctIdx, swapA, swapB, checkIdx }) {
  return (
    <div className="r-array-wrap">
      <div className="r-section-label">ARRAY (cyclic sort)</div>
      <div className="r-pointer-row top">
        {values.map((v, i) => (
          <div key={i} className="r-pointer-cell">
            {i === correctIdx && <span className="r-ptr r-ptr--mid">CORRECT</span>}
          </div>
        ))}
      </div>
      <div className="r-array-row">
        {values.map((v, i) => {
          const isCorrectPlace = v === i + 1;
          const isCurrent = i === currentIdx;
          const isSwapA = i === swapA;
          const isSwapB = i === swapB;
          const isCheck = i === checkIdx;
          return (
            <div key={i}
              className={[
                'r-cell',
                isCurrent ? 'r-cell--active' : '',
                isSwapA || isSwapB ? 'r-cell--swap' : '',
                isCheck && isCorrectPlace ? 'r-cell--found' : '',
                isCheck && !isCorrectPlace ? 'r-cell--mid' : '',
              ].filter(Boolean).join(' ')}
            >
              <span className="r-cell-val">{v}</span>
              <span className="r-cell-idx">[{i}]</span>
              {isCheck && <span className="r-cell-expect">exp:{i + 1}</span>}
            </div>
          );
        })}
      </div>
      <div className="r-pointer-row bottom">
        {values.map((_, i) => (
          <div key={i} className="r-pointer-cell">
            {i === currentIdx && <span className="r-ptr r-ptr--left">i</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Result Renderer ────────────────────────────────────────────────
export function ResultRenderer({ values = [] }) {
  return (
    <div className="r-result-wrap">
      <div className="r-result-label">RESULT</div>
      <div className="r-result-row">
        {values.length === 0 ? (
          <div className="r-set-empty">[ ]</div>
        ) : (
          values.map((v, i) => (
            <div key={i} className="r-result-item">
              {v}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
