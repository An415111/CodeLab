// Deterministic, mathematically accurate iterative Binary Search step generator

export function generateBinarySearchSteps(sortedArray, target) {
  const arr = [...sortedArray];
  const n = arr.length;
  const steps = [];

  let left = 0;
  let right = n - 1;
  let comparisons = 0;

  const computeEliminated = (l, r) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      if (i < l || i > r) out.push(i);
    }
    return out;
  };

  steps.push({
    array: arr,
    target,
    left,
    right,
    mid: null,
    eliminated: [],
    foundIndex: null,
    comparisons: 0,
    status: 'ready',
    explanation: `Ready to search for target ${target} across indices 0 to ${n - 1}. Press Start Search or Next Step.`,
  });

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midVal = arr[mid];
    comparisons += 1;

    steps.push({
      array: arr,
      target,
      left,
      right,
      mid,
      eliminated: computeEliminated(left, right),
      foundIndex: null,
      comparisons,
      status: 'checking',
      explanation: `Calculated middle index (${left} + ${right}) / 2 = ${mid}. Checking middle element ${midVal} against target ${target}.`,
    });

    if (midVal === target) {
      steps.push({
        array: arr,
        target,
        left,
        right,
        mid,
        eliminated: computeEliminated(left, right),
        foundIndex: mid,
        comparisons,
        status: 'found',
        explanation: `Target ${target} found at index ${mid} after ${comparisons} comparison${comparisons === 1 ? '' : 's'}!`,
      });
      return steps;
    }

    if (target > midVal) {
      const nextLeft = mid + 1;
      const eliminatedIndices = computeEliminated(nextLeft, right);
      steps.push({
        array: arr,
        target,
        left: nextLeft,
        right,
        mid,
        eliminated: eliminatedIndices,
        foundIndex: null,
        comparisons,
        status: 'go-right',
        explanation: `Target = ${target}. Middle element = ${midVal}. Since ${target} is greater than ${midVal}, eliminate the left half (indices ${left}–${mid}) and continue searching in the right half.`,
      });
      left = nextLeft;
    } else {
      const nextRight = mid - 1;
      const eliminatedIndices = computeEliminated(left, nextRight);
      steps.push({
        array: arr,
        target,
        left,
        right: nextRight,
        mid,
        eliminated: eliminatedIndices,
        foundIndex: null,
        comparisons,
        status: 'go-left',
        explanation: `Target = ${target}. Middle element = ${midVal}. Since ${target} is less than ${midVal}, eliminate the right half (indices ${mid}–${right}) and continue searching in the left half.`,
      });
      right = nextRight;
    }
  }

  steps.push({
    array: arr,
    target,
    left,
    right,
    mid: null,
    eliminated: Array.from({ length: n }, (_, i) => i),
    foundIndex: null,
    comparisons,
    status: 'not-found',
    explanation: `Target ${target} not found in the array. The search space became empty (left > right) after ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
  });

  return steps;
}
