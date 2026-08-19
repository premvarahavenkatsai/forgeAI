import { disappearedNumbersDef } from './algorithms/disappearedNumbers.js';
import { binarySearchDef } from './algorithms/binarySearch.js';
import { twoSumDef } from './algorithms/twoSum.js';
import { slidingWindowDef } from './algorithms/slidingWindow.js';
import { stackDef } from './algorithms/stack.js';

export const ALGORITHM_REGISTRY = {
  'disappeared-numbers': disappearedNumbersDef,
  'binary-search': binarySearchDef,
  'two-sum': twoSumDef,
  'sliding-window': slidingWindowDef,
  'stack': stackDef,
};

export const ALGORITHM_CATEGORIES = [
  {
    label: 'ARRAYS',
    items: ['disappeared-numbers', 'binary-search', 'two-sum', 'sliding-window'],
  },
  {
    label: 'STACK / QUEUE',
    items: ['stack'],
  },
];

export function getAlgorithm(id) {
  return ALGORITHM_REGISTRY[id] || ALGORITHM_REGISTRY['disappeared-numbers'];
}
