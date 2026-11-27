// Master Algorithms Registry & Metadata
import {
  sortingCodes,
  generateBubbleSortSteps,
  generateSelectionSortSteps,
  generateInsertionSortSteps,
  generateMergeSortSteps,
  generateQuickSortSteps,
  generateHeapSortSteps
} from '../algorithms/sorting.js';

import {
  searchingCodes,
  generateLinearSearchSteps,
  generateBinarySearchSteps
} from '../algorithms/searching.js';

import {
  dataStructureCodes,
  generateStackSteps,
  generateQueueSteps,
  generateLinkedListSteps,
  generateBSTSteps
} from '../algorithms/dataStructures.js';

import {
  graphCodes,
  generateBFSSteps,
  generateDFSSteps,
  generateDijkstraSteps
} from '../algorithms/graphs.js';

import {
  dpCodes,
  generateFibonacciSteps
} from '../algorithms/dynamicProgramming.js';

export const ALGORITHM_CATEGORIES = [
  { id: 'all', label: 'All Algorithms', icon: 'grid' },
  { id: 'sorting', label: 'Sorting', icon: 'bar-chart' },
  { id: 'searching', label: 'Searching', icon: 'search' },
  { id: 'data-structures', label: 'Data Structures', icon: 'layers' },
  { id: 'graphs', label: 'Graph Algorithms', icon: 'share-2' },
  { id: 'dp', label: 'Dynamic Programming', icon: 'cpu' }
];

export const algorithmsList = [
  // --- SORTING ---
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Sorting',
    categoryId: 'sorting',
    difficulty: 'Easy',
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    detailedDescription: 'Bubble Sort is an elementary comparison-based sorting algorithm. The algorithm passes through the list repeatedly, comparing adjacent items and swapping them if they are out of order. With each full pass, the largest unsorted element "bubbles" up to its proper location at the end of the array.',
    howItWorks: [
      'Compare element at index j with element at index j + 1.',
      'If arr[j] > arr[j + 1], swap both elements.',
      'Repeat for all elements up to n - i - 1.',
      'After each outer pass, the largest unsorted item is locked into place.',
      'Terminate when no swaps are needed or all passes are exhausted.'
    ],
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    complexityCurve: 'n2',
    realWorldApplications: [
      'Educational demonstrations of algorithm invariants',
      'Small datasets or lists that are nearly sorted',
      'Memory-constrained systems needing in-place stable sorting'
    ],
    defaultData: [38, 27, 43, 3, 9, 82, 10],
    code: sortingCodes.bubbleSort,
    generateSteps: (data) => generateBubbleSortSteps(data || [38, 27, 43, 3, 9, 82, 10])
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Sorting',
    categoryId: 'sorting',
    difficulty: 'Easy',
    description: 'Divides input into sorted and unsorted regions, repeatedly selecting the smallest unsorted element.',
    detailedDescription: 'Selection Sort divides the array into a sorted subarray at the front and an unsorted subarray at the back. In each iteration, it finds the smallest element from the unsorted section and swaps it with the first unsorted element, expanding the sorted section by one.',
    howItWorks: [
      'Set current index i as tentative minimum.',
      'Scan remaining array (j = i + 1 to n) to find the absolute minimum value.',
      'If a smaller element is discovered, update minimum index.',
      'Swap the smallest found element with the element at position i.',
      'Advance to next position until entire array is sorted.'
    ],
    timeComplexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    complexityCurve: 'n2',
    realWorldApplications: [
      'Embedded devices where memory write operations are extremely costly',
      'Small arrays where simplicity outweighs asymptotic speed',
      'Checking if a list is already sorted with minimal auxiliary memory'
    ],
    defaultData: [64, 25, 12, 22, 11],
    code: sortingCodes.selectionSort,
    generateSteps: (data) => generateSelectionSortSteps(data || [64, 25, 12, 22, 11])
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'Sorting',
    categoryId: 'sorting',
    difficulty: 'Easy',
    description: 'Builds the final sorted array one item at a time by shifting elements to make room for insertion.',
    detailedDescription: 'Insertion Sort works similarly to the way people sort playing cards in their hands. The array is virtually split into a sorted and an unsorted part. Values from the unsorted part are picked and placed into the correct position in the sorted part.',
    howItWorks: [
      'Assume the first element is already sorted.',
      'Pick the next element (key) from the unsorted segment.',
      'Compare the key with elements in the sorted segment from right to left.',
      'Shift greater elements one position to the right.',
      'Insert the key into the vacant position.'
    ],
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    complexityCurve: 'n2',
    realWorldApplications: [
      'Hybrid sorting algorithms like Timsort and Introsort for small partitions (n < 32)',
      'Online sorting where data arrives in a continuous stream',
      'Real-time low-latency financial feeds with partially sorted records'
    ],
    defaultData: [12, 11, 13, 5, 6, 7],
    code: sortingCodes.insertionSort,
    generateSteps: (data) => generateInsertionSortSteps(data || [12, 11, 13, 5, 6, 7])
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'Sorting',
    categoryId: 'sorting',
    difficulty: 'Medium',
    description: 'Divide-and-conquer algorithm that recursively splits array in halves, sorts, and merges them.',
    detailedDescription: 'Merge Sort is an efficient, stable, comparison-based divide-and-conquer algorithm. It divides the unsorted list into n sublists until each has 1 element, then repeatedly merges sublists to produce new sorted sublists until only 1 remains.',
    howItWorks: [
      'Divide array into two halves at midpoint: mid = floor((l + r) / 2).',
      'Recursively sort the left half: mergeSort(arr, l, mid).',
      'Recursively sort the right half: mergeSort(arr, mid + 1, r).',
      'Merge the two sorted halves into a single sorted range.',
      'Copy merged elements back into original array.'
    ],
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    },
    spaceComplexity: 'O(n)',
    complexityCurve: 'nlogn',
    realWorldApplications: [
      'External sorting of huge datasets stored on disk/tape drives',
      'E-commerce product catalogue sorting requiring guaranteed stable order',
      'Linked list sorting without extra memory overhead'
    ],
    defaultData: [38, 27, 43, 3, 9, 82, 10],
    code: sortingCodes.mergeSort,
    generateSteps: (data) => generateMergeSortSteps(data || [38, 27, 43, 3, 9, 82, 10])
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'Sorting',
    categoryId: 'sorting',
    difficulty: 'Medium',
    description: 'Fast divide-and-conquer algorithm picking a pivot and partitioning elements smaller and larger around it.',
    detailedDescription: 'Quick Sort is one of the most widely used sorting algorithms. It picks an element as a pivot and partitions the given array around the picked pivot by placing the pivot at its correct position in the sorted array.',
    howItWorks: [
      'Select a pivot element (e.g. rightmost element).',
      'Partition array so elements < pivot are to the left, and elements > pivot to the right.',
      'Place the pivot at its finalized index.',
      'Recursively apply Quick Sort to the left subarray.',
      'Recursively apply Quick Sort to the right subarray.'
    ],
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(log n)',
    complexityCurve: 'nlogn',
    realWorldApplications: [
      'Standard library sorting routines (C++ std::sort, Java dual-pivot Quicksort)',
      'Game engine physics sorting and spatial sorting',
      'High-throughput distributed query processors'
    ],
    defaultData: [10, 80, 30, 90, 40, 50, 70],
    code: sortingCodes.quickSort,
    generateSteps: (data) => generateQuickSortSteps(data || [10, 80, 30, 90, 40, 50, 70])
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'Sorting',
    categoryId: 'sorting',
    difficulty: 'Hard',
    description: 'Comparison-based sorting technique based on Binary Heap data structure with guaranteed O(n log n) time.',
    detailedDescription: 'Heap Sort transforms the input array into a Max-Heap where the root is the largest element. It then repeatedly extracts the root, swaps it with the last unsorted item, and re-heapifies the reduced heap.',
    howItWorks: [
      'Build a max-heap from the input array.',
      'The largest item is stored at root arr[0].',
      'Swap arr[0] with the last unsorted element arr[i].',
      'Reduce the heap size by 1.',
      'Heapify the root of the tree to maintain max-heap property.'
    ],
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    },
    spaceComplexity: 'O(1)',
    complexityCurve: 'nlogn',
    realWorldApplications: [
      'Safety-critical real-time embedded systems where O(n²) worst-case is unacceptable',
      'Priority queue implementations and job scheduling',
      'Linux kernel process scheduler algorithms'
    ],
    defaultData: [12, 11, 13, 5, 6, 7],
    code: sortingCodes.heapSort,
    generateSteps: (data) => generateHeapSortSteps(data || [12, 11, 13, 5, 6, 7])
  },

  // --- SEARCHING ---
  {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'Searching',
    categoryId: 'searching',
    difficulty: 'Easy',
    description: 'Sequentially checks each element of the list until a match is found or the whole list has been searched.',
    detailedDescription: 'Linear Search is the most intuitive search method. It inspects every element in sequence from index 0 to n-1. If a value matches the search target, its position is returned immediately; otherwise, -1 is returned after traversing the whole list.',
    howItWorks: [
      'Initialize search from first index (i = 0).',
      'Compare element arr[i] with target value.',
      'If arr[i] == target, return index i (Found).',
      'If not equal, increment i to check next element.',
      'If end of array is reached without match, return -1.'
    ],
    timeComplexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)'
    },
    spaceComplexity: 'O(1)',
    complexityCurve: 'n',
    realWorldApplications: [
      'Unordered arrays or small lists where sorting would be too expensive',
      'Searching linked lists and unsorted stream buffers',
      'Hardware lookups in simple microcontrollers'
    ],
    defaultData: [15, 42, 8, 23, 74, 91, 33],
    searchTarget: 23,
    code: searchingCodes.linearSearch,
    generateSteps: (data, target = 23) => generateLinearSearchSteps(data || [15, 42, 8, 23, 74, 91, 33], target)
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'Searching',
    categoryId: 'searching',
    difficulty: 'Easy',
    description: 'Finds the position of a target value within a sorted array by halving the search interval repeatedly.',
    detailedDescription: 'Binary Search is an extraordinarily fast search algorithm that operates on sorted arrays. It compares the target value to the middle element. If they are not equal, the half in which the target cannot lie is eliminated, achieving logarithmic runtime.',
    howItWorks: [
      'Set left pointer = 0 and right pointer = array.length - 1.',
      'Calculate mid pointer = Math.floor((left + right) / 2).',
      'If arr[mid] == target, target found! Return mid.',
      'If arr[mid] < target, discard left half by setting left = mid + 1.',
      'If arr[mid] > target, discard right half by setting right = mid - 1.'
    ],
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)'
    },
    spaceComplexity: 'O(1)',
    complexityCurve: 'logn',
    realWorldApplications: [
      'Database B-Tree and LSM index scans',
      'Git bisect tool for automated bug pinpointing in commits',
      'Compiler symbol table lookups and standard dictionary searches'
    ],
    defaultData: [4, 9, 15, 22, 37, 51, 63, 78, 89, 95],
    searchTarget: 51,
    code: searchingCodes.binarySearch,
    generateSteps: (data, target = 51) => generateBinarySearchSteps(data || [4, 9, 15, 22, 37, 51, 63, 78, 89, 95], target)
  },

  // --- DATA STRUCTURES ---
  {
    id: 'stack',
    name: 'Stack (LIFO)',
    category: 'Data Structures',
    categoryId: 'data-structures',
    difficulty: 'Easy',
    description: 'Last-In, First-Out (LIFO) abstract data type supporting push, pop, and peek operations.',
    detailedDescription: 'A Stack is a linear data structure following the Last In, First Out (LIFO) principle. Elements can only be added or removed from the top of the stack, providing instant O(1) push and pop operations.',
    howItWorks: [
      'Push: Adds an element to the top of the stack (checking overflow).',
      'Pop: Removes and returns the top element (checking underflow).',
      'Peek: Reads the current top element without removal.',
      'IsEmpty / IsFull: Helper checks for boundary conditions.'
    ],
    timeComplexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)'
    },
    spaceComplexity: 'O(n)',
    complexityCurve: '1',
    realWorldApplications: [
      'Call stack execution in JavaScript and browser engines',
      'Undo/Redo history in text editors and graphic software',
      'Syntax parsing and bracket validation in compilers'
    ],
    defaultData: [10, 25, 40],
    code: dataStructureCodes.stack,
    generateSteps: (data) => generateStackSteps(data || [10, 25, 40])
  },
  {
    id: 'queue',
    name: 'Queue (FIFO)',
    category: 'Data Structures',
    categoryId: 'data-structures',
    difficulty: 'Easy',
    description: 'First-In, First-Out (FIFO) linear collection supporting enqueue and dequeue operations.',
    detailedDescription: 'A Queue is an ordered linear collection where entities are kept in order and the principal operations are enqueue (addition at rear) and dequeue (removal from front), modeling real-world waiting lines.',
    howItWorks: [
      'Enqueue: Adds element to the rear of the queue.',
      'Dequeue: Removes and returns element from the front.',
      'Front: Inspects the element at the head of the queue.',
      'Maintains FIFO ordering at all times.'
    ],
    timeComplexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)'
    },
    spaceComplexity: 'O(n)',
    complexityCurve: '1',
    realWorldApplications: [
      'Message queues in distributed systems (Kafka, RabbitMQ, SQS)',
      'CPU task scheduling and OS process ready queues',
      'Web server asynchronous request buffering'
    ],
    defaultData: [12, 28, 44],
    code: dataStructureCodes.queue,
    generateSteps: (data) => generateQueueSteps(data || [12, 28, 44])
  },
  {
    id: 'linked-list',
    name: 'Singly Linked List',
    category: 'Data Structures',
    categoryId: 'data-structures',
    difficulty: 'Medium',
    description: 'Linear collection of data elements whose order is not given by physical placement in memory.',
    detailedDescription: 'A Singly Linked List consists of nodes where each node contains data and a pointer reference to the next node in sequence. It allows efficient insertion and removal of elements without memory reallocation.',
    howItWorks: [
      'Each node stores its value and a pointer (next) to the following node.',
      'Head pointer marks the starting entry point.',
      'Insert at head: New node next points to current head, head updated to new node (O(1)).',
      'Insert at tail: Traverse until next == null, link last node to new node (O(n)).',
      'Delete: Adjust previous node next pointer to bypass target node.'
    ],
    timeComplexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)'
    },
    spaceComplexity: 'O(n)',
    complexityCurve: 'n',
    realWorldApplications: [
      'Implementation of stacks, queues, and adjacency lists for graphs',
      'Memory allocation freelists in operating system kernels',
      'Music playlist next/previous track streaming'
    ],
    defaultData: [15, 30, 45, 60],
    code: dataStructureCodes.linkedList,
    generateSteps: (data) => generateLinkedListSteps(data || [15, 30, 45, 60])
  },
  {
    id: 'bst',
    name: 'Binary Search Tree (BST)',
    category: 'Data Structures',
    categoryId: 'data-structures',
    difficulty: 'Medium',
    description: 'Hierarchical node tree where left subtree < node and right subtree > node for fast lookups.',
    detailedDescription: 'A Binary Search Tree (BST) is a rooted binary tree data structure with the key property: for every node, all values in its left subtree are strictly smaller, and all values in its right subtree are strictly greater.',
    howItWorks: [
      'Start at root node.',
      'Compare value with current node.',
      'If value < node.val, traverse down left child.',
      'If value > node.val, traverse down right child.',
      'Repeat until match is found or empty branch reached.'
    ],
    timeComplexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(n)'
    },
    spaceComplexity: 'O(n)',
    complexityCurve: 'logn',
    realWorldApplications: [
      'Database indexing (B-trees and Red-Black trees are balanced BST variants)',
      'Associative containers like std::map and std::set in C++',
      'File system directory hierarchies'
    ],
    defaultData: [50, 30, 70, 20, 40, 60, 80],
    code: dataStructureCodes.bst,
    generateSteps: (data) => generateBSTSteps(data || [50, 30, 70, 20, 40, 60, 80], 40)
  },

  // --- GRAPH ALGORITHMS ---
  {
    id: 'bfs',
    name: 'Breadth-First Search (BFS)',
    category: 'Graphs',
    categoryId: 'graphs',
    difficulty: 'Medium',
    description: 'Traverses a graph level by level using a queue, exploring all direct neighbors before going deeper.',
    detailedDescription: 'Breadth-First Search (BFS) is a fundamental graph traversal algorithm. Starting from an arbitrary root node, it explores all neighboring nodes at the current depth prior to moving on to nodes at the next depth level using a FIFO queue.',
    howItWorks: [
      'Enqueue starting vertex and mark it as visited.',
      'While queue is not empty, dequeue current vertex.',
      'Inspect each unvisited neighbor of current vertex.',
      'Mark each neighbor visited and enqueue it.',
      'Guarantees finding shortest path in unweighted graphs.'
    ],
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    },
    spaceComplexity: 'O(V)',
    complexityCurve: 'n',
    realWorldApplications: [
      'Shortest path in unweighted graphs (GPS, routing hops)',
      'Social network connections (degree of separation in LinkedIn/Facebook)',
      'Web crawlers discovering URLs level by level'
    ],
    defaultData: null,
    code: graphCodes.bfs,
    generateSteps: () => generateBFSSteps('0')
  },
  {
    id: 'dfs',
    name: 'Depth-First Search (DFS)',
    category: 'Graphs',
    categoryId: 'graphs',
    difficulty: 'Medium',
    description: 'Explores graph vertices along branches as deeply as possible before backtracking.',
    detailedDescription: 'Depth-First Search (DFS) traverses tree or graph structures. One starts at the root and explores as far as possible along each branch before backtracking, utilizing an explicit stack or recursion.',
    howItWorks: [
      'Push starting node onto stack.',
      'Pop node and if not visited, mark visited.',
      'Retrieve all adjacent unvisited neighbors.',
      'Push neighbors onto stack.',
      'Repeat until stack is empty.'
    ],
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    },
    spaceComplexity: 'O(V)',
    complexityCurve: 'n',
    realWorldApplications: [
      'Cycle detection in dependency graphs (package managers like npm/cargo)',
      'Topological sorting for build tools and task scheduling',
      'Solving mazes, puzzles (Sudoku), and game state trees'
    ],
    defaultData: null,
    code: graphCodes.dfs,
    generateSteps: () => generateDFSSteps('0')
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: 'Graphs',
    categoryId: 'graphs',
    difficulty: 'Hard',
    description: 'Finds the shortest paths between nodes in a graph with non-negative edge weights using greedy relaxation.',
    detailedDescription: "Dijkstra's Algorithm solves the single-source shortest path problem for graphs with non-negative edge weights. It greedily expands the frontier by selecting the unvisited node with the smallest tentative distance and relaxes its outgoing edges.",
    howItWorks: [
      'Initialize distance to source as 0, all other nodes as Infinity.',
      'Select unvisited node with minimal tentative distance.',
      'For each unvisited neighbor, calculate alternative distance via current node.',
      'If alternate distance < current recorded distance, update (relax) distance.',
      'Mark current node as visited and repeat until all nodes are settled.'
    ],
    timeComplexity: {
      best: 'O((V + E) log V)',
      average: 'O((V + E) log V)',
      worst: 'O(V²)'
    },
    spaceComplexity: 'O(V)',
    complexityCurve: 'nlogn',
    realWorldApplications: [
      'Turn-by-turn navigation in Google Maps and Apple Maps',
      'OSPF (Open Shortest Path First) internet protocol routing',
      'Flight routing and logistics cost minimization'
    ],
    defaultData: null,
    code: graphCodes.dijkstra,
    generateSteps: () => generateDijkstraSteps('0')
  },

  // --- DYNAMIC PROGRAMMING ---
  {
    id: 'fibonacci-dp',
    name: 'Fibonacci (DP Tabulation)',
    category: 'Dynamic Programming',
    categoryId: 'dp',
    difficulty: 'Easy',
    description: 'Computes Fibonacci numbers in linear O(n) time and space using bottom-up subproblem tabulation.',
    detailedDescription: 'Dynamic Programming solves complex problems by breaking them down into overlapping subproblems with optimal substructure. Rather than recomputing Fibonacci values recursively in exponential O(2ⁿ) time, tabulation computes results from base cases up to n in linear O(n) time.',
    howItWorks: [
      'Initialize DP array of size n + 1.',
      'Define base cases: dp[0] = 0, dp[1] = 1.',
      'Iterate from i = 2 up to n.',
      'Compute each state using transition: dp[i] = dp[i-1] + dp[i-2].',
      'Return finalized state dp[n].'
    ],
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)'
    },
    spaceComplexity: 'O(n)',
    complexityCurve: 'n',
    realWorldApplications: [
      'Stock price predictive modeling and financial time series',
      'Bioinformatics DNA sequence alignment (Needleman-Wunsch)',
      'Knapsack optimization in logistics and resource allocation'
    ],
    defaultData: 6,
    code: dpCodes.fibonacci,
    generateSteps: (n) => generateFibonacciSteps(n || 6)
  }
];

export const getAlgorithmById = (id) => {
  return algorithmsList.find((algo) => algo.id === id) || algorithmsList[0];
};
