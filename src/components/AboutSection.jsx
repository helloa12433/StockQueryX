import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiOutlineLightningBolt, HiOutlineDatabase, HiOutlineClock, HiOutlineChartBar } from 'react-icons/hi';

const capabilities = [
  { icon: <HiOutlineLightningBolt />, title: 'Optimized Range Queries', desc: 'Process complex range queries over stock price arrays with near-optimal time complexity.' },
  { icon: <HiOutlineDatabase />, title: 'Large Dataset Support', desc: 'Handle tens of thousands of price entries without performance degradation.' },
  { icon: <HiOutlineClock />, title: 'Batch Query Processing', desc: 'Execute multiple queries simultaneously with intelligent reordering for maximum efficiency.' },
  { icon: <HiOutlineChartBar />, title: '6 Analysis Types', desc: 'From distinct price counting to trend detection, volatility analysis, and pattern matching.' },
];

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="sqx-section sqx-about" ref={ref}>
      <div className="sqx-container">
        <motion.div className="sqx-about-grid" variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          {/* Left: What is StockQueryX */}
          <motion.div className="sqx-about-main" variants={itemVariants}>
            <span className="sqx-section-label">About</span>
            <h2 className="sqx-section-title">
              What is <span className="sqx-accent-text">StockQueryX</span>?
            </h2>
            <p className="sqx-section-subtitle" style={{ maxWidth: 'none' }}>
              StockQueryX is a high-performance stock market data analysis engine that
              processes range queries over price arrays using Mo's Algorithm — a powerful
              offline query optimization technique that achieves{' '}
              <strong style={{ color: 'var(--text-primary)' }}>O((N + Q) √N)</strong> time
              complexity, making it orders of magnitude faster than naive approaches for
              batch analysis.
            </p>

            <div className="sqx-about-caps">
              {capabilities.map((cap, i) => (
                <motion.div key={i} className="sqx-about-cap" variants={itemVariants}>
                  <div className="sqx-about-cap-icon">{cap.icon}</div>
                  <div>
                    <h4 className="sqx-about-cap-title">{cap.title}</h4>
                    <p className="sqx-about-cap-desc">{cap.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: What is Mo's Algorithm */}
          <motion.div className="sqx-about-algo" variants={itemVariants}>
            <div className="sqx-glass-card sqx-about-algo-card">
              <div className="sqx-about-algo-badge">
                <span className="sqx-badge">Algorithm</span>
              </div>
              <h3 className="sqx-about-algo-title">What is Mo's Algorithm?</h3>
              <p className="sqx-about-algo-text">
                Mo's Algorithm is an elegant offline technique for answering range queries
                on arrays. Instead of recomputing answers from scratch for each query, it
                intelligently sorts queries by blocks and incrementally adjusts a sliding
                window — adding and removing elements one at a time.
              </p>
              <p className="sqx-about-algo-text">
                By sorting queries based on block decomposition (blocks of size √N), the
                algorithm minimizes total pointer movement. The left pointer moves at most
                O(N√N) times across all queries, and the right pointer moves at most O(N√N)
                times, yielding an overall complexity of:
              </p>
              <div className="sqx-about-complexity">
                <span className="sqx-about-complexity-label">Time Complexity</span>
                <span className="sqx-about-complexity-value">O((N + Q) √N)</span>
              </div>
              <p className="sqx-about-algo-text" style={{ marginTop: '0.75rem' }}>
                This makes it ideal for offline analysis where all queries are known in
                advance — exactly the scenario in stock market batch analysis.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .sqx-about::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          max-width: 400px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
        }
        .sqx-about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }
        @media (min-width: 1024px) {
          .sqx-about-grid {
            grid-template-columns: 1.1fr 0.9fr;
            gap: 3rem;
            align-items: start;
          }
        }
        .sqx-about-caps {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 2rem;
        }
        .sqx-about-cap {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          padding: 0.875rem 1rem;
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          transition: all 0.25s ease;
        }
        .sqx-about-cap:hover {
          background: var(--bg-glass-hover);
          border-color: var(--border-hover);
        }
        .sqx-about-cap-icon {
          font-size: 1.125rem;
          color: var(--accent-light);
          padding: 0.375rem;
          background: var(--accent-subtle);
          border-radius: var(--radius-sm);
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sqx-about-cap-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }
        .sqx-about-cap-desc {
          font-size: 0.9375rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .sqx-about-algo-card { padding: 2rem; }
        .sqx-about-algo-card:hover { transform: none; }
        .sqx-about-algo-badge { margin-bottom: 1.25rem; }
        .sqx-about-algo-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          margin-bottom: 0.75rem;
        }
        .sqx-about-algo-text {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 0.75rem;
        }
        .sqx-about-complexity {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.375rem;
          padding: 1rem;
          background: var(--accent-subtle);
          border: 1px solid var(--accent-border);
          border-radius: var(--radius-lg);
          margin: 1rem 0;
        }
        .sqx-about-complexity-label {
          font-size: 0.625rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text-muted);
        }
        .sqx-about-complexity-value {
          font-size: 1.5rem;
          font-weight: 800;
          font-family: var(--font-mono);
          color: var(--accent-light);
        }
        @media (max-width: 640px) {
          .sqx-about-algo-card { padding: 1.25rem; }
        }
      `}</style>
    </section>
  );
}
