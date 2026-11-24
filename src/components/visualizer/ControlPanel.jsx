import React, { useState } from 'react';
import { Icon } from '../common/Icons';
import './ControlPanel.css';

export function ControlPanel({
  isPlaying,
  onPlay,
  onPause,
  onStepNext,
  onStepPrev,
  onReset,
  stepIndex,
  totalSteps,
  onScrub,
  speed,
  onSpeedChange,
  onRandomData,
  onCustomData,
  canModifyData = true
}) {
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customInputText, setCustomInputText] = useState('45, 12, 89, 34, 7, 65, 23');
  const [inputError, setInputError] = useState('');

  const presets = [
    { label: 'Default', value: '45, 12, 89, 34, 7, 65, 23' },
    { label: 'Reversed', value: '88, 72, 65, 50, 38, 21, 9' },
    { label: 'Nearly Sorted', value: '12, 24, 38, 30, 52, 68, 85' },
    { label: 'Duplicates', value: '25, 60, 25, 85, 40, 60, 15' }
  ];

  const handleApplyCustomData = () => {
    try {
      const parsed = customInputText
        .split(',')
        .map((x) => parseInt(x.trim(), 10))
        .filter((n) => !isNaN(n));

      if (parsed.length >= 3 && parsed.length <= 15) {
        setInputError('');
        onCustomData(parsed);
        setShowCustomModal(false);
      } else {
        setInputError('Please enter between 3 and 15 comma-separated integers.');
      }
    } catch {
      setInputError('Invalid input format. Example: 25, 10, 48, 5, 80');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleApplyCustomData();
    } else if (e.key === 'Escape') {
      setShowCustomModal(false);
    }
  };

  return (
    <div className="control-panel-wrapper">
      {/* Left: Playback Controls */}
      <div className="controls-left-group">
        <button
          className="btn-ctrl btn-ctrl-play"
          onClick={isPlaying ? onPause : onPlay}
          title={isPlaying ? 'Pause Execution' : 'Start Playback'}
        >
          <Icon name={isPlaying ? 'pause' : 'play'} size={15} />
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>

        <button
          className="btn-ctrl"
          onClick={onStepPrev}
          disabled={stepIndex <= 0 || isPlaying}
          title="Previous Step"
        >
          <Icon name="stepBackward" size={15} />
          <span>Step Back</span>
        </button>

        <button
          className="btn-ctrl"
          onClick={onStepNext}
          disabled={stepIndex >= totalSteps - 1 || isPlaying}
          title="Next Step"
        >
          <span>Next Step</span>
          <Icon name="stepForward" size={15} />
        </button>

        <button
          className="btn-ctrl"
          onClick={onReset}
          title="Reset to Beginning"
        >
          <Icon name="refresh" size={15} />
          <span>Reset</span>
        </button>
      </div>

      {/* Center: Timeline Scrubber */}
      <div className="controls-center-group">
        <input
          type="range"
          min="0"
          max={Math.max(totalSteps - 1, 0)}
          value={stepIndex}
          onChange={(e) => onScrub(Number(e.target.value))}
          className="scrubber-slider"
          disabled={isPlaying}
        />
        <span className="step-counter-text">
          {stepIndex + 1} / {totalSteps}
        </span>
      </div>

      {/* Right: Speed & Data Modifiers */}
      <div className="controls-right-group">
        {/* Speed Controller */}
        <div className="speed-ctrl-wrapper">
          <span>Speed:</span>
          <input
            type="range"
            min="100"
            max="1200"
            step="50"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="speed-slider"
          />
          <span className="speed-badge">{Math.round(1250 - speed)}ms</span>
        </div>

        {/* Data Modifiers */}
        {canModifyData && (
          <>
            <button
              className="btn-ctrl"
              onClick={onRandomData}
              disabled={isPlaying}
              title="Generate Random Array"
            >
              <Icon name="shuffle" size={15} />
              <span>Random</span>
            </button>

            <button
              className={`btn-ctrl ${showCustomModal ? 'btn-ctrl-active' : ''}`}
              onClick={() => {
                setShowCustomModal(!showCustomModal);
                setInputError('');
              }}
              disabled={isPlaying}
              title="Enter Custom Input"
            >
              <Icon name="terminal" size={15} />
              <span>Custom Input</span>
            </button>
          </>
        )}
      </div>

      {/* Custom Input Dropdown / Popover (Positioned below the toolbar) */}
      {showCustomModal && (
        <div className="custom-input-modal" role="dialog" aria-label="Custom Input Panel">
          <div className="modal-header-row">
            <div className="modal-title">
              <Icon name="terminal" size={16} />
              <span>Enter Custom Numbers</span>
            </div>
            <button
              className="btn-modal-close"
              onClick={() => setShowCustomModal(false)}
              title="Close Panel"
            >
              &times;
            </button>
          </div>

          <p className="modal-subtitle">
            Enter 3 to 15 comma-separated integers (1 to 99).
          </p>

          {/* Quick Presets */}
          <div className="modal-presets">
            <span className="preset-label">Presets:</span>
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                className="preset-chip"
                onClick={() => {
                  setCustomInputText(p.value);
                  setInputError('');
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            className={`modal-input ${inputError ? 'modal-input-error' : ''}`}
            value={customInputText}
            onChange={(e) => {
              setCustomInputText(e.target.value);
              if (inputError) setInputError('');
            }}
            onKeyDown={handleKeyDown}
            placeholder="e.g. 45, 12, 89, 34, 7, 65"
            autoFocus
          />

          {inputError && (
            <div className="modal-error-text">
              {inputError}
            </div>
          )}

          <div className="modal-btn-row">
            <button
              className="btn-secondary"
              style={{ padding: '6px 14px', fontSize: '0.82rem' }}
              onClick={() => setShowCustomModal(false)}
            >
              Cancel
            </button>
            <button
              className="btn-primary"
              style={{ padding: '6px 16px', fontSize: '0.82rem' }}
              onClick={handleApplyCustomData}
            >
              Apply Array
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
