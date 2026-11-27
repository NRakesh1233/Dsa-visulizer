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
  insertAtStart(data) {
    const node = new Node(data);
    node.next = this.head;
    this.head = node;
    this.size++;
  }
  insertAtMiddle(data, pos) {
    const node = new Node(data);
    let curr = this.head;
    for (let i = 0; i < pos - 1 && curr.next; i++) curr = curr.next;
    node.next = curr.next;
    curr.next = node;
    this.size++;
  }
  insertAtEnd(data) {
    const node = new Node(data);
    if (!this.head) { this.head = node; }
    else {
      let curr = this.head;
      while (curr.next) curr = curr.next;
      curr.next = node;
    }
    this.size++;
  }
  deleteAtStart() {
    if (!this.head) return;
    this.head = this.head.next;
    this.size--;
  }
  deleteAtMiddle(pos) {
    let curr = this.head;
    for (let i = 0; i < pos - 1 && curr.next; i++) curr = curr.next;
    if (curr.next) curr.next = curr.next.next;
    this.size--;
  }
  deleteAtEnd() {
    if (!this.head || !this.head.next) { this.head = null; return; }
    let curr = this.head;
    while (curr.next.next) curr = curr.next;
    curr.next = null;
    this.size--;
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
  const items = Array.isArray(initialItems) && initialItems.length > 0 ? initialItems.slice(0, 7) : [10, 25, 40];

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
  const items = Array.isArray(initialItems) && initialItems.length > 0 ? initialItems.slice(0, 7) : [12, 28, 44];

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

// Helper to generate realistic 4-digit hex memory addresses (e.g. 0x3F2A)
function generateHexAddress(usedAddresses) {
  let addr;
  do {
    const num = 0x1000 + Math.floor(Math.random() * 0xEFFF);
    addr = `0x${num.toString(16).toUpperCase()}`;
  } while (usedAddresses.has(addr));
  usedAddresses.add(addr);
  return addr;
}

function snapshotLinkedList(nodeList) {
  return nodeList.map((n, idx) => ({
    val: n.val,
    addr: n.addr,
    nextAddr: idx < nodeList.length - 1 ? nodeList[idx + 1].addr : 'NULL'
  }));
}

export function createLinkedListNodes(initialValues = [15, 30, 45, 60]) {
  const safeVals = Array.isArray(initialValues) && initialValues.length > 0 ? initialValues.slice(0, 10) : [15, 30, 45, 60];
  const usedAddresses = new Set();
  return safeVals.map((val) => ({
    val,
    addr: generateHexAddress(usedAddresses)
  }));
}

// Interactive single-operation step generator for user-chosen Add / Delete (Start, Middle, End)
export function generateLinkedListOperationSteps(currentNodes, { operation = 'add', where = 'start', value = 50, position = 1 } = {}) {
  const nodes = Array.isArray(currentNodes) ? currentNodes.map((n) => ({ ...n })) : [];
  const usedAddresses = new Set(nodes.map((n) => n.addr));
  const steps = [];

  if (operation === 'add') {
    const newVal = Number.isFinite(Number(value)) ? Number(value) : 50;
    const newAddr = generateHexAddress(usedAddresses);

    if (nodes.length === 0) {
      steps.push({
        codeLine: 14,
        explanation: `List is empty (HEAD = NULL). Allocating Node(${newVal}) at random heap address [${newAddr}] with .next = NULL.`,
        state: {
          nodes: [],
          headAddr: 'NULL',
          activeNodeIndex: -1,
          incoming: { val: newVal, addr: newAddr, nextAddr: 'NULL' },
          operationLabel: `insertAtStart(${newVal})`,
          action: 'preparing-insert'
        },
        counters: { length: 0 }
      });
      nodes.push({ val: newVal, addr: newAddr });
      steps.push({
        codeLine: 16,
        explanation: `Inserted Node(${newVal}) at [${newAddr}]. HEAD now points to [${newAddr}].`,
        state: {
          nodes: snapshotLinkedList(nodes),
          headAddr: newAddr,
          activeNodeIndex: 0,
          operationLabel: `insertAtStart(${newVal})`,
          action: 'inserted'
        },
        counters: { length: nodes.length }
      });
      return { steps, nextNodes: nodes };
    }

    if (where === 'start') {
      const oldHeadAddr = nodes[0].addr;
      steps.push({
        codeLine: 14,
        explanation: `insertAtStart(${newVal}): Allocated Node(${newVal}) at [${newAddr}]. Setting [${newAddr}].next = [${oldHeadAddr}] (current HEAD).`,
        state: {
          nodes: snapshotLinkedList(nodes),
          headAddr: oldHeadAddr,
          activeNodeIndex: 0,
          incoming: { val: newVal, addr: newAddr, nextAddr: oldHeadAddr },
          operationLabel: `insertAtStart(${newVal})`,
          action: 'preparing-insert'
        },
        counters: { length: nodes.length }
      });

      nodes.unshift({ val: newVal, addr: newAddr });
      steps.push({
        codeLine: 16,
        explanation: `insertAtStart(${newVal}) complete: Updated HEAD from [${oldHeadAddr}] to [${newAddr}]. Inserted at start in O(1) time.`,
        state: {
          nodes: snapshotLinkedList(nodes),
          headAddr: nodes[0].addr,
          activeNodeIndex: 0,
          operationLabel: `insertAtStart(${newVal})`,
          action: 'inserted'
        },
        counters: { length: nodes.length }
      });
      return { steps, nextNodes: nodes };
    }

    if (where === 'end') {
      for (let i = 0; i < nodes.length; i++) {
        const curr = nodes[i];
        steps.push({
          codeLine: 32,
          explanation: i < nodes.length - 1
            ? `insertAtEnd(${newVal}): Traversing at [${curr.addr}] (val: ${curr.val}). .next is [${nodes[i + 1].addr}], moving forward.`
            : `insertAtEnd(${newVal}): Reached tail [${curr.addr}] (val: ${curr.val}) where .next === NULL. Allocated Node(${newVal}) at [${newAddr}].`,
          state: {
            nodes: snapshotLinkedList(nodes),
            headAddr: nodes[0].addr,
            activeNodeIndex: i,
            incoming: i === nodes.length - 1 ? { val: newVal, addr: newAddr, nextAddr: 'NULL' } : undefined,
            operationLabel: `insertAtEnd(${newVal})`,
            action: i === nodes.length - 1 ? 'preparing-insert' : 'traverse'
          },
          counters: { length: nodes.length }
        });
      }

      const oldTail = nodes[nodes.length - 1];
      nodes.push({ val: newVal, addr: newAddr });
      steps.push({
        codeLine: 33,
        explanation: `insertAtEnd(${newVal}) complete: Updated [${oldTail.addr}].next from NULL to [${newAddr}]. New tail is Node(${newVal}) at [${newAddr}].`,
        state: {
          nodes: snapshotLinkedList(nodes),
          headAddr: nodes[0].addr,
          activeNodeIndex: nodes.length - 1,
          operationLabel: `insertAtEnd(${newVal})`,
          action: 'inserted'
        },
        counters: { length: nodes.length }
      });
      return { steps, nextNodes: nodes };
    }

    // where === 'middle'
    const clampedPos = Math.max(0, Math.min(Number(position) || 0, nodes.length));
    if (clampedPos === 0) {
      return generateLinkedListOperationSteps(nodes, { operation: 'add', where: 'start', value: newVal });
    }
    if (clampedPos === nodes.length) {
      return generateLinkedListOperationSteps(nodes, { operation: 'add', where: 'end', value: newVal });
    }

    for (let i = 0; i < clampedPos; i++) {
      const curr = nodes[i];
      steps.push({
        codeLine: 22,
        explanation: i < clampedPos - 1
          ? `insertAtMiddle(${newVal}, ${clampedPos}): Traversing index ${i} at [${curr.addr}] (val: ${curr.val}) → moving to [${nodes[i + 1].addr}].`
          : `insertAtMiddle(${newVal}, ${clampedPos}): Reached predecessor [${curr.addr}] (index ${i}). Allocated Node(${newVal}) at [${newAddr}] with .next = [${nodes[clampedPos].addr}].`,
        state: {
          nodes: snapshotLinkedList(nodes),
          headAddr: nodes[0].addr,
          activeNodeIndex: i,
          incoming: i === clampedPos - 1 ? { val: newVal, addr: newAddr, nextAddr: nodes[clampedPos].addr } : undefined,
          operationLabel: `insertAtMiddle(${newVal}, ${clampedPos})`,
          action: i === clampedPos - 1 ? 'preparing-insert' : 'traverse'
        },
        counters: { length: nodes.length }
      });
    }

    const prevNode = nodes[clampedPos - 1];
    const nextNode = nodes[clampedPos];
    nodes.splice(clampedPos, 0, { val: newVal, addr: newAddr });
    steps.push({
      codeLine: 24,
      explanation: `insertAtMiddle(${newVal}, ${clampedPos}) complete: Set [${newAddr}].next = [${nextNode.addr}] and rewired [${prevNode.addr}].next = [${newAddr}].`,
      state: {
        nodes: snapshotLinkedList(nodes),
        headAddr: nodes[0].addr,
        activeNodeIndex: clampedPos,
        operationLabel: `insertAtMiddle(${newVal}, ${clampedPos})`,
        action: 'inserted'
      },
      counters: { length: nodes.length }
    });
    return { steps, nextNodes: nodes };
  }

  // operation === 'delete'
  if (nodes.length === 0) {
    steps.push({
      codeLine: 38,
      explanation: `Cannot delete: Linked List is already empty (HEAD === NULL). Add a node first.`,
      state: {
        nodes: [],
        headAddr: 'NULL',
        activeNodeIndex: -1,
        operationLabel: 'List Empty',
        action: 'init'
      },
      counters: { length: 0 }
    });
    return { steps, nextNodes: nodes };
  }

  if (where === 'start') {
    const oldHead = nodes[0];
    const nextAddr = nodes.length > 1 ? nodes[1].addr : 'NULL';
    steps.push({
      codeLine: 39,
      explanation: `deleteAtStart(): Targeting HEAD Node(${oldHead.val}) at [${oldHead.addr}]. Preparing to advance HEAD to [${nextAddr}].`,
      state: {
        nodes: snapshotLinkedList(nodes),
        headAddr: oldHead.addr,
        activeNodeIndex: 0,
        operationLabel: 'deleteAtStart()',
        action: 'delete-search'
      },
      counters: { length: nodes.length }
    });

    nodes.shift();
    steps.push({
      codeLine: 40,
      explanation: nodes.length > 0
        ? `deleteAtStart() complete: Moved HEAD to [${nodes[0].addr}] (val: ${nodes[0].val}) and freed [${oldHead.addr}] in O(1) time.`
        : `deleteAtStart() complete: Freed [${oldHead.addr}]. List is now empty (HEAD = NULL).`,
      state: {
        nodes: snapshotLinkedList(nodes),
        headAddr: nodes.length > 0 ? nodes[0].addr : 'NULL',
        activeNodeIndex: 0,
        operationLabel: 'deleteAtStart()',
        action: 'deleted'
      },
      counters: { length: nodes.length }
    });
    return { steps, nextNodes: nodes };
  }

  if (where === 'end') {
    if (nodes.length === 1) {
      return generateLinkedListOperationSteps(nodes, { operation: 'delete', where: 'start' });
    }

    for (let i = 0; i < nodes.length - 1; i++) {
      const curr = nodes[i];
      steps.push({
        codeLine: 51,
        explanation: i < nodes.length - 2
          ? `deleteAtEnd(): Traversing at [${curr.addr}] (val: ${curr.val}) looking for second-to-last node.`
          : `deleteAtEnd(): Reached second-to-last Node(${curr.val}) at [${curr.addr}]. Next node [${nodes[i + 1].addr}] (val: ${nodes[i + 1].val}) is the tail.`,
        state: {
          nodes: snapshotLinkedList(nodes),
          headAddr: nodes[0].addr,
          activeNodeIndex: i,
          operationLabel: 'deleteAtEnd()',
          action: i === nodes.length - 2 ? 'delete-search' : 'traverse'
        },
        counters: { length: nodes.length }
      });
    }

    const oldTail = nodes.pop();
    const newTail = nodes[nodes.length - 1];
    steps.push({
      codeLine: 52,
      explanation: `deleteAtEnd() complete: Set [${newTail.addr}].next = NULL and freed tail address [${oldTail.addr}] (val: ${oldTail.val}).`,
      state: {
        nodes: snapshotLinkedList(nodes),
        headAddr: nodes[0].addr,
        activeNodeIndex: nodes.length - 1,
        operationLabel: 'deleteAtEnd()',
        action: 'deleted'
      },
      counters: { length: nodes.length }
    });
    return { steps, nextNodes: nodes };
  }

  // where === 'middle'
  const clampedDel = Math.max(0, Math.min(Number(position) || 0, nodes.length - 1));
  if (clampedDel === 0) {
    return generateLinkedListOperationSteps(nodes, { operation: 'delete', where: 'start' });
  }
  if (clampedDel === nodes.length - 1) {
    return generateLinkedListOperationSteps(nodes, { operation: 'delete', where: 'end' });
  }

  for (let i = 0; i <= clampedDel; i++) {
    const curr = nodes[i];
    steps.push({
      codeLine: 44,
      explanation: i < clampedDel
        ? `deleteAtMiddle(${clampedDel}): Traversing index ${i} at [${curr.addr}] (val: ${curr.val}) → next [${nodes[i + 1].addr}].`
        : `deleteAtMiddle(${clampedDel}): Located target Node(${curr.val}) at [${curr.addr}] between [${nodes[i - 1].addr}] and [${nodes[i + 1].addr}].`,
      state: {
        nodes: snapshotLinkedList(nodes),
        headAddr: nodes[0].addr,
        activeNodeIndex: i,
        operationLabel: `deleteAtMiddle(${clampedDel})`,
        action: i === clampedDel ? 'delete-search' : 'traverse'
      },
      counters: { length: nodes.length }
    });
  }

  const prevNode = nodes[clampedDel - 1];
  const targetNode = nodes[clampedDel];
  const afterNode = nodes[clampedDel + 1];
  nodes.splice(clampedDel, 1);

  steps.push({
    codeLine: 45,
    explanation: `deleteAtMiddle(${clampedDel}) complete: Rewired [${prevNode.addr}].next = [${afterNode.addr}], bypassing and freeing [${targetNode.addr}] (val: ${targetNode.val}).`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: clampedDel,
      operationLabel: `deleteAtMiddle(${clampedDel})`,
      action: 'deleted'
    },
    counters: { length: nodes.length }
  });

  return { steps, nextNodes: nodes };
}

// Linked list step generator (Insert & Delete at Start, Middle, End with random memory addresses)
export function generateLinkedListSteps(initialValues = [15, 30, 45, 60]) {
  const steps = [];
  const safeVals = Array.isArray(initialValues) && initialValues.length > 0 ? initialValues.slice(0, 7) : [15, 30, 45, 60];
  const usedAddresses = new Set();
  const nodes = safeVals.map((val) => ({
    val,
    addr: generateHexAddress(usedAddresses)
  }));

  // 1. Initialization
  steps.push({
    codeLine: 10,
    explanation: `Initialized Singly Linked List with ${nodes.length} nodes. HEAD points to first node [${nodes[0].addr}] (value: ${nodes[0].val}).`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: 0,
      operationLabel: 'Initialize List',
      action: 'init'
    },
    counters: { length: nodes.length }
  });

  // 2. ADD AT START (HEAD)
  const startVal = 5;
  const startAddr = generateHexAddress(usedAddresses);
  const oldHeadAddr = nodes[0].addr;
  steps.push({
    codeLine: 14,
    explanation: `Add at Start (insertAtStart(${startVal})): Allocated Node(${startVal}) at heap address [${startAddr}]. Setting its .next pointer to current HEAD [${oldHeadAddr}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: oldHeadAddr,
      activeNodeIndex: 0,
      incoming: { val: startVal, addr: startAddr, nextAddr: oldHeadAddr },
      operationLabel: 'Add at Start (Head)',
      action: 'preparing-insert'
    },
    counters: { length: nodes.length }
  });

  nodes.unshift({ val: startVal, addr: startAddr });
  steps.push({
    codeLine: 16,
    explanation: `Add at Start Complete: Updated HEAD pointer from [${oldHeadAddr}] to [${startAddr}]. Node(${startVal}) at [${startAddr}] is now the first node (O(1) time).`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: 0,
      operationLabel: 'Add at Start (Head)',
      action: 'inserted'
    },
    counters: { length: nodes.length }
  });

  // 3. ADD AT MIDDLE
  const midPos = Math.floor(nodes.length / 2);
  const midVal = 35;
  const midAddr = generateHexAddress(usedAddresses);
  const prevMidNode = nodes[midPos - 1];
  const nextMidNode = nodes[midPos];

  steps.push({
    codeLine: 22,
    explanation: `Add at Middle (pos ${midPos}): Traversed from HEAD [${nodes[0].addr}] to predecessor Node(${prevMidNode.val}) at [${prevMidNode.addr}], whose .next currently points to [${nextMidNode.addr}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: midPos - 1,
      incoming: { val: midVal, addr: midAddr, nextAddr: nextMidNode.addr },
      operationLabel: `Add at Middle (Index ${midPos})`,
      action: 'preparing-insert'
    },
    counters: { length: nodes.length }
  });

  nodes.splice(midPos, 0, { val: midVal, addr: midAddr });
  steps.push({
    codeLine: 24,
    explanation: `Add at Middle Complete: Set [${midAddr}].next = [${nextMidNode.addr}], then rewired [${prevMidNode.addr}].next = [${midAddr}]. Node(${midVal}) is now linked at index ${midPos}.`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: midPos,
      operationLabel: `Add at Middle (Index ${midPos})`,
      action: 'inserted'
    },
    counters: { length: nodes.length }
  });

  // 4. ADD AT END (TAIL)
  const endVal = 99;
  const endAddr = generateHexAddress(usedAddresses);
  const oldTail = nodes[nodes.length - 1];

  steps.push({
    codeLine: 32,
    explanation: `Add at End (insertAtEnd(${endVal})): Traversed to current tail Node(${oldTail.val}) at [${oldTail.addr}] where .next === NULL. Allocated Node(${endVal}) at [${endAddr}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: nodes.length - 1,
      incoming: { val: endVal, addr: endAddr, nextAddr: 'NULL' },
      operationLabel: 'Add at End (Tail)',
      action: 'preparing-insert'
    },
    counters: { length: nodes.length }
  });

  nodes.push({ val: endVal, addr: endAddr });
  steps.push({
    codeLine: 33,
    explanation: `Add at End Complete: Updated [${oldTail.addr}].next from NULL to [${endAddr}]. Node(${endVal}) at [${endAddr}] is now the tail with .next = NULL.`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: nodes.length - 1,
      operationLabel: 'Add at End (Tail)',
      action: 'inserted'
    },
    counters: { length: nodes.length }
  });

  // 5. DELETE AT START (HEAD)
  const delStartNode = nodes[0];
  const nextAfterStart = nodes[1];
  steps.push({
    codeLine: 39,
    explanation: `Delete at Start (deleteAtStart): Targeting HEAD Node(${delStartNode.val}) at [${delStartNode.addr}]. Preparing to advance HEAD to [${nextAfterStart.addr}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: 0,
      operationLabel: 'Delete at Start (Head)',
      action: 'delete-search'
    },
    counters: { length: nodes.length }
  });

  nodes.shift();
  steps.push({
    codeLine: 40,
    explanation: `Delete at Start Complete: Moved HEAD pointer to [${nodes[0].addr}] (val: ${nodes[0].val}) and freed old head address [${delStartNode.addr}] (O(1) time).`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: 0,
      operationLabel: 'Delete at Start (Head)',
      action: 'deleted'
    },
    counters: { length: nodes.length }
  });

  // 6. DELETE AT MIDDLE
  const delMidIdx = Math.floor(nodes.length / 2);
  const delMidTarget = nodes[delMidIdx];
  const delMidPrev = nodes[delMidIdx - 1];
  const delMidAfter = nodes[delMidIdx + 1];

  steps.push({
    codeLine: 44,
    explanation: `Delete at Middle (pos ${delMidIdx}): Located target Node(${delMidTarget.val}) at [${delMidTarget.addr}] between [${delMidPrev.addr}] and [${delMidAfter ? delMidAfter.addr : 'NULL'}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: delMidIdx,
      operationLabel: `Delete at Middle (Index ${delMidIdx})`,
      action: 'delete-search'
    },
    counters: { length: nodes.length }
  });

  nodes.splice(delMidIdx, 1);
  steps.push({
    codeLine: 45,
    explanation: `Delete at Middle Complete: Rewired [${delMidPrev.addr}].next to [${delMidAfter ? delMidAfter.addr : 'NULL'}], bypassing and freeing [${delMidTarget.addr}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: Math.min(delMidIdx, nodes.length - 1),
      operationLabel: `Delete at Middle (Index ${delMidIdx})`,
      action: 'deleted'
    },
    counters: { length: nodes.length }
  });

  // 7. DELETE AT END (TAIL)
  const delEndTarget = nodes[nodes.length - 1];
  const delEndPrev = nodes.length > 1 ? nodes[nodes.length - 2] : null;

  steps.push({
    codeLine: 51,
    explanation: delEndPrev
      ? `Delete at End (deleteAtEnd): Traversed to second-to-last Node(${delEndPrev.val}) at [${delEndPrev.addr}]. Next node [${delEndTarget.addr}] (val: ${delEndTarget.val}) is the tail.`
      : `Delete at End: Targeting single remaining node [${delEndTarget.addr}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes[0].addr,
      activeNodeIndex: nodes.length - 1,
      operationLabel: 'Delete at End (Tail)',
      action: 'delete-search'
    },
    counters: { length: nodes.length }
  });

  nodes.pop();
  steps.push({
    codeLine: 52,
    explanation: delEndPrev
      ? `Delete at End Complete: Set [${delEndPrev.addr}].next = NULL and freed tail address [${delEndTarget.addr}]. Node(${delEndPrev.val}) is now the new tail.`
      : `Delete at End Complete: List is now empty (HEAD = NULL). Freed [${delEndTarget.addr}].`,
    state: {
      nodes: snapshotLinkedList(nodes),
      headAddr: nodes.length > 0 ? nodes[0].addr : 'NULL',
      activeNodeIndex: Math.max(nodes.length - 1, 0),
      operationLabel: 'Delete at End (Tail)',
      action: 'deleted'
    },
    counters: { length: nodes.length }
  });

  return steps;
}

// BST step generator (dynamically builds tree from custom or default values)
export function generateBSTSteps(insertValues = [50, 30, 70, 20, 40, 60, 80], searchTarget = 40) {
  const steps = [];
  const raw = Array.isArray(insertValues) && insertValues.length > 0 ? insertValues : [50, 30, 70, 20, 40, 60, 80];
  // Deduplicate while preserving insertion order, limit to 15 nodes for clear SVG layout
  const safeValues = Array.from(new Set(raw)).slice(0, 15);

  // Build actual BST
  let root = null;
  const insertNode = (node, val) => {
    if (!node) return { val, left: null, right: null };
    if (val < node.val) node.left = insertNode(node.left, val);
    else if (val > node.val) node.right = insertNode(node.right, val);
    return node;
  };
  safeValues.forEach((v) => {
    root = insertNode(root, v);
  });

  // Compute clean (x, y) coordinates via in-order index & depth
  const treeNodes = [];
  const treeEdges = [];
  let inOrderIdx = 0;
  const total = safeValues.length;
  const svgWidth = 540;
  const padX = 42;
  const usableWidth = svgWidth - padX * 2;

  let maxDepth = 0;
  const getDepth = (n, d = 0) => {
    if (!n) return;
    if (d > maxDepth) maxDepth = d;
    getDepth(n.left, d + 1);
    getDepth(n.right, d + 1);
  };
  getDepth(root, 0);
  const levelGap = maxDepth > 0 ? Math.min(62, Math.floor(180 / maxDepth)) : 60;

  const assignCoords = (node, depth = 0) => {
    if (!node) return null;
    const leftCoord = assignCoords(node.left, depth + 1);
    const x = total === 1
      ? svgWidth / 2
      : Math.round(padX + (inOrderIdx / (total - 1)) * usableWidth);
    const y = 32 + depth * levelGap;
    inOrderIdx++;
    const current = { val: node.val, x, y };
    treeNodes.push(current);

    if (leftCoord) {
      treeEdges.push({ fromX: x, fromY: y, toX: leftCoord.x, toY: leftCoord.y });
    }
    const rightCoord = assignCoords(node.right, depth + 1);
    if (rightCoord) {
      treeEdges.push({ fromX: x, fromY: y, toX: rightCoord.x, toY: rightCoord.y });
    }
    return current;
  };
  assignCoords(root, 0);

  // Choose a valid target from the tree (preferring provided searchTarget if present)
  const target = safeValues.includes(searchTarget)
    ? searchTarget
    : safeValues[Math.floor(safeValues.length * 0.6)] ?? safeValues[0];

  steps.push({
    codeLine: 10,
    explanation: `Built Binary Search Tree with ${safeValues.length} nodes (${safeValues.join(', ')}) satisfying Left < Node < Right.`,
    state: {
      treeValues: [...safeValues],
      treeNodes,
      treeEdges,
      activeVal: null,
      searchTarget: target,
      visitedVals: []
    },
    counters: { nodesCount: safeValues.length }
  });

  // Trace actual BST search from root to target
  const path = [];
  let curr = root;
  let comparisons = 0;

  while (curr) {
    path.push(curr.val);
    comparisons++;

    if (curr.val === target) {
      steps.push({
        codeLine: 28,
        explanation: `search(${target}): Visited node ${curr.val} — match found after ${comparisons} comparison${comparisons > 1 ? 's' : ''}!`,
        state: {
          treeValues: [...safeValues],
          treeNodes,
          treeEdges,
          activeVal: curr.val,
          found: true,
          searchTarget: target,
          visitedVals: [...path]
        },
        counters: { comparisons }
      });
      break;
    }

    const goLeft = target < curr.val;
    steps.push({
      codeLine: 29,
      explanation: `search(${target}): Comparing ${target} with node ${curr.val}. Since ${target} ${goLeft ? '<' : '>'} ${curr.val}, branch ${goLeft ? 'LEFT' : 'RIGHT'}.`,
      state: {
        treeValues: [...safeValues],
        treeNodes,
        treeEdges,
        activeVal: curr.val,
        searchTarget: target,
        visitedVals: [...path]
      },
      counters: { comparisons }
    });

    curr = goLeft ? curr.left : curr.right;
  }

  return steps;
}
