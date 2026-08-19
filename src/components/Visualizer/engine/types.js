/**
 * AlgorithmState — the canonical shape for every visualizer step.
 * Every algorithm's state generator must produce an array of these.
 */

export const OperationType = {
  CREATE: 'create',
  READ: 'read',
  INSERT: 'insert',
  SKIP: 'skip',
  COMPARE: 'compare',
  SWAP: 'swap',
  FOUND: 'found',
  NOT_FOUND: 'not_found',
  NEGATE: 'negate',
  PUSH: 'push',
  POP: 'pop',
  SHIFT: 'shift',
  TRANSITION: 'transition',
  COMPLETE: 'complete',
};

/**
 * @typedef {Object} AlgorithmState
 * @property {number}  step                 - 0-indexed step number
 * @property {string}  phase                - 'overview' | 'first-pass' | 'transition' | 'second-pass' | 'complete'
 * @property {number|null} codeLine         - 1-indexed line to highlight (null = none)
 * @property {string}  codeExpression       - The exact expression being executed, shown inline
 * @property {string}  codeValue            - Formatted concrete value, e.g. "num = 2"
 * @property {string}  operation            - Short label like "INSERT 2" or "SKIP (duplicate)"
 * @property {string}  operationType        - One of OperationType constants (used for styling)
 * @property {Object}  variables            - Key-value map of relevant variables this step
 * @property {Object}  dataStructure        - { type, ...rendererProps }
 * @property {number[]|null} array          - Current array state snapshot
 * @property {number|null} activeArrayIndex - Which array index is highlighted
 * @property {string}  explanation          - Short, plain-English WHY (2–3 lines max)
 * @property {string}  whyExpanded          - Deeper "WHY?" button explanation
 * @property {string}  interviewNote        - Terse interview-mode explanation
 * @property {string}  result               - One-line result of this step
 * @property {boolean} isTransition         - True for phase-transition cards (no code highlight)
 * @property {boolean} isComplete           - True for the final completion state
 */

// Helper factory so individual algorithms don't repeat every key
export function makeState(partial) {
  return {
    step: 0,
    phase: 'execution',
    codeLine: null,
    codeExpression: '',
    codeValue: '',
    operation: '',
    operationType: OperationType.READ,
    variables: {},
    dataStructure: { type: 'none' },
    array: null,
    activeArrayIndex: null,
    explanation: '',
    whyExpanded: '',
    interviewNote: '',
    result: '',
    isTransition: false,
    isComplete: false,
    ...partial,
  };
}
