import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle } from 'react-icons/hi';

const queryTypeLabels = {
  distinct: 'Distinct Prices',
  maxfreq: 'Max-Frequency Price',
  volatility: 'Volatility Count',
  pattern: 'U-D-U-D Pattern',
  trend: 'Trend Detection',
  peak: 'Peak Count',
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, x: -24, scale: 0.95 },
  visible: {
    opacity: 1, x: 0, scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ResultsSection({ results, queries }) {
  return (
    <section className="sqx-section sqx-results" style={{ paddingTop: '2rem' }}>
      <div className="sqx-container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="sqx-results-header">
            <h2 className="sqx-section-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
              <HiOutlineCheckCircle style={{ color: 'var(--accent-secondary)', verticalAlign: 'middle', marginRight: '0.5rem' }} />
              Results
            </h2>
            <span className="sqx-badge sqx-badge-green">{results.filter(r => r !== '-').length} completed</span>
          </div>
        </motion.div>

        <motion.div className="sqx-results-grid" variants={containerVariants} initial="hidden" animate="visible">
          {results.map((r, i) => (
            <motion.div key={i} className="sqx-result-card" variants={cardVariants}>
              <div className="sqx-result-number">{i + 1}</div>
              <div className="sqx-result-content">
                <span className="sqx-result-label">
                  {queries[i] ? queryTypeLabels[queries[i].type] || queries[i].type : `Query #${i + 1}`}
                  {queries[i] && <span className="sqx-result-range"> [{queries[i].l}, {queries[i].r}]</span>}
                </span>
                <span className="sqx-result-value">{r}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .sqx-results-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem; }
        .sqx-results-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
        .sqx-result-card { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; background: var(--accent-secondary-subtle); border: 1px solid rgba(5,150,105,0.12); border-radius: var(--radius-xl); transition: all 0.3s ease; }
        .sqx-result-card:hover { border-color: rgba(5,150,105,0.25); transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .sqx-result-number { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; background: var(--accent-secondary); border-radius: var(--radius-md); font-size: 0.8125rem; font-weight: 700; color: white; flex-shrink: 0; }
        .sqx-result-content { display: flex; flex-direction: column; gap: 0.1875rem; flex: 1; min-width: 0; }
        .sqx-result-label { font-size: 0.6875rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; }
        .sqx-result-range { font-family: var(--font-mono); font-size: 0.625rem; color: var(--text-dim); }
        .sqx-result-value { font-size: 1.375rem; font-weight: 800; color: var(--text-primary); font-family: var(--font-mono); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        @media (max-width: 640px) { .sqx-results-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
