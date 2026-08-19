/* ═══════════════════════════════════════════════════════════════════════════
   ForgeAI Algorithm Visualization Engine
   Deterministic State Generators for 10 Fundamental DSA Categories
   ═══════════════════════════════════════════════════════════════════════════ */

export const ALGORITHMS = {
  'binary-search': {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'ARRAYS',
    pattern: 'Divide & Conquer / Two-Pointer',
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    vizType: 'array-pointers',
    code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Target found!
    }

    if (arr[mid] < target) {
      left = mid + 1; // Search right half
    } else {
      right = mid - 1; // Search left half
    }
  }

  return -1; // Target not found
}`,
    defaultInput: {
      array: [2, 5, 8, 12, 16, 23, 38, 56, 72],
      target: 23
    },
    generateStates: (input) => {
      const arr = input?.array || [2, 5, 8, 12, 16, 23, 38, 56, 72];
      const target = Number(input?.target ?? 23);
      const states = [];

      let left = 0;
      let right = arr.length - 1;

      // State 0: Init
      states.push({
        step: 0,
        line: 2,
        variables: { left: 0, right: arr.length - 1, mid: 'undefined', target, status: 'Initializing pointers' },
        pointers: { left: 0, right: arr.length - 1, mid: null },
        array: [...arr],
        eliminated: [],
        operation: 'INITIALIZE',
        explanation: `Initialized left = 0, right = ${arr.length - 1}. Target is ${target}.`,
        why: 'Binary Search requires two pointers marking the active search boundaries over a sorted array.'
      });

      while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        // State: Compute mid
        states.push({
          step: states.length,
          line: 6,
          variables: { left, right, mid, midVal: arr[mid], target, status: `Calculate mid = (${left} + ${right}) / 2 = ${mid}` },
          pointers: { left, right, mid },
          array: [...arr],
          eliminated: arr.map((_, i) => i < left || i > right),
          operation: 'COMPUTE_MID',
          explanation: `Calculated mid index ${mid}. Value at arr[${mid}] is ${arr[mid]}.`,
          why: 'Mid divides the search space into two equal halves.'
        });

        // State: Compare
        states.push({
          step: states.length,
          line: 8,
          variables: { left, right, mid, midVal: arr[mid], target, comparison: `${arr[mid]} === ${target}` },
          pointers: { left, right, mid },
          array: [...arr],
          eliminated: arr.map((_, i) => i < left || i > right),
          operation: 'COMPARE',
          explanation: `Comparing arr[${mid}] (${arr[mid]}) with target (${target}).`,
          why: 'Check if the middle element matches our target.'
        });

        if (arr[mid] === target) {
          // State: Found
          states.push({
            step: states.length,
            line: 9,
            variables: { left, right, mid, target, result: `Index ${mid}` },
            pointers: { left, right, mid },
            array: [...arr],
            eliminated: arr.map((_, i) => i < left || i > right),
            isMatch: true,
            operation: 'MATCH_FOUND',
            explanation: `✓ TARGET FOUND! arr[${mid}] === ${target}. Returning index ${mid}.`,
            why: 'Direct match achieved. Search completes in O(log N) iterations.'
          });
          return states;
        }

        if (arr[mid] < target) {
          // Move left
          states.push({
            step: states.length,
            line: 12,
            variables: { left: mid + 1, right, mid, arrVal: arr[mid], target, shift: 'left = mid + 1' },
            pointers: { left: mid + 1, right, mid },
            array: [...arr],
            eliminated: arr.map((_, i) => i <= mid || i > right),
            operation: 'SHIFT_LEFT',
            explanation: `Since ${arr[mid]} < ${target}, target must lie in the right half. Moving left to ${mid + 1}.`,
            why: 'Because the array is sorted, all elements at index <= mid are smaller than target.'
          });
          left = mid + 1;
        } else {
          // Move right
          states.push({
            step: states.length,
            line: 14,
            variables: { left, right: mid - 1, mid, arrVal: arr[mid], target, shift: 'right = mid - 1' },
            pointers: { left, right: mid - 1, mid },
            array: [...arr],
            eliminated: arr.map((_, i) => i < left || i >= mid),
            operation: 'SHIFT_RIGHT',
            explanation: `Since ${arr[mid]} > ${target}, target must lie in the left half. Moving right to ${mid - 1}.`,
            why: 'Because the array is sorted, all elements at index >= mid are larger than target.'
          });
          right = mid - 1;
        }
      }

      // Not found state
      states.push({
        step: states.length,
        line: 18,
        variables: { left, right, target, result: -1 },
        pointers: { left, right, mid: null },
        array: [...arr],
        eliminated: arr.map(() => true),
        operation: 'NOT_FOUND',
        explanation: `Target ${target} not found in array. Returning -1.`,
        why: 'Search boundaries crossed (left > right). Element is absent.'
      });

      return states;
    }
  },

  'stack': {
    id: 'stack',
    name: 'Stack Operations (LIFO)',
    category: 'STACK/QUEUE',
    pattern: 'Last In, First Out (LIFO)',
    timeComplexity: 'O(1) Push/Pop',
    spaceComplexity: 'O(N)',
    vizType: 'stack',
    code: `class Stack {
  constructor() {
    this.items = [];
  }

  push(element) {
    this.items.push(element); // Push to top
  }

  pop() {
    if (this.isEmpty()) return "Underflow";
    return this.items.pop(); // Pop from top
  }

  peek() {
    return this.items[this.items.length - 1];
  }
}`,
    defaultInput: {
      operations: ['push(10)', 'push(20)', 'push(30)', 'pop()', 'push(40)']
    },
    generateStates: () => {
      const states = [];
      const stack = [];

      // Step 0: Empty
      states.push({
        step: 0,
        line: 3,
        variables: { top: 'null', size: 0, action: 'Initialize Stack' },
        stack: [],
        operation: 'INIT',
        explanation: 'Initialized empty Stack instance.',
        why: 'Stack follows Last-In, First-Out (LIFO) protocol.'
      });

      // Step 1: push(10)
      stack.push(10);
      states.push({
        step: 1,
        line: 7,
        variables: { top: 10, size: 1, lastAction: 'push(10)' },
        stack: [...stack],
        animatingElement: 10,
        animType: 'push',
        operation: 'PUSH',
        explanation: 'PUSH 10 onto the stack. Element enters from the top.',
        why: 'New elements are placed at index size-1 (top of stack).'
      });

      // Step 2: push(20)
      stack.push(20);
      states.push({
        step: 2,
        line: 7,
        variables: { top: 20, size: 2, lastAction: 'push(20)' },
        stack: [...stack],
        animatingElement: 20,
        animType: 'push',
        operation: 'PUSH',
        explanation: 'PUSH 20 onto the stack. 20 is now at the top.',
        why: 'Stack grows upward.'
      });

      // Step 3: push(30)
      stack.push(30);
      states.push({
        step: 3,
        line: 7,
        variables: { top: 30, size: 3, lastAction: 'push(30)' },
        stack: [...stack],
        animatingElement: 30,
        animType: 'push',
        operation: 'PUSH',
        explanation: 'PUSH 30 onto the stack. Top element is 30.',
        why: 'Top pointer shifts to 30.'
      });

      // Step 4: pop()
      const popped = stack.pop();
      states.push({
        step: 4,
        line: 11,
        variables: { top: 20, size: 2, poppedValue: popped, lastAction: 'pop()' },
        stack: [...stack],
        poppedElement: popped,
        animType: 'pop',
        operation: 'POP',
        explanation: `POP() executed. Top element ${popped} exits from the top!`,
        why: 'LIFO rule: The most recently added element (30) is removed first.'
      });

      // Step 5: push(40)
      stack.push(40);
      states.push({
        step: 5,
        line: 7,
        variables: { top: 40, size: 3, lastAction: 'push(40)' },
        stack: [...stack],
        animatingElement: 40,
        animType: 'push',
        operation: 'PUSH',
        explanation: 'PUSH 40 onto top of stack.',
        why: '40 becomes the new top element.'
      });

      return states;
    }
  },

  'queue': {
    id: 'queue',
    name: 'Queue Operations (FIFO)',
    category: 'STACK/QUEUE',
    pattern: 'First In, First Out (FIFO)',
    timeComplexity: 'O(1) Enqueue/Dequeue',
    spaceComplexity: 'O(N)',
    vizType: 'queue',
    code: `class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(element) {
    this.items.push(element); // Add to REAR
  }

  dequeue() {
    if (this.isEmpty()) return "Underflow";
    return this.items.shift(); // Remove from FRONT
  }
}`,
    defaultInput: {
      operations: ['enqueue(10)', 'enqueue(20)', 'enqueue(30)', 'dequeue()']
    },
    generateStates: () => {
      const states = [];
      const queue = [];

      states.push({
        step: 0,
        line: 3,
        variables: { front: 'null', rear: 'null', size: 0 },
        queue: [],
        operation: 'INIT',
        explanation: 'Initialized empty Queue. FIFO protocol active.',
        why: 'First element added will be the first element removed.'
      });

      queue.push(10);
      states.push({
        step: 1,
        line: 7,
        variables: { front: 10, rear: 10, size: 1, action: 'enqueue(10)' },
        queue: [...queue],
        operation: 'ENQUEUE',
        explanation: 'ENQUEUE 10 at the REAR of the queue.',
        why: 'Elements join at the back of the queue.'
      });

      queue.push(20);
      states.push({
        step: 2,
        line: 7,
        variables: { front: 10, rear: 20, size: 2, action: 'enqueue(20)' },
        queue: [...queue],
        operation: 'ENQUEUE',
        explanation: 'ENQUEUE 20 at the REAR of the queue.',
        why: 'Queue order: FRONT -> [10, 20] -> REAR.'
      });

      queue.push(30);
      states.push({
        step: 3,
        line: 7,
        variables: { front: 10, rear: 30, size: 3, action: 'enqueue(30)' },
        queue: [...queue],
        operation: 'ENQUEUE',
        explanation: 'ENQUEUE 30 at the REAR of the queue.',
        why: '30 is now at the REAR.'
      });

      const dequeued = queue.shift();
      states.push({
        step: 4,
        line: 11,
        variables: { front: 20, rear: 30, size: 2, dequeuedValue: dequeued, action: 'dequeue()' },
        queue: [...queue],
        dequeuedElement: dequeued,
        operation: 'DEQUEUE',
        explanation: `DEQUEUE() executed. Element ${dequeued} exits from the FRONT.`,
        why: 'FIFO rule: 10 entered first, so 10 is dequeued first.'
      });

      return states;
    }
  },

  'two-sum': {
    id: 'two-sum',
    name: 'Two Sum Target Pair',
    category: 'ARRAYS',
    pattern: 'Hash Map Complement Lookup',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    vizType: 'hash-map',
    code: `function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i]; // Pair found!
    }

    map.set(nums[i], i);
  }

  return [];
}`,
    defaultInput: {
      array: [2, 7, 11, 15],
      target: 9
    },
    generateStates: (input) => {
      const nums = input?.array || [2, 7, 11, 15];
      const target = Number(input?.target ?? 9);
      const states = [];
      const map = new Map();

      states.push({
        step: 0,
        line: 2,
        variables: { target, i: 0, map: '{}' },
        array: [...nums],
        mapEntries: [],
        currentIndex: -1,
        operation: 'INIT',
        explanation: `Initialize Map. Target sum is ${target}.`,
        why: 'Map will store seen values as keys and their array indices as values for O(1) lookup.'
      });

      for (let i = 0; i < nums.length; i++) {
        const val = nums[i];
        const complement = target - val;

        // Step: Calculate complement
        states.push({
          step: states.length,
          line: 5,
          variables: { i, val, target, complement: `${target} - ${val} = ${complement}` },
          array: [...nums],
          mapEntries: Array.from(map.entries()).map(([k, v]) => ({ key: k, value: v })),
          currentIndex: i,
          searchingKey: complement,
          operation: 'CALC_COMPLEMENT',
          explanation: `i=${i} (val: ${val}). Required complement = ${target} - ${val} = ${complement}.`,
          why: 'If complement exists in Map, its index + current index form the target sum.'
        });

        if (map.has(complement)) {
          const compIdx = map.get(complement);
          states.push({
            step: states.length,
            line: 8,
            variables: { i, val, complement, foundIndex: compIdx, result: `[${compIdx}, ${i}]` },
            array: [...nums],
            mapEntries: Array.from(map.entries()).map(([k, v]) => ({ key: k, value: v })),
            currentIndex: i,
            matchedKey: complement,
            matchedIndices: [compIdx, i],
            isMatch: true,
            operation: 'PAIR_FOUND',
            explanation: `✓ PAIR FOUND! Map contains complement key ${complement} at index ${compIdx}. Target pair: [${compIdx}, ${i}].`,
            why: `nums[${compIdx}] (${complement}) + nums[${i}] (${val}) = ${target}. Total time O(N).`
          });
          return states;
        }

        // Insert into Map
        map.set(val, i);
        states.push({
          step: states.length,
          line: 11,
          variables: { i, val, mapState: `map.set(${val}, ${i})` },
          array: [...nums],
          mapEntries: Array.from(map.entries()).map(([k, v]) => ({ key: k, value: v })),
          currentIndex: i,
          insertedKey: val,
          operation: 'MAP_INSERT',
          explanation: `Complement ${complement} not in Map. Insert map.set(${val}, ${i}).`,
          why: 'Store current value in map so future elements can reference it as a complement.'
        });
      }

      return states;
    }
  },

  'sliding-window': {
    id: 'sliding-window',
    name: 'Sliding Window Max Sum (K=3)',
    category: 'ARRAYS',
    pattern: 'Sliding Window',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    vizType: 'sliding-window',
    code: `function maxSubarraySum(arr, k) {
  let maxSum = 0;
  let windowSum = 0;

  for (let i = 0; i < k; i++) {
    windowSum += arr[i]; // Initial window
  }
  maxSum = windowSum;

  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k]; // Slide window
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}`,
    defaultInput: {
      array: [2, 5, 8, 12, 16, 23, 38, 56],
      k: 3
    },
    generateStates: (input) => {
      const arr = input?.array || [2, 5, 8, 12, 16, 23, 38, 56];
      const k = Number(input?.k ?? 3);
      const states = [];

      let windowSum = 0;
      for (let i = 0; i < k; i++) windowSum += arr[i];
      let maxSum = windowSum;

      states.push({
        step: 0,
        line: 5,
        variables: { k, left: 0, right: k - 1, windowSum, maxSum, status: 'Build initial window' },
        array: [...arr],
        window: { left: 0, right: k - 1 },
        windowSum,
        maxSum,
        operation: 'INITIAL_WINDOW',
        explanation: `Build initial window of size K=${k} (indices 0..${k-1}): [${arr.slice(0, k).join(', ')}]. Window sum = ${windowSum}.`,
        why: 'Establish baseline sum for the first window frame.'
      });

      for (let i = k; i < arr.length; i++) {
        const entering = arr[i];
        const leaving = arr[i - k];
        windowSum += entering - leaving;
        const newMax = Math.max(maxSum, windowSum);
        const updatedMax = newMax > maxSum;
        maxSum = newMax;

        states.push({
          step: states.length,
          line: 10,
          variables: { k, i, left: i - k + 1, right: i, entering, leaving, windowSum, maxSum },
          array: [...arr],
          window: { left: i - k + 1, right: i },
          enteringIndex: i,
          leavingIndex: i - k,
          windowSum,
          maxSum,
          isNewMax: updatedMax,
          operation: 'SLIDE_WINDOW',
          explanation: `Slide window to indices [${i - k + 1}..${i}]: Add arr[${i}] (${entering}), Subtract arr[${i - k}] (${leaving}). New sum = ${windowSum}.${updatedMax ? ' NEW MAX SUM!' : ''}`,
          why: 'Sliding Window reuses previous sum in O(1) time without re-adding all K items.'
        });
      }

      return states;
    }
  },

  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'SORTING',
    pattern: 'Pairwise Comparison & Swap',
    timeComplexity: 'O(N^2)',
    spaceComplexity: 'O(1)',
    vizType: 'sorting',
    code: `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`,
    defaultInput: {
      array: [5, 2, 8, 1, 4]
    },
    generateStates: (input) => {
      const arr = [...(input?.array || [5, 2, 8, 1, 4])];
      const states = [];
      const n = arr.length;
      let comparisons = 0;
      let swaps = 0;

      states.push({
        step: 0,
        line: 2,
        variables: { n, comparisons: 0, swaps: 0, status: 'Start Bubble Sort' },
        array: [...arr],
        comparing: [],
        sortedIndices: [],
        operation: 'INIT',
        explanation: 'Initialize Bubble Sort on array.',
        why: 'Bubble sort bubbles largest unsorted values to the right.'
      });

      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          comparisons++;
          const needsSwap = arr[j] > arr[j + 1];

          // Compare state
          states.push({
            step: states.length,
            line: 5,
            variables: { i, j, valA: arr[j], valB: arr[j + 1], comparisons, swaps, status: `Compare arr[${j}] (${arr[j]}) & arr[${j+1}] (${arr[j+1]})` },
            array: [...arr],
            comparing: [j, j + 1],
            sortedIndices: Array.from({ length: i }, (_, k) => n - 1 - k),
            operation: 'COMPARE',
            explanation: `Compare arr[${j}] (${arr[j]}) with arr[${j + 1}] (${arr[j + 1]}). ${needsSwap ? 'Swap needed!' : 'In order.'}`,
            why: 'Check adjacent pair ordering.'
          });

          if (needsSwap) {
            swaps++;
            const temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;

            // Swap state
            states.push({
              step: states.length,
              line: 8,
              variables: { i, j, valA: arr[j], valB: arr[j + 1], comparisons, swaps, status: `Swapped indices ${j} & ${j+1}` },
              array: [...arr],
              swapping: [j, j + 1],
              sortedIndices: Array.from({ length: i }, (_, k) => n - 1 - k),
              operation: 'SWAP',
              explanation: `Swapped arr[${j}] and arr[${j + 1}]. Array state: [${arr.join(', ')}].`,
              why: 'Larger element moves rightward.'
            });
          }
        }
      }

      states.push({
        step: states.length,
        line: 13,
        variables: { comparisons, swaps, result: 'Complete' },
        array: [...arr],
        comparing: [],
        sortedIndices: arr.map((_, idx) => idx),
        isComplete: true,
        operation: 'COMPLETE',
        explanation: `✓ BUBBLE SORT COMPLETE! Total comparisons: ${comparisons}, Total swaps: ${swaps}.`,
        why: 'Array is fully sorted in ascending order.'
      });

      return states;
    }
  },

  'linked-list': {
    id: 'linked-list',
    name: 'Linked List (Pointer Reassignment)',
    category: 'LINKED LIST',
    pattern: 'Node Memory Map & Next Pointer',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    vizType: 'linked-list',
    code: `function reverseLinkedList(head) {
  let prev = null;
  let curr = head;

  while (curr !== null) {
    let next = curr.next; // Save next
    curr.next = prev;     // Reverse pointer
    prev = curr;          // Advance prev
    curr = next;          // Advance curr
  }

  return prev; // New head
}`,
    defaultInput: {
      nodes: [10, 20, 30, 40]
    },
    generateStates: () => {
      const states = [];
      const nodes = [10, 20, 30, 40];

      states.push({
        step: 0,
        line: 2,
        variables: { prev: 'null', curr: 10, next: 'null' },
        nodes,
        links: [ { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 } ],
        pointers: { prev: null, curr: 0, next: null },
        operation: 'INIT',
        explanation: 'Initialize LinkedList reverse: prev = null, curr = 10.',
        why: 'Reversing requires tracking three adjacent node pointers.'
      });

      let prev = null;
      let curr = 0;

      while (curr < nodes.length) {
        const next = curr + 1 < nodes.length ? curr + 1 : null;

        // Step 1: Save next
        states.push({
          step: states.length,
          line: 6,
          variables: { prev: prev !== null ? nodes[prev] : 'null', curr: nodes[curr], next: next !== null ? nodes[next] : 'null' },
          nodes,
          links: [ { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 } ],
          pointers: { prev, curr, next },
          operation: 'SAVE_NEXT',
          explanation: `Saved next pointer -> ${next !== null ? nodes[next] : 'null'}.`,
          why: 'Preserves access to remaining list before reversing current link.'
        });

        // Step 2: Reverse pointer
        states.push({
          step: states.length,
          line: 7,
          variables: { prev: prev !== null ? nodes[prev] : 'null', curr: nodes[curr], next: next !== null ? nodes[next] : 'null', reversed: `Node(${nodes[curr]}) -> Node(${prev !== null ? nodes[prev] : 'null'})` },
          nodes,
          links: [ { from: curr, to: prev } ], // Reversed link
          pointers: { prev, curr, next },
          operation: 'REVERSE_LINK',
          explanation: `Reassigned curr.next = prev (${nodes[curr]} now points to ${prev !== null ? nodes[prev] : 'null'}).`,
          why: 'Flips pointer direction.'
        });

        prev = curr;
        curr = curr + 1;
      }

      states.push({
        step: states.length,
        line: 12,
        variables: { newHead: 40, status: 'Reversal Complete' },
        nodes,
        links: [ { from: 3, to: 2 }, { from: 2, to: 1 }, { from: 1, to: 0 } ],
        pointers: { prev: 3, curr: null, next: null },
        isComplete: true,
        operation: 'COMPLETE',
        explanation: '✓ LINKED LIST REVERSAL COMPLETE! New Head: Node(40).',
        why: 'All pointer direction arrows reversed.'
      });

      return states;
    }
  },

  'factorial': {
    id: 'factorial',
    name: 'Recursion Call Stack (Factorial)',
    category: 'RECURSION',
    pattern: 'Call Stack Push/Pop Frames',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    vizType: 'recursion',
    code: `function factorial(n) {
  if (n <= 1) {
    return 1; // Base case
  }

  // Recursive call
  return n * factorial(n - 1);
}`,
    defaultInput: { n: 4 },
    generateStates: () => {
      const states = [];

      // Push frames
      states.push({
        step: 0,
        line: 1,
        variables: { call: 'factorial(4)', n: 4, stackDepth: 1 },
        callStack: [{ fn: 'factorial(4)', n: 4, returnVal: 'pending' }],
        operation: 'PUSH_FRAME',
        explanation: 'Push call frame: factorial(4).',
        why: 'Function invocation allocates new stack frame on memory call stack.'
      });

      states.push({
        step: 1,
        line: 7,
        variables: { call: 'factorial(3)', n: 3, stackDepth: 2 },
        callStack: [
          { fn: 'factorial(4)', n: 4, returnVal: 'pending' },
          { fn: 'factorial(3)', n: 3, returnVal: 'pending' }
        ],
        operation: 'PUSH_FRAME',
        explanation: 'Push call frame: factorial(3).',
        why: 'n > 1 triggers recursive invocation.'
      });

      states.push({
        step: 2,
        line: 7,
        variables: { call: 'factorial(2)', n: 2, stackDepth: 3 },
        callStack: [
          { fn: 'factorial(4)', n: 4, returnVal: 'pending' },
          { fn: 'factorial(3)', n: 3, returnVal: 'pending' },
          { fn: 'factorial(2)', n: 2, returnVal: 'pending' }
        ],
        operation: 'PUSH_FRAME',
        explanation: 'Push call frame: factorial(2).',
        why: 'Recursion continues down to base case.'
      });

      states.push({
        step: 3,
        line: 3,
        variables: { call: 'factorial(1)', n: 1, baseCase: true, stackDepth: 4 },
        callStack: [
          { fn: 'factorial(4)', n: 4, returnVal: 'pending' },
          { fn: 'factorial(3)', n: 3, returnVal: 'pending' },
          { fn: 'factorial(2)', n: 2, returnVal: 'pending' },
          { fn: 'factorial(1)', n: 1, returnVal: 1 }
        ],
        operation: 'BASE_CASE',
        explanation: 'Base case reached: n <= 1. factorial(1) returns 1.',
        why: 'Base case halts recursion and initiates stack unwinding.'
      });

      // Pop frames with return values
      states.push({
        step: 4,
        line: 7,
        variables: { call: 'factorial(2)', returnVal: '2 * 1 = 2' },
        callStack: [
          { fn: 'factorial(4)', n: 4, returnVal: 'pending' },
          { fn: 'factorial(3)', n: 3, returnVal: 'pending' },
          { fn: 'factorial(2)', n: 2, returnVal: 2 }
        ],
        operation: 'POP_FRAME',
        explanation: 'factorial(2) receives 1 from factorial(1) -> returns 2 * 1 = 2.',
        why: 'Stack frame unwinds and multiplies return value.'
      });

      states.push({
        step: 5,
        line: 7,
        variables: { call: 'factorial(3)', returnVal: '3 * 2 = 6' },
        callStack: [
          { fn: 'factorial(4)', n: 4, returnVal: 'pending' },
          { fn: 'factorial(3)', n: 3, returnVal: 6 }
        ],
        operation: 'POP_FRAME',
        explanation: 'factorial(3) receives 2 from factorial(2) -> returns 3 * 2 = 6.',
        why: 'Call stack frame popped.'
      });

      states.push({
        step: 6,
        line: 7,
        variables: { call: 'factorial(4)', returnVal: '4 * 6 = 24', result: 24 },
        callStack: [
          { fn: 'factorial(4)', n: 4, returnVal: 24 }
        ],
        isComplete: true,
        operation: 'COMPLETE',
        explanation: '✓ RECURSION COMPLETE! factorial(4) returns 4 * 6 = 24.',
        why: 'Initial call frame resolves.'
      });

      return states;
    }
  }
};
