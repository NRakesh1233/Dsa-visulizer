import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../common/Icons';
import { algorithmsList } from '../../data/algorithmsData';
import './AlgorithmDropdown.css';

const CATEGORY_GROUPS = [
  { id: 'sorting', label: 'Sorting', icon: 'barChart' },
  { id: 'searching', label: 'Searching', icon: 'search' },
  { id: 'data-structures', label: 'Data Structures', icon: 'layers' },
  { id: 'graphs', label: 'Graph Algorithms', icon: 'share' },
  { id: 'dp', label: 'Dynamic Programming', icon: 'cpu' }
];

export function AlgorithmDropdown({ selectedAlgorithm, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Close on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    } else if (!isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const handleChoose = (algoId) => {
    onSelect(algoId);
    setIsOpen(false);
  };

  return (
    <div className="algo-dropdown-root" ref={dropdownRef}>
      <button
        type="button"
        className={`algo-dropdown-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="algo-trigger-left">
          <span className="algo-trigger-dot" />
          <span className="algo-trigger-name">{selectedAlgorithm.name}</span>
          <span className="algo-trigger-time">{selectedAlgorithm.timeComplexity.average}</span>
        </div>
        <Icon
          name="chevronDown"
          size={16}
          className={`algo-trigger-chevron ${isOpen ? 'rotated' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="algo-dropdown-menu" role="listbox" aria-label="Select Algorithm">
          <div className="algo-dropdown-search-wrap">
            <Icon name="search" size={14} color="var(--text-muted)" />
            <input
              ref={searchInputRef}
              type="text"
              className="algo-dropdown-search"
              placeholder="Jump to algorithm..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="algo-dropdown-scroll">
            {CATEGORY_GROUPS.map((group) => {
              const items = algorithmsList.filter(
                (a) =>
                  a.categoryId === group.id &&
                  (!normalizedQuery ||
                    a.name.toLowerCase().includes(normalizedQuery) ||
                    a.category.toLowerCase().includes(normalizedQuery))
              );
              if (items.length === 0) return null;

              return (
                <div key={group.id} className="algo-dropdown-group">
                  <div className="algo-group-header">
                    <Icon name={group.icon} size={13} />
                    <span>{group.label}</span>
                  </div>
                  {items.map((algo) => {
                    const isSelected = algo.id === selectedAlgorithm.id;
                    return (
                      <button
                        key={algo.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`algo-dropdown-option ${isSelected ? 'selected' : ''}`}
                        onClick={() => handleChoose(algo.id)}
                      >
                        <div className="algo-option-main">
                          <span className="algo-option-name">{algo.name}</span>
                          <span className="algo-option-meta">
                            {algo.difficulty} • {algo.timeComplexity.average}
                          </span>
                        </div>
                        {isSelected && (
                          <Icon name="check" size={15} color="var(--accent-cyan-light)" />
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
