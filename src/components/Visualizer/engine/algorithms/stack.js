import { makeState, OperationType } from '../types.js';

const CODE = [
  'class Stack {',
  '  constructor() {',
  '    this.items = [];',
  '  }',
  '',
  '  push(element) {',
  '    this.items.push(element);',
  '    // O(1)',
  '  }',
  '',
  '  pop() {',
  '    if (this.isEmpty()) return undefined;',
  '    return this.items.pop();',
  '    // O(1)',
  '  }',
  '',
  '  peek() {',
  '    return this.items[this.items.length - 1];',
  '  }',
  '}',
];

function generateStackStates(operations) {
  const states = [];
  let stepIdx = 0;
  const addState = (p) => states.push(makeState({ step: stepIdx++, ...p }));

  addState({
    phase: 'overview',
    codeLine: null,
    isTransition: true,
    operation: 'PROBLEM OVERVIEW',
    operationType: OperationType.TRANSITION,
    variables: {},
    dataStructure: { type: 'stack', items: [] },
    explanation: 'A Stack is a Last-In, First-Out (LIFO) data structure. The last element pushed is the first one popped.',
    whyExpanded: 'Stacks are used for undo/redo, browser history, function call management (the call stack), and parsing expressions.',
    interviewNote: 'push/pop/peek: O(1)',
    result: '',
  });

  addState({
    phase: 'init',
    codeLine: 3,
    codeExpression: 'this.items = []',
    codeValue: 'items = []',
    operation: 'CREATE STACK',
    operationType: OperationType.CREATE,
    variables: { size: 0, top: 'empty' },
    dataStructure: { type: 'stack', items: [] },
    explanation: 'Create an empty Stack. Internally uses an array; the end of the array is the "top" of the stack.',
    whyExpanded: '',
    interviewNote: 'items = []',
    result: 'Stack: []',
  });

  const items = [];

  for (const op of operations) {
    if (op.type === 'push') {
      addState({
        phase: 'execution',
        codeLine: 6,
        codeExpression: `push(${op.value})`,
        codeValue: `element = ${op.value}`,
        operation: `PUSH ${op.value}`,
        operationType: OperationType.PUSH,
        variables: { element: op.value, size: items.length + 1, top: op.value },
        dataStructure: { type: 'stack', items: [...items], incoming: op.value },
        explanation: `Push ${op.value} onto the top of the stack. It becomes the new top element.`,
        whyExpanded: 'push() appends to the end of the internal array, which represents the top. O(1) operation.',
        interviewNote: `items.push(${op.value})`,
        result: '',
      });
      items.push(op.value);
      addState({
        phase: 'execution',
        codeLine: 7,
        codeExpression: `this.items.push(${op.value})`,
        codeValue: `top = ${op.value}`,
        operation: `PUSH COMPLETE — top = ${op.value}`,
        operationType: OperationType.INSERT,
        variables: { element: op.value, size: items.length, top: items[items.length - 1] },
        dataStructure: { type: 'stack', items: [...items] },
        explanation: `${op.value} is now at the top of the stack. Stack size is ${items.length}.`,
        whyExpanded: '',
        interviewNote: `top = ${op.value}, size = ${items.length}`,
        result: `Stack: [${items.join(', ')}] ← top`,
      });
    } else if (op.type === 'pop') {
      if (items.length === 0) {
        addState({
          phase: 'execution',
          codeLine: 12,
          codeExpression: 'this.isEmpty()',
          codeValue: 'isEmpty = true',
          operation: 'POP — UNDERFLOW',
          operationType: OperationType.NOT_FOUND,
          variables: { size: 0, top: 'empty' },
          dataStructure: { type: 'stack', items: [] },
          explanation: 'Stack is empty. Cannot pop. Returns undefined.',
          interviewNote: 'isEmpty() → true',
          result: 'undefined',
        });
      } else {
        const popped = items[items.length - 1];
        addState({
          phase: 'execution',
          codeLine: 12,
          codeExpression: 'this.items.pop()',
          codeValue: `removing ${popped}`,
          operation: `POP — removing ${popped}`,
          operationType: OperationType.POP,
          variables: { popped, size: items.length - 1, top: items[items.length - 2] ?? 'empty' },
          dataStructure: { type: 'stack', items: [...items], leaving: popped },
          explanation: `The top element is ${popped}. LIFO rule: the last element pushed is the first to be removed.`,
          whyExpanded: 'pop() removes from the end of the array (the top). O(1) operation.',
          interviewNote: `items.pop() → ${popped}`,
          result: `Popped: ${popped}`,
        });
        items.pop();
        addState({
          phase: 'execution',
          codeLine: 13,
          codeExpression: `return ${popped}`,
          codeValue: `returned ${popped}`,
          operation: `POP COMPLETE — returned ${popped}`,
          operationType: OperationType.READ,
          variables: { returned: popped, size: items.length, top: items[items.length - 1] ?? 'empty' },
          dataStructure: { type: 'stack', items: [...items] },
          explanation: `${popped} has been removed. Stack now has ${items.length} element${items.length !== 1 ? 's' : ''}.`,
          interviewNote: `top now = ${items[items.length - 1] ?? 'empty'}`,
          result: items.length > 0 ? `Stack: [${items.join(', ')}] ← top` : 'Stack: empty',
        });
      }
    }
  }

  addState({
    phase: 'complete',
    codeLine: null,
    isComplete: true,
    operation: 'OPERATIONS COMPLETE',
    operationType: OperationType.COMPLETE,
    variables: { size: items.length, top: items[items.length - 1] ?? 'empty' },
    dataStructure: { type: 'stack', items: [...items] },
    explanation: `All operations executed. Final stack has ${items.length} element${items.length !== 1 ? 's' : ''}.`,
    interviewNote: `final stack = [${items.join(', ')}]`,
    result: `Stack: [${items.join(', ')}]`,
  });

  return states;
}

export const stackDef = {
  id: 'stack',
  name: 'Stack (LIFO)',
  category: 'STACK / QUEUE',
  defaultInput: {
    operations: [
      { type: 'push', value: 10 },
      { type: 'push', value: 20 },
      { type: 'push', value: 30 },
      { type: 'pop' },
      { type: 'push', value: 40 },
    ],
  },
  approaches: [
    {
      id: 'lifo',
      label: 'Array-backed Stack',
      complexity: { time: 'O(1) push/pop', space: 'O(n)' },
      code: CODE,
      generateStates: (input) =>
        generateStackStates(
          input?.operations || [
            { type: 'push', value: 10 },
            { type: 'push', value: 20 },
            { type: 'push', value: 30 },
            { type: 'pop' },
            { type: 'push', value: 40 },
          ]
        ),
      learningSummary: [
        'Last-In, First-Out: the most recently pushed element is always popped first.',
        'push() and pop() are O(1) — no shifting needed.',
        'Popping an empty stack causes an underflow — always check isEmpty().',
        'Stacks power function call management, undo systems, and bracket matching.',
      ],
    },
  ],
};
