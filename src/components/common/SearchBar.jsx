import React from 'react';
import { Icon } from './Icons';
import './SearchAndFilter.css';

export function SearchBar({ value, onChange, placeholder = 'Search algorithms, topics, complexities...' }) {
  return (
    <div className="search-bar-wrapper">
      <span className="search-icon-left">
        <Icon name="search" size={18} />
      </span>
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button
          className="search-clear-btn"
          onClick={() => onChange('')}
          aria-label="Clear search query"
        >
          <Icon name="stepBackward" size={14} />
        </button>
      )}
    </div>
  );
}
