import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiOutlineLightningBolt } from 'react-icons/hi';

const comparisons = [
  { label: 'Naive Approach', complexity: 'O(N × Q)', width: '95%', color: 'var(--accent-danger)', desc: 'Recomputes from scratch for every query' },
  { label: "Mo's Algorithm", complexity: 'O((N+Q)√N)', width: '35%', color: 'var(--accent-secondary)', desc: 'Reuses previous computation, incremental updates' },
];

const reasons = [
  { title: 'Minimal Recomputation', text: 'Instead of scanning the entire range for each query, Mo\'s Algorithm moves L and R pointers incrementally, reusing the previous window state.' },
  { title: 'Block Decomposition', text: 'Queries are sorted into √N-sized blocks. Within each block, the right pointer moves monotonically, minimizing total movement to O(N√N).' },
  { title: 'Offline Batch Processing', text: 'All queries are known upfront, allowing intelligent reordering. This is ideal for stock analysis where the full dataset is available before querying.' },
  { title: 'Universal Range Operations', text: 'Unlike segment trees or prefix arrays, Mo\'s handles non-decomposable operations like mode, distinct count, and pattern matching — exactly what stock analysis needs.' },
];

export default function PerformanceSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="performance" className="sqx-section sqx-perf" ref={ref}>
      <div className="sqx-container">
        <motion.div className="sqx-perf-header" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <span className="sqx-section-label"><HiOutlineLightningBolt /> Performance</span>
          <h2 className="sqx-section-title">Why <span className="sqx-accent-text">Mo's Algorithm</span>?</h2>
          <p className="sqx-section-subtitle">A visual comparison of computational efficiency for batch range queries.</p>
        </motion.div>

        <motion.div className="sqx-perf-comparison" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
          <div className="sqx-glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1rem', marginBottom: '1.5rem' }}>
              Complexity Comparison — N=10,000, Q=5,000
            </h3>
            {comparisons.map((c, i) => (
              <div key={i} className="sqx-perf-bar-group">
                <div className="sqx-perf-bar-info">
                  <span className="sqx-perf-bar-label">{c.label}</span>
                  <span className="sqx-perf-bar-complexity" style={{ color: c.color }}>{c.complexity}</span>
                </div>
                <div className="sqx-perf-bar-track">
                  <motion.div className="sqx-perf-bar-fill" style={{ background: c.color }}
                    initial={{ width: 0 }} animate={inView ? { width: c.width } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }} />
                </div>
                <p className="sqx-perf-bar-desc">{c.desc}</p>
              </div>
            ))}
            <div className="sqx-perf-speedup">
              <span className="sqx-perf-speedup-value">~70×</span>
              <span className="sqx-perf-speedup-label">faster for N=10K, Q=5K</span>
            </div>
          </div>
        </motion.div>

        <motion.div className="sqx-perf-reasons" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.25 }}>
          {reasons.map((r, i) => (
            <div key={i} className="sqx-perf-reason">
              <div className="sqx-perf-reason-num">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <h4 className="sqx-perf-reason-title">{r.title}</h4>
                <p className="sqx-perf-reason-text">{r.text}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .sqx-perf-header { text-align: center; margin-bottom: 2.5rem; }
        .sqx-perf-header .sqx-section-subtitle { margin: 0 auto; }
        .sqx-perf-bar-group { margin-bottom: 1.5rem; }
        .sqx-perf-bar-group:last-of-type { margin-bottom: 1.5rem; }
        .sqx-perf-bar-info { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.375rem; }
        .sqx-perf-bar-label { font-size: 0.9375rem; font-weight: 600; color: var(--text-primary); }
        .sqx-perf-bar-complexity { font-size: 0.9375rem; font-weight: 700; font-family: var(--font-mono); }
        .sqx-perf-bar-track { width: 100%; height: 12px; background: var(--bg-input); border-radius: 6px; overflow: hidden; }
        .sqx-perf-bar-fill { height: 100%; border-radius: 6px; }
        .sqx-perf-bar-desc { font-size: 0.8125rem; color: var(--text-muted); margin-top: 0.375rem; }
        .sqx-perf-speedup { text-align: center; padding: 1rem; background: var(--accent-secondary-subtle); border: 1px solid rgba(5,150,105,0.15); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
        .sqx-perf-speedup-value { font-size: 2rem; font-weight: 800; font-family: var(--font-mono); color: var(--accent-secondary-light); }
        .sqx-perf-speedup-label { font-size: 0.9375rem; color: var(--text-secondary); }
        .sqx-perf-reasons { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-top: 2.5rem; }
        @media (max-width: 768px) { .sqx-perf-reasons { grid-template-columns: 1fr; } }
        .sqx-perf-reason { display: flex; gap: 0.75rem; align-items: flex-start; padding: 1.25rem; background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-xl); transition: all 0.25s ease; }
        .sqx-perf-reason:hover { background: var(--bg-glass-hover); border-color: var(--border-hover); }
        .sqx-perf-reason-num { font-size: 0.8125rem; font-weight: 700; font-family: var(--font-mono); color: var(--text-primary); padding: 0.375rem 0.625rem; background: var(--accent-subtle); border-radius: var(--radius-sm); flex-shrink: 0; }
        .sqx-perf-reason-title { font-size: 1.0625rem; font-weight: 600; color: var(--text-primary); margin-bottom: 0.375rem; }
        .sqx-perf-reason-text { font-size: 0.9375rem; color: var(--text-secondary); line-height: 1.6; }
      `}</style>
    </section>
  );
}
