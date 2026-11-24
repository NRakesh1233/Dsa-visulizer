// Searching Algorithm Engines with Deterministic Step Generation

export const searchingCodes = {
  linearSearch: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // Found at index i
    }
  }
  return -1; // Target not found
}`,

  binarySearch: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      return mid; // Found at index mid
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1; // Target not found
}`
};

export function generateLinearSearchSteps(array, target) {
  const steps = [];
  const arr = [...array];
  let comparisons = 0;

  steps.push({
    codeLine: 1,
    explanation: `Searching for target value ${target} in array of length ${arr.length}.`,
    state: {
      array: [...arr],
      currentIndex: -1,
      foundIndex: -1,
      target,
      visited: []
    },
    counters: { comparisons }
  });

  const visited = [];
  let found = false;

  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    visited.push(i);

    steps.push({
      codeLine: 3,
      explanation: `Checking index ${i}: element value is ${arr[i]}. Comparing with target ${target}.`,
      state: {
        array: [...arr],
        currentIndex: i,
        foundIndex: -1,
        target,
        visited: [...visited]
      },
      counters: { comparisons }
    });

    if (arr[i] === target) {
      found = true;
      steps.push({
        codeLine: 4,
        explanation: `Target ${target} successfully found at index ${i}!`,
        state: {
          array: [...arr],
          currentIndex: i,
          foundIndex: i,
          target,
          visited: [...visited]
        },
        counters: { comparisons }
      });
      break;
    }
  }

  if (!found) {
    steps.push({
      codeLine: 7,
      explanation: `Target ${target} was not found in the array. Exhausted all ${arr.length} elements.`,
      state: {
        array: [...arr],
        currentIndex: -1,
        foundIndex: -1,
        target,
        visited: [...visited]
      },
      counters: { comparisons }
    });
  }

  return steps;
}

export function generateBinarySearchSteps(array, target) {
  const steps = [];
  // Ensure array is sorted for binary search
  const arr = [...array].sort((a, b) => a - b);
  let comparisons = 0;
  let left = 0;
  let right = arr.length - 1;
  let found = false;

  steps.push({
    codeLine: 1,
    explanation: `Starting Binary Search for target ${target} on sorted array.`,
    state: {
      array: [...arr],
      left,
      right,
      mid: null,
      foundIndex: -1,
      target
    },
    counters: { comparisons }
  });

  steps.push({
    codeLine: 2,
    explanation: `Initialize left pointer = 0 (val: ${arr[0]}), right pointer = ${right} (val: ${arr[right]}).`,
    state: {
      array: [...arr],
      left,
      right,
      mid: null,
      foundIndex: -1,
      target
    },
    counters: { comparisons }
  });

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    comparisons++;

    steps.push({
      codeLine: 5,
      explanation: `Calculated mid index = Math.floor((${left} + ${right}) / 2) = ${mid} (val: ${arr[mid]}).`,
      state: {
        array: [...arr],
        left,
        right,
        mid,
        foundIndex: -1,
        target
      },
      counters: { comparisons }
    });

    steps.push({
      codeLine: 6,
      explanation: `Comparing arr[${mid}] (${arr[mid]}) with target (${target}).`,
      state: {
        array: [...arr],
        left,
        right,
        mid,
        foundIndex: -1,
        target
      },
      counters: { comparisons }
    });

    if (arr[mid] === target) {
      found = true;
      steps.push({
        codeLine: 7,
        explanation: `Target ${target} matches element at index ${mid}! Search successful.`,
        state: {
          array: [...arr],
          left,
          right,
          mid,
          foundIndex: mid,
          target
        },
        counters: { comparisons }
      });
      break;
    } else if (arr[mid] < target) {
      steps.push({
        codeLine: 9,
        explanation: `arr[${mid}] (${arr[mid]}) < target (${target}). Target must be in right half. Setting left = ${mid + 1}.`,
        state: {
          array: [...arr],
          left: mid + 1,
          right,
          mid,
          foundIndex: -1,
          target
        },
        counters: { comparisons }
      });
      left = mid + 1;
    } else {
      steps.push({
        codeLine: 11,
        explanation: `arr[${mid}] (${arr[mid]}) > target (${target}). Target must be in left half. Setting right = ${mid - 1}.`,
        state: {
          array: [...arr],
          left,
          right: mid - 1,
          mid,
          foundIndex: -1,
          target
        },
        counters: { comparisons }
      });
      right = mid - 1;
    }
  }

  if (!found) {
    steps.push({
      codeLine: 14,
      explanation: `left > right (${left} > ${right}). Search space empty. Target ${target} not in array.`,
      state: {
        array: [...arr],
        left,
        right,
        mid: null,
        foundIndex: -1,
        target
      },
      counters: { comparisons }
    });
  }

  return steps;
}
