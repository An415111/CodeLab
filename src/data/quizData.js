// Multiple-choice knowledge check quizzes for each lab (6 questions per lab)

export const QUIZ_DATA = {
  sorting: {
    labId: 'sorting',
    title: 'Sorting Algorithms Knowledge Check',
    description:
      'Test your understanding of Bubble Sort, Selection Sort, comparisons, swaps, and time complexity.',
    questions: [
      {
        id: 'sort-q1',
        question: 'What is the worst-case time complexity of Bubble Sort?',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correctIndex: 2,
        explanation:
          'In the worst case (a reverse-sorted array), Bubble Sort compares almost every pair across n passes, resulting in O(n²) operations.',
      },
      {
        id: 'sort-q2',
        question:
          'How does Bubble Sort achieve a best-case time complexity of O(n)?',
        options: [
          'By skipping every second element.',
          'By stopping early if a complete pass makes zero swaps.',
          'By splitting the array in half recursively.',
          'By using extra memory to sort in one step.',
        ],
        correctIndex: 1,
        explanation:
          'With the early-exit flag, if an entire pass finishes with 0 swaps, the array is already sorted and Bubble Sort stops after O(n) comparisons.',
      },
      {
        id: 'sort-q3',
        question: 'In Selection Sort, what is the goal of each pass?',
        options: [
          'Swap every adjacent pair that is out of order.',
          'Find the minimum element in the unsorted part and place it at the start of that part.',
          'Always pick the middle element as the pivot.',
          'Insert elements into a separate sorted stack.',
        ],
        correctIndex: 1,
        explanation:
          'Selection Sort scans the unsorted portion to locate the smallest value and swaps it into the current starting boundary.',
      },
      {
        id: 'sort-q4',
        question:
          'Which statement is true about the number of swaps in Selection Sort vs. Bubble Sort?',
        options: [
          'Selection Sort performs at most one swap per pass, often fewer swaps than Bubble Sort.',
          'Selection Sort always performs more swaps than Bubble Sort.',
          'Both algorithms perform zero swaps on unsorted arrays.',
          'Bubble Sort never performs swaps.',
        ],
        correctIndex: 0,
        explanation:
          'Selection Sort waits until it finishes scanning the unsorted portion and performs at most 1 swap per pass (O(n) swaps total), whereas Bubble Sort can swap on every comparison.',
      },
      {
        id: 'sort-q5',
        question: 'What is the space complexity of standard in-place Bubble Sort and Selection Sort?',
        options: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'],
        correctIndex: 3,
        explanation:
          'Both algorithms rearrange elements directly inside the original array using only a few temporary variables, so extra space is O(1).',
      },
      {
        id: 'sort-q6',
        question:
          'After the very first complete pass of Bubble Sort on an array of size n, what is guaranteed?',
        options: [
          'The entire array is completely sorted.',
          'The smallest element is at index 0.',
          'The largest element is in its final position at index n - 1.',
          'The middle element is in its final position.',
        ],
        correctIndex: 2,
        explanation:
          'As Bubble Sort moves left to right swapping larger items rightward, the maximum value in the array is carried all the way to the last index.',
      },
    ],
  },

  structures: {
    labId: 'structures',
    title: 'Stack & Queue Knowledge Check',
    description:
      'Check your grasp of LIFO vs FIFO ordering, core operations, and edge cases.',
    questions: [
      {
        id: 'ds-q1',
        question: 'Which element is removed first from a Stack?',
        options: [
          'First inserted',
          'Last inserted',
          'Middle element',
          'Smallest element',
        ],
        correctIndex: 1,
        explanation:
          'A Stack uses LIFO (Last In, First Out), meaning the most recently pushed element sits on top and is popped first.',
      },
      {
        id: 'ds-q2',
        question: 'Which principle does a Queue follow?',
        options: [
          'LIFO — Last In, First Out',
          'FILO — First In, Last Out',
          'FIFO — First In, First Out',
          'Random access',
        ],
        correctIndex: 2,
        explanation:
          'A Queue follows FIFO (First In, First Out): elements added earlier are served and removed before newer arrivals.',
      },
      {
        id: 'ds-q3',
        question: 'What does the Peek operation do on a Stack?',
        options: [
          'Removes and deletes the top element.',
          'Returns the top element without removing it.',
          'Clears all items from the stack.',
          'Adds a copy of the bottom element to the top.',
        ],
        correctIndex: 1,
        explanation:
          'Peek inspects the top item so you can read its value while leaving the stack size and contents unchanged.',
      },
      {
        id: 'ds-q4',
        question: 'In a standard Queue, where are new elements inserted and removed?',
        options: [
          'Inserted at Front, removed at Rear',
          'Inserted at Rear, removed at Front',
          'Both inserted and removed at Top',
          'Inserted in the middle, removed at Front',
        ],
        correctIndex: 1,
        explanation:
          'Enqueue adds new elements to the Rear (back) of the queue, while Dequeue removes elements from the Front.',
      },
      {
        id: 'ds-q5',
        question: 'What error condition occurs if you try to Pop from an empty Stack?',
        options: [
          'Stack Overflow',
          'Stack Underflow',
          'Infinite Loop',
          'Binary Mismatch',
        ],
        correctIndex: 1,
        explanation:
          'Trying to remove an item from an empty Stack (or Queue) is called Underflow; trying to push past maximum fixed capacity is Overflow.',
      },
      {
        id: 'ds-q6',
        question:
          'You enqueue "A", then "B", then "C" into a Queue, then call Dequeue twice. What remains at the Front?',
        options: ['A', 'B', 'C', 'The queue is empty'],
        correctIndex: 2,
        explanation:
          'The first Dequeue removes "A", the second Dequeue removes "B", leaving "C" as the Front element.',
      },
    ],
  },

  searching: {
    labId: 'searching',
    title: 'Binary Search Knowledge Check',
    description:
      'Evaluate how well you understand Binary Search prerequisites, pointers, and logarithmic efficiency.',
    questions: [
      {
        id: 'search-q1',
        question: 'What is the prerequisite for standard Binary Search?',
        options: [
          'Random array',
          'Sorted array',
          'Empty array',
          'Duplicate-free array only',
        ],
        correctIndex: 1,
        explanation:
          'Binary Search depends on sorted order so that comparing against the middle element reliably eliminates one entire half.',
      },
      {
        id: 'search-q2',
        question: 'What is the worst-case time complexity of Binary Search on an array of n elements?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 1,
        explanation:
          'Because the search interval is halved on every comparison, Binary Search takes at most about log₂(n) steps in the worst case.',
      },
      {
        id: 'search-q3',
        question:
          'If target < arr[mid] during Binary Search on an ascending array, how should the search boundaries update?',
        options: [
          'left = mid + 1',
          'right = mid - 1',
          'left = 0',
          'right = arr.length - 1',
        ],
        correctIndex: 1,
        explanation:
          'Since the target is smaller than arr[mid], it can only lie in the left half before mid, so right moves to mid - 1.',
      },
      {
        id: 'search-q4',
        question: 'When does Binary Search stop and conclude the target is NOT in the array?',
        options: [
          'When left becomes greater than right (left > right)',
          'When mid equals 0',
          'After 3 comparisons',
          'When arr[left] is negative',
        ],
        correctIndex: 0,
        explanation:
          'Once the left pointer crosses past the right pointer (left > right), the remaining search interval is empty.',
      },
      {
        id: 'search-q5',
        question: 'What is the space complexity of an iterative Binary Search implementation?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
        correctIndex: 2,
        explanation:
          'Iterative Binary Search only maintains a constant number of pointer variables (left, right, mid), using O(1) extra memory.',
      },
      {
        id: 'search-q6',
        question:
          'At most how many comparisons does Binary Search need to check an array of 16 sorted numbers?',
        options: ['Around 4–5 comparisons', '16 comparisons', '8 comparisons', '256 comparisons'],
        correctIndex: 0,
        explanation:
          'Since 2⁴ = 16, halving 16 items shrinks the interval (16 → 8 → 4 → 2 → 1) in at most 5 comparisons.',
      },
    ],
  },
};
