import React from 'react';
import { ALGORITHM_CATEGORIES } from '../../data/algorithmsData';
import { SearchBar } from './SearchBar';
import { Icon } from './Icons';
import './SearchAndFilter.css';

export function FilterPanel({
  selectedCategory,
  onSelectCategory,
  selectedDifficulty,
  onSelectDifficulty,
  searchQuery,
  onSearchChange,
  totalResults
}) {
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  return (
    <div className="filter-panel-wrapper">
      <div className="filter-row">
        <SearchBar value={searchQuery} onChange={onSearchChange} />
        
        {/* Difficulty Selector */}
        <div className="diff-filter-group">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginRight: 4 }}>
            Difficulty:
          </span>
          {difficulties.map((diff) => (
            <button
              key={diff}
              className={`diff-pill ${selectedDifficulty === diff ? 'active' : ''}`}
              onClick={() => onSelectDifficulty(diff)}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div className="filter-pills">
        {ALGORITHM_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`filter-pill ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            <Icon name={cat.icon} size={15} />
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
