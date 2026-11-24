import React from 'react';
import { Icon } from '../common/Icons';
import { ComplexityChart } from './ComplexityChart';
import './ComplexityPanel.css';

export function ComplexityPanel({ algorithm }) {
  if (!algorithm) return null;

  return (
    <div className="complexity-panel-wrapper">
      {/* Header */}
      <div className="comp-header">
        <span className="comp-title">
          <Icon name="activity" size={16} color="var(--primary-light)" />
          <span>Complexity & Intelligence</span>
        </span>
        <span className="badge badge-primary">{algorithm.difficulty}</span>
      </div>

      <div className="comp-body">
        {/* Time & Space Complexity Grid */}
        <div className="complexity-matrix-grid">
          <div className="comp-metric-box">
            <span className="comp-metric-label">Best Time</span>
            <span className="comp-metric-value">{algorithm.timeComplexity.best}</span>
          </div>
          <div className="comp-metric-box highlight">
            <span className="comp-metric-label">Average Time</span>
            <span className="comp-metric-value">{algorithm.timeComplexity.average}</span>
          </div>
          <div className="comp-metric-box">
            <span className="comp-metric-label">Worst Time</span>
            <span className="comp-metric-value">{algorithm.timeComplexity.worst}</span>
          </div>
          <div className="comp-metric-box">
            <span className="comp-metric-label">Auxiliary Space</span>
            <span className="comp-metric-value">{algorithm.spaceComplexity}</span>
          </div>
        </div>

        {/* Big-O Graph Comparison */}
        <div className="bigo-chart-card">
          <div className="chart-header-row">
            <span className="chart-title">Big-O Asymptotic Curve</span>
            <span className="chart-legend-badge">
              Active: {algorithm.timeComplexity.average}
            </span>
          </div>
          <ComplexityChart activeCurve={algorithm.complexityCurve} />
        </div>

        {/* Algorithm Description */}
        <div className="algo-info-card">
          <h4 className="info-section-title">
            <Icon name="info" size={14} />
            <span>How It Works</span>
          </h4>
          <p className="info-desc-text">
            {algorithm.detailedDescription}
          </p>
        </div>

        {/* Step-by-Step Breakdown */}
        {algorithm.howItWorks && (
          <div className="algo-info-card">
            <h4 className="info-section-title">
              <Icon name="layers" size={14} />
              <span>Step-by-Step Execution</span>
            </h4>
            <ul className="steps-list">
              {algorithm.howItWorks.map((stepText, idx) => (
                <li key={idx} className="step-list-item">
                  <span className="step-item-bullet">{idx + 1}</span>
                  <span>{stepText}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Real-World Applications */}
        {algorithm.realWorldApplications && (
          <div className="algo-info-card">
            <h4 className="info-section-title">
              <Icon name="sparkles" size={14} />
              <span>Real-World Applications</span>
            </h4>
            <div className="apps-tags-cloud">
              {algorithm.realWorldApplications.map((app, idx) => (
                <span key={idx} className="app-tag-pill">{app}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
