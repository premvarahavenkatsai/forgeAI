import { makeState, OperationType } from '../types.js';

const CODE = [
  'function binarySearch(arr, target) {',
  '  let left = 0;',
  '  let right = arr.length - 1;',
  '',
  '  while (left <= right) {',
  '    const mid = Math.floor((left + right) / 2);',
  '',
  '    if (arr[mid] === target) {',
  '      return mid;',
  '    }',
  '    if (arr[mid] < target) {',
  '      left = mid + 1;',
  '    } else {',
  '      right = mid - 1;',
  '    }',
  '  }',
  '  return -1;',
  '}',
];

function generateBinarySearchStates(array, target) {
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
    variables: { target, n },
    dataStructure: { type: 'none' },
    explanation: `Search for ${target} in the sorted array. Binary Search halves the search space each step.`,
    whyExpanded: 'Because the array is sorted, we know that if the middle element is smaller than the target, the target must be in the right half — and vice versa. This lets us eliminate half the array at each step.',
    interviewNote: `target=${target}, O(log n)`,
    result: '',
  });

  addState({
    phase: 'init',
    codeLine: 2,
    codeExpression: 'left = 0',
    codeValue: 'left = 0',
    operation: 'INITIALIZE left = 0',
    operationType: OperationType.CREATE,
    array: arr,
    variables: { left: 0, right: n - 1, mid: '-', target },
    dataStructure: { type: 'binary-search', array: arr, left: 0, right: n - 1, mid: null, target, eliminated: [] },
    explanation: 'Set the left pointer to index 0 — the beginning of the search space.',
    whyExpanded: '',
    interviewNote: 'left = 0',
    result: 'left = 0',
  });

  addState({
    phase: 'init',
    codeLine: 3,
    codeExpression: `right = arr.length - 1 = ${n - 1}`,
    codeValue: `right = ${n - 1}`,
    operation: `INITIALIZE right = ${n - 1}`,
    operationType: OperationType.CREATE,
    array: arr,
    variables: { left: 0, right: n - 1, mid: '-', target },
    dataStructure: { type: 'binary-search', array: arr, left: 0, right: n - 1, mid: null, target, eliminated: [] },
    explanation: `Set the right pointer to index ${n - 1} — the end of the search space.`,
    whyExpanded: 'Together, left and right define the active search region. Everything outside [left, right] can be ignored.',
    interviewNote: `right = ${n - 1}`,
    result: `right = ${n - 1}`,
  });

  let left = 0;
  let right = n - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const eliminated = arr.map((_, i) => i < left || i > right);

    addState({
      phase: 'execution',
      codeLine: 6,
      codeExpression: `Math.floor((${left} + ${right}) / 2)`,
      codeValue: `mid = ${mid}`,
      operation: `COMPUTE mid = ${mid}`,
      operationType: OperationType.READ,
      array: arr,
      activeArrayIndex: mid,
      variables: { left, right, mid, target, 'arr[mid]': arr[mid] },
      dataStructure: { type: 'binary-search', array: arr, left, right, mid, target, eliminated },
      explanation: `mid = (${left} + ${right}) / 2 = ${mid}. The middle of the active search region.`,
      whyExpanded: 'We check the midpoint to split the remaining search space in half each iteration.',
      interviewNote: `mid = ${mid}, arr[mid] = ${arr[mid]}`,
      result: `arr[${mid}] = ${arr[mid]}`,
    });

    addState({
      phase: 'execution',
      codeLine: 8,
      codeExpression: `arr[${mid}] === ${target}`,
      codeValue: `${arr[mid]} ${arr[mid] === target ? '===' : '!=='} ${target}`,
      operation: `COMPARE arr[${mid}]=${arr[mid]} vs target=${target}`,
      operationType: OperationType.COMPARE,
      array: arr,
      activeArrayIndex: mid,
      variables: { left, right, mid, target, 'arr[mid]': arr[mid] },
      dataStructure: { type: 'binary-search', array: arr, left, right, mid, target, eliminated },
      explanation: arr[mid] === target
        ? `arr[${mid}] = ${arr[mid]} matches the target ${target}!`
        : arr[mid] < target
        ? `${arr[mid]} < ${target}. Target is in the right half — discard everything ≤ mid.`
        : `${arr[mid]} > ${target}. Target is in the left half — discard everything ≥ mid.`,
      whyExpanded: 'Because the array is sorted, comparing with the midpoint tells us exactly which half to keep.',
      interviewNote: `arr[${mid}]=${arr[mid]} vs ${target}`,
      result: arr[mid] === target ? `FOUND at index ${mid}` : arr[mid] < target ? `left = ${mid + 1}` : `right = ${mid - 1}`,
    });

    if (arr[mid] === target) {
      addState({
        phase: 'complete',
        codeLine: 9,
        isComplete: true,
        operation: `FOUND at index ${mid}`,
        operationType: OperationType.FOUND,
        array: arr,
        activeArrayIndex: mid,
        variables: { left, right, mid, target, result: mid },
        dataStructure: { type: 'binary-search', array: arr, left, right, mid, target, eliminated, foundIdx: mid },
        explanation: `Target ${target} found at index ${mid}! Returning ${mid}.`,
        whyExpanded: '',
        interviewNote: `return ${mid}`,
        result: `index = ${mid}`,
      });
      return states;
    }

    if (arr[mid] < target) {
      left = mid + 1;
      addState({
        phase: 'execution',
        codeLine: 12,
        codeExpression: `left = mid + 1 = ${left}`,
        codeValue: `left = ${left}`,
        operation: `SHIFT left → ${left}`,
        operationType: OperationType.SHIFT,
        array: arr,
        activeArrayIndex: left,
        variables: { left, right, mid, target },
        dataStructure: { type: 'binary-search', array: arr, left, right, mid: null, target, eliminated: arr.map((_, i) => i < left || i > right) },
        explanation: `arr[${mid}] = ${arr[mid]} is less than target ${target}. Everything to the left of index ${left} is too small. Move left pointer to ${left}.`,
        whyExpanded: 'The array is sorted, so all values at or before mid are ≤ arr[mid] < target. We safely discard the left half.',
        interviewNote: `left = ${left}`,
        result: `Search region: [${left}..${right}]`,
      });
    } else {
      right = mid - 1;
      addState({
        phase: 'execution',
        codeLine: 14,
        codeExpression: `right = mid - 1 = ${right}`,
        codeValue: `right = ${right}`,
        operation: `SHIFT right → ${right}`,
        operationType: OperationType.SHIFT,
        array: arr,
        activeArrayIndex: right,
        variables: { left, right, mid, target },
        dataStructure: { type: 'binary-search', array: arr, left, right, mid: null, target, eliminated: arr.map((_, i) => i < left || i > right) },
        explanation: `arr[${mid}] = ${arr[mid]} is greater than target ${target}. Everything to the right of index ${right} is too large. Move right pointer to ${right}.`,
        whyExpanded: 'All values at or after mid are ≥ arr[mid] > target. The sorted property lets us discard the entire right half.',
        interviewNote: `right = ${right}`,
        result: `Search region: [${left}..${right}]`,
      });
    }
  }

  addState({
    phase: 'complete',
    codeLine: 17,
    isComplete: true,
    operation: 'NOT FOUND — return -1',
    operationType: OperationType.NOT_FOUND,
    array: arr,
    variables: { left, right, target, result: -1 },
    dataStructure: { type: 'binary-search', array: arr, left, right, mid: null, target, eliminated: arr.map(() => true) },
    explanation: `Left (${left}) > right (${right}). Search space is empty. Target ${target} is not in the array. Return -1.`,
    whyExpanded: 'When left > right, there is no valid midpoint to check. The target cannot exist.',
    interviewNote: 'return -1',
    result: '-1',
  });

  return states;
}

export const binarySearchDef = {
  id: 'binary-search',
  name: 'Binary Search',
  category: 'ARRAYS',
  defaultInput: { array: [2, 5, 8, 12, 16, 23, 38, 56, 72], target: 23 },
  approaches: [
    {
      id: 'iterative',
      label: 'Iterative',
      complexity: { time: 'O(log n)', space: 'O(1)' },
      code: CODE,
      generateStates: (input) =>
        generateBinarySearchStates(
          input?.array || [2, 5, 8, 12, 16, 23, 38, 56, 72],
          input?.target ?? 23
        ),
      learningSummary: [
        'Binary search only works on sorted arrays.',
        'Each step eliminates half the remaining search space.',
        'left > right means the target does not exist.',
        'Time complexity is O(log n) — much faster than O(n) linear search.',
      ],
    },
  ],
};
