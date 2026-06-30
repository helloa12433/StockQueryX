import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Footer() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <footer className="sqx-footer" ref={ref}>
      <motion.div
        className="sqx-container sqx-footer-inner"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="sqx-footer-brand">
          <span className="sqx-footer-logo">◇ StockQueryX</span>
          <p className="sqx-footer-tagline">
            Built with Mo's Algorithm — high-performance offline range query processing.
          </p>
        </div>
        <div className="sqx-footer-links">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#analyzer">Analyzer</a>
          <a href="#performance">Performance</a>
          <a href="#algorithm">Visualization</a>
        </div>
        <div className="sqx-footer-divider" />
        <p className="sqx-footer-copy">
          © {new Date().getFullYear()} StockQueryX. Designed for portfolio demonstration.
        </p>
      </motion.div>

      <style>{`
        .sqx-footer {
          padding: 4rem 0 2rem;
          border-top: 1px solid var(--border);
          background: var(--bg-secondary);
        }
        .sqx-footer-inner { text-align: center; }
        .sqx-footer-logo {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .sqx-footer-tagline {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-top: 0.5rem;
          margin-bottom: 2rem;
        }
        .sqx-footer-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }
        .sqx-footer-links a {
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .sqx-footer-links a:hover { color: var(--text-primary); }
        .sqx-footer-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin-bottom: 1.5rem;
        }
        .sqx-footer-copy {
          font-size: 0.75rem;
          color: var(--text-dim);
        }
      `}</style>
    </footer>
  );
}
