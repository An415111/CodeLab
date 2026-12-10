// Guided learning experiments for each CodeLab laboratory

export const GUIDED_EXPERIMENTS = {
  sorting: {
    id: 'sorting-experiment',
    labId: 'sorting',
    title: 'Guided Sorting Experiment',
    learningObjective:
      'Understand how Bubble Sort repeatedly compares adjacent elements and moves larger values toward the end of the array.',
    whatYouWillLearn: [
      'How adjacent comparisons detect out-of-order pairs.',
      'Why the largest remaining unsorted element reaches its final position after each pass.',
      'How early-exit optimization stops Bubble Sort early when an array is already sorted.',
    ],
    experimentGoal: 'Sort the array in ascending order using Bubble Sort.',
    steps: [
      'Select Bubble Sort in the algorithm selector above.',
      'Click "Generate Random Array" or enter a custom array like 38, 14, 27, 9, 21.',
      'Press "Start" (or use "Next Step") and watch how adjacent pairs turn amber while being compared.',
      'Observe how swaps move larger numbers to the right until green sorted bars lock in place.',
    ],
    tryItYourself:
      'Try entering an already sorted array like 10, 20, 30, 40, 50 and run Bubble Sort. Notice how it finishes in a single pass with zero swaps!',
    predictionQuestion: {
      prompt: 'What happens when two adjacent elements are already in ascending order?',
      options: [
        'They are swapped anyway to advance the loop.',
        'No swap is performed, and the algorithm moves to the next adjacent pair.',
        'The sorting algorithm immediately restarts from index 0.',
        'Both elements are marked as permanently sorted right away.',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Exactly right! Because the left element is already smaller than or equal to the right element, Bubble Sort leaves them in place and moves one step forward.',
      feedbackIncorrect:
        'Not quite. When two adjacent elements are already in ascending order (left <= right), no swap is needed—Bubble Sort simply moves on to compare the next pair.',
    },
    finalExplanation:
      'Why do larger elements gradually move toward the end? In every pass of Bubble Sort, whenever a larger element sits to the left of a smaller one, they swap places. That means the largest unsorted value keeps stepping rightward in every comparison until it settles at the end of the unsorted range.',
  },

  structures: {
    id: 'structures-experiment',
    labId: 'structures',
    title: 'Guided Stack & Queue Experiment',
    learningObjective:
      'Experience the difference between LIFO (Last In, First Out) in a Stack and FIFO (First In, First Out) in a Queue.',
    whatYouWillLearn: [
      'Why Push and Pop in a Stack both operate on the same TOP end.',
      'Why Enqueue adds to the REAR while Dequeue removes from the FRONT in a Queue.',
      'How Peek / Front inspect data without modifying the structure.',
    ],
    experimentGoal:
      'Insert three items (10, 20, 30) in order into both a Stack and a Queue, then remove one item from each.',
    steps: [
      'Stay on the Stack tab and Push 10, then 20, then 30.',
      'Click "Peek" to inspect the TOP element without removing it, then click "Pop" and note which value exits.',
      'Switch to the Queue tab and Enqueue 10, then 20, then 30.',
      'Click "Dequeue" and compare which value exits first compared to the Stack.',
    ],
    tryItYourself:
      'Push items until the Stack reaches its maximum capacity to see how Stack Overflow protection prevents adding beyond capacity.',
    predictionQuestion: {
      prompt:
        'If you Push 10, 20, and 30 onto an empty Stack, and then call Pop once, which element is removed?',
      options: [
        '10, because it was inserted first.',
        '20, because it is in the middle.',
        '30, because it was inserted last and sits on top.',
        'All three elements are removed together.',
      ],
      correctIndex: 2,
      feedbackCorrect:
        'Spot on! A Stack follows LIFO (Last In, First Out). Since 30 was pushed last, it sits at the TOP and is the first one popped.',
      feedbackIncorrect:
        'Look closely at the Stack visual: 30 was placed on top of 20 and 10. Because a Stack is LIFO (Last In, First Out), 30 is removed first.',
    },
    finalExplanation:
      'Why does the last inserted element get removed first in a Stack, while the first inserted element leaves first in a Queue? A Stack has only one open end (the top), just like a stack of plates. A Queue has two ends—new arrivals join the rear, and service happens from the front, just like a ticket line.',
  },

  searching: {
    id: 'searching-experiment',
    labId: 'searching',
    title: 'Guided Binary Search Experiment',
    learningObjective:
      'Understand how Binary Search locates a target efficiently by eliminating half of the remaining search space on every step.',
    whatYouWillLearn: [
      'Why Binary Search strictly requires the array to be sorted in ascending order.',
      'How Left, Right, and Middle pointers narrow down the active range.',
      'How comparing the target with the middle element determines which half to discard.',
    ],
    experimentGoal: 'Find the target value in a sorted array using Binary Search.',
    steps: [
      'Click "Generate Sorted Array" or keep the default sorted array.',
      'Pick a target value greater than the middle element and enter it in Target Value.',
      'Press "Start Search" or step through with "Next Step" and watch Left, Middle, and Right pointers.',
      'Notice how every element in the discarded half turns dimmed and is never checked again.',
    ],
    tryItYourself:
      'Try entering an unsorted array like 42, 10, 35, 8, 19. Notice how CodeLab warns you and offers an automatic sort before searching.',
    predictionQuestion: {
      prompt:
        'Suppose the current search range has middle element 24, and your target is 38. Which half of the array will Binary Search eliminate?',
      options: [
        'The right half, because 38 is greater than 24.',
        'The left half (including 24), because all values there are less than or equal to 24.',
        'Neither half; it checks every element from index 0.',
        'Only the single element at index 0.',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Correct! Because the array is sorted in ascending order, every element to the left of 24 is <= 24, so 38 cannot possibly be there. Binary Search moves Left to mid + 1.',
      feedbackIncorrect:
        'Remember the array is sorted ascending: everything at or to the left of 24 is smaller than 38. So Binary Search safely eliminates the left half and searches the right half.',
    },
    finalExplanation:
      'Why must the array be sorted before Binary Search? Binary Search relies on a guarantee: if the target is larger than the middle element, it cannot exist anywhere to the left of middle. Without sorted order, a larger number could still be hiding on the left, breaking the logic.',
  },
};
