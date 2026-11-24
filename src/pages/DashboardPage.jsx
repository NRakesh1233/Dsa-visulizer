import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Icon } from '../components/common/Icons';
import { ProgressCard } from '../components/cards/ProgressCard';
import { AlgorithmCard } from '../components/cards/AlgorithmCard';
import { algorithmsList } from '../data/algorithmsData';
import './DashboardPage.css';

export function DashboardPage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.dashboard-stats-grid .progress-card', {
        y: 25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out'
      });

      gsap.from('.dashboard-layout-grid .dash-panel', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        delay: 0.2,
        ease: 'power2.out'
      });

      gsap.from('.recommended-grid .algo-card', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.35,
        ease: 'power2.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const recentlyExplored = [
    { id: 'quick-sort', name: 'Quick Sort', category: 'Sorting', icon: 'barChart' },
    { id: 'binary-search', name: 'Binary Search', category: 'Searching', icon: 'search' },
    { id: 'dijkstra', name: "Dijkstra's Algorithm", category: 'Graphs', icon: 'share' },
    { id: 'bst', name: 'Binary Search Tree', category: 'Data Structures', icon: 'layers' }
  ];

  const recommendedAlgorithms = algorithmsList.filter((algo) =>
    ['merge-sort', 'heap-sort', 'bfs'].includes(algo.id)
  );

  const categoryProgress = [
    { name: 'Sorting Algorithms', completed: 4, total: 6, percent: 67 },
    { name: 'Searching Algorithms', completed: 2, total: 2, percent: 100 },
    { name: 'Data Structures', completed: 3, total: 4, percent: 75 },
    { name: 'Graph Networks', completed: 2, total: 3, percent: 66 },
    { name: 'Dynamic Programming', completed: 1, total: 1, percent: 100 }
  ];

  return (
    <div className="dashboard-page" ref={containerRef}>
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="dashboard-title-group">
            <h1>Learning <span className="gradient-text">Dashboard</span></h1>
            <p>Track your data structure comprehension, recently explored routines, and study milestones.</p>
          </div>

          <div className="dashboard-header-actions">
            <Link to="/visualizer" className="btn-primary">
              <Icon name="play" size={16} />
              <span>Open Visualizer</span>
            </Link>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="dashboard-stats-grid">
          <ProgressCard
            title="Total Algorithms"
            value="16"
            icon="grid"
            badge="Catalogue"
            badgeType="primary"
          />
          <ProgressCard
            title="Algorithms Mastered"
            value="12 / 16"
            icon="award"
            badge="75% Done"
            badgeType="emerald"
            iconBg="rgba(16, 185, 129, 0.15)"
            iconColor="var(--accent-emerald-light)"
          />
          <ProgressCard
            title="Active Streak"
            value="7 Days"
            icon="zap"
            badge="Consistent"
            badgeType="amber"
            iconBg="rgba(245, 158, 11, 0.15)"
            iconColor="var(--accent-amber-light)"
          />
          <ProgressCard
            title="Avg Complexity"
            value="O(n log n)"
            icon="activity"
            badge="Optimal"
            badgeType="cyan"
            iconBg="rgba(6, 182, 212, 0.15)"
            iconColor="var(--accent-cyan-light)"
          />
        </div>

        {/* Two-Column Layout */}
        <div className="dashboard-layout-grid">
          {/* Left Column: Category Progress Breakdown */}
          <div className="dash-panel">
            <div className="dash-panel-header">
              <h3 className="dash-panel-title">
                <Icon name="layers" size={20} color="var(--primary-light)" />
                <span>Curriculum Mastery Progress</span>
              </h3>
              <Link to="/algorithms" className="dash-panel-link">
                <span>View All</span>
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            <div className="cat-progress-list">
              {categoryProgress.map((cat, i) => (
                <div key={i} className="cat-progress-item">
                  <div className="cat-progress-labels">
                    <span className="cat-progress-name">{cat.name}</span>
                    <span className="cat-progress-count">
                      {cat.completed}/{cat.total} ({cat.percent}%)
                    </span>
                  </div>
                  <div className="cat-progress-track">
                    <div
                      className="cat-progress-fill"
                      style={{ width: `${cat.percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Recently Explored & Quick Resume */}
          <div className="dash-panel">
            <div className="dash-panel-header">
              <h3 className="dash-panel-title">
                <Icon name="clock" size={20} color="var(--accent-cyan-light)" />
                <span>Recently Explored</span>
              </h3>
            </div>

            <div className="recent-list">
              {recentlyExplored.map((item) => (
                <div key={item.id} className="recent-item">
                  <div className="recent-left">
                    <div className="recent-icon-wrap">
                      <Icon name={item.icon} size={18} />
                    </div>
                    <div>
                      <div className="recent-name">{item.name}</div>
                      <div className="recent-category">{item.category}</div>
                    </div>
                  </div>
                  <Link to={`/visualizer?algo=${item.id}`} className="btn-resume">
                    <span>Resume</span>
                    <Icon name="arrowRight" size={13} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Algorithms */}
        <div className="recommended-section">
          <div className="dash-panel-header">
            <h3 className="dash-panel-title">
              <Icon name="sparkles" size={20} color="var(--accent-amber-light)" />
              <span>Recommended Next Steps</span>
            </h3>
            <Link to="/algorithms" className="dash-panel-link">
              <span>Explore 16 algorithms</span>
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <div className="recommended-grid">
            {recommendedAlgorithms.map((algo) => (
              <AlgorithmCard key={algo.id} algorithm={algo} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
