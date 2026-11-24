import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../common/Icons';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-top">
          {/* Brand info */}
          <div className="footer-brand-col">
            <div className="footer-brand-title">
              <div className="brand-icon-wrapper" style={{ width: 28, height: 28 }}>
                <Icon name="sparkles" size={16} color="#ffffff" />
              </div>
              <span>Algo<span className="gradient-text">Pulse</span></span>
            </div>
            <p className="footer-desc">
              High-performance interactive algorithm visualizer engineered with deterministic state replay, real-time JavaScript code synchronization, and Big-O computational complexity analysis.
            </p>
            <div className="tech-pills">
              <span className="tech-pill">React 19</span>
              <span className="tech-pill">GSAP 3</span>
              <span className="tech-pill">ScrollTrigger</span>
              <span className="tech-pill">Pure CSS3</span>
            </div>
          </div>

          {/* Column 1: Core Algorithms */}
          <div>
            <h4 className="footer-col-title">Sorting & Searching</h4>
            <ul className="footer-links">
              <li><Link to="/visualizer?algo=quick-sort" className="footer-link">Quick Sort</Link></li>
              <li><Link to="/visualizer?algo=merge-sort" className="footer-link">Merge Sort</Link></li>
              <li><Link to="/visualizer?algo=heap-sort" className="footer-link">Heap Sort</Link></li>
              <li><Link to="/visualizer?algo=binary-search" className="footer-link">Binary Search</Link></li>
              <li><Link to="/visualizer?algo=bubble-sort" className="footer-link">Bubble Sort</Link></li>
            </ul>
          </div>

          {/* Column 2: Data Structures & Graphs */}
          <div>
            <h4 className="footer-col-title">Structures & Graphs</h4>
            <ul className="footer-links">
              <li><Link to="/visualizer?algo=bst" className="footer-link">Binary Search Tree</Link></li>
              <li><Link to="/visualizer?algo=dijkstra" className="footer-link">Dijkstra's Algorithm</Link></li>
              <li><Link to="/visualizer?algo=bfs" className="footer-link">Breadth-First Search</Link></li>
              <li><Link to="/visualizer?algo=dfs" className="footer-link">Depth-First Search</Link></li>
              <li><Link to="/visualizer?algo=stack" className="footer-link">Stack & Queue</Link></li>
            </ul>
          </div>

          {/* Column 3: Platform */}
          <div>
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Overview</Link></li>
              <li><Link to="/dashboard" className="footer-link">Student Dashboard</Link></li>
              <li><Link to="/algorithms" className="footer-link">Algorithm Explorer</Link></li>
              <li><Link to="/visualizer" className="footer-link">Visualization Studio</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} AlgoPulse Studio. Built for computer science students and engineers.
          </div>
          <div>
            Engineered with modern React & GSAP. No external component libraries.
          </div>
        </div>
      </div>
    </footer>
  );
}
