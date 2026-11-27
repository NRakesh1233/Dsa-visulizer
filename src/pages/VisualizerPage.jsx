import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import { algorithmsList, getAlgorithmById } from '../data/algorithmsData';
import { CodeEditor } from '../components/visualizer/CodeEditor';
import { VisualizationCanvas } from '../components/visualizer/VisualizationCanvas';
import { ComplexityPanel } from '../components/visualizer/ComplexityPanel';
import { ControlPanel } from '../components/visualizer/ControlPanel';
import { AlgorithmDropdown } from '../components/visualizer/AlgorithmDropdown';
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
    const count = algorithm.categoryId === 'data-structures' ? 5 : 7;
    const uniqueSet = new Set();
    while (uniqueSet.size < count) {
      uniqueSet.add(Math.floor(Math.random() * 85) + 10);
    }
    setCustomData(Array.from(uniqueSet));
  };

  const handleCustomData = (arr) => {
    setIsPlaying(false);
    setCustomData(arr);
  };

  const canModifyData =
    algorithm.categoryId === 'sorting' ||
    algorithm.categoryId === 'searching' ||
    algorithm.categoryId === 'data-structures';

  return (
    <div className="visualizer-page">
      <div className="container-fluid">
        {/* Top Bar: Selector & Meta */}
        <div className="workspace-top-bar">
          <div className="workspace-algo-selector-wrap">
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Algorithm:
            </span>
            <AlgorithmDropdown
              selectedAlgorithm={algorithm}
              onSelect={handleAlgorithmChange}
            />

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
