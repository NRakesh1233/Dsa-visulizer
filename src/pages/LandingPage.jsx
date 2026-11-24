import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Icon } from '../components/common/Icons';
import { CategoryCard } from '../components/cards/CategoryCard';
import { AlgorithmCard } from '../components/cards/AlgorithmCard';
import { algorithmsList, ALGORITHM_CATEGORIES } from '../data/algorithmsData';
import './LandingPage.css';

gsap.registerPlugin(ScrollTrigger);

export function LandingPage() {
  const containerRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroBadgeRef = useRef(null);
  const heroDescRef = useRef(null);
  const heroCtaRef = useRef(null);
  const heroPreviewRef = useRef(null);

  // Live mini-visualizer state in hero preview
  const [miniBars, setMiniBars] = useState([
    { val: 45, status: 'default' },
    { val: 18, status: 'comparing' },
    { val: 68, status: 'comparing' },
    { val: 32, status: 'default' },
    { val: 85, status: 'default' },
    { val: 54, status: 'default' },
    { val: 92, status: 'sorted' }
  ]);
  const [activeCodeLine, setActiveCodeLine] = useState(5);
  const [miniComparisons, setMiniComparisons] = useState(14);
  const [miniSwaps, setMiniSwaps] = useState(6);

  // Mini animation loop for hero visualizer
  useEffect(() => {
    const timer = setInterval(() => {
      setMiniBars((prev) => {
        const next = [...prev];
        const idxA = Math.floor(Math.random() * (next.length - 2));
        const idxB = idxA + 1;
        
        // Reset old statuses
        next.forEach((b, i) => {
          if (b.status !== 'sorted') next[i] = { ...b, status: 'default' };
        });

        // Compare or swap
        if (next[idxA].val > next[idxB].val) {
          const temp = next[idxA].val;
          next[idxA] = { val: next[idxB].val, status: 'swapping' };
          next[idxB] = { val: temp, status: 'swapping' };
          setActiveCodeLine(7);
          setMiniSwaps((s) => s + 1);
        } else {
          next[idxA] = { ...next[idxA], status: 'comparing' };
          next[idxB] = { ...next[idxB], status: 'comparing' };
          setActiveCodeLine(5);
        }
        setMiniComparisons((c) => c + 1);
        return next;
      });
    }, 1400);

    return () => clearInterval(timer);
  }, []);

  // GSAP Entrance & ScrollTrigger Reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Reveal Timeline
      // Use fromTo + clearProps so React StrictMode double-invocation never
      // leaves hero elements permanently invisible.
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'opacity,transform' } });

      tl.fromTo(heroBadgeRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
      .fromTo(heroTitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        '-=0.4'
      )
      .fromTo(heroDescRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=0.5'
      )
      .fromTo(heroCtaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      )
      .fromTo(heroPreviewRef.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, clearProps: 'opacity,transform,scale' },
        '-=0.7'
      );

      // 2. ScrollTrigger Categories Section
      gsap.fromTo('.categories-grid .category-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: '.categories-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 3. ScrollTrigger Featured Section
      gsap.fromTo('.featured-grid .algo-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: '.featured-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 4. ScrollTrigger Features Section
      gsap.fromTo('.features-grid .feature-box',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: '.features-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Featured Algorithms
  const featuredAlgorithms = algorithmsList.filter((algo) =>
    ['quick-sort', 'binary-search', 'dijkstra', 'bst', 'merge-sort', 'linked-list'].includes(algo.id)
  );

  return (
    <div className="landing-page" ref={containerRef}>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-glow-bg"></div>
        <div className="container">
          <div className="hero-grid">
            {/* Left Column: Headlines & CTA */}
            <div className="hero-left">
              <div className="hero-badge-pill" ref={heroBadgeRef}>
                <Icon name="sparkles" size={14} color="var(--primary-light)" />
                <span>Next-Gen Algorithm Visualizer Studio</span>
              </div>

              <h1 className="hero-title" ref={heroTitleRef}>
                Visualize. <br />
                <span className="gradient-text">Understand.</span> <br />
                Master DSA.
              </h1>

              <p className="hero-subtitle" ref={heroDescRef}>
                A high-performance interactive laboratory designed for software engineers. Watch algorithms execute step-by-step with synchronized JavaScript code highlighting, memory state snapshots, and interactive Big-O complexity curves.
              </p>

              <div className="hero-cta-group" ref={heroCtaRef}>
                <Link to="/visualizer" className="btn-hero-primary">
                  <span>Explore Visualizations</span>
                  <Icon name="arrowRight" size={18} />
                </Link>
                <Link to="/dashboard" className="btn-hero-secondary">
                  <Icon name="grid" size={18} />
                  <span>View Dashboard</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Live Interactive Preview */}
            <div className="hero-right" ref={heroPreviewRef}>
              <div className="hero-preview-card">
                <div className="preview-window-header">
                  <div className="window-dots">
                    <span className="window-dot dot-red"></span>
                    <span className="window-dot dot-yellow"></span>
                    <span className="window-dot dot-green"></span>
                  </div>
                  <div className="window-title">bubbleSort.js — Execution Preview</div>
                  <div style={{ display: 'flex', gap: 8, fontSize: '0.72rem', color: 'var(--accent-cyan-light)', fontFamily: 'var(--font-mono)' }}>
                    <span>C: {miniComparisons}</span>
                    <span>S: {miniSwaps}</span>
                  </div>
                </div>

                <div className="preview-content">
                  {/* Array Bars */}
                  <div className="preview-bars-container">
                    {miniBars.map((bar, idx) => (
                      <div
                        key={idx}
                        className={`preview-bar ${bar.status}`}
                        style={{ height: `${(bar.val / 100) * 100}%` }}
                      >
                        {bar.val}
                      </div>
                    ))}
                  </div>

                  {/* Synchronized Code Preview */}
                  <div className="preview-code-snip">
                    <div className="preview-code-line">1  function bubbleSort(arr) &#123;</div>
                    <div className="preview-code-line">2    for (let i = 0; i &lt; n - 1; i++) &#123;</div>
                    <div className="preview-code-line">3      for (let j = 0; j &lt; n - i - 1; j++) &#123;</div>
                    <div className={`preview-code-line ${activeCodeLine === 5 ? 'active' : ''}`}>
                      5        if (arr[j] &gt; arr[j + 1]) &#123;
                    </div>
                    <div className={`preview-code-line ${activeCodeLine === 7 ? 'active' : ''}`}>
                      7          [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                    </div>
                    <div className="preview-code-line">9      &#125;</div>
                    <div className="preview-code-line">10  &#125;</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="stats-strip">
            <div className="stat-box">
              <span className="stat-num gradient-text">16+</span>
              <span className="stat-label">Production Algorithms</span>
            </div>
            <div className="stat-box">
              <span className="stat-num gradient-text">100%</span>
              <span className="stat-label">Synchronized JS Code</span>
            </div>
            <div className="stat-box">
              <span className="stat-num gradient-text">0 ms</span>
              <span className="stat-label">Deterministic Stepping</span>
            </div>
            <div className="stat-box">
              <span className="stat-num gradient-text">Big-O</span>
              <span className="stat-label">Interactive Math Curves</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-wrapper categories-section">
        <div className="container">
          <div className="section-header">
            <span className="section-pill">Core Curriculum</span>
            <h2 className="section-title">Explore by Data Structure & Paradigm</h2>
            <p className="section-desc">
              Master fundamental computer science concepts categorized into focused visual learning tracks.
            </p>
          </div>

          <div className="categories-grid">
            <CategoryCard
              id="sorting"
              title="Sorting Algorithms"
              description="Visual comparisons, partition boundaries, heap trees, and recursive divide-and-conquer merges."
              count={6}
              icon="barChart"
            />
            <CategoryCard
              id="searching"
              title="Searching Algorithms"
              description="Sequential scans and logarithmic search space halving on arrays and ordered collections."
              count={2}
              icon="search"
            />
            <CategoryCard
              id="data-structures"
              title="Data Structures"
              description="LIFO stacks, FIFO queues, node-pointer linked chains, and hierarchical binary search trees."
              count={4}
              icon="layers"
            />
            <CategoryCard
              id="graphs"
              title="Graph Networks"
              description="Breadth-first frontier queues, depth-first backtracking, and greedy Dijkstra shortest path relaxation."
              count={3}
              icon="share"
            />
            <CategoryCard
              id="dp"
              title="Dynamic Programming"
              description="Subproblem memoization, optimal substructure, and bottom-up tabulation matrices."
              count={1}
              icon="cpu"
            />
            <CategoryCard
              id="all"
              title="All Algorithms"
              description="Comprehensive catalogue of all visualizable DSA routines with code and complexity cards."
              count={16}
              icon="grid"
              href="/algorithms"
            />
          </div>
        </div>
      </section>

      {/* Featured Algorithms Showcase */}
      <section className="section-wrapper featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-pill">Handpicked Algorithms</span>
            <h2 className="section-title">Featured Algorithm Visualizations</h2>
            <p className="section-desc">
              High-frequency interview algorithms with line-by-line code tracking and dynamic counters.
            </p>
          </div>

          <div className="featured-grid">
            {featuredAlgorithms.map((algo) => (
              <AlgorithmCard key={algo.id} algorithm={algo} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-wrapper features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-pill">Engineering Standard</span>
            <h2 className="section-title">Built for Real Comprehension</h2>
            <p className="section-desc">
              Not just pretty animations. Every frame is tied directly to actual JavaScript execution logic and data structure state invariants.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon-wrap">
                <Icon name="code" size={26} />
              </div>
              <div>
                <h4 className="feature-title">Line-by-Line Code Synchronization</h4>
                <p className="feature-text">
                  As array bars swap or tree pointers branch, the corresponding line of JavaScript lights up instantly. Auto-scroll keeps your focus centered on active statements.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon-wrap">
                <Icon name="sliders" size={26} />
              </div>
              <div>
                <h4 className="feature-title">Deterministic Step Forward & Backward</h4>
                <p className="feature-text">
                  Rewind or advance the algorithm state step-by-step. Re-examine critical partition pivots, recursive merge splits, and queue states at your own pace.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon-wrap">
                <Icon name="activity" size={26} />
              </div>
              <div>
                <h4 className="feature-title">Real-Time Big-O Complexity Graph</h4>
                <p className="feature-text">
                  Compare Best, Average, and Worst-case time bounds against asymptotic curves (O(1), O(log n), O(n), O(n log n), O(n²)) plotted interactively.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon-wrap">
                <Icon name="shuffle" size={26} />
              </div>
              <div>
                <h4 className="feature-title">Custom Data & Random Arrays</h4>
                <p className="feature-text">
                  Input your own test numbers or generate randomized inputs. Test edge cases such as already-sorted lists, reverse-ordered sequences, or duplicates.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div className="bottom-cta-banner">
            <h3 className="bottom-cta-title">Ready to elevate your algorithm mastery?</h3>
            <p className="bottom-cta-desc">
              Dive into the interactive visualizer workspace and watch code translate into live data structures.
            </p>
            <Link to="/visualizer" className="btn-hero-primary" style={{ padding: '14px 32px' }}>
              <span>Launch Visualization Studio</span>
              <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
