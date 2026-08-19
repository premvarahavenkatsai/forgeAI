import { makeState, OperationType } from '../types.js';

const CODE = [
  'function maxSubarraySum(arr, k) {',
  '  let windowSum = 0;',
  '  let maxSum = 0;',
  '',
  '  // Build initial window',
  '  for (let i = 0; i < k; i++) {',
  '    windowSum += arr[i];',
  '  }',
  '  maxSum = windowSum;',
  '',
  '  // Slide the window',
  '  for (let i = k; i < arr.length; i++) {',
  '    windowSum += arr[i] - arr[i - k];',
  '    maxSum = Math.max(maxSum, windowSum);',
  '  }',
  '  return maxSum;',
  '}',
];

function generateSlidingWindowStates(array, k) {
  const arr = [...array];
  const n = arr.length;
  const states = [];
  let stepIdx = 0;
  const addState = (p) => states.push(makeState({ step: stepIdx++, ...p }));

  addState({
    phase: 'overview',
    codeLine: null,
    isTransition: true,
    operation: 'PROBLEM OVERVIEW',
    operationType: OperationType.TRANSITION,
    array: arr,
    variables: { k, n },
    dataStructure: { type: 'none' },
    explanation: `Find the maximum sum of any subarray of size ${k}. The Sliding Window technique avoids recomputing the whole sum each time.`,
    whyExpanded: `A naïve solution recomputes the sum of k elements at each step: O(n·k). The Sliding Window reuses the previous sum by adding the new right element and subtracting the old left element — keeping each step O(1).`,
    interviewNote: 'O(n) time, O(1) space.',
    result: '',
  });

  addState({
    phase: 'init',
    codeLine: 2,
    codeExpression: 'windowSum = 0',
    codeValue: 'windowSum = 0',
    operation: 'INITIALIZE windowSum = 0',
    operationType: OperationType.CREATE,
    array: arr,
    variables: { windowSum: 0, maxSum: 0, k },
    dataStructure: { type: 'sliding-window', array: arr, left: null, right: null, windowSum: 0, maxSum: 0, k },
    explanation: 'Initialize the running window sum to 0.',
    interviewNote: 'windowSum = 0',
    result: 'windowSum = 0',
  });

  let windowSum = 0;
  let maxSum = 0;

  // Build initial window
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
    addState({
      phase: 'build',
      codeLine: 7,
      codeExpression: `windowSum += arr[${i}]`,
      codeValue: `windowSum = ${windowSum}`,
      operation: `ADD arr[${i}]=${arr[i]} to window`,
      operationType: OperationType.INSERT,
      array: arr,
      activeArrayIndex: i,
      variables: { i, 'arr[i]': arr[i], windowSum, maxSum: 0, k },
      dataStructure: { type: 'sliding-window', array: arr, left: 0, right: i, windowSum, maxSum: 0, k },
      explanation: `Building the first window. Added arr[${i}] = ${arr[i]}. Window sum is now ${windowSum}.`,
      whyExpanded: `We must build the initial window of size ${k} before we can start sliding.`,
      interviewNote: `windowSum += ${arr[i]} → ${windowSum}`,
      result: `Window [0..${i}], sum = ${windowSum}`,
    });
  }

  maxSum = windowSum;
  addState({
    phase: 'build',
    codeLine: 9,
    codeExpression: `maxSum = windowSum = ${maxSum}`,
    codeValue: `maxSum = ${maxSum}`,
    operation: `SET maxSum = ${maxSum}`,
    operationType: OperationType.READ,
    array: arr,
    variables: { windowSum, maxSum, k },
    dataStructure: { type: 'sliding-window', array: arr, left: 0, right: k - 1, windowSum, maxSum, k, isMax: true },
    explanation: `The first window [0..${k - 1}] has sum ${maxSum}. This is our initial maximum.`,
    whyExpanded: 'Before any sliding happens, the first window sum is the best we know.',
    interviewNote: `maxSum = ${maxSum}`,
    result: `maxSum = ${maxSum}`,
  });

  // Slide
  for (let i = k; i < n; i++) {
    const entering = arr[i];
    const leaving = arr[i - k];
    windowSum = windowSum + entering - leaving;
    const newMax = Math.max(maxSum, windowSum);
    const isNewMax = newMax > maxSum;
    maxSum = newMax;

    addState({
      phase: 'slide',
      codeLine: 13,
      codeExpression: `windowSum += arr[${i}] - arr[${i - k}]`,
      codeValue: `windowSum = ${windowSum} (+${entering} -${leaving})`,
      operation: `SLIDE → add ${entering}, remove ${leaving}`,
      operationType: OperationType.SHIFT,
      array: arr,
      activeArrayIndex: i,
      variables: { i, entering, leaving, windowSum, maxSum, k },
      dataStructure: {
        type: 'sliding-window',
        array: arr,
        left: i - k + 1,
        right: i,
        windowSum,
        maxSum,
        k,
        enteringIdx: i,
        leavingIdx: i - k,
        isMax: isNewMax,
      },
      explanation: `Window slides right. Add arr[${i}]=${entering}, remove arr[${i - k}]=${leaving}. New sum = ${windowSum}.${isNewMax ? ` New maximum!` : ''}`,
      whyExpanded: 'Instead of summing all k elements again (O(k)), we make one addition and one subtraction. The window "slides" at O(1) per step.',
      interviewNote: `+${entering} -${leaving} → sum=${windowSum}`,
      result: isNewMax ? `maxSum = ${maxSum}` : `sum=${windowSum}, maxSum still ${maxSum}`,
    });
  }

  addState({
    phase: 'complete',
    codeLine: 16,
    isComplete: true,
    operation: `COMPLETE — maxSum = ${maxSum}`,
    operationType: OperationType.COMPLETE,
    array: arr,
    variables: { maxSum, k },
    dataStructure: { type: 'sliding-window', array: arr, left: null, right: null, windowSum, maxSum, k },
    explanation: `All windows checked. Maximum subarray sum of size ${k} is ${maxSum}.`,
    interviewNote: `return ${maxSum}`,
    result: String(maxSum),
  });

  return states;
}

export const slidingWindowDef = {
  id: 'sliding-window',
  name: 'Sliding Window Max Sum',
  category: 'ARRAYS',
  defaultInput: { array: [2, 5, 8, 12, 16, 23, 38, 56], k: 3 },
  approaches: [
    {
      id: 'window',
      label: 'Sliding Window',
      complexity: { time: 'O(n)', space: 'O(1)' },
      code: CODE,
      generateStates: (input) =>
        generateSlidingWindowStates(
          input?.array || [2, 5, 8, 12, 16, 23, 38, 56],
          input?.k ?? 3
        ),
      learningSummary: [
        'Build the first window by summing the first k elements.',
        'Slide: add the new right element and subtract the old left element.',
        'Each slide step is O(1) instead of O(k).',
        'Track the maximum sum seen across all windows.',
      ],
    },
  ],
};
