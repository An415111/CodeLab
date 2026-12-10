// Deterministic, mathematically accurate Bubble Sort step generator
// Includes early-exit optimization for best-case O(n) behavior on sorted arrays.

export function generateBubbleSortSteps(inputArray) {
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
    explanation: `Ready to run Bubble Sort on ${n} elements. Press Start or Next Step to compare adjacent pairs.`,
  });

  for (let i = 0; i < n - 1; i++) {
    let swappedInPass = false;

    for (let j = 0; j < n - i - 1; j++) {
      comparisons += 1;
      const leftVal = arr[j];
      const rightVal = arr[j + 1];

      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        sortedIndices: [...sorted],
        minIndex: null,
        currentStart: null,
        comparisons,
        swaps,
        pass: i + 1,
        phase: 'compare',
        explanation: `Pass ${i + 1}: Comparing ${leftVal} (index ${j}) and ${rightVal} (index ${j + 1}).`,
      });

      if (leftVal > rightVal) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps += 1;
        swappedInPass = true;

        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          sortedIndices: [...sorted],
          minIndex: null,
          currentStart: null,
          comparisons,
          swaps,
          pass: i + 1,
          phase: 'swap',
          explanation: `Comparing ${leftVal} and ${rightVal}. Since ${leftVal} is greater than ${rightVal}, swap their positions.`,
        });
      } else {
        steps.push({
          array: [...arr],
          comparing: [j, j + 1],
          swapping: [],
          sortedIndices: [...sorted],
          minIndex: null,
          currentStart: null,
          comparisons,
          swaps,
          pass: i + 1,
          phase: 'no-swap',
          explanation: `${leftVal} and ${rightVal} are already in ascending order (${leftVal} ≤ ${rightVal}), so no swap is needed.`,
        });
      }
    }

    const lockedIndex = n - 1 - i;
    sorted.push(lockedIndex);

    if (!swappedInPass) {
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
        pass: i + 1,
        phase: 'done',
        explanation: `Pass ${i + 1} finished with 0 swaps! Early-exit optimization confirms the array is completely sorted (${comparisons} comparisons, ${swaps} swaps).`,
      });
      return steps;
    }

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      sortedIndices: [...sorted],
      minIndex: null,
      currentStart: null,
      comparisons,
      swaps,
      pass: i + 1,
      phase: 'pass-end',
      explanation: `End of Pass ${i + 1}: ${arr[lockedIndex]} has reached its final sorted position at index ${lockedIndex}.`,
    });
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
    explanation: `Bubble Sort complete! All ${n} elements are sorted in ascending order using ${comparisons} comparisons and ${swaps} swaps.`,
  });

  return steps;
}
