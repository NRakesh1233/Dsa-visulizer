import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Icon } from '../common/Icons';
import './Navbar.css';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('algopulse-theme') || 'dark';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('algopulse-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navLinks = [
    { to: '/', label: 'Overview', icon: 'compass' },
    { to: '/dashboard', label: 'Dashboard', icon: 'grid' },
    { to: '/algorithms', label: 'Explorer', icon: 'layers' },
    { to: '/visualizer', label: 'Visualizer', icon: 'play' }
  ];

  return (
    <nav className="navbar-wrapper">
      <div className="container">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-brand">
            <div className="brand-icon-wrapper">
              <Icon name="sparkles" size={20} color="#ffffff" />
            </div>
            <span>
              Algo<span className="gradient-text">Pulse</span>
            </span>
            <span className="brand-badge">PRO</span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="navbar-links">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-item-link ${isActive ? 'active' : ''}`
                  }
                >
                  <Icon name={item.icon} size={16} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar-actions">
            <button
              type="button"
              className="btn-theme-toggle"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
            </button>

            <Link to="/visualizer" className="btn-launch-nav">
              <Icon name="zap" size={16} color="#ffffff" />
              <span>Launch Studio</span>
            </Link>

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              <Icon name={mobileMenuOpen ? 'stepBackward' : 'sliders'} size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-item-link ${location.pathname === item.to ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
