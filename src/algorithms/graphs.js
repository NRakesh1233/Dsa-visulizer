// Graph Algorithms: BFS, DFS, Dijkstra's Algorithm

export const graphCodes = {
  bfs: `function bfs(graph, startNode) {
  const visited = new Set();
  const queue = [startNode];
  visited.add(startNode);

  while (queue.length > 0) {
    const node = queue.shift();
    // Process current node
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return visited;
}`,

  dfs: `function dfs(graph, startNode) {
  const visited = new Set();
  const stack = [startNode];

  while (stack.length > 0) {
    const node = stack.pop();
    if (!visited.has(node)) {
      visited.add(node);
      // Push unvisited neighbors
      for (const neighbor of graph[node]) {
        if (!visited.has(neighbor)) {
          stack.push(neighbor);
        }
      }
    }
  }
  return visited;
}`,

  dijkstra: `function dijkstra(graph, startNode) {
  const distances = {};
  const visited = new Set();
  for (let node in graph) distances[node] = Infinity;
  distances[startNode] = 0;

  while (visited.size < Object.keys(graph).length) {
    let curr = getMinDistanceNode(distances, visited);
    if (!curr || distances[curr] === Infinity) break;
    visited.add(curr);

    for (let neighbor in graph[curr]) {
      let weight = graph[curr][neighbor];
      let newDist = distances[curr] + weight;
      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
      }
    }
  }
  return distances;
}`
};

export const defaultGraph = {
  nodes: [
    { id: '0', label: '0', x: 100, y: 140 },
    { id: '1', label: '1', x: 220, y: 60 },
    { id: '2', label: '2', x: 220, y: 220 },
    { id: '3', label: '3', x: 380, y: 60 },
    { id: '4', label: '4', x: 380, y: 220 },
    { id: '5', label: '5', x: 500, y: 140 }
  ],
  edges: [
    { from: '0', to: '1', weight: 4 },
    { from: '0', to: '2', weight: 2 },
    { from: '1', to: '2', weight: 1 },
    { from: '1', to: '3', weight: 5 },
    { from: '2', to: '4', weight: 3 },
    { from: '3', to: '4', weight: 2 },
    { from: '3', to: '5', weight: 4 },
    { from: '4', to: '5', weight: 1 }
  ],
  adjList: {
    '0': ['1', '2'],
    '1': ['0', '2', '3'],
    '2': ['0', '1', '4'],
    '3': ['1', '4', '5'],
    '4': ['2', '3', '5'],
    '5': ['3', '4']
  },
  weightedAdj: {
    '0': { '1': 4, '2': 2 },
    '1': { '0': 4, '2': 1, '3': 5 },
    '2': { '0': 2, '1': 1, '4': 3 },
    '3': { '1': 5, '4': 2, '5': 4 },
    '4': { '2': 3, '3': 2, '5': 1 },
    '5': { '3': 4, '4': 1 }
  }
};

export function generateBFSSteps(start = '0') {
  const steps = [];
  const visited = new Set();
  const queue = [start];
  visited.add(start);

  steps.push({
    codeLine: 2,
    explanation: `BFS initialized. Starting exploration from Node ${start}. Enqueue Node ${start}.`,
    state: {
      currentNode: start,
      visited: Array.from(visited),
      queue: [...queue],
      activeEdge: null
    },
    counters: { visitedCount: 1, queueSize: 1 }
  });

  while (queue.length > 0) {
    const node = queue.shift();
    steps.push({
      codeLine: 7,
      explanation: `Dequeued Node ${node}. Inspecting all unvisited outgoing neighbors.`,
      state: {
        currentNode: node,
        visited: Array.from(visited),
        queue: [...queue],
        activeEdge: null
      },
      counters: { visitedCount: visited.size, queueSize: queue.length }
    });

    const neighbors = defaultGraph.adjList[node] || [];
    for (const neighbor of neighbors) {
      steps.push({
        codeLine: 9,
        explanation: `Checking edge (${node} -> ${neighbor}). Visited? ${visited.has(neighbor) ? 'Yes (Skipping)' : 'No (Exploring)'}.`,
        state: {
          currentNode: node,
          visited: Array.from(visited),
          queue: [...queue],
          activeEdge: { from: node, to: neighbor }
        },
        counters: { visitedCount: visited.size, queueSize: queue.length }
      });

      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        steps.push({
          codeLine: 12,
          explanation: `Marked Node ${neighbor} as visited. Enqueued Node ${neighbor}.`,
          state: {
            currentNode: neighbor,
            visited: Array.from(visited),
            queue: [...queue],
            activeEdge: { from: node, to: neighbor }
          },
          counters: { visitedCount: visited.size, queueSize: queue.length }
        });
      }
    }
  }

  steps.push({
    codeLine: 16,
    explanation: `BFS traversal completed. All reachable nodes visited level by level.`,
    state: {
      currentNode: null,
      visited: Array.from(visited),
      queue: [],
      activeEdge: null
    },
    counters: { visitedCount: visited.size, queueSize: 0 }
  });

  return steps;
}

export function generateDFSSteps(start = '0') {
  const steps = [];
  const visited = new Set();
  const stack = [start];

  steps.push({
    codeLine: 2,
    explanation: `DFS initialized. Pushing start Node ${start} onto execution stack.`,
    state: {
      currentNode: start,
      visited: [],
      stack: [...stack],
      activeEdge: null
    },
    counters: { visitedCount: 0, stackSize: 1 }
  });

  while (stack.length > 0) {
    const node = stack.pop();

    if (!visited.has(node)) {
      visited.add(node);
      steps.push({
        codeLine: 8,
        explanation: `Popped Node ${node} from stack. Marked as visited. Diving deeper into graph.`,
        state: {
          currentNode: node,
          visited: Array.from(visited),
          stack: [...stack],
          activeEdge: null
        },
        counters: { visitedCount: visited.size, stackSize: stack.length }
      });

      const neighbors = defaultGraph.adjList[node] || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          stack.push(neighbor);
          steps.push({
            codeLine: 12,
            explanation: `Pushed unvisited neighbor Node ${neighbor} onto the stack.`,
            state: {
              currentNode: node,
              visited: Array.from(visited),
              stack: [...stack],
              activeEdge: { from: node, to: neighbor }
            },
            counters: { visitedCount: visited.size, stackSize: stack.length }
          });
        }
      }
    }
  }

  steps.push({
    codeLine: 18,
    explanation: `DFS traversal complete. Explored deeply along each path before backtracking.`,
    state: {
      currentNode: null,
      visited: Array.from(visited),
      stack: [],
      activeEdge: null
    },
    counters: { visitedCount: visited.size, stackSize: 0 }
  });

  return steps;
}

export function generateDijkstraSteps(start = '0') {
  const steps = [];
  const distances = { '0': Infinity, '1': Infinity, '2': Infinity, '3': Infinity, '4': Infinity, '5': Infinity };
  const visited = new Set();
  distances[start] = 0;

  steps.push({
    codeLine: 4,
    explanation: `Dijkstra initialized with source Node ${start}. dist[${start}] = 0, all others = ∞.`,
    state: {
      currentNode: start,
      distances: { ...distances },
      visited: [],
      shortestPath: []
    },
    counters: { visitedCount: 0 }
  });

  while (visited.size < 6) {
    // Find unvisited node with min distance
    let minNode = null;
    let minDist = Infinity;
    for (let node in distances) {
      if (!visited.has(node) && distances[node] < minDist) {
        minDist = distances[node];
        minNode = node;
      }
    }

    if (!minNode || minDist === Infinity) break;
    visited.add(minNode);

    steps.push({
      codeLine: 9,
      explanation: `Selected unvisited Node ${minNode} with smallest tentative distance (${minDist}). Finalizing distance.`,
      state: {
        currentNode: minNode,
        distances: { ...distances },
        visited: Array.from(visited),
        activeEdge: null
      },
      counters: { visitedCount: visited.size }
    });

    const neighbors = defaultGraph.weightedAdj[minNode] || {};
    for (let neighbor in neighbors) {
      if (!visited.has(neighbor)) {
        const weight = neighbors[neighbor];
        const newDist = distances[minNode] + weight;

        steps.push({
          codeLine: 13,
          explanation: `Checking edge (${minNode} -> ${neighbor}, weight: ${weight}). Alternate distance: ${distances[minNode]} + ${weight} = ${newDist}. Current dist[${neighbor}]: ${distances[neighbor]}.`,
          state: {
            currentNode: minNode,
            distances: { ...distances },
            visited: Array.from(visited),
            activeEdge: { from: minNode, to: neighbor, weight }
          },
          counters: { visitedCount: visited.size }
        });

        if (newDist < distances[neighbor]) {
          distances[neighbor] = newDist;
          steps.push({
            codeLine: 16,
            explanation: `Relaxation: Found shorter path to Node ${neighbor}! Updating dist[${neighbor}] = ${newDist}.`,
            state: {
              currentNode: minNode,
              distances: { ...distances },
              visited: Array.from(visited),
              activeEdge: { from: minNode, to: neighbor, weight }
            },
            counters: { visitedCount: visited.size }
          });
        }
      }
    }
  }

  steps.push({
    codeLine: 20,
    explanation: `Dijkstra complete! Shortest paths computed to all vertices from source Node ${start}.`,
    state: {
      currentNode: null,
      distances: { ...distances },
      visited: Array.from(visited),
      activeEdge: null
    },
    counters: { visitedCount: visited.size }
  });

  return steps;
}
