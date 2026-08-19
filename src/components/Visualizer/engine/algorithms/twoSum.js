import { makeState, OperationType } from '../types.js';

const CODE = [
  'function twoSum(nums, target) {',
  '  const seen = new Map();',
  '',
  '  for (let i = 0; i < nums.length; i++) {',
  '    const complement = target - nums[i];',
  '',
  '    if (seen.has(complement)) {',
  '      return [seen.get(complement), i];',
  '    }',
  '    seen.set(nums[i], i);',
  '  }',
  '  return [];',
  '}',
];

function generateTwoSumStates(array, target) {
  const nums = [...array];
  const states = [];
  let stepIdx = 0;
  const addState = (p) => states.push(makeState({ step: stepIdx++, ...p }));

  addState({
    phase: 'overview',
    codeLine: null,
    isTransition: true,
    operation: 'PROBLEM OVERVIEW',
    operationType: OperationType.TRANSITION,
    array: nums,
    variables: { target },
    dataStructure: { type: 'none' },
    explanation: `Find two indices that sum to ${target}. The Hash Map approach checks each number's "complement" in O(1).`,
    whyExpanded: `For each number x, the value needed is (target − x). If we've already stored x's complement in a Map, we have our answer. This avoids the O(n²) brute-force double loop.`,
    interviewNote: 'O(n) time, O(n) space.',
    result: '',
  });

  const seen = new Map();

  addState({
    phase: 'init',
    codeLine: 2,
    codeExpression: 'const seen = new Map()',
    codeValue: 'seen = {}',
    operation: 'CREATE MAP',
    operationType: OperationType.CREATE,
    array: nums,
    variables: { target, i: '-' },
    dataStructure: { type: 'hashmap', entries: [] },
    explanation: 'Create an empty Map that will store each value we have seen, paired with its array index.',
    whyExpanded: 'The Map maps (value → index). When we find the complement of the current number, we use this Map to get the index in O(1).',
    interviewNote: 'new Map()',
    result: 'seen = {}',
  });

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const complement = target - num;
    const mapEntries = Array.from(seen.entries()).map(([k, v]) => ({ key: k, value: v }));

    addState({
      phase: 'execution',
      codeLine: 5,
      codeExpression: `target - nums[${i}]`,
      codeValue: `complement = ${target} - ${num} = ${complement}`,
      operation: `COMPUTE complement = ${complement}`,
      operationType: OperationType.READ,
      array: nums,
      activeArrayIndex: i,
      variables: { i, num, complement, target },
      dataStructure: { type: 'hashmap', entries: mapEntries, current: num, searching: complement },
      explanation: `At index ${i}, value is ${num}. The number we need is ${target} − ${num} = ${complement}.`,
      whyExpanded: 'If nums[i] + complement = target, then finding complement anywhere in the array gives us our answer.',
      interviewNote: `complement = ${target}-${num} = ${complement}`,
      result: `Need: ${complement}`,
    });

    if (seen.has(complement)) {
      const compIdx = seen.get(complement);
      addState({
        phase: 'complete',
        codeLine: 7,
        isComplete: true,
        codeExpression: `seen.has(${complement})`,
        codeValue: `seen.has(${complement}) = true`,
        operation: `FOUND! [${compIdx}, ${i}]`,
        operationType: OperationType.FOUND,
        array: nums,
        activeArrayIndex: i,
        variables: { i, num, complement, target, result: `[${compIdx}, ${i}]` },
        dataStructure: { type: 'hashmap', entries: mapEntries, matchedKey: complement, current: num },
        explanation: `The complement ${complement} is in the Map at index ${compIdx}. nums[${compIdx}] + nums[${i}] = ${complement} + ${num} = ${target}.`,
        whyExpanded: '',
        interviewNote: `return [${compIdx}, ${i}]`,
        result: `[${compIdx}, ${i}]`,
      });
      return states;
    }

    addState({
      phase: 'execution',
      codeLine: 7,
      codeExpression: `seen.has(${complement})`,
      codeValue: `${complement} not in Map`,
      operation: `MISS — ${complement} not found`,
      operationType: OperationType.SKIP,
      array: nums,
      activeArrayIndex: i,
      variables: { i, num, complement, target },
      dataStructure: { type: 'hashmap', entries: mapEntries, missedKey: complement },
      explanation: `${complement} is not yet in the Map. We cannot form ${target} with anything seen so far.`,
      whyExpanded: 'We keep going. A later element might be the complement for the current number, or the current number might be the complement for a future element.',
      interviewNote: `!seen.has(${complement})`,
      result: 'No pair yet',
    });

    seen.set(num, i);
    const newEntries = Array.from(seen.entries()).map(([k, v]) => ({ key: k, value: v }));

    addState({
      phase: 'execution',
      codeLine: 10,
      codeExpression: `seen.set(${num}, ${i})`,
      codeValue: `Map[${num}] = ${i}`,
      operation: `STORE ${num} → index ${i}`,
      operationType: OperationType.INSERT,
      array: nums,
      activeArrayIndex: i,
      variables: { i, num, target },
      dataStructure: { type: 'hashmap', entries: newEntries, insertedKey: num },
      explanation: `Store ${num} → ${i} in the Map. If a future element needs ${num} as its complement, we can find index ${i} in O(1).`,
      whyExpanded: 'We store AFTER checking, so we never accidentally pair an index with itself.',
      interviewNote: `seen.set(${num}, ${i})`,
      result: `Map: {${newEntries.map(e => `${e.key}:${e.value}`).join(', ')}}`,
    });
  }

  addState({
    phase: 'complete',
    codeLine: 12,
    isComplete: true,
    operation: 'NO PAIR FOUND',
    operationType: OperationType.NOT_FOUND,
    array: nums,
    variables: { target },
    dataStructure: { type: 'hashmap', entries: Array.from(seen.entries()).map(([k, v]) => ({ key: k, value: v })) },
    explanation: `No pair sums to ${target}. Return [].`,
    interviewNote: 'return []',
    result: '[]',
  });

  return states;
}

export const twoSumDef = {
  id: 'two-sum',
  name: 'Two Sum',
  category: 'ARRAYS',
  defaultInput: { array: [2, 7, 11, 15], target: 9 },
  approaches: [
    {
      id: 'hashmap',
      label: 'Hash Map',
      complexity: { time: 'O(n)', space: 'O(n)' },
      code: CODE,
      generateStates: (input) =>
        generateTwoSumStates(input?.array || [2, 7, 11, 15], input?.target ?? 9),
      learningSummary: [
        'For each element, compute its complement (target − num).',
        'Check the Map in O(1) instead of scanning the array again.',
        'Store value → index so we can retrieve the first element\'s index.',
        'One pass through the array — O(n) time.',
      ],
    },
  ],
};
