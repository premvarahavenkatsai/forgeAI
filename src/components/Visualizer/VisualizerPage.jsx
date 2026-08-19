import React, { useState, useEffect, useCallback } from 'react';
import { getAlgorithm, ALGORITHM_CATEGORIES, ALGORITHM_REGISTRY } from './engine/algorithmRegistry';
import CodePanel from './components/CodePanel';
import StepCard from './components/StepCard';
import VariablesPanel from './components/VariablesPanel';
import PlaybackControls from './components/PlaybackControls';
import StepTimeline from './components/StepTimeline';
import ProblemOverview from './components/ProblemOverview';
import CompletionSummary from './components/CompletionSummary';
import {
  ArrayRenderer,
  SetRenderer,
  SetCompleteRenderer,
  BinarySearchRenderer,
  HashMapRenderer,
  SlidingWindowRenderer,
  StackRenderer,
  NegationArrayRenderer,
  CyclicArrayRenderer,
  ResultRenderer,
} from './renderers/DataStructureRenderers';
import './VisualizerPage.css';

export default function VisualizerPage({ algorithmId, onExit, currentTheme, onToggleTheme }) {
  // 1. Fetch current algorithm definition
  const algorithm = getAlgorithm(algorithmId);

  // 2. State definitions
  const [approachIdx, setApproachIdx] = useState(0);
  const [customInput, setCustomInput] = useState(null);
  const [isBeginnerMode, setIsBeginnerMode] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [currentStep, setCurrentStep] = useState(0);
  const [showInputModal, setShowInputModal] = useState(false);

  // Form input states
  const [arrayInputText, setArrayInputText] = useState(
    JSON.stringify(algorithm.defaultInput?.array || [4, 3, 2, 7, 8, 2, 3, 1])
  );
  const [targetInputText, setTargetInputText] = useState(
    String(algorithm.defaultInput?.target ?? '')
  );
  const [kInputText, setKInputText] = useState(
    String(algorithm.defaultInput?.k ?? '')
  );
  const [stackOpsText, setStackOpsText] = useState(
    JSON.stringify(
      algorithm.defaultInput?.operations || [
        { type: 'push', value: 10 },
        { type: 'push', value: 20 },
        { type: 'pop' },
      ]
    )
  );

  const activeApproach = algorithm.approaches[approachIdx] || algorithm.approaches[0];

  // 3. Generate states sequence deterministically
  const activeInput = customInput || algorithm.defaultInput;
  const states = activeApproach.generateStates(activeInput);
  const totalSteps = states.length;
  const currentState = states[currentStep] || states[0] || {};

  // Log track up to current step
  const activeLog = states.slice(0, currentStep + 1).filter(s => !s.isTransition);

  // 4. Handle navigation resetting
  useEffect(() => {
    setApproachIdx(0);
    setCustomInput(null);
    setCurrentStep(0);
    setIsPlaying(false);
    // Sync text fields with new algorithm
    const newAlgo = getAlgorithm(algorithmId);
    setArrayInputText(JSON.stringify(newAlgo.defaultInput?.array || []));
    setTargetInputText(String(newAlgo.defaultInput?.target ?? ''));
    setKInputText(String(newAlgo.defaultInput?.k ?? ''));
    setStackOpsText(JSON.stringify(newAlgo.defaultInput?.operations || []));
  }, [algorithmId]);

  // 5. Playback navigation handlers
  const handleNext = useCallback(() => {
    setCurrentStep(prev => {
      if (prev < totalSteps - 1) return prev + 1;
      setIsPlaying(false);
      return prev;
    });
  }, [totalSteps]);

  const handlePrev = useCallback(() => {
    setCurrentStep(prev => (prev > 0 ? prev - 1 : prev));
  }, []);

  const handleReset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const handleJumpToStep = (idx) => {
    if (idx >= 0 && idx < totalSteps) {
      setCurrentStep(idx);
      setIsPlaying(false);
    }
  };

  // Autoplay effect
  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      const intervalMs = Math.max(250, 1500 / playbackSpeed);
      timer = setInterval(() => {
        if (currentStep < totalSteps - 1) {
          handleNext();
        } else {
          setIsPlaying(false);
        }
      }, intervalMs);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying, currentStep, totalSteps, playbackSpeed, handleNext]);

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in dialog/input
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
        return;
      }
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying(prev => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        handleReset();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, handleReset]);

  // Custom Input submission handler
  const handleSaveInput = (e) => {
    e.preventDefault();
    try {
      let parsed = {};
      if (algorithm.id === 'stack') {
        parsed = { operations: JSON.parse(stackOpsText) };
      } else {
        parsed = { array: JSON.parse(arrayInputText) };
        if (targetInputText !== '') parsed.target = Number(targetInputText);
        if (kInputText !== '') parsed.k = Number(kInputText);
      }
      setCustomInput(parsed);
      setShowInputModal(false);
      setCurrentStep(0);
      setIsPlaying(false);
    } catch (err) {
      alert('Invalid input format. Please check syntax (e.g. valid JSON array).');
    }
  };

  // Render the appropriate visualization canvas depending on dataStructure type
  const renderVisualizerCanvas = () => {
    const ds = currentState.dataStructure || { type: 'none' };
    switch (ds.type) {
      case 'set':
        return (
          <div className="vp-canvas-inner">
            <ArrayRenderer array={currentState.array} activeIndex={currentState.activeArrayIndex} />
            <SetRenderer
              values={ds.values}
              insertedValue={ds.insertedValue}
              duplicateValue={ds.duplicateValue}
              checkingValue={ds.checkingValue}
            />
          </div>
        );
      case 'set-complete':
        return (
          <div className="vp-canvas-inner">
            <SetCompleteRenderer values={ds.values} range={ds.range} />
          </div>
        );
      case 'binary-search':
        return (
          <div className="vp-canvas-inner">
            <BinarySearchRenderer
              array={ds.array}
              left={ds.left}
              right={ds.right}
              mid={ds.mid}
              target={ds.target}
              eliminated={ds.eliminated}
              foundIdx={ds.foundIdx}
            />
          </div>
        );
      case 'hashmap':
        return (
          <div className="vp-canvas-inner">
            <ArrayRenderer array={currentState.array} activeIndex={currentState.activeArrayIndex} />
            <HashMapRenderer
              entries={ds.entries}
              current={ds.current}
              searching={ds.searching}
              insertedKey={ds.insertedKey}
              missedKey={ds.missedKey}
              matchedKey={ds.matchedKey}
            />
          </div>
        );
      case 'sliding-window':
        return (
          <div className="vp-canvas-inner">
            <SlidingWindowRenderer
              array={ds.array}
              left={ds.left}
              right={ds.right}
              windowSum={ds.windowSum}
              maxSum={ds.maxSum}
              k={ds.k}
              enteringIdx={ds.enteringIdx}
              leavingIdx={ds.leavingIdx}
              isMax={ds.isMax}
            />
          </div>
        );
      case 'stack':
        return (
          <div className="vp-canvas-inner">
            <StackRenderer items={ds.items} incoming={ds.incoming} leaving={ds.leaving} />
          </div>
        );
      case 'negation-array':
        return (
          <div className="vp-canvas-inner">
            <NegationArrayRenderer
              values={ds.values}
              sourceIdx={ds.sourceIdx}
              targetIdx={ds.targetIdx}
              negatedIdx={ds.negatedIdx}
              skipIdx={ds.skipIdx}
              checkIdx={ds.checkIdx}
            />
          </div>
        );
      case 'cyclic-array':
        return (
          <div className="vp-canvas-inner">
            <CyclicArrayRenderer
              values={ds.values}
              currentIdx={ds.currentIdx}
              correctIdx={ds.correctIdx}
              swapA={ds.swapA}
              swapB={ds.swapB}
              checkIdx={ds.checkIdx}
            />
          </div>
        );
      case 'result':
        return (
          <div className="vp-canvas-inner">
            <ResultRenderer values={ds.values} />
          </div>
        );
      default:
        // Basic fallback array display
        if (currentState.array) {
          return (
            <div className="vp-canvas-inner">
              <ArrayRenderer array={currentState.array} activeIndex={currentState.activeArrayIndex} />
            </div>
          );
        }
        return <div className="vp-canvas-empty">ForgeAI Studio Canvas</div>;
    }
  };

  return (
    <div className="vp-studio-page">
      {/* 1. Header Toolbar */}
      <header className="vp-studio-header">
        <div className="header-left">
          <button className="back-btn" onClick={onExit} aria-label="Exit back to home page">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
            <span>Exit Studio</span>
          </button>
          <div className="studio-divider" />
          <span className="studio-logo-tag">FORGE<span className="logo-accent">AI</span> ALGO STUDIO</span>
        </div>

        <div className="header-mid">
          {/* Quick algorithm selectors */}
          <div className="algo-selector-wrap">
            {Object.keys(ALGORITHM_REGISTRY).map(id => (
              <a
                key={id}
                href={`#visualize/${id}`}
                className={`algo-nav-link ${algorithm.id === id ? 'active' : ''}`}
              >
                {ALGORITHM_REGISTRY[id].name}
              </a>
            ))}
          </div>
        </div>

        <div className="header-right">
          <button
            className="header-btn"
            onClick={() => setShowInputModal(true)}
            aria-label="Customize input data"
          >
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
            <span>Custom Input</span>
          </button>

          <button
            className="theme-toggle-btn"
            onClick={() => onToggleTheme()}
            aria-label="Toggle theme light or dark"
          >
            {currentTheme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </header>

      {/* 2. Top-level Switch: Overview vs Workspace vs Completion */}
      {currentStep === 0 && currentState.phase === 'overview' ? (
        <div className="vp-studio-centered">
          <ProblemOverview
            name={algorithm.name}
            category={algorithm.category}
            explanation={currentState.explanation}
            whyExpanded={currentState.whyExpanded}
            onStart={() => setCurrentStep(1)}
          />
        </div>
      ) : currentState.isComplete ? (
        <div className="vp-studio-centered">
          <CompletionSummary
            name={algorithm.name}
            complexity={activeApproach.complexity}
            bullets={activeApproach.learningSummary}
            onReset={handleReset}
          />
        </div>
      ) : (
        <div className="vp-studio-workspace">
          {/* Main workspace layout: approach selectors on top, 3 column below */}
          <div className="vp-approach-tabs-row">
            <div className="approach-tabs">
              {algorithm.approaches.map((app, idx) => (
                <button
                  key={app.id}
                  className={`approach-tab-btn ${approachIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setApproachIdx(idx);
                    setCurrentStep(0);
                    setIsPlaying(false);
                  }}
                >
                  <span className="tab-lbl">{app.label}</span>
                  <span className="tab-complexity">{app.complexity.time}</span>
                </button>
              ))}
            </div>

            <div className="workspace-title-area">
              <span className="workspace-cat-label">{algorithm.category}</span>
              <h1 className="workspace-main-title">{algorithm.name}</h1>
            </div>
          </div>

          <div className="vp-grid-3col">
            {/* Column 1: Source code */}
            <div className="vp-grid-cell col-code">
              <CodePanel
                code={activeApproach.code}
                activeLine={currentState.codeLine}
                codeExpression={currentState.codeExpression}
                codeValue={currentState.codeValue}
              />
            </div>

            {/* Column 2: Interactive Sandbox Visualizer Canvas */}
            <div className="vp-grid-cell col-canvas">
              <div className="canvas-wrapper">
                <div className="canvas-header">
                  <span className="canvas-hdr-tag">SANDBOX VISUALIZATION</span>
                  <span className="canvas-hdr-val">{currentState.result || 'Idle'}</span>
                </div>
                <div className="canvas-body">{renderVisualizerCanvas()}</div>
              </div>
            </div>

            {/* Column 3: Step card explaining WHAT & WHY + Variables Table */}
            <div className="vp-grid-cell col-inspector">
              <div className="inspector-stack">
                <StepCard
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  operation={currentState.operation}
                  operationType={currentState.operationType}
                  explanation={currentState.explanation}
                  whyExpandedContent={currentState.whyExpanded}
                  interviewNote={currentState.interviewNote}
                  isBeginnerMode={isBeginnerMode}
                  onToggleMode={() => setIsBeginnerMode(!isBeginnerMode)}
                />
                <div className="inspector-divider" />
                <VariablesPanel variables={currentState.variables} log={activeLog} />
              </div>
            </div>
          </div>

          {/* Bottom Control Bar sticky timeline */}
          <footer className="vp-studio-footer">
            <div className="footer-controls-container">
              <PlaybackControls
                isPlaying={isPlaying}
                playbackSpeed={playbackSpeed}
                onPlayPause={() => setIsPlaying(!isPlaying)}
                onNext={handleNext}
                onPrev={handlePrev}
                onReset={handleReset}
                onChangeSpeed={setPlaybackSpeed}
              />
              <div className="footer-divider" />
              <StepTimeline
                currentStep={currentStep}
                totalSteps={totalSteps}
                states={states}
                onJumpToStep={handleJumpToStep}
              />
            </div>
          </footer>
        </div>
      )}

      {/* 3. Input Customization Modal */}
      {showInputModal && (
        <div className="custom-input-modal-overlay">
          <div className="custom-input-modal">
            <h2 className="modal-title">Customize Algorithm Input</h2>
            <form onSubmit={handleSaveInput}>
              {algorithm.id === 'stack' ? (
                <div className="form-group">
                  <label htmlFor="stack-ops-field">Operations List (JSON array of push/pop objects)</label>
                  <textarea
                    id="stack-ops-field"
                    value={stackOpsText}
                    onChange={(e) => setStackOpsText(e.target.value)}
                    rows={6}
                    className="form-textarea"
                  />
                  <small className="help-text">Example: {"[{\"type\":\"push\",\"value\":10},{\"type\":\"pop\"}]"}</small>
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label htmlFor="array-input-field">Input Array (JSON array format)</label>
                    <input
                      id="array-input-field"
                      type="text"
                      value={arrayInputText}
                      onChange={(e) => setArrayInputText(e.target.value)}
                      className="form-input"
                    />
                    <small className="help-text">Example: [4, 3, 2, 7, 8, 2, 3, 1]</small>
                  </div>

                  {algorithm.defaultInput?.target !== undefined && (
                    <div className="form-group">
                      <label htmlFor="target-input-field">Target Value</label>
                      <input
                        id="target-input-field"
                        type="number"
                        value={targetInputText}
                        onChange={(e) => setTargetInputText(e.target.value)}
                        className="form-input"
                      />
                    </div>
                  )}

                  {algorithm.defaultInput?.k !== undefined && (
                    <div className="form-group">
                      <label htmlFor="k-input-field">Window Size k</label>
                      <input
                        id="k-input-field"
                        type="number"
                        value={kInputText}
                        onChange={(e) => setKInputText(e.target.value)}
                        className="form-input"
                      />
                    </div>
                  )}
                </>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="modal-btn modal-btn--secondary"
                  onClick={() => setShowInputModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="modal-btn modal-btn--primary">
                  Save & Regenerate States
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
