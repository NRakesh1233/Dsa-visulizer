// Data Structures: Stack, Queue, Linked List, BST

export const dataStructureCodes = {
  stack: `class Stack {
  constructor(maxSize = 8) {
    this.items = [];
    this.maxSize = maxSize;
  }
  push(element) {
    if (this.isFull()) throw new Error("Stack Overflow");
    this.items.push(element);
    return element;
  }
  pop() {
    if (this.isEmpty()) throw new Error("Stack Underflow");
    return this.items.pop();
  }
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }
  isEmpty() { return this.items.length === 0; }
  isFull() { return this.items.length >= this.maxSize; }
}`,

  queue: `class Queue {
  constructor(maxSize = 8) {
    this.items = [];
    this.maxSize = maxSize;
  }
  enqueue(element) {
    if (this.isFull()) throw new Error("Queue Overflow");
    this.items.push(element);
    return element;
  }
  dequeue() {
    if (this.isEmpty()) throw new Error("Queue Underflow");
    return this.items.shift();
  }
  front() {
    if (this.isEmpty()) return null;
    return this.items[0];
  }
  isEmpty() { return this.items.length === 0; }
  isFull() { return this.items.length >= this.maxSize; }
}`,

  linkedList: `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }
  insertHead(data) {
    const node = new Node(data);
    node.next = this.head;
    this.head = node;
    this.size++;
  }
  insertTail(data) {
    const node = new Node(data);
    if (!this.head) { this.head = node; }
    else {
      let curr = this.head;
      while (curr.next) curr = curr.next;
      curr.next = node;
    }
    this.size++;
  }
  deleteNode(data) {
    if (!this.head) return;
    if (this.head.data === data) {
      this.head = this.head.next;
      this.size--;
      return;
    }
    let curr = this.head;
    while (curr.next && curr.next.data !== data) curr = curr.next;
    if (curr.next) {
      curr.next = curr.next.next;
      this.size--;
    }
  }
}`,

  bst: `class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }
  insert(val) {
    const newNode = new TreeNode(val);
    if (!this.root) { this.root = newNode; return; }
    let curr = this.root;
    while (true) {
      if (val < curr.val) {
        if (!curr.left) { curr.left = newNode; break; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = newNode; break; }
        curr = curr.right;
      }
    }
  }
  search(val) {
    let curr = this.root;
    while (curr) {
      if (curr.val === val) return true;
      curr = val < curr.val ? curr.left : curr.right;
    }
    return false;
  }
}`
};

// Stack step generator
export function generateStackSteps(initialItems = [10, 25, 40]) {
  const steps = [];
  const items = [...initialItems];

  steps.push({
    codeLine: 2,
    explanation: `Initialized Stack with ${items.length} items. Top of stack is at index ${items.length - 1} (${items[items.length - 1]}).`,
    state: {
      items: [...items],
      action: 'init',
      highlightIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  // Simulated push
  const newItem = 55;
  steps.push({
    codeLine: 6,
    explanation: `push(${newItem}): Checking if stack is full. Current size: ${items.length}/8.`,
    state: {
      items: [...items],
      action: 'checking',
      incoming: newItem
    },
    counters: { size: items.length, capacity: 8 }
  });

  items.push(newItem);
  steps.push({
    codeLine: 8,
    explanation: `push(${newItem}): Element pushed onto top of stack. New Top pointer points to ${newItem}.`,
    state: {
      items: [...items],
      action: 'push',
      highlightIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  // Simulated peek
  steps.push({
    codeLine: 16,
    explanation: `peek(): Inspecting top element without removing it. Value is ${items[items.length - 1]}.`,
    state: {
      items: [...items],
      action: 'peek',
      highlightIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  // Simulated pop
  const popped = items.pop();
  steps.push({
    codeLine: 12,
    explanation: `pop(): Removed top element ${popped} from stack (LIFO principle).`,
    state: {
      items: [...items],
      action: 'pop',
      popped,
      highlightIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  return steps;
}

// Queue step generator
export function generateQueueSteps(initialItems = [12, 28, 44]) {
  const steps = [];
  const items = [...initialItems];

  steps.push({
    codeLine: 2,
    explanation: `Initialized FIFO Queue with ${items.length} elements. Front: ${items[0]}, Rear: ${items[items.length - 1]}.`,
    state: {
      items: [...items],
      action: 'init',
      frontIndex: 0,
      rearIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  // Simulated enqueue
  const newItem = 60;
  steps.push({
    codeLine: 6,
    explanation: `enqueue(${newItem}): Verifying queue capacity. Available space exists.`,
    state: {
      items: [...items],
      action: 'checking',
      incoming: newItem,
      frontIndex: 0,
      rearIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  items.push(newItem);
  steps.push({
    codeLine: 8,
    explanation: `enqueue(${newItem}): Added ${newItem} to rear of queue. Rear pointer updated to index ${items.length - 1}.`,
    state: {
      items: [...items],
      action: 'enqueue',
      frontIndex: 0,
      rearIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  // Simulated front peek
  steps.push({
    codeLine: 16,
    explanation: `front(): Viewing element at head of line without removal. Value: ${items[0]}.`,
    state: {
      items: [...items],
      action: 'peek',
      frontIndex: 0,
      rearIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  // Simulated dequeue
  const dequeued = items.shift();
  steps.push({
    codeLine: 12,
    explanation: `dequeue(): Removed front element ${dequeued} from queue (FIFO principle). All other items shift forward.`,
    state: {
      items: [...items],
      action: 'dequeue',
      dequeued,
      frontIndex: 0,
      rearIndex: items.length - 1
    },
    counters: { size: items.length, capacity: 8 }
  });

  return steps;
}

// Linked list step generator
export function generateLinkedListSteps(initialValues = [15, 30, 45, 60]) {
  const steps = [];
  const nodes = [...initialValues];

  steps.push({
    codeLine: 8,
    explanation: `Initialized Singly Linked List with head node (${nodes[0]}) and ${nodes.length} total nodes.`,
    state: {
      nodes: [...nodes],
      activeNodeIndex: 0,
      action: 'init'
    },
    counters: { length: nodes.length }
  });

  // Traverse list
  for (let i = 0; i < nodes.length; i++) {
    steps.push({
      codeLine: 24,
      explanation: `Traversing: Currently visiting node ${i} with value ${nodes[i]}. Following .next pointer.`,
      state: {
        nodes: [...nodes],
        activeNodeIndex: i,
        action: 'traverse'
      },
      counters: { length: nodes.length }
    });
  }

  // Insert at tail
  const tailVal = 75;
  steps.push({
    codeLine: 20,
    explanation: `insertTail(${tailVal}): Created new Node(${tailVal}). Reached end of list where .next === null.`,
    state: {
      nodes: [...nodes],
      activeNodeIndex: nodes.length - 1,
      incoming: tailVal,
      action: 'preparing-insert'
    },
    counters: { length: nodes.length }
  });

  nodes.push(tailVal);
  steps.push({
    codeLine: 25,
    explanation: `insertTail(${tailVal}): Linked last node's .next to new Node(${tailVal}). Size incremented.`,
    state: {
      nodes: [...nodes],
      activeNodeIndex: nodes.length - 1,
      action: 'inserted'
    },
    counters: { length: nodes.length }
  });

  // Delete node
  const delVal = 30;
  steps.push({
    codeLine: 29,
    explanation: `deleteNode(${delVal}): Searching for target value ${delVal} to unlink.`,
    state: {
      nodes: [...nodes],
      activeNodeIndex: 1,
      action: 'delete-search'
    },
    counters: { length: nodes.length }
  });

  const delIdx = nodes.indexOf(delVal);
  if (delIdx !== -1) {
    nodes.splice(delIdx, 1);
    steps.push({
      codeLine: 38,
      explanation: `deleteNode(${delVal}): Bypassed node by pointing previous node's next to target's next.`,
      state: {
        nodes: [...nodes],
        activeNodeIndex: 1,
        action: 'deleted'
      },
      counters: { length: nodes.length }
    });
  }

  return steps;
}

// BST step generator
export function generateBSTSteps(insertValues = [50, 30, 70, 20, 40, 60, 80], searchTarget = 40) {
  const steps = [];

  // Representation of tree nodes: { id, val, left, right, x, y, level }
  steps.push({
    codeLine: 10,
    explanation: `Building Binary Search Tree (BST) satisfying the BST invariant: Left < Node < Right.`,
    state: {
      treeValues: [...insertValues],
      activeVal: null,
      searchTarget,
      visitedVals: []
    },
    counters: { nodesCount: insertValues.length }
  });

  // Search traversal
  const path = [];
  let curr = 50;
  path.push(50);

  steps.push({
    codeLine: 26,
    explanation: `search(${searchTarget}): Start at root node 50.`,
    state: {
      treeValues: [...insertValues],
      activeVal: 50,
      searchTarget,
      visitedVals: [...path]
    },
    counters: { comparisons: 1 }
  });

  if (searchTarget < 50) {
    path.push(30);
    steps.push({
      codeLine: 29,
      explanation: `search(${searchTarget}): Since ${searchTarget} < 50, branch LEFT to node 30.`,
      state: {
        treeValues: [...insertValues],
        activeVal: 30,
        searchTarget,
        visitedVals: [...path]
      },
      counters: { comparisons: 2 }
    });
    if (searchTarget > 30) {
      path.push(40);
      steps.push({
        codeLine: 29,
        explanation: `search(${searchTarget}): Since ${searchTarget} > 30, branch RIGHT to node 40.`,
        state: {
          treeValues: [...insertValues],
          activeVal: 40,
          searchTarget,
          visitedVals: [...path]
        },
        counters: { comparisons: 3 }
      });
      steps.push({
        codeLine: 28,
        explanation: `search(${searchTarget}): Target value found! Node 40 matches query.`,
        state: {
          treeValues: [...insertValues],
          activeVal: 40,
          found: true,
          searchTarget,
          visitedVals: [...path]
        },
        counters: { comparisons: 3 }
      });
    }
  }

  return steps;
}
