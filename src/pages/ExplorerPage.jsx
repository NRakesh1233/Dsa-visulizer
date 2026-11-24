import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { FilterPanel } from '../components/common/FilterPanel';
import { AlgorithmCard } from '../components/cards/AlgorithmCard';
import { Icon } from '../components/common/Icons';
import { algorithmsList } from '../data/algorithmsData';
import './ExplorerPage.css';

export function ExplorerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef(null);

  // Sync category param with URL if present
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catId });
    }
  };

  // Filter algorithms
  const filteredAlgorithms = useMemo(() => {
    return algorithmsList.filter((algo) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'all' || algo.categoryId === selectedCategory;

      // Difficulty filter
      const matchesDifficulty =
        selectedDifficulty === 'All' || algo.difficulty === selectedDifficulty;

      // Search query filter
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        algo.name.toLowerCase().includes(query) ||
        algo.description.toLowerCase().includes(query) ||
        algo.category.toLowerCase().includes(query) ||
        algo.timeComplexity.average.toLowerCase().includes(query) ||
        algo.spaceComplexity.toLowerCase().includes(query);

      return matchesCategory && matchesDifficulty && matchesSearch;
    });
  }, [selectedCategory, selectedDifficulty, searchQuery]);

  // GSAP entrance animation on filter change.
  // Using gsap.fromTo() with clearProps:'all' so GSAP never leaves cards at opacity:0
  // when React StrictMode double-invokes effects or on rapid filter changes.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.explorer-grid .algo-card',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'opacity,transform'
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [filteredAlgorithms]);

  return (
    <div className="explorer-page" ref={containerRef}>
      <div className="container">
        {/* Header */}
        <div className="explorer-header">
          <h1>Algorithm <span className="gradient-text">Explorer</span></h1>
          <p>
            Filter, search, and inspect 16 production data structures and algorithms with complete time-space complexity metrics.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <FilterPanel
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          selectedDifficulty={selectedDifficulty}
          onSelectDifficulty={setSelectedDifficulty}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalResults={filteredAlgorithms.length}
        />

        {/* Meta Bar */}
        <div className="explorer-meta-bar">
          <div>
            Showing <span className="results-count-badge">{filteredAlgorithms.length}</span> of {algorithmsList.length} algorithms
          </div>
          {searchQuery && (
            <div>
              Search results for: <span style={{ color: 'var(--accent-cyan-light)', fontWeight: 600 }}>"{searchQuery}"</span>
            </div>
          )}
        </div>

        {/* Grid or Empty State */}
        {filteredAlgorithms.length > 0 ? (
          <div className="explorer-grid">
            {filteredAlgorithms.map((algo) => (
              <AlgorithmCard key={algo.id} algorithm={algo} />
            ))}
          </div>
        ) : (
          <div className="explorer-empty">
            <div className="empty-icon">
              <Icon name="search" size={28} />
            </div>
            <h3 className="empty-title">No algorithms match your search</h3>
            <p className="empty-desc">
              We couldn't find any algorithms matching "{searchQuery}". Try adjusting your keywords or clearing the category filters.
            </p>
            <button
              className="btn-secondary"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedDifficulty('All');
                searchParams.delete('category');
                setSearchParams(searchParams);
              }}
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
