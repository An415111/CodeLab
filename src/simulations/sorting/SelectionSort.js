// Deterministic, mathematically accurate Selection Sort step generator

export function generateSelectionSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const steps = [];
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    sortedIndices: [],
    minIndex: null,
    currentStart: null,
    comparisons: 0,
    swaps: 0,
    pass: 0,
    phase: 'ready',
    explanation: `Ready to run Selection Sort on ${n} elements. Press Start or Next Step to find the smallest unsorted element on each pass.`,
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      sortedIndices: [...sorted],
      minIndex: minIdx,
      currentStart: i,
      comparisons,
      swaps,
      pass: i + 1,
      phase: 'select-start',
      explanation: `Pass ${i + 1}: Starting at index ${i}. Assume ${arr[minIdx]} is the current minimum in the unsorted portion.`,
    });

    for (let j = i + 1; j < n; j++) {
      comparisons += 1;
      const candidate = arr[j];
      const currentMin = arr[minIdx];

      steps.push({
        array: [...arr],
        comparing: [minIdx, j],
        swapping: [],
        sortedIndices: [...sorted],
        minIndex: minIdx,
        currentStart: i,
        comparisons,
        swaps,
        pass: i + 1,
        phase: 'compare',
        explanation: `Comparing candidate ${candidate} (index ${j}) against current minimum ${currentMin} (index ${minIdx}).`,
      });

      if (candidate < currentMin) {
        minIdx = j;
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [],
          sortedIndices: [...sorted],
          minIndex: minIdx,
          currentStart: i,
          comparisons,
          swaps,
          pass: i + 1,
          phase: 'new-min',
          explanation: `Found a smaller value! ${arr[minIdx]} at index ${minIdx} becomes the new current minimum.`,
        });
      }
    }

    if (minIdx !== i) {
      const displaced = arr[i];
      const smallest = arr[minIdx];
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps += 1;
      sorted.push(i);

      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [i, minIdx],
        sortedIndices: [...sorted],
        minIndex: null,
        currentStart: i,
        comparisons,
        swaps,
        pass: i + 1,
        phase: 'swap',
        explanation: `Swapping minimum ${smallest} into index ${i} (moving ${displaced} to index ${minIdx}). Index ${i} is now sorted.`,
      });
    } else {
      sorted.push(i);
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [],
        sortedIndices: [...sorted],
        minIndex: null,
        currentStart: i,
        comparisons,
        swaps,
        pass: i + 1,
        phase: 'no-swap',
        explanation: `${arr[i]} is already the smallest element in the unsorted range, so no swap is needed. Index ${i} is now sorted.`,
      });
    }
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    sortedIndices: allSorted,
    minIndex: null,
    currentStart: null,
    comparisons,
    swaps,
    pass: Math.max(1, n - 1),
    phase: 'done',
    explanation: `Selection Sort complete! Sorted all ${n} elements with ${comparisons} comparisons and ${swaps} swaps.`,
  });

  return steps;
}
