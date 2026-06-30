import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  HiOutlineHashtag, HiOutlineTrendingUp, HiOutlineChartBar,
  HiOutlineSwitchHorizontal, HiOutlineArrowUp, HiOutlineSparkles,
} from 'react-icons/hi';

const features = [
  { icon: <HiOutlineHashtag />, title: 'Distinct Prices', description: 'Count the number of unique stock prices within any specified range of trading days.' },
  { icon: <HiOutlineChartBar />, title: 'Max-Frequency Price', description: 'Identify the most frequently occurring price and its count within a given window.' },
  { icon: <HiOutlineSwitchHorizontal />, title: 'Volatility Count', description: 'Measure price direction reversals to quantify market volatility in any range.' },
  { icon: <HiOutlineSparkles />, title: 'U-D-U-D Pattern', description: 'Detect alternating up-down-up-down sequences indicating oscillating markets.' },
  { icon: <HiOutlineTrendingUp />, title: 'Trend Detection', description: 'Classify market behavior as uptrend, downtrend, or flat based on price movements.' },
  { icon: <HiOutlineArrowUp />, title: 'Peak Count', description: 'Count local maxima — prices higher than both neighbors — to identify resistance points.' },
];

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function FeaturesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="features" className="sqx-section sqx-features" ref={ref}>
      <div className="sqx-container">
        <motion.div className="sqx-features-header"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
          <span className="sqx-section-label">Features</span>
          <h2 className="sqx-section-title">Powerful <span className="sqx-accent-text">Query Types</span></h2>
          <p className="sqx-section-subtitle">Six specialized analysis operations, all powered by Mo's Algorithm for maximum efficiency.</p>
        </motion.div>

        <motion.div className="sqx-features-grid" variants={containerVariants}
          initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          {features.map((feature, index) => (
            <motion.div key={index} className="sqx-feature-card" variants={cardVariants}>
              <div className="sqx-feature-icon">{feature.icon}</div>
              <h3 className="sqx-feature-title">{feature.title}</h3>
              <p className="sqx-feature-desc">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .sqx-features-header { text-align: center; margin-bottom: 3rem; }
        .sqx-features-header .sqx-section-subtitle { margin: 0 auto; }
        .sqx-features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }
        @media (max-width: 1024px) { .sqx-features-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .sqx-features-grid { grid-template-columns: 1fr; } }
        .sqx-feature-card {
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          padding: 1.5rem;
          transition: all 0.3s ease;
          cursor: default;
        }
        .sqx-feature-card:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-md);
          transform: translateY(-3px);
        }
        .sqx-feature-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.125rem;
          color: var(--accent-light);
          background: var(--accent-subtle);
          margin-bottom: 1rem;
        }
        .sqx-feature-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }
        .sqx-feature-desc {
          font-size: 0.9375rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
