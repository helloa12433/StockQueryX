import React from 'react';
import { motion } from 'framer-motion';
import ThreeBackground from './ThreeBackground';
import { HiOutlineArrowRight } from 'react-icons/hi';

const stats = [
  { label: 'Complexity', value: 'O((N+Q)√N)' },
  { label: 'Query Types', value: '6' },
  { label: 'Algorithm', value: "Mo's" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.1,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function HeroSection() {
  return (
    <section id="hero" className="sqx-hero">
      <ThreeBackground />

      <div className="sqx-hero-content">
        <motion.div
          className="sqx-hero-badge"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="sqx-hero-badge-dot" />
          High-Performance Range Query Engine
        </motion.div>

        <motion.h1
          className="sqx-hero-title"
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          Stock<span className="sqx-hero-title-accent">QueryX</span>
        </motion.h1>

        <motion.p
          className="sqx-hero-subtitle"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          High-Performance Stock Market Range Query Analyzer powered by
          Mo's Algorithm for blazing-fast offline range computations.
        </motion.p>

        <motion.div
          className="sqx-hero-actions"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <a href="#analyzer" className="sqx-btn sqx-btn-primary sqx-btn-lg sqx-hero-cta">
            <span>Start Analyzing</span>
            <HiOutlineArrowRight />
          </a>
          <a href="#about" className="sqx-btn sqx-btn-ghost sqx-btn-lg">
            Learn More
          </a>
        </motion.div>

        <motion.div
          className="sqx-hero-stats"
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="sqx-hero-stat">
              <span className="sqx-hero-stat-value">{stat.value}</span>
              <span className="sqx-hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .sqx-hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 12rem 1.25rem 8rem;
        }
        .sqx-hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          max-width: 800px;
        }
        .sqx-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.875rem;
          background: var(--accent-subtle);
          border: 1px solid var(--accent-border);
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent-light);
          margin-bottom: 1.5rem;
          letter-spacing: 0.02em;
        }
        .sqx-hero-badge-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--accent);
          animation: sqx-pulse 2s ease-in-out infinite;
        }
        @keyframes sqx-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .sqx-hero-title {
          font-size: clamp(3rem, 8vw, 5.5rem);
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.04em;
          line-height: 1.05;
          margin-bottom: 1.5rem;
        }
        .sqx-hero-title-accent {
          color: var(--accent-light);
        }
        .sqx-hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.65;
          max-width: 700px;
          margin: 0 auto 2.5rem;
        }
        .sqx-hero-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }
        .sqx-hero-cta { text-decoration: none; }
        .sqx-hero-stats {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .sqx-hero-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          padding: 1rem 1.75rem;
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          min-width: 120px;
          transition: all 0.25s ease;
        }
        .sqx-hero-stat:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-sm);
        }
        .sqx-hero-stat-value {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          font-family: var(--font-mono);
        }
        .sqx-hero-stat-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        @media (max-width: 640px) {
          .sqx-hero { padding: 4.5rem 1rem 2.5rem; }
          .sqx-hero-stats { gap: 0.625rem; }
          .sqx-hero-stat { padding: 0.625rem 0.875rem; min-width: 80px; }
          .sqx-hero-actions { flex-direction: column; }
          .sqx-hero-actions .sqx-btn { width: 100%; }
        }
      `}</style>
    </section>
  );
}
