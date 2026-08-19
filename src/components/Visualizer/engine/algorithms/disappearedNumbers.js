import { makeState, OperationType } from '../types.js';

/* ─────────────────────────────────────────────
   FIND ALL NUMBERS DISAPPEARED IN AN ARRAY
   Three approaches: hashSet | negation | cyclic
───────────────────────────────────────────── */

const CODE = {
  hashSet: [
    '// Find disappeared numbers — Hash Set approach',
    'function findDisappeared(nums) {',
    '  const seen = new Set();',
    '',
    '  for (let i = 0; i < nums.length; i++) {',
    '    seen.add(nums[i]);',
    '  }',
    '',
    '  const result = [];',
    '  for (let k = 1; k <= nums.length; k++) {',
    '    if (!seen.has(k)) {',
    '      result.push(k);',
    '    }',
    '  }',
    '  return result;',
    '}',
  ],
  negation: [
    '// Find disappeared numbers — Negation Marking',
    'function findDisappeared(nums) {',
    '  for (let i = 0; i < nums.length; i++) {',
    '    const idx = Math.abs(nums[i]) - 1;',
    '    if (nums[idx] > 0) {',
    '      nums[idx] = -nums[idx]; // mark visited',
    '    }',
    '  }',
    '',
    '  const result = [];',
    '  for (let i = 0; i < nums.length; i++) {',
    '    if (nums[i] > 0) {',
    '      result.push(i + 1);',
    '    }',
    '  }',
    '  return result;',
    '}',
  ],
  cyclic: [
    '// Find disappeared numbers — Cyclic Sort',
    'function findDisappeared(nums) {',
    '  let i = 0;',
    '  while (i < nums.length) {',
    '    const correct = nums[i] - 1;',
    '    if (nums[i] !== nums[correct]) {',
    '      [nums[i], nums[correct]] = [nums[correct], nums[i]];',
    '    } else {',
    '      i++;',
    '    }',
    '  }',
    '',
    '  const result = [];',
    '  for (let i = 0; i < nums.length; i++) {',
    '    if (nums[i] !== i + 1) {',
    '      result.push(i + 1);',
    '    }',
    '  }',
    '  return result;',
    '}',
  ],
};

// ── HASH SET approach ──────────────────────────────────────────────
export function generateHashSetStates(inputArray) {
  const nums = [...inputArray];
  const n = nums.length;
  const states = [];
  let stepIdx = 0;

  const addState = (partial) => {
    states.push(makeState({ step: stepIdx++, ...partial }));
  };

  // Step 0 — overview (special pre-step)
  addState({
    phase: 'overview',
    codeLine: null,
    isTransition: true,
    operation: 'PROBLEM OVERVIEW',
    operationType: OperationType.TRANSITION,
    array: nums,
    activeArrayIndex: null,
    variables: { n },
    dataStructure: { type: 'none' },
    explanation: `Find all numbers from 1 to ${n} that do not appear in the array.`,
    whyExpanded: 'We will use a Set to remember every value we see in a single pass, then check 1 through n to find gaps.',
    interviewNote: 'Set membership check is O(1) average.',
    result: '',
  });

  // Step 1 — create set
  const seen = new Set();
  addState({
    phase: 'first-pass',
    codeLine: 3,
    codeExpression: 'const seen = new Set()',
    codeValue: 'seen = {}',
    operation: 'CREATE SET',
    operationType: OperationType.CREATE,
    array: nums,
    activeArrayIndex: null,
    variables: { n, i: '-', num: '-' },
    dataStructure: { type: 'set', values: [] },
    explanation: 'Create an empty Set to record which numbers we encounter in the array.',
    whyExpanded: 'A Set automatically ignores duplicates and offers O(1) average-case lookup — perfect for checking "have I seen this number?"',
    interviewNote: 'new Set() → O(1) initialize',
    result: 'seen = {}',
  });

  // First pass — read and insert
  for (let i = 0; i < n; i++) {
    const num = nums[i];
    const alreadyIn = seen.has(num);

    // Read value
    addState({
      phase: 'first-pass',
      codeLine: 5,
      codeExpression: `nums[${i}]`,
      codeValue: `num = ${num}`,
      operation: `READ nums[${i}] = ${num}`,
      operationType: OperationType.READ,
      array: nums,
      activeArrayIndex: i,
      variables: { n, i, num },
      dataStructure: { type: 'set', values: [...seen] },
      explanation: `Reading index ${i}: the value is ${num}.`,
      whyExpanded: 'We iterate left-to-right, looking at each element one at a time.',
      interviewNote: `i=${i}, nums[i]=${num}`,
      result: `num = ${num}`,
    });

    if (alreadyIn) {
      // Duplicate — skip
      addState({
        phase: 'first-pass',
        codeLine: 6,
        codeExpression: `seen.add(${num})`,
        codeValue: `${num} already in set`,
        operation: `SKIP (${num} is duplicate)`,
        operationType: OperationType.SKIP,
        array: nums,
        activeArrayIndex: i,
        variables: { n, i, num },
        dataStructure: { type: 'set', values: [...seen], duplicateValue: num },
        explanation: `${num} is already in the set. A Set stores each value only once, so this duplicate is ignored.`,
        whyExpanded: 'Sets enforce uniqueness. Attempting to add a duplicate is a no-op — the set size does not change.',
        interviewNote: `${num} ∈ seen → skip`,
        result: `Set unchanged: {${[...seen].join(', ')}}`,
      });
    } else {
      seen.add(num);
      addState({
        phase: 'first-pass',
        codeLine: 6,
        codeExpression: `seen.add(${num})`,
        codeValue: `num = ${num}`,
        operation: `INSERT ${num}`,
        operationType: OperationType.INSERT,
        array: nums,
        activeArrayIndex: i,
        variables: { n, i, num },
        dataStructure: { type: 'set', values: [...seen], insertedValue: num },
        explanation: `${num} is new. We add it to the Set so we remember we have seen it.`,
        whyExpanded: 'Every unique number gets stored exactly once. At the end of this pass the set will contain exactly the numbers that appeared in the input.',
        interviewNote: `seen.add(${num})`,
        result: `Set: {${[...seen].join(', ')}}`,
      });
    }
  }

  // Transition card
  addState({
    phase: 'transition',
    codeLine: null,
    isTransition: true,
    operation: 'FIRST PASS COMPLETE',
    operationType: OperationType.TRANSITION,
    array: nums,
    activeArrayIndex: null,
    variables: { n },
    dataStructure: { type: 'set-complete', values: [...seen], range: n },
    explanation: `We have processed all ${n} elements. The Set now holds every distinct number that appeared in the array. Next: check which numbers from 1 to ${n} are missing.`,
    whyExpanded: `The Set covers the "seen" side. Any number from 1–${n} not in this Set was never in the array.`,
    interviewNote: `seen = {${[...seen].join(', ')}}`,
    result: `seen = {${[...seen].join(', ')}}`,
  });

  // Second pass
  const result = [];
  addState({
    phase: 'second-pass',
    codeLine: 9,
    codeExpression: 'const result = []',
    codeValue: 'result = []',
    operation: 'CREATE RESULT',
    operationType: OperationType.CREATE,
    array: nums,
    activeArrayIndex: null,
    variables: { n, k: 1 },
    dataStructure: { type: 'set', values: [...seen] },
    explanation: 'Initialize an empty array to collect the missing numbers.',
    whyExpanded: '',
    interviewNote: 'result = []',
    result: 'result = []',
  });

  for (let k = 1; k <= n; k++) {
    const missing = !seen.has(k);

    addState({
      phase: 'second-pass',
      codeLine: 11,
      codeExpression: `seen.has(${k})`,
      codeValue: `k = ${k}`,
      operation: `CHECK k = ${k}`,
      operationType: OperationType.COMPARE,
      array: nums,
      activeArrayIndex: null,
      variables: { n, k },
      dataStructure: { type: 'set', values: [...seen], checkingValue: k },
      explanation: missing
        ? `${k} is NOT in the Set — it never appeared in the array. It is a missing number.`
        : `${k} IS in the Set — it appeared at least once, so it is not missing.`,
      whyExpanded: 'We check every integer from 1 to n. If it is absent from our Set, it was never in the original array.',
      interviewNote: `!seen.has(${k}) → ${missing}`,
      result: missing ? `${k} is MISSING` : `${k} found — skip`,
    });

    if (missing) {
      result.push(k);
      addState({
        phase: 'second-pass',
        codeLine: 12,
        codeExpression: `result.push(${k})`,
        codeValue: `k = ${k}`,
        operation: `MISSING: ADD ${k} TO RESULT`,
        operationType: OperationType.INSERT,
        array: nums,
        activeArrayIndex: null,
        variables: { n, k },
        dataStructure: { type: 'set', values: [...seen], checkingValue: k },
        explanation: `${k} was never seen. Adding ${k} to the result.`,
        whyExpanded: 'Any number from 1–n that was not encountered in the input is a "disappeared" number.',
        interviewNote: `result.push(${k})`,
        result: `result = [${result.join(', ')}]`,
      });
    }
  }

  // Completion
  addState({
    phase: 'complete',
    codeLine: 15,
    isComplete: true,
    operation: 'COMPLETE',
    operationType: OperationType.COMPLETE,
    array: nums,
    activeArrayIndex: null,
    variables: { n },
    dataStructure: { type: 'result', values: result },
    explanation: `All ${n} numbers checked. Missing numbers: [${result.join(', ')}].`,
    whyExpanded: '',
    interviewNote: `return [${result.join(', ')}]`,
    result: `[${result.join(', ')}]`,
  });

  return states;
}

// ── NEGATION MARKING approach ──────────────────────────────────────
export function generateNegationStates(inputArray) {
  const nums = [...inputArray];
  const n = nums.length;
  const states = [];
  let stepIdx = 0;

  const addState = (partial) => states.push(makeState({ step: stepIdx++, ...partial }));

  addState({
    phase: 'overview',
    codeLine: null,
    isTransition: true,
    operation: 'PROBLEM OVERVIEW',
    operationType: OperationType.TRANSITION,
    array: nums,
    variables: { n },
    dataStructure: { type: 'none' },
    explanation: 'Negation Marking: use the array itself as a visited marker — no extra space needed.',
    whyExpanded: 'Each value v tells us index v-1 was "visited". We mark it by negating nums[v-1]. After the first pass, any index still positive means that number is missing.',
    interviewNote: 'O(n) time, O(1) extra space.',
    result: '',
  });

  const arr = [...nums];
  for (let i = 0; i < n; i++) {
    const val = Math.abs(arr[i]);
    const idx = val - 1;

    addState({
      phase: 'first-pass',
      codeLine: 3,
      codeExpression: `Math.abs(nums[${i}]) - 1`,
      codeValue: `val=${val}, idx=${idx}`,
      operation: `READ nums[${i}] → index ${idx}`,
      operationType: OperationType.READ,
      array: [...arr],
      activeArrayIndex: i,
      variables: { i, val, idx },
      dataStructure: { type: 'negation-array', values: [...arr], sourceIdx: i, targetIdx: idx },
      explanation: `Value at index ${i} is ${val}. This means number ${val} exists, so we mark index ${idx} (= ${val}−1).`,
      whyExpanded: 'We use the value to compute an index. Marking that index negative means "the number (index+1) has been seen."',
      interviewNote: `idx = |nums[${i}]| - 1 = ${idx}`,
      result: `idx = ${idx}`,
    });

    if (arr[idx] > 0) {
      arr[idx] = -arr[idx];
      addState({
        phase: 'first-pass',
        codeLine: 6,
        codeExpression: `nums[${idx}] = -nums[${idx}]`,
        codeValue: `nums[${idx}] = ${arr[idx]}`,
        operation: `NEGATE nums[${idx}]`,
        operationType: OperationType.NEGATE,
        array: [...arr],
        activeArrayIndex: idx,
        variables: { i, val, idx },
        dataStructure: { type: 'negation-array', values: [...arr], negatedIdx: idx },
        explanation: `nums[${idx}] was positive. We negate it to mark that number ${val} appeared in the array.`,
        whyExpanded: 'A negative sign acts as a boolean flag. The absolute value still tells us the original number; the sign tells us whether its corresponding number (idx+1) was seen.',
        interviewNote: `nums[${idx}] → ${arr[idx]}`,
        result: `nums = [${arr.join(', ')}]`,
      });
    } else {
      addState({
        phase: 'first-pass',
        codeLine: 5,
        codeExpression: `nums[${idx}] > 0`,
        codeValue: `nums[${idx}] = ${arr[idx]} (already negative)`,
        operation: `SKIP index ${idx} (already marked)`,
        operationType: OperationType.SKIP,
        array: [...arr],
        activeArrayIndex: idx,
        variables: { i, val, idx },
        dataStructure: { type: 'negation-array', values: [...arr], skipIdx: idx },
        explanation: `nums[${idx}] is already negative — ${val} was seen before. We skip to avoid double-negating.`,
        whyExpanded: 'Double-negating would accidentally undo the mark, making it look like the number was never seen.',
        interviewNote: `nums[${idx}] < 0 → already marked`,
        result: 'No change',
      });
    }
  }

  addState({
    phase: 'transition',
    codeLine: null,
    isTransition: true,
    operation: 'FIRST PASS COMPLETE',
    operationType: OperationType.TRANSITION,
    array: [...arr],
    variables: { n },
    dataStructure: { type: 'negation-array', values: [...arr] },
    explanation: 'Marking done. Now every index with a positive value means its number (index + 1) never appeared.',
    whyExpanded: '',
    interviewNote: `arr = [${arr.join(', ')}]`,
    result: `arr = [${arr.join(', ')}]`,
  });

  const result = [];
  for (let i = 0; i < n; i++) {
    const missing = arr[i] > 0;
    addState({
      phase: 'second-pass',
      codeLine: 12,
      codeExpression: `nums[${i}] > 0`,
      codeValue: `nums[${i}] = ${arr[i]}`,
      operation: missing ? `MISSING: ${i + 1}` : `${i + 1} was seen`,
      operationType: missing ? OperationType.NOT_FOUND : OperationType.SKIP,
      array: [...arr],
      activeArrayIndex: i,
      variables: { i, value: arr[i], number: i + 1 },
      dataStructure: { type: 'negation-array', values: [...arr], checkIdx: i },
      explanation: missing
        ? `nums[${i}] is still positive → number ${i + 1} never appeared. Add ${i + 1} to result.`
        : `nums[${i}] is negative → number ${i + 1} appeared. Skip.`,
      whyExpanded: '',
      interviewNote: missing ? `nums[${i}] > 0 → missing ${i + 1}` : `nums[${i}] < 0 → seen`,
      result: missing ? `result.push(${i + 1})` : 'no change',
    });
    if (missing) result.push(i + 1);
  }

  addState({
    phase: 'complete',
    codeLine: 17,
    isComplete: true,
    operation: 'COMPLETE',
    operationType: OperationType.COMPLETE,
    array: [...arr],
    variables: { n },
    dataStructure: { type: 'result', values: result },
    explanation: `Missing numbers: [${result.join(', ')}]. No extra space was used — the original array served as the marker.`,
    interviewNote: `return [${result.join(', ')}]`,
    result: `[${result.join(', ')}]`,
  });

  return states;
}

// ── CYCLIC SORT approach ───────────────────────────────────────────
export function generateCyclicStates(inputArray) {
  const nums = [...inputArray];
  const n = nums.length;
  const states = [];
  let stepIdx = 0;

  const addState = (partial) => states.push(makeState({ step: stepIdx++, ...partial }));

  addState({
    phase: 'overview',
    codeLine: null,
    isTransition: true,
    operation: 'PROBLEM OVERVIEW',
    operationType: OperationType.TRANSITION,
    array: nums,
    variables: { n },
    dataStructure: { type: 'none' },
    explanation: 'Cyclic Sort: move each number to its correct position (value − 1). After sorting, any index where nums[i] ≠ i+1 reveals a missing number.',
    whyExpanded: 'If every value v belongs at index v−1, a fully sorted array will have nums[i] = i+1 for all i. Any violation means that number was not in the input.',
    interviewNote: 'O(n) time, O(1) space.',
    result: '',
  });

  const arr = [...nums];
  let i = 0;

  while (i < n) {
    const correct = arr[i] - 1;
    const inPlace = arr[i] === arr[correct];

    addState({
      phase: 'sorting',
      codeLine: 5,
      codeExpression: `nums[${i}] - 1`,
      codeValue: `nums[${i}]=${arr[i]}, correct index=${correct}`,
      operation: `CHECK nums[${i}]=${arr[i]}`,
      operationType: OperationType.COMPARE,
      array: [...arr],
      activeArrayIndex: i,
      variables: { i, value: arr[i], correct },
      dataStructure: { type: 'cyclic-array', values: [...arr], currentIdx: i, correctIdx: correct },
      explanation: inPlace
        ? `nums[${i}] = ${arr[i]} is already at its correct position (index ${correct}). Move to next.`
        : `nums[${i}] = ${arr[i]} should be at index ${correct}. Swap to place it correctly.`,
      whyExpanded: `Value ${arr[i]} belongs at index ${arr[i]}-1 = ${correct}. If it's already there we move on; otherwise we swap.`,
      interviewNote: `correct = nums[${i}]-1 = ${correct}`,
      result: inPlace ? `i → ${i + 1}` : `swap [${i}] ↔ [${correct}]`,
    });

    if (!inPlace) {
      [arr[i], arr[correct]] = [arr[correct], arr[i]];
      addState({
        phase: 'sorting',
        codeLine: 7,
        codeExpression: `[nums[${i}], nums[${correct}}]] = [nums[${correct}], nums[${i}}]]`,
        codeValue: `nums[${i}]=${arr[i]}, nums[${correct}]=${arr[correct]}`,
        operation: `SWAP index ${i} ↔ ${correct}`,
        operationType: OperationType.SWAP,
        array: [...arr],
        activeArrayIndex: i,
        variables: { i, correct, swappedA: arr[i], swappedB: arr[correct] },
        dataStructure: { type: 'cyclic-array', values: [...arr], swapA: i, swapB: correct },
        explanation: `Swapped. Now ${arr[correct]} is at index ${correct} (its correct home). We stay at index ${i} to check the new value there.`,
        whyExpanded: 'After a swap the new value at index i might also be out of place. We do not advance i until the current slot holds the right value.',
        interviewNote: `arr = [${arr.join(', ')}]`,
        result: `arr = [${arr.join(', ')}]`,
      });
    } else {
      i++;
    }
  }

  addState({
    phase: 'transition',
    codeLine: null,
    isTransition: true,
    operation: 'SORTING COMPLETE',
    operationType: OperationType.TRANSITION,
    array: [...arr],
    variables: { n },
    dataStructure: { type: 'cyclic-array', values: [...arr] },
    explanation: `Every number is now at its correct index. Scan to find any index where nums[i] ≠ i+1.`,
    whyExpanded: '',
    interviewNote: `sorted = [${arr.join(', ')}]`,
    result: `arr = [${arr.join(', ')}]`,
  });

  const result = [];
  for (let j = 0; j < n; j++) {
    const missing = arr[j] !== j + 1;
    addState({
      phase: 'second-pass',
      codeLine: 14,
      codeExpression: `nums[${j}] !== ${j + 1}`,
      codeValue: `nums[${j}] = ${arr[j]}`,
      operation: missing ? `MISSING: ${j + 1}` : `${j + 1} in place`,
      operationType: missing ? OperationType.NOT_FOUND : OperationType.SKIP,
      array: [...arr],
      activeArrayIndex: j,
      variables: { i: j, value: arr[j], expected: j + 1 },
      dataStructure: { type: 'cyclic-array', values: [...arr], checkIdx: j },
      explanation: missing
        ? `nums[${j}] = ${arr[j]}, but expected ${j + 1}. Number ${j + 1} is missing.`
        : `nums[${j}] = ${j + 1} ✓ Correct position.`,
      interviewNote: missing ? `nums[${j}] ≠ ${j + 1} → missing` : `nums[${j}] = ${j + 1} ✓`,
      result: missing ? `result.push(${j + 1})` : 'no change',
    });
    if (missing) result.push(j + 1);
  }

  addState({
    phase: 'complete',
    codeLine: 19,
    isComplete: true,
    operation: 'COMPLETE',
    operationType: OperationType.COMPLETE,
    array: [...arr],
    variables: { n },
    dataStructure: { type: 'result', values: result },
    explanation: `Missing numbers: [${result.join(', ')}]. Cyclic Sort used O(1) extra space.`,
    interviewNote: `return [${result.join(', ')}]`,
    result: `[${result.join(', ')}]`,
  });

  return states;
}

export const disappearedNumbersDef = {
  id: 'disappeared-numbers',
  name: 'Find Disappeared Numbers',
  category: 'ARRAYS',
  defaultInput: { array: [4, 3, 2, 7, 8, 2, 3, 1] },
  approaches: [
    {
      id: 'hashSet',
      label: 'Hash Set',
      complexity: { time: 'O(n)', space: 'O(n)' },
      code: CODE.hashSet,
      generateStates: (input) => generateHashSetStates(input?.array || [4, 3, 2, 7, 8, 2, 3, 1]),
      learningSummary: [
        'Store every value you encounter in a Set.',
        'A Set automatically removes duplicates.',
        'Scan 1 to n and check which numbers are absent.',
        'Set membership check is O(1) average.',
      ],
    },
    {
      id: 'negation',
      label: 'Negation Marking',
      complexity: { time: 'O(n)', space: 'O(1)' },
      code: CODE.negation,
      generateStates: (input) => generateNegationStates(input?.array || [4, 3, 2, 7, 8, 2, 3, 1]),
      learningSummary: [
        'Use the array itself as a visited marker — no extra space.',
        'Value v marks index v−1 by negating its element.',
        'Positive values after marking indicate missing numbers.',
        'O(1) extra space vs O(n) for the Set approach.',
      ],
    },
    {
      id: 'cyclic',
      label: 'Cyclic Sort',
      complexity: { time: 'O(n)', space: 'O(1)' },
      code: CODE.cyclic,
      generateStates: (input) => generateCyclicStates(input?.array || [4, 3, 2, 7, 8, 2, 3, 1]),
      learningSummary: [
        'Every value v belongs at index v−1.',
        'Cyclic sort moves each value to its correct position.',
        'After sorting, indices with nums[i] ≠ i+1 reveal missing numbers.',
        'O(n) time, O(1) space with no extra data structure.',
      ],
    },
  ],
};
