import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import { algorithmsList, getAlgorithmById } from '../data/algorithmsData';
import { CodeEditor } from '../components/visualizer/CodeEditor';
import { VisualizationCanvas } from '../components/visualizer/VisualizationCanvas';
import { ComplexityPanel } from '../components/visualizer/ComplexityPanel';
import { ControlPanel } from '../components/visualizer/ControlPanel';
import { Icon } from '../components/common/Icons';
import './VisualizerPage.css';

export function VisualizerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { algoId } = useParams();
  const algoParam = algoId || searchParams.get('algo') || 'bubble-sort';

  // Current Algorithm
  const algorithm = useMemo(() => getAlgorithmById(algoParam), [algoParam]);

  // Visualizer State
  const [customData, setCustomData] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(450); // ms per step
  const [mobileTab, setMobileTab] = useState('canvas'); // 'editor' | 'canvas' | 'info'

  // Generate deterministic steps
  const steps = useMemo(() => {
    return algorithm.generateSteps(customData);
  }, [algorithm, customData]);

  // Current Step snapshot
  const currentStep = steps[stepIndex] || steps[0];

  // Reset step index when algorithm or data changes
  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [algorithm, customData]);

  // Playback timer loop
  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      timer = setInterval(() => {
        setStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying, speed, steps.length]);

  // Handlers
  const handleAlgorithmChange = (newAlgoId) => {
    setSearchParams({ algo: newAlgoId });
    setCustomData(null);
    setStepIndex(0);
    setIsPlaying(false);
  };

  const handlePlay = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleStepNext = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((s) => s + 1);
    }
  };

  const handleStepPrev = () => {
    if (stepIndex > 0) {
      setStepIndex((s) => s - 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const handleScrub = (idx) => {
    setIsPlaying(false);
    setStepIndex(idx);
  };

  const handleRandomData = () => {
    setIsPlaying(false);
    const count = 7;
    const randomArr = Array.from({ length: count }, () => Math.floor(Math.random() * 85) + 10);
    setCustomData(randomArr);
  };

  const handleCustomData = (arr) => {
    setIsPlaying(false);
    setCustomData(arr);
  };

  const canModifyData = algorithm.categoryId === 'sorting' || algorithm.categoryId === 'searching';

  return (
    <div className="visualizer-page">
      <div className="container-fluid">
        {/* Top Bar: Selector & Meta */}
        <div className="workspace-top-bar">
          <div className="workspace-algo-selector-wrap">
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Algorithm:
            </span>
            <select
              className="algo-select-dropdown"
              value={algorithm.id}
              onChange={(e) => handleAlgorithmChange(e.target.value)}
            >
              <optgroup label="Sorting">
                <option value="bubble-sort">Bubble Sort</option>
                <option value="selection-sort">Selection Sort</option>
                <option value="insertion-sort">Insertion Sort</option>
                <option value="merge-sort">Merge Sort</option>
                <option value="quick-sort">Quick Sort</option>
                <option value="heap-sort">Heap Sort</option>
              </optgroup>
              <optgroup label="Searching">
                <option value="linear-search">Linear Search</option>
                <option value="binary-search">Binary Search</option>
              </optgroup>
              <optgroup label="Data Structures">
                <option value="stack">Stack (LIFO)</option>
                <option value="queue">Queue (FIFO)</option>
                <option value="linked-list">Singly Linked List</option>
                <option value="bst">Binary Search Tree (BST)</option>
              </optgroup>
              <optgroup label="Graph Algorithms">
                <option value="bfs">Breadth-First Search (BFS)</option>
                <option value="dfs">Depth-First Search (DFS)</option>
                <option value="dijkstra">Dijkstra's Shortest Path</option>
              </optgroup>
              <optgroup label="Dynamic Programming">
                <option value="fibonacci-dp">Fibonacci DP (Tabulation)</option>
              </optgroup>
            </select>

            <span className="badge badge-primary">{algorithm.category}</span>
            <span className="badge badge-cyan">{algorithm.difficulty}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Complexity: <strong style={{ color: 'var(--accent-cyan-light)' }}>{algorithm.timeComplexity.average}</strong>
            </span>
          </div>
        </div>

        {/* Global Controls Toolbar */}
        <ControlPanel
          isPlaying={isPlaying}
          onPlay={handlePlay}
          onPause={handlePause}
          onStepNext={handleStepNext}
          onStepPrev={handleStepPrev}
          onReset={handleReset}
          stepIndex={stepIndex}
          totalSteps={steps.length}
          onScrub={handleScrub}
          speed={speed}
          onSpeedChange={setSpeed}
          onRandomData={handleRandomData}
          onCustomData={handleCustomData}
          canModifyData={canModifyData}
        />

        {/* Mobile View Tabs Switcher */}
        <div className="workspace-mobile-tabs">
          <button
            className={`mobile-tab-btn ${mobileTab === 'editor' ? 'active' : ''}`}
            onClick={() => setMobileTab('editor')}
          >
            Code Editor
          </button>
          <button
            className={`mobile-tab-btn ${mobileTab === 'canvas' ? 'active' : ''}`}
            onClick={() => setMobileTab('canvas')}
          >
            Visualizer
          </button>
          <button
            className={`mobile-tab-btn ${mobileTab === 'info' ? 'active' : ''}`}
            onClick={() => setMobileTab('info')}
          >
            Complexity & Info
          </button>
        </div>

        {/* Three Section Layout Grid */}
        <div className="workspace-three-section-grid">
          {/* LEFT SECTION: Code Editor */}
          <div className={`section-col ${mobileTab === 'editor' ? 'active-mobile-tab' : ''}`}>
            <CodeEditor
              code={algorithm.code}
              activeLine={currentStep?.codeLine || 1}
              filename={`${algorithm.id}.js`}
              onReset={handleReset}
            />
          </div>

          {/* CENTER SECTION: Live Visualization Canvas */}
          <div className={`section-col ${mobileTab === 'canvas' ? 'active-mobile-tab' : ''}`}>
            <VisualizationCanvas
              algorithm={algorithm}
              currentStep={currentStep}
              stepIndex={stepIndex}
              totalSteps={steps.length}
            />
          </div>

          {/* RIGHT SECTION: Complexity & Information */}
          <div className={`section-col ${mobileTab === 'info' ? 'active-mobile-tab' : ''}`}>
            <ComplexityPanel algorithm={algorithm} />
          </div>
        </div>
      </div>
    </div>
  );
}
