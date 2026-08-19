import { useState, useCallback, useRef, useEffect } from 'react';
import './ProductDemo.css';

/* ═══════════════════════════════════════════════════════════
   DSA ALGORITHMS DATABASE
═══════════════════════════════════════════════════════════ */
const DSA_FILES = {
  'binary-search.ts': {
    name: 'binary-search.ts',
    algorithm: 'Binary Search (Divide & Conquer)',
    pattern: 'Two-Pointer / Logarithmic Partition',
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    arrayData: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
    target: 23,
    code: `// Binary Search Algorithm - Target = 23
export function binarySearch(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Target found at index mid!
    } else if (arr[mid] < target) {
      left = mid + 1; // Target lies in right half
    } else {
      right = mid - 1; // Target lies in left half
    }
  }

  return -1;
}`,
    steps: [
      { step: 1, line: 3, left: 0, right: 9, mid: 4, val: 16, status: 'Checking mid index 4 (val: 16). 16 < 23 -> Shift left pointer to 5.' },
      { step: 2, line: 12, left: 5, right: 9, mid: 7, val: 56, status: 'Checking mid index 7 (val: 56). 56 > 23 -> Shift right pointer to 6.' },
      { step: 3, line: 8, left: 5, right: 6, mid: 5, val: 23, status: '✓ MATCH FOUND! arr[5] === 23. Return index 5.' }
    ],
    issue: {
      id: 'dsa-bs-opt',
      priority: 'HIGH',
      priorityClass: 'priority--high',
      title: 'O(N) Linear Scan TLE Risk',
      description: 'Using sequential iteration on sorted data leads to Time Limit Exceeded (TLE) under large datasets. Adopt Binary Search.',
      recommendedPattern: 'Divide & Conquer (Binary Search)',
      futureFailureWarning: 'Without O(log N) binary partitioning, large dataset queries will exceed execution bounds (100k items = 100,000 steps vs 17 steps).',
      fix: {
        before: `- for (let i = 0; i < arr.length; i++) { if (arr[i] === target) return i; }`,
        after: `+ const mid = Math.floor((left + right) / 2);\n+ if (arr[mid] === target) return mid;\n+ else if (arr[mid] < target) left = mid + 1;`,
        replacement: `// Optimized O(log N) Binary Search\nexport function binarySearch(arr: number[], target: number): number {\n  let left = 0, right = arr.length - 1;\n  while (left <= right) {\n    const mid = (left + right) >> 1;\n    if (arr[mid] === target) return mid;\n    arr[mid] < target ? (left = mid + 1) : (right = mid - 1);\n  }\n  return -1;\n}`
      }
    }
  },

  'sliding-window.ts': {
    name: 'sliding-window.ts',
    algorithm: 'Maximum Subarray Sum (Size K=3)',
    pattern: 'Sliding Window',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    arrayData: [2, 1, 5, 1, 3, 2],
    target: 'k = 3',
    code: `// Max Sum Subarray of Size K=3
export function maxSubarraySum(arr: number[], k: number): number {
  let maxSum = 0;
  let windowSum = 0;

  // Build initial window of size K
  for (let i = 0; i < k; i++) windowSum += arr[i];
  maxSum = windowSum;

  // Slide window across array
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}`,
    steps: [
      { step: 1, line: 6, left: 0, right: 2, sum: 8, maxSum: 8, status: 'Initial Window [2, 1, 5] -> Sum: 8, MaxSum: 8' },
      { step: 2, line: 10, left: 1, right: 3, sum: 7, maxSum: 8, status: 'Slide Window [1, 5, 1] -> Subtracted 2, Added 1 -> Sum: 7, MaxSum: 8' },
      { step: 3, line: 10, left: 2, right: 4, sum: 9, maxSum: 9, status: 'Slide Window [5, 1, 3] -> Subtracted 1, Added 3 -> Sum: 9, MaxSum: 9 (NEW MAX)' },
      { step: 4, line: 10, left: 3, right: 5, sum: 6, maxSum: 9, status: 'Slide Window [1, 3, 2] -> Subtracted 5, Added 2 -> Sum: 6, MaxSum: 9' }
    ],
    issue: {
      id: 'dsa-sw-opt',
      priority: 'HIGH',
      priorityClass: 'priority--high',
      title: 'O(N * K) Nested Loop Inefficiency',
      description: 'Re-calculating sum from scratch for every subarray creates quadratic overhead. Use Sliding Window technique.',
      recommendedPattern: 'Sliding Window Pattern',
      futureFailureWarning: 'Nested inner sum loops create O(N*K) latency bottlenecks. Sliding window re-uses computed sums in O(1) time per step.',
      fix: {
        before: `- for(let i=0; i<=n-k; i++) { sum = 0; for(let j=i; j<i+k; j++) sum += arr[j]; }`,
        after: `+ windowSum += arr[i] - arr[i - k];\n+ maxSum = Math.max(maxSum, windowSum);`,
        replacement: `// Optimized O(N) Sliding Window\nexport function maxSubarraySum(arr: number[], k: number): number {\n  let windowSum = 0, maxSum = 0;\n  for (let i = 0; i < k; i++) windowSum += arr[i];\n  maxSum = windowSum;\n  for (let i = k; i < arr.length; i++) {\n    windowSum += arr[i] - arr[i - k];\n    if (windowSum > maxSum) maxSum = windowSum;\n  }\n  return maxSum;\n}`
      }
    }
  },

  'two-sum.ts': {
    name: 'two-sum.ts',
    algorithm: 'Two Sum Target Lookup',
    pattern: 'Hash Map Complement Lookup',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    arrayData: [2, 7, 11, 15],
    target: 9,
    code: `// Two Sum Complement Lookup - Target = 9
export function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement)!, i]; // Found pair!
    }

    map.set(nums[i], i);
  }

  return [];
}`,
    steps: [
      { step: 1, line: 6, index: 0, val: 2, complement: 7, map: '{}', status: 'i=0 (val: 2). Need complement 7. Map empty -> Store map.set(2, 0).' },
      { step: 2, line: 8, index: 1, val: 7, complement: 2, map: '{ 2 => 0 }', status: 'i=1 (val: 7). Need complement 2. 2 exists in map at index 0! Return [0, 1].' }
    ],
    issue: {
      id: 'dsa-ts-opt',
      priority: 'MEDIUM',
      priorityClass: 'priority--medium',
      title: 'O(N^2) Brute Force Pair Check',
      description: 'Using nested loops to test every element pair takes O(N^2) quadratic time. Hash Map achieves O(N) linear time.',
      recommendedPattern: 'Hash Table / Complement Index Pattern',
      futureFailureWarning: 'Nested O(N^2) pairs trigger massive latency under high traffic. Using Map lookup turns O(N^2) into O(N).',
      fix: {
        before: `- for(let i=0; i<n; i++) { for(let j=i+1; j<n; j++) { if(nums[i]+nums[j] === target) return [i,j]; } }`,
        after: `+ const complement = target - nums[i];\n+ if (map.has(complement)) return [map.get(complement)!, i];`,
        replacement: `// Optimized O(N) Hash Map Two Sum\nexport function twoSum(nums: number[], target: number): number {\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const comp = target - nums[i];\n    if (map.has(comp)) return [map.get(comp)!, i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`
      }
    }
  }
};

/* ═══════════════════════════════════════════════════════════
   CODE EDITOR COMPONENT
═══════════════════════════════════════════════════════════ */
function CodeEditor({ value, onChange, onCursorChange, activeHighlightLine }) {
  const textareaRef = useRef(null);
  const gutterRef = useRef(null);
  const lines = value.split('\n');

  const handleScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const updateCursorPos = () => {
    if (!textareaRef.current) return;
    const pos = textareaRef.current.selectionStart;
    const textBefore = value.substring(0, pos);
    const lineNum = textBefore.split('\n').length;
    const colNum = pos - textBefore.lastIndexOf('\n');
    onCursorChange({ line: lineNum, col: colNum });
  };

  return (
    <div className="code-editor">
      <div className="code-editor__gutter" ref={gutterRef} aria-hidden="true">
        {lines.map((_, i) => (
          <span
            key={i}
            className={`code-editor__linenum ${activeHighlightLine === i + 1 ? 'linenum--active' : ''}`}
          >
            {i + 1}
          </span>
        ))}
      </div>

      <textarea
        ref={textareaRef}
        className="code-editor__textarea"
        value={value}
        onChange={(e) => { onChange(e.target.value); updateCursorPos(); }}
        onScroll={handleScroll}
        onClick={updateCursorPos}
        onKeyUp={updateCursorPos}
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="off"
        autoComplete="off"
        aria-label="DSA Code Editor"
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PRODUCT DEMO COMPONENT
═══════════════════════════════════════════════════════════ */
export default function ProductDemo({ onRequireSignIn }) {
  const [activeFile, setActiveFile] = useState('binary-search.ts');
  const [fileContents, setFileContents] = useState(() => {
    const map = {};
    Object.keys(DSA_FILES).forEach(k => { map[k] = DSA_FILES[k].code; });
    return map;
  });
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'scanning' | 'done'
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const [fixAppliedToast, setFixAppliedToast] = useState(false);

  // One-time demo attempt tracking
  const [hasAttemptedDemo, setHasAttemptedDemo] = useState(() => {
    return localStorage.getItem('forgeai_demo_attempted') === 'true';
  });

  const activeDsa = DSA_FILES[activeFile];
  const currentCode = fileContents[activeFile];
  const steps = activeDsa.steps;
  const currentStep = steps[currentStepIdx] || steps[0];

  const animTimerRef = useRef(null);

  // Clear timer
  useEffect(() => {
    return () => { if (animTimerRef.current) clearInterval(animTimerRef.current); };
  }, []);

  // Animation Step Player loop
  useEffect(() => {
    if (isPlaying) {
      animTimerRef.current = setInterval(() => {
        setCurrentStepIdx(prev => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1600);
    } else {
      if (animTimerRef.current) clearInterval(animTimerRef.current);
    }
    return () => { if (animTimerRef.current) clearInterval(animTimerRef.current); };
  }, [isPlaying, steps.length]);

  const handleFileSwitch = (fileName) => {
    setIsPlaying(false);
    setActiveFile(fileName);
    setCurrentStepIdx(0);
    setPhase('idle');
  };

  const handleApplyFix = () => {
    if (activeDsa.issue.fix.replacement) {
      setFileContents(prev => ({ ...prev, [activeFile]: activeDsa.issue.fix.replacement }));
      setFixAppliedToast(true);
      setTimeout(() => setFixAppliedToast(false), 2500);

      // Mark demo as attempted
      setHasAttemptedDemo(true);
      localStorage.setItem('forgeai_demo_attempted', 'true');

      // Prompt sign in after demo attempt completed
      if (onRequireSignIn) {
        setTimeout(() => {
          onRequireSignIn('post-demo');
        }, 1200);
      }
    }
  };

  const runAnalysis = () => {
    setIsPlaying(false);
    setPhase('scanning');
    setTimeout(() => {
      setPhase('done');
      setIsPlaying(true); // Auto-start algorithm animation on analyze
    }, 1200);
  };

  return (
    <section className="section product-demo" id="product-demo" aria-labelledby="demo-heading">
      <div className="container">
        {/* Header */}
        <div className="demo-header reveal">
          <div className="badge badge-accent" style={{ marginBottom: '0.75rem' }}>
            {hasAttemptedDemo ? 'DEMO ATTEMPTED (1/1) — SIGN IN UNLOCKED' : 'INTERACTIVE DSA STUDIO · FIRST TIME DEMO'}
          </div>
          <h2 id="demo-heading" className="section-heading">
            Algorithm Iteration & Pattern Intelligence
          </h2>
          <p className="section-subheading">
            Visualize how data structure loops execute line-by-line, inspect real-time variable pointers, and learn optimal DSA patterns to prevent production performance failures.
          </p>
        </div>

        {/* Studio Workspace Card */}
        <div className="demo-workspace reveal">
          {/* Top Bar with Algorithm Tabs */}
          <div className="demo-topbar">
            <div className="demo-file-tabs">
              {Object.keys(DSA_FILES).map(fileName => (
                <button
                  key={fileName}
                  className={`demo-file-tab ${activeFile === fileName ? 'demo-file-tab--active' : ''}`}
                  onClick={() => handleFileSwitch(fileName)}
                >
                  <span className="demo-file-tab__icon">DSA</span>
                  <span>{fileName}</span>
                </button>
              ))}
            </div>

            <div className="demo-topbar__actions">
              <span className="dsa-pattern-tag">
                {activeDsa.pattern}
              </span>

              <button
                className={`analyze-btn ${phase === 'scanning' ? 'analyze-btn--scanning' : ''}`}
                onClick={runAnalysis}
                disabled={phase === 'scanning'}
              >
                {phase === 'scanning' ? 'Tracing Loop...' : 'Analyse & Visualize'}
              </button>
            </div>
          </div>

          {/* DSA Visual Step Iteration Player Bar */}
          <div className="dsa-player-bar">
            <div className="dsa-player-controls">
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => { setIsPlaying(false); setCurrentStepIdx(0); }}
                title="Reset Iteration"
              >
                ⏮ Reset
              </button>
              <button
                className="btn btn-sm btn-primary"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? '⏸ Pause' : '▶ Play Iteration'}
              </button>
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => { setIsPlaying(false); setCurrentStepIdx(prev => Math.min(prev + 1, steps.length - 1)); }}
                disabled={currentStepIdx >= steps.length - 1}
              >
                Next Step ⏭
              </button>
            </div>

            {/* Pointer Array Animation Visualization Cell Track */}
            <div className="dsa-array-track">
              <span className="dsa-track-label">ARRAY STATE:</span>
              <div className="dsa-cells">
                {activeDsa.arrayData.map((val, idx) => {
                  const isMid = currentStep.mid === idx;
                  const isLeft = currentStep.left === idx;
                  const isRight = currentStep.right === idx;
                  const isWindow = currentStep.left !== undefined && idx >= currentStep.left && idx <= currentStep.right;
                  const isMatch = currentStep.status.includes('MATCH FOUND') && (isMid || idx === currentStep.index);

                  return (
                    <div
                      key={idx}
                      className={`dsa-cell ${isWindow ? 'dsa-cell--window' : ''} ${isMatch ? 'dsa-cell--match' : ''}`}
                    >
                      <span className="cell-val">{val}</span>
                      <span className="cell-idx">[{idx}]</span>

                      {/* Pointer Badges */}
                      <div className="cell-pointers">
                        {isLeft && <span className="cell-badge badge-blue">L</span>}
                        {isMid && <span className="cell-badge badge-amber">MID</span>}
                        {isRight && <span className="cell-badge badge-red">R</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* IDE Main Body */}
          <div className="demo-ide-body">
            {/* Left: Code Editor with Active Line Highlight */}
            <div className="demo-code-panel">
              <div className="demo-panel-header">
                <span className="demo-panel-label">SOURCE — {activeFile}</span>
                <span className="mono text-muted" style={{ fontSize: '0.6875rem' }}>
                  Line {currentStep.line} Active
                </span>
              </div>

              <CodeEditor
                value={currentCode}
                onChange={(newVal) => setFileContents(prev => ({ ...prev, [activeFile]: newVal }))}
                onCursorChange={setCursorPos}
                activeHighlightLine={currentStep.line}
              />

              <div className="editor-statusbar">
                <span>TypeScript</span>
                <span>{activeDsa.algorithm}</span>
                <span>Ln {cursorPos.line}, Col {cursorPos.col}</span>
                {fixAppliedToast && <span className="toast-fix">✓ Optimal Pattern Applied</span>}
              </div>
            </div>

            {/* Right: Loop Inspector & Pattern Learning Panel */}
            <div className="demo-results-panel">
              <div className="demo-panel-header">
                <span className="demo-panel-label">FORGEAI PATTERN INTELLIGENCE</span>
                <span className="badge badge-accent" style={{ fontSize: '0.6rem' }}>
                  Step {currentStep.step} / {steps.length}
                </span>
              </div>

              <div className="demo-results-body">
                {/* Real-time Iteration Step Inspector */}
                <div className="dsa-step-inspector">
                  <div className="inspector-title">
                    <span className="inspector-dot" />
                    ITERATION LOG (Step {currentStep.step})
                  </div>
                  <p className="inspector-status">{currentStep.status}</p>

                  <div className="dsa-vars-grid">
                    <div className="dsa-var-box">
                      <span className="var-lbl">TIME COMPLEXITY</span>
                      <span className="var-val mono text-accent">{activeDsa.timeComplexity}</span>
                    </div>
                    <div className="dsa-var-box">
                      <span className="var-lbl">SPACE COMPLEXITY</span>
                      <span className="var-val mono">{activeDsa.spaceComplexity}</span>
                    </div>
                  </div>
                </div>

                {/* Pattern Recommendation & Future Failure Prevention Card */}
                <div className={`issue-card ${activeDsa.issue.priorityClass}`}>
                  <div className="issue-card__header">
                    <span className="badge badge-red">{activeDsa.issue.priority} ISSUE</span>
                    <span className="issue-card__title">{activeDsa.issue.title}</span>
                  </div>

                  <p className="issue-card__desc">{activeDsa.issue.description}</p>

                  {/* Future Failure Suggestion Box */}
                  <div className="dsa-warning-box">
                    <div className="warning-hdr">⚠️ FUTURE FAILURE RISK</div>
                    <p className="warning-txt">{activeDsa.issue.futureFailureWarning}</p>
                    <div className="pattern-rec">
                      <span className="rec-lbl">RECOMMENDED PATTERN TO LEARN:</span>
                      <span className="rec-val">{activeDsa.issue.recommendedPattern}</span>
                    </div>
                  </div>

                  {/* Suggested Optimal Refactor */}
                  <div className="issue-card__fix">
                    <div className="diff-title">OPTIMAL PATTERN REFACTOR:</div>
                    <pre className="diff-code">
                      <code>
                        <span className="diff-del">{activeDsa.issue.fix.before}</span>{'\n'}
                        <span className="diff-add">{activeDsa.issue.fix.after}</span>
                      </code>
                    </pre>
                  </div>

                  <div className="issue-card__actions">
                    <button className="btn btn-sm btn-primary" onClick={handleApplyFix}>
                      Apply Optimal Pattern
                    </button>
                    {hasAttemptedDemo && (
                      <span className="mono text-muted" style={{ fontSize: '0.6875rem', alignSelf: 'center' }}>
                        ✓ Demo Attempted
                      </span>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
