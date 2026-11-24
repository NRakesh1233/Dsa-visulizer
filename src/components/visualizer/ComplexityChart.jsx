import React from 'react';

export function ComplexityChart({ activeCurve = 'nlogn' }) {
  // Mapping curves: 1, logn, n, nlogn, n2, 2n
  const curves = [
    { id: '1', label: 'O(1)', d: 'M 30,135 L 260,135', color: '#10b981' },
    { id: 'logn', label: 'O(log n)', d: 'M 30,135 Q 120,115 260,105', color: '#06b6d4' },
    { id: 'n', label: 'O(n)', d: 'M 30,135 L 260,65', color: '#3b82f6' },
    { id: 'nlogn', label: 'O(n log n)', d: 'M 30,135 Q 140,95 240,30', color: '#a855f7' },
    { id: 'n2', label: 'O(n²)', d: 'M 30,135 Q 100,120 160,20', color: '#f59e0b' },
    { id: '2n', label: 'O(2ⁿ)', d: 'M 30,135 Q 70,125 100,15', color: '#ef4444' }
  ];

  return (
    <div style={{ width: '100%', height: 160, position: 'relative' }}>
      <svg width="100%" height="100%" viewBox="0 0 280 160">
        {/* Axes */}
        <line x1="30" y1="15" x2="30" y2="135" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <line x1="30" y1="135" x2="270" y2="135" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />

        {/* Axis Labels */}
        <text x="265" y="152" fill="var(--text-muted)" fontSize="9" textAnchor="end" fontFamily="var(--font-mono)">
          Elements (n) →
        </text>
        <text x="25" y="14" fill="var(--text-muted)" fontSize="9" textAnchor="start" fontFamily="var(--font-mono)">
          ↑ Operations
        </text>

        {/* Curves */}
        {curves.map((curve) => {
          const isActive = curve.id === activeCurve;

          return (
            <g key={curve.id}>
              <path
                d={curve.d}
                fill="none"
                stroke={isActive ? curve.color : 'rgba(255, 255, 255, 0.15)'}
                strokeWidth={isActive ? '3' : '1.5'}
                strokeDasharray={isActive ? 'none' : '2,2'}
                style={{
                  filter: isActive ? `drop-shadow(0 0 8px ${curve.color})` : 'none',
                  transition: 'all 300ms ease'
                }}
              />
              {isActive && (
                <circle
                  cx={curve.id === '1' ? 240 : curve.id === 'logn' ? 230 : curve.id === 'n' ? 210 : curve.id === 'nlogn' ? 190 : 130}
                  cy={curve.id === '1' ? 135 : curve.id === 'logn' ? 107 : curve.id === 'n' ? 80 : curve.id === 'nlogn' ? 62 : 45}
                  r="5"
                  fill={curve.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
