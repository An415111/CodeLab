// Accurate time and space complexity metadata for CodeLab algorithms

export const SORTING_COMPLEXITY = {
  bubble: {
    name: 'Bubble Sort',
    best: 'O(n)',
    bestNote: 'With early-exit optimization when already sorted',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: 'Yes',
    summary:
      'Repeatedly compares adjacent pairs and swaps them if out of order. Larger values "bubble" to the end after each pass.',
  },
  selection: {
    name: 'Selection Sort',
    best: 'O(n²)',
    bestNote: 'Always scans the unsorted portion to confirm the minimum',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: 'No (standard in-place)',
    summary:
      'Divides the array into sorted and unsorted parts. Repeatedly selects the smallest element from the unsorted part and places it at the front.',
  },
};

export const SEARCH_COMPLEXITY = {
  binary: {
    name: 'Binary Search',
    best: 'O(1)',
    average: 'O(log n)',
    worst: 'O(log n)',
    space: 'O(1)',
    prerequisite: 'Sorted Array (Ascending)',
    summary:
      'Compares the target with the middle element and discards half of the remaining search space on every comparison.',
  },
};

export const STRUCTURE_COMPLEXITY = {
  stack: {
    name: 'Stack (LIFO)',
    push: 'O(1)',
    pop: 'O(1)',
    peek: 'O(1)',
    space: 'O(n)',
  },
  queue: {
    name: 'Queue (FIFO)',
    enqueue: 'O(1)',
    dequeue: 'O(1)',
    front: 'O(1)',
    space: 'O(n)',
  },
};
