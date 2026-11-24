import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../common/Icons';
import './AlgorithmCard.css';

export function AlgorithmCard({ algorithm }) {
  if (!algorithm) return null;

  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'Easy':
        return <span className="badge badge-emerald">Easy</span>;
      case 'Medium':
        return <span className="badge badge-amber">Medium</span>;
      case 'Hard':
        return <span className="badge badge-rose">Hard</span>;
      default:
        return <span className="badge badge-primary">{diff}</span>;
    }
  };

  return (
    <div className="algo-card">
      <div className="algo-card-header">
        <div className="algo-card-badges">
          <span className="badge badge-primary">{algorithm.category}</span>
          {getDifficultyBadge(algorithm.difficulty)}
        </div>
      </div>

      <h3 className="algo-card-title">{algorithm.name}</h3>
      <p className="algo-card-desc">{algorithm.description}</p>

      <div className="algo-card-metrics">
        <div className="metric-item">
          <span className="metric-label">Time (Avg)</span>
          <span className="metric-value">{algorithm.timeComplexity.average}</span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Space</span>
          <span className="metric-value">{algorithm.spaceComplexity}</span>
        </div>
      </div>

      <div className="algo-card-action">
        <Link to={`/visualizer?algo=${algorithm.id}`} className="btn-visualize-card">
          <span>Visualize Algorithm</span>
          <Icon name="arrowRight" size={15} />
        </Link>
      </div>
    </div>
  );
}
