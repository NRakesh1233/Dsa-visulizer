// Dynamic Programming: Fibonacci Tabulation & Memoization

export const dpCodes = {
  fibonacci: `function fibonacciDP(n) {
  if (n <= 1) return n;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 0;
  dp[1] = 1;

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}`
};

export function generateFibonacciSteps(n = 6) {
  const steps = [];
  const dp = new Array(n + 1).fill(null);

  steps.push({
    codeLine: 1,
    explanation: `Calculate Fibonacci(${n}) using Bottom-Up Dynamic Programming (Tabulation).`,
    state: {
      dpTable: [...dp],
      currentIndex: null,
      n
    },
    counters: { subproblemsSolved: 0 }
  });

  dp[0] = 0;
  steps.push({
    codeLine: 4,
    explanation: `Base Case: dp[0] = 0.`,
    state: {
      dpTable: [...dp],
      currentIndex: 0,
      n
    },
    counters: { subproblemsSolved: 1 }
  });

  dp[1] = 1;
  steps.push({
    codeLine: 5,
    explanation: `Base Case: dp[1] = 1.`,
    state: {
      dpTable: [...dp],
      currentIndex: 1,
      n
    },
    counters: { subproblemsSolved: 2 }
  });

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    steps.push({
      codeLine: 8,
      explanation: `Subproblem i = ${i}: dp[${i}] = dp[${i - 1}] (${dp[i - 1]}) + dp[${i - 2}] (${dp[i - 2]}) = ${dp[i]}.`,
      state: {
        dpTable: [...dp],
        currentIndex: i,
        leftDependency: i - 1,
        rightDependency: i - 2,
        n
      },
      counters: { subproblemsSolved: i + 1 }
    });
  }

  steps.push({
    codeLine: 10,
    explanation: `Fibonacci(${n}) calculation complete! Result = ${dp[n]}. Solved in linear O(n) time.`,
    state: {
      dpTable: [...dp],
      currentIndex: n,
      n
    },
    counters: { subproblemsSolved: n + 1 }
  });

  return steps;
}
