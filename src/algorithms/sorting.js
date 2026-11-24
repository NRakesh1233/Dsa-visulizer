// Sorting Algorithm Engines with Deterministic Step Generation

export const sortingCodes = {
  bubbleSort: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`,

  selectionSort: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      let temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
    }
  }
  return arr;
}`,

  insertionSort: `function insertionSort(arr) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,

  mergeSort: `function mergeSort(arr, l, r) {
  if (l >= r) return;
  const mid = Math.floor((l + r) / 2);
  mergeSort(arr, l, mid);
  mergeSort(arr, mid + 1, r);
  merge(arr, l, mid, r);
}

function merge(arr, l, m, r) {
  let left = arr.slice(l, m + 1);
  let right = arr.slice(m + 1, r + 1);
  let i = 0, j = 0, k = l;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      arr[k++] = left[i++];
    } else {
      arr[k++] = right[j++];
    }
  }
  while (i < left.length) arr[k++] = left[i++];
  while (j < right.length) arr[k++] = right[j++];
}`,

  quickSort: `function quickSort(arr, low, high) {
  if (low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  let pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,

  heapSort: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;
  let l = 2 * i + 1;
  let r = 2 * i + 2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}`
};

// 1. Bubble Sort Generator
export function generateBubbleSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set();

  steps.push({
    codeLine: 2,
    explanation: `Initialize Bubble Sort with an array of ${n} elements.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      pivot: null
    },
    counters: { comparisons, swaps }
  });

  for (let i = 0; i < n - 1; i++) {
    steps.push({
      codeLine: 3,
      explanation: `Pass ${i + 1} begins. Checking elements up to index ${n - i - 1}.`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [...sortedIndices],
        pivot: null
      },
      counters: { comparisons, swaps }
    });

    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({
        codeLine: 5,
        explanation: `Comparing arr[${j}] (${arr[j]}) with arr[${j + 1}] (${arr[j + 1]}).`,
        state: {
          array: [...arr],
          comparing: [j, j + 1],
          swapping: [],
          sorted: [...sortedIndices],
          pivot: null
        },
        counters: { comparisons, swaps }
      });

      if (arr[j] > arr[j + 1]) {
        swaps++;
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        steps.push({
          codeLine: 7,
          explanation: `Since ${temp} > ${arr[j]}, swapping arr[${j}] and arr[${j + 1}].`,
          state: {
            array: [...arr],
            comparing: [],
            swapping: [j, j + 1],
            sorted: [...sortedIndices],
            pivot: null
          },
          counters: { comparisons, swaps }
        });
      }
    }
    sortedIndices.add(n - i - 1);
    steps.push({
      codeLine: 4,
      explanation: `Element at index ${n - i - 1} (${arr[n - i - 1]}) is now in its sorted position.`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [...sortedIndices],
        pivot: null
      },
      counters: { comparisons, swaps }
    });
  }

  for (let i = 0; i < n; i++) sortedIndices.add(i);

  steps.push({
    codeLine: 12,
    explanation: `Bubble Sort complete! Array is sorted in ${comparisons} comparisons and ${swaps} swaps.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      pivot: null
    },
    counters: { comparisons, swaps }
  });

  return steps;
}

// 2. Selection Sort Generator
export function generateSelectionSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set();

  steps.push({
    codeLine: 2,
    explanation: `Starting Selection Sort on array of size ${n}.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [],
      minIdx: null
    },
    counters: { comparisons, swaps }
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      codeLine: 4,
      explanation: `Iteration ${i + 1}: Assume current element arr[${i}] (${arr[i]}) is minimum.`,
      state: {
        array: [...arr],
        comparing: [i],
        swapping: [],
        sorted: [...sortedIndices],
        minIdx: i
      },
      counters: { comparisons, swaps }
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      steps.push({
        codeLine: 6,
        explanation: `Comparing arr[${j}] (${arr[j]}) with current minimum arr[${minIdx}] (${arr[minIdx]}).`,
        state: {
          array: [...arr],
          comparing: [j, minIdx],
          swapping: [],
          sorted: [...sortedIndices],
          minIdx
        },
        counters: { comparisons, swaps }
      });

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        steps.push({
          codeLine: 7,
          explanation: `New minimum found at index ${minIdx} (${arr[minIdx]}).`,
          state: {
            array: [...arr],
            comparing: [],
            swapping: [],
            sorted: [...sortedIndices],
            minIdx
          },
          counters: { comparisons, swaps }
        });
      }
    }

    if (minIdx !== i) {
      swaps++;
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;

      steps.push({
        codeLine: 12,
        explanation: `Swapping arr[${i}] (${temp}) with minimum element arr[${minIdx}] (${arr[i]}).`,
        state: {
          array: [...arr],
          comparing: [],
          swapping: [i, minIdx],
          sorted: [...sortedIndices],
          minIdx
        },
        counters: { comparisons, swaps }
      });
    }

    sortedIndices.add(i);
    steps.push({
      codeLine: 3,
      explanation: `Index ${i} (${arr[i]}) is now sorted.`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [...sortedIndices],
        minIdx: null
      },
      counters: { comparisons, swaps }
    });
  }

  for (let i = 0; i < n; i++) sortedIndices.add(i);

  steps.push({
    codeLine: 15,
    explanation: `Selection Sort finished. All ${n} elements are sorted.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      minIdx: null
    },
    counters: { comparisons, swaps }
  });

  return steps;
}

// 3. Insertion Sort Generator
export function generateInsertionSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set([0]);

  steps.push({
    codeLine: 2,
    explanation: `Begin Insertion Sort. The first element arr[0] (${arr[0]}) is trivially sorted.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [0],
      keyIndex: null
    },
    counters: { comparisons, swaps }
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      codeLine: 4,
      explanation: `Selecting key = arr[${i}] (${key}) to insert into sorted left portion.`,
      state: {
        array: [...arr],
        comparing: [i],
        swapping: [],
        sorted: [...sortedIndices],
        keyIndex: i
      },
      counters: { comparisons, swaps }
    });

    while (j >= 0) {
      comparisons++;
      steps.push({
        codeLine: 6,
        explanation: `Comparing key (${key}) with arr[${j}] (${arr[j]}).`,
        state: {
          array: [...arr],
          comparing: [j, i],
          swapping: [],
          sorted: [...sortedIndices],
          keyIndex: i
        },
        counters: { comparisons, swaps }
      });

      if (arr[j] > key) {
        swaps++;
        arr[j + 1] = arr[j];
        steps.push({
          codeLine: 7,
          explanation: `Since ${arr[j]} > ${key}, shifting arr[${j}] right to index ${j + 1}.`,
          state: {
            array: [...arr],
            comparing: [],
            swapping: [j, j + 1],
            sorted: [...sortedIndices],
            keyIndex: j
          },
          counters: { comparisons, swaps }
        });
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    sortedIndices.add(i);

    steps.push({
      codeLine: 10,
      explanation: `Inserted key (${key}) at position ${j + 1}.`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [j + 1],
        sorted: [...sortedIndices],
        keyIndex: null
      },
      counters: { comparisons, swaps }
    });
  }

  for (let i = 0; i < n; i++) sortedIndices.add(i);

  steps.push({
    codeLine: 12,
    explanation: `Insertion Sort complete!`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      keyIndex: null
    },
    counters: { comparisons, swaps }
  });

  return steps;
}

// 4. Merge Sort Generator
export function generateMergeSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    codeLine: 1,
    explanation: `Begin Merge Sort on array of ${arr.length} elements (Divide & Conquer).`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [],
      range: [0, arr.length - 1]
    },
    counters: { comparisons, swaps }
  });

  function merge(l, m, r) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    steps.push({
      codeLine: 10,
      explanation: `Merging sorted subarrays [${l}..${m}] and [${m + 1}..${r}].`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [],
        range: [l, r]
      },
      counters: { comparisons, swaps }
    });

    while (i < left.length && j < right.length) {
      comparisons++;
      steps.push({
        codeLine: 14,
        explanation: `Comparing left element (${left[i]}) with right element (${right[j]}).`,
        state: {
          array: [...arr],
          comparing: [l + i, m + 1 + j],
          swapping: [],
          sorted: [],
          range: [l, r]
        },
        counters: { comparisons, swaps }
      });

      if (left[i] <= right[j]) {
        arr[k] = left[i];
        steps.push({
          codeLine: 15,
          explanation: `Placing ${left[i]} at position ${k}.`,
          state: {
            array: [...arr],
            comparing: [],
            swapping: [k],
            sorted: [],
            range: [l, r]
          },
          counters: { comparisons, swaps }
        });
        i++;
      } else {
        arr[k] = right[j];
        swaps++;
        steps.push({
          codeLine: 17,
          explanation: `Placing ${right[j]} at position ${k}.`,
          state: {
            array: [...arr],
            comparing: [],
            swapping: [k],
            sorted: [],
            range: [l, r]
          },
          counters: { comparisons, swaps }
        });
        j++;
      }
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i];
      steps.push({
        codeLine: 20,
        explanation: `Copying remaining left element (${left[i]}) into position ${k}.`,
        state: {
          array: [...arr],
          comparing: [],
          swapping: [k],
          sorted: [],
          range: [l, r]
        },
        counters: { comparisons, swaps }
      });
      i++;
      k++;
    }

    while (j < right.length) {
      arr[k] = right[j];
      steps.push({
        codeLine: 21,
        explanation: `Copying remaining right element (${right[j]}) into position ${k}.`,
        state: {
          array: [...arr],
          comparing: [],
          swapping: [k],
          sorted: [],
          range: [l, r]
        },
        counters: { comparisons, swaps }
      });
      j++;
      k++;
    }
  }

  function sort(l, r) {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);
    steps.push({
      codeLine: 3,
      explanation: `Dividing subarray [${l}..${r}] at midpoint ${mid}.`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [],
        range: [l, r]
      },
      counters: { comparisons, swaps }
    });
    sort(l, mid);
    sort(mid + 1, r);
    merge(l, mid, r);
  }

  sort(0, arr.length - 1);

  const allSorted = arr.map((_, idx) => idx);
  steps.push({
    codeLine: 7,
    explanation: `Merge Sort complete! Subarrays merged into final sorted array.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: allSorted,
      range: [0, arr.length - 1]
    },
    counters: { comparisons, swaps }
  });

  return steps;
}

// 5. Quick Sort Generator
export function generateQuickSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set();

  steps.push({
    codeLine: 1,
    explanation: `Initialize Quick Sort with Lomuto partitioning.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [],
      pivot: null
    },
    counters: { comparisons, swaps }
  });

  function partition(low, high) {
    const pivot = arr[high];
    let i = low - 1;

    steps.push({
      codeLine: 10,
      explanation: `Chosen pivot arr[${high}] = ${pivot}. Partitioning range [${low}..${high}].`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [...sortedIndices],
        pivot: high
      },
      counters: { comparisons, swaps }
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      steps.push({
        codeLine: 13,
        explanation: `Comparing arr[${j}] (${arr[j]}) with pivot (${pivot}).`,
        state: {
          array: [...arr],
          comparing: [j, high],
          swapping: [],
          sorted: [...sortedIndices],
          pivot: high
        },
        counters: { comparisons, swaps }
      });

      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          swaps++;
          const temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;

          steps.push({
            codeLine: 15,
            explanation: `Since ${arr[j]} < ${pivot}, increment i to ${i} and swap arr[${i}] & arr[${j}].`,
            state: {
              array: [...arr],
              comparing: [],
              swapping: [i, j],
              sorted: [...sortedIndices],
              pivot: high
            },
            counters: { comparisons, swaps }
          });
        }
      }
    }

    swaps++;
    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    const pi = i + 1;
    sortedIndices.add(pi);

    steps.push({
      codeLine: 18,
      explanation: `Placed pivot ${pivot} into its correct sorted position at index ${pi}.`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [pi, high],
        sorted: [...sortedIndices],
        pivot: pi
      },
      counters: { comparisons, swaps }
    });

    return pi;
  }

  function sort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    } else if (low === high) {
      sortedIndices.add(low);
    }
  }

  sort(0, arr.length - 1);

  for (let i = 0; i < arr.length; i++) sortedIndices.add(i);

  steps.push({
    codeLine: 6,
    explanation: `Quick Sort complete! All partitions sorted.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      pivot: null
    },
    counters: { comparisons, swaps }
  });

  return steps;
}

// 6. Heap Sort Generator
export function generateHeapSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set();

  steps.push({
    codeLine: 1,
    explanation: `Initialize Heap Sort. First phase: Build Max-Heap from the array.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [],
      pivot: null
    },
    counters: { comparisons, swaps }
  });

  function heapify(size, root) {
    let largest = root;
    const l = 2 * root + 1;
    const r = 2 * root + 2;

    if (l < size) {
      comparisons++;
      if (arr[l] > arr[largest]) largest = l;
    }

    if (r < size) {
      comparisons++;
      if (arr[r] > arr[largest]) largest = r;
    }

    if (largest !== root) {
      swaps++;
      const temp = arr[root];
      arr[root] = arr[largest];
      arr[largest] = temp;

      steps.push({
        codeLine: 20,
        explanation: `Heapify: Swapping root arr[${root}] (${temp}) with largest child arr[${largest}] (${arr[root]}).`,
        state: {
          array: [...arr],
          comparing: [],
          swapping: [root, largest],
          sorted: [...sortedIndices],
          pivot: largest
        },
        counters: { comparisons, swaps }
      });

      heapify(size, largest);
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    steps.push({
      codeLine: 4,
      explanation: `Building Max-Heap: Heapifying subtree rooted at index ${i}.`,
      state: {
        array: [...arr],
        comparing: [i],
        swapping: [],
        sorted: [],
        pivot: i
      },
      counters: { comparisons, swaps }
    });
    heapify(n, i);
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    swaps++;
    const temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    sortedIndices.add(i);

    steps.push({
      codeLine: 7,
      explanation: `Extract max: Move root max (${temp}) to sorted index ${i}.`,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [0, i],
        sorted: [...sortedIndices],
        pivot: 0
      },
      counters: { comparisons, swaps }
    });

    heapify(i, 0);
  }

  for (let i = 0; i < n; i++) sortedIndices.add(i);

  steps.push({
    codeLine: 10,
    explanation: `Heap Sort complete! Array is sorted.`,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      pivot: null
    },
    counters: { comparisons, swaps }
  });

  return steps;
}
