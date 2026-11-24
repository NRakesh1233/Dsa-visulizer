import React from 'react';
import { Icon } from '../common/Icons';
import { defaultGraph } from '../../algorithms/graphs';
import './VisualizationCanvas.css';

export function VisualizationCanvas({
  algorithm,
  currentStep,
  stepIndex = 0,
  totalSteps = 1
}) {
  if (!currentStep) return null;

  const { state, counters, explanation, codeLine } = currentStep;

  // 1. Render Sorting (Array Bars)
  const renderSorting = () => {
    const array = state?.array || algorithm.defaultData || [];
    const comparing = new Set(state?.comparing || []);
    const swapping = new Set(state?.swapping || []);
    const sorted = new Set(state?.sorted || []);
    const pivot = state?.pivot;
    const maxVal = Math.max(...array, 100);

    return (
      <div className="bars-visualizer-container">
        {array.map((val, idx) => {
          const isComparing = comparing.has(idx);
          const isSwapping = swapping.has(idx);
          const isSorted = sorted.has(idx);
          const isPivot = pivot === idx;

          let colClass = 'array-bar-col';
          if (isSwapping) colClass += ' swapping';
          else if (isComparing) colClass += ' comparing';
          else if (isPivot) colClass += ' pivot';
          else if (isSorted) colClass += ' sorted';

          const heightPercent = Math.max((val / maxVal) * 100, 14);

          return (
            <div key={idx} className={colClass}>
              {isPivot && <span className="array-bar-pointer-tag tag-pivot">PIVOT</span>}
              {isComparing && !isPivot && <span className="array-bar-pointer-tag tag-comparing">COMP</span>}
              
              <div
                className="array-bar-fill"
                style={{ height: `${heightPercent}%` }}
              >
                <span>{val}</span>
              </div>
              <span className="array-bar-index">[{idx}]</span>
            </div>
          );
        })}
      </div>
    );
  };

  // 2. Render Searching (Cells & Pointers)
  const renderSearching = () => {
    const array = state?.array || [];
    const { left, right, mid, currentIndex, foundIndex, target } = state || {};

    return (
      <div className="search-visualizer-container">
        <div className="search-target-banner">
          <span>Search Target:</span>
          <span className="search-target-val">{target}</span>
        </div>

        <div className="search-cells-row">
          {array.map((val, idx) => {
            const isChecking = currentIndex === idx || mid === idx;
            const isFound = foundIndex === idx;
            const isEliminated =
              left !== undefined && right !== undefined && (idx < left || idx > right);

            let cellClass = 'search-cell-item';
            if (isFound) cellClass += ' found';
            else if (isChecking) cellClass += ' checking';
            else if (isEliminated) cellClass += ' eliminated';

            return (
              <div key={idx} className={cellClass}>
                <div className="search-pointer-markers">
                  {left === idx && <span className="pointer-badge badge-left">L</span>}
                  {mid === idx && <span className="pointer-badge badge-mid">M</span>}
                  {right === idx && <span className="pointer-badge badge-right">R</span>}
                  {currentIndex === idx && left === undefined && (
                    <span className="pointer-badge badge-mid">CURR</span>
                  )}
                </div>

                <div className="search-cell-box">{val}</div>
                <span className="search-cell-idx">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 3. Render Stack
  const renderStack = () => {
    const items = state?.items || [];
    return (
      <div className="stack-visualizer-container">
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
            LIFO Memory Stack
          </div>
          <div className="stack-tube">
            {items.map((item, idx) => (
              <div
                key={idx}
                className={`stack-item-box ${idx === items.length - 1 ? 'top' : ''}`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <div>Top Element: <strong style={{ color: 'var(--accent-cyan-light)' }}>{items[items.length - 1] ?? 'Empty'}</strong></div>
          <div>Stack Size: <strong style={{ color: 'var(--text-primary)' }}>{items.length} / 8</strong></div>
          <div>Policy: <strong style={{ color: 'var(--accent-amber-light)' }}>Last-In, First-Out</strong></div>
        </div>
      </div>
    );
  };

  // 4. Render Queue
  const renderQueue = () => {
    const items = state?.items || [];
    return (
      <div className="queue-visualizer-container">
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <span className="badge badge-primary">FRONT (Dequeue)</span>
          <Icon name="arrowRight" size={18} color="var(--primary-light)" />
          <div className="queue-conveyor">
            {items.map((item, idx) => (
              <div key={idx} className="queue-item-box">
                {item}
              </div>
            ))}
            {items.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Queue Empty</span>}
          </div>
          <Icon name="arrowRight" size={18} color="var(--accent-cyan-light)" />
          <span className="badge badge-cyan">REAR (Enqueue)</span>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Queue Size: <strong style={{ color: '#fff' }}>{items.length} / 8</strong> • Policy: <strong>FIFO</strong>
        </div>
      </div>
    );
  };

  // 5. Render Singly Linked List
  const renderLinkedList = () => {
    const nodes = state?.nodes || [];
    const activeIdx = state?.activeNodeIndex;

    return (
      <div className="linked-list-container">
        {nodes.map((val, idx) => (
          <div key={idx} className={`ll-node-wrapper ${activeIdx === idx ? 'active' : ''}`}>
            {idx === 0 && (
              <span className="badge badge-primary" style={{ marginRight: 6 }}>HEAD</span>
            )}
            <div className="ll-node-box">
              <span className="ll-node-val">{val}</span>
              <span className="ll-node-ptr">next</span>
            </div>
            <Icon name="arrowRight" size={18} color="var(--primary-light)" />
          </div>
        ))}
        <span className="badge badge-rose" style={{ marginLeft: 6 }}>NULL</span>
      </div>
    );
  };

  // 6. Render Binary Search Tree (BST)
  const renderBST = () => {
    const activeVal = state?.activeVal;
    const visitedVals = new Set(state?.visitedVals || []);

    // Fixed coordinates for tree visual
    const bstNodes = [
      { val: 50, x: 260, y: 30, left: 30, right: 70 },
      { val: 30, x: 140, y: 100, left: 20, right: 40 },
      { val: 70, x: 380, y: 100, left: 60, right: 80 },
      { val: 20, x: 80, y: 170 },
      { val: 40, x: 200, y: 170 },
      { val: 60, x: 320, y: 170 },
      { val: 80, x: 440, y: 170 }
    ];

    return (
      <div style={{ width: '100%', maxWidth: 540, height: 250, position: 'relative' }}>
        <svg width="100%" height="100%" viewBox="0 0 520 220">
          {/* Tree Links */}
          <line x1="260" y1="30" x2="140" y2="100" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <line x1="260" y1="30" x2="380" y2="100" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <line x1="140" y1="100" x2="80" y2="170" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <line x1="140" y1="100" x2="200" y2="170" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <line x1="380" y1="100" x2="320" y2="170" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <line x1="380" y1="100" x2="440" y2="170" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

          {/* Tree Nodes */}
          {bstNodes.map((n) => {
            const isActive = activeVal === n.val;
            const isVisited = visitedVals.has(n.val);

            return (
              <g key={n.val}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="20"
                  fill={isActive ? 'var(--accent-cyan)' : isVisited ? 'var(--primary)' : 'var(--bg-tertiary)'}
                  stroke={isActive ? '#ffffff' : 'var(--border-medium)'}
                  strokeWidth={isActive ? '3' : '1.5'}
                  style={{
                    filter: isActive ? 'drop-shadow(0 0 10px rgba(6,182,212,0.8))' : 'none',
                    transition: 'all 250ms ease'
                  }}
                />
                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  {n.val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  // 7. Render Graph (BFS, DFS, Dijkstra)
  const renderGraph = () => {
    const visited = new Set(state?.visited || []);
    const currentNode = state?.currentNode;
    const activeEdge = state?.activeEdge;
    const distances = state?.distances;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <svg className="graph-svg-container" viewBox="0 0 600 280">
          {/* Edges */}
          {defaultGraph.edges.map((e, idx) => {
            const u = defaultGraph.nodes.find((n) => n.id === e.from);
            const v = defaultGraph.nodes.find((n) => n.id === e.to);
            const isEdgeActive =
              activeEdge &&
              ((activeEdge.from === e.from && activeEdge.to === e.to) ||
                (activeEdge.from === e.to && activeEdge.to === e.from));

            const midX = (u.x + v.x) / 2;
            const midY = (u.y + v.y) / 2;

            return (
              <g key={idx}>
                <line
                  x1={u.x}
                  y1={u.y}
                  x2={v.x}
                  y2={v.y}
                  stroke={isEdgeActive ? 'var(--accent-amber)' : 'rgba(255,255,255,0.15)'}
                  strokeWidth={isEdgeActive ? '3' : '1.5'}
                />
                <circle cx={midX} cy={midY} r="10" fill="var(--bg-primary)" />
                <text
                  x={midX}
                  y={midY + 4}
                  textAnchor="middle"
                  fill="var(--accent-cyan-light)"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  {e.weight}
                </text>
              </g>
            );
          })}

          {/* Vertices */}
          {defaultGraph.nodes.map((node) => {
            const isCurr = currentNode === node.id;
            const isVis = visited.has(node.id);

            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="22"
                  fill={isCurr ? 'var(--accent-cyan)' : isVis ? 'var(--accent-emerald)' : 'var(--bg-tertiary)'}
                  stroke={isCurr ? '#ffffff' : 'var(--border-medium)'}
                  strokeWidth={isCurr ? '3' : '1.5'}
                  style={{
                    filter: isCurr ? 'drop-shadow(0 0 12px rgba(6,182,212,0.8))' : 'none',
                    transition: 'all 250ms ease'
                  }}
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="13"
                  fontWeight="800"
                  fontFamily="var(--font-mono)"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Distance Table for Dijkstra */}
        {distances && (
          <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
            {Object.keys(distances).map((node) => (
              <div
                key={node}
                style={{
                  padding: '4px 10px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 6,
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                dist[{node}]: <strong style={{ color: distances[node] === Infinity ? 'var(--text-muted)' : 'var(--accent-cyan-light)' }}>
                  {distances[node] === Infinity ? '∞' : distances[node]}
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // 8. Render DP Tabulation
  const renderDP = () => {
    const dpTable = state?.dpTable || [];
    const currIdx = state?.currentIndex;

    return (
      <div className="dp-table-container">
        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Bottom-Up Tabulation Table: <strong style={{ color: 'var(--accent-cyan-light)' }}>dp[i] = dp[i-1] + dp[i-2]</strong>
        </div>
        <div className="dp-table-cells">
          {dpTable.map((val, idx) => (
            <div key={idx} className={`dp-cell ${currIdx === idx ? 'active' : ''}`}>
              <span className="dp-cell-idx">dp[{idx}]</span>
              <span className="dp-cell-val">{val !== null ? val : '-'}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Choose renderer
  const renderVisualStage = () => {
    switch (algorithm.categoryId) {
      case 'sorting':
        return renderSorting();
      case 'searching':
        return renderSearching();
      case 'data-structures':
        if (algorithm.id === 'stack') return renderStack();
        if (algorithm.id === 'queue') return renderQueue();
        if (algorithm.id === 'linked-list') return renderLinkedList();
        if (algorithm.id === 'bst') return renderBST();
        return renderSorting();
      case 'graphs':
        return renderGraph();
      case 'dp':
        return renderDP();
      default:
        return renderSorting();
    }
  };

  return (
    <div className="vis-canvas-panel">
      {/* Canvas Header */}
      <div className="vis-canvas-header">
        <div className="canvas-algo-badge">
          <Icon name="activity" size={18} color="var(--accent-cyan-light)" />
          <span className="algo-badge-name">{algorithm.name}</span>
          <span className="badge badge-primary">{algorithm.category}</span>
        </div>

        <div className="canvas-stats-row">
          {counters?.comparisons !== undefined && (
            <div className="canvas-stat-pill pill-active">
              <span>Comparisons:</span>
              <strong>{counters.comparisons}</strong>
            </div>
          )}
          {counters?.swaps !== undefined && (
            <div className="canvas-stat-pill">
              <span>Swaps:</span>
              <strong>{counters.swaps}</strong>
            </div>
          )}
          {counters?.visitedCount !== undefined && (
            <div className="canvas-stat-pill">
              <span>Visited:</span>
              <strong>{counters.visitedCount}</strong>
            </div>
          )}
          {counters?.size !== undefined && (
            <div className="canvas-stat-pill">
              <span>Size:</span>
              <strong>{counters.size}</strong>
            </div>
          )}
          <div className="canvas-stat-pill">
            <span>Step:</span>
            <strong>{stepIndex + 1} / {totalSteps}</strong>
          </div>
        </div>
      </div>

      {/* Visual Workspace Stage */}
      <div className="vis-stage-area">
        {renderVisualStage()}
      </div>

      {/* Step Explanation Callout */}
      <div className="step-explanation-card">
        <div className="step-info-icon">
          <Icon name="info" size={20} />
        </div>
        <div>
          <div className="step-explanation-text">{explanation}</div>
          <div className="step-explanation-line">
            Active Code: Line {codeLine}
          </div>
        </div>
      </div>
    </div>
  );
}
