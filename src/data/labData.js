// Metadata for all learning labs, tips, and simulation catalog

export const LEARNING_LABS = [
  {
    id: 'sorting',
    title: 'Sorting Lab',
    cardTitle: 'Sorting Lab',
    path: '/sorting',
    difficulty: 'Beginner',
    description:
      'Discover how sorting algorithms organize data through interactive animations.',
    concepts: ['Bubble Sort', 'Selection Sort'],
    simulations: ['bubble', 'selection'],
    buttonText: 'Explore Sorting Lab',
    accent: 'violet',
    estimatedTime: '10 min',
  },
  {
    id: 'structures',
    title: 'Stack & Queue Lab',
    cardTitle: 'Data Structure Lab',
    path: '/structures',
    difficulty: 'Beginner',
    description:
      'Understand how elements are stored, added, and removed using Stack and Queue.',
    concepts: ['Stack', 'Queue'],
    simulations: ['stack', 'queue'],
    buttonText: 'Explore Data Structure Lab',
    accent: 'cyan',
    estimatedTime: '10 min',
  },
  {
    id: 'searching',
    title: 'Searching Lab',
    cardTitle: 'Searching Lab',
    path: '/searching',
    difficulty: 'Intermediate',
    description:
      'Visualize how searching algorithms find elements efficiently.',
    concepts: ['Binary Search'],
    simulations: ['binary'],
    buttonText: 'Explore Searching Lab',
    accent: 'emerald',
    estimatedTime: '8 min',
  },
];

export const TOTAL_SIMULATIONS = 5; // Bubble Sort, Selection Sort, Stack, Queue, Binary Search
export const TOTAL_EXPERIMENTS = 3; // One guided experiment per lab
export const TOTAL_QUIZZES = 3; // One quiz per lab

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose a Concept',
    description:
      'Pick Sorting, Data Structures, or Searching and inspect its core logic before running.',
  },
  {
    step: '02',
    title: 'Change Inputs & Run',
    description:
      'Enter custom arrays, adjust speed, or push and pop live values—every control responds immediately.',
  },
  {
    step: '03',
    title: 'Read the Live Logic',
    description:
      'Step forward or backward to read plain-English explanations of why each comparison or pointer move happens.',
  },
  {
    step: '04',
    title: 'Test Your Intuition',
    description:
      'Complete guided experiments, answer prediction challenges, and check your mastery in the quiz.',
  },
];

export const LEARNING_TIPS = [
  {
    title: 'Focus on Invariants, Not Line-by-Line Code',
    tip: 'In Bubble Sort, after pass k, the largest k elements are guaranteed to be locked in their final positions at the end of the array.',
    labId: 'sorting',
  },
  {
    title: 'Why O(log n) Scales So Fast',
    tip: 'Binary Search needs at most 20 comparisons to search through 1,000,000 sorted items—because every step cuts the remaining search space in half.',
    labId: 'searching',
  },
  {
    title: 'Stacks Power Function Calls & Undo',
    tip: 'Every time your browser lets you go "Back" or your editor lets you "Undo", a LIFO Stack is quietly popping the most recent state.',
    labId: 'structures',
  },
  {
    title: 'Queues Keep Systems Fair',
    tip: 'Print jobs, web server request buffers, and breadth-first search all rely on FIFO Queues so items are processed in arrival order.',
    labId: 'structures',
  },
];
