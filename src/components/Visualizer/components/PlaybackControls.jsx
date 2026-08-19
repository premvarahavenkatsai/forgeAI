import React from 'react';
import './PlaybackControls.css';

export default function PlaybackControls({
  isPlaying,
  playbackSpeed,
  onPlayPause,
  onNext,
  onPrev,
  onReset,
  onChangeSpeed,
}) {
  return (
    <div className="pc-container">
      {/* Action Buttons */}
      <div className="pc-actions">
        <button
          className="pc-btn pc-btn--secondary"
          onClick={onReset}
          title="Reset to start (R)"
          aria-label="Reset algorithm"
        >
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path fill="currentColor" d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
          </svg>
          <span>Reset</span>
        </button>

        <button
          className="pc-btn pc-btn--secondary"
          onClick={onPrev}
          title="Previous step (Left Arrow)"
          aria-label="Previous step"
        >
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
          <span>Prev</span>
        </button>

        <button
          className={`pc-btn pc-btn--primary ${isPlaying ? 'pc-btn--playing' : ''}`}
          onClick={onPlayPause}
          title="Play / Pause (Spacebar)"
          aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
        >
          {isPlaying ? (
            <>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
              <span>Pause</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path fill="currentColor" d="M8 5v14l11-7z"/>
              </svg>
              <span>Play</span>
            </>
          )}
        </button>

        <button
          className="pc-btn pc-btn--secondary"
          onClick={onNext}
          title="Next step (Right Arrow)"
          aria-label="Next step"
        >
          <span>Next</span>
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      </div>

      {/* Speed Controls */}
      <div className="pc-speed-wrap">
        <span className="pc-speed-lbl">SPEED</span>
        <div className="pc-speed-btns">
          {[0.5, 1, 1.5, 2].map(speed => (
            <button
              key={speed}
              className={`pc-speed-btn ${playbackSpeed === speed ? 'active' : ''}`}
              onClick={() => onChangeSpeed(speed)}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard Shortcuts Prompt */}
      <div className="pc-shortcuts">
        <span className="shortcut-tag">Space</span> Play/Pause &nbsp;
        <span className="shortcut-tag">→</span> Next &nbsp;
        <span className="shortcut-tag">←</span> Prev &nbsp;
        <span className="shortcut-tag">R</span> Reset
      </div>
    </div>
  );
}
