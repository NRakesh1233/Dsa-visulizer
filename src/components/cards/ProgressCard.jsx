import React from 'react';
import { Icon } from '../common/Icons';
import './ProgressCard.css';

export function ProgressCard({ title, value, icon, badge, badgeType = 'emerald', iconBg = 'rgba(99, 102, 241, 0.15)', iconColor = 'var(--primary-light)' }) {
  return (
    <div className="progress-card">
      <div className="prog-icon-wrap" style={{ background: iconBg, color: iconColor }}>
        <Icon name={icon} size={24} />
      </div>
      <div className="prog-info">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="prog-title">{title}</span>
          {badge && <span className={`prog-badge badge-${badgeType}`}>{badge}</span>}
        </div>
        <span className="prog-value">{value}</span>
      </div>
    </div>
  );
}
