import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiOutlinePlus, HiOutlineX, HiOutlinePlay } from 'react-icons/hi';
import { useMoAlgorithm } from '../hooks/useMoAlgorithm';
import ResultsSection from './ResultsSection';

const queryTypes = [
  { value: 'distinct', label: 'Distinct Prices' },
  { value: 'maxfreq', label: 'Max-Frequency Price' },
  { value: 'volatility', label: 'Volatility Count' },
  { value: 'pattern', label: 'U-D-U-D Pattern Count' },
  { value: 'trend', label: 'Trend Detection' },
  { value: 'peak', label: 'Peak Count' },
];

export default function QueryAnalyzer() {
  const [pricesInput, setPricesInput] = useState('120,121,119,125,130,130,129,140,133,150');
  const [queries, setQueries] = useState([
    { id: 1, l: 1, r: 10, type: 'distinct' },
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const { results, runQueries, parsePrices } = useMoAlgorithm();

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const addQuery = () => {
    const prices = parsePrices(pricesInput);
    setQueries(prev => [
      ...prev,
      {
        id: prev.length ? prev[prev.length - 1].id + 1 : 1,
        l: 1,
        r: prices.length,
        type: 'distinct',
      },
    ]);
  };

  const handleQueryChange = (id, field, value) => {
    setQueries(prev =>
      prev.map(q => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  const deleteQuery = (id) => {
    setQueries(prev => prev.filter(q => q.id !== id));
  };

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      const success = runQueries(pricesInput, queries);
      if (!success) {
        alert('Please check your queries. Ensure L ≤ R and both are within the price data range.');
      }
      setIsRunning(false);
    }, 300);
  };

  return (
    <>
      <section id="analyzer" className="sqx-section sqx-analyzer" ref={ref}>
        <div className="sqx-container">
          <motion.div
            className="sqx-analyzer-header"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="sqx-section-label">🔬 Analyzer</span>
            <h2 className="sqx-section-title">
              Query <span className="sqx-accent-text">Analyzer</span>
            </h2>
            <p className="sqx-section-subtitle">
              Enter your stock price data and configure range queries to analyze.
            </p>
          </motion.div>

          <motion.div
            className="sqx-analyzer-grid"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Price Data Input */}
            <div className="sqx-glass-card sqx-analyzer-data">
              <div className="sqx-analyzer-card-header">
                <h3 className="sqx-analyzer-card-title">Price Data</h3>
                <span className="sqx-badge">
                  {parsePrices(pricesInput).length} prices
                </span>
              </div>
              <label className="sqx-input-label" htmlFor="price-input">
                Enter prices separated by commas
              </label>
              <textarea
                id="price-input"
                className="sqx-textarea"
                rows={4}
                value={pricesInput}
                onChange={(e) => setPricesInput(e.target.value)}
                placeholder="120, 121, 119, 125, 130, 130, 129, 140, 133, 150"
              />
            </div>

            {/* Queries */}
            <div className="sqx-glass-card sqx-analyzer-queries">
              <div className="sqx-analyzer-card-header">
                <h3 className="sqx-analyzer-card-title">Queries</h3>
                <button
                  className="sqx-btn sqx-btn-primary"
                  onClick={addQuery}
                  style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}
                >
                  <HiOutlinePlus /> Add Query
                </button>
              </div>

              <div className="sqx-queries-list">
                {queries.map((q, idx) => (
                  <motion.div
                    key={q.id}
                    className="sqx-query-card"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="sqx-query-header">
                      <span className="sqx-query-number">Query #{idx + 1}</span>
                      <button
                        className="sqx-query-delete"
                        onClick={() => deleteQuery(q.id)}
                        aria-label="Delete query"
                      >
                        <HiOutlineX />
                      </button>
                    </div>

                    <div className="sqx-query-inputs">
                      <div className="sqx-query-input-group">
                        <label className="sqx-input-label">Left (L)</label>
                        <input
                          type="number"
                          className="sqx-input"
                          value={q.l}
                          onChange={(e) => handleQueryChange(q.id, 'l', Number(e.target.value))}
                          min="1"
                        />
                      </div>
                      <div className="sqx-query-input-group">
                        <label className="sqx-input-label">Right (R)</label>
                        <input
                          type="number"
                          className="sqx-input"
                          value={q.r}
                          onChange={(e) => handleQueryChange(q.id, 'r', Number(e.target.value))}
                          min="1"
                        />
                      </div>
                      <div className="sqx-query-input-group sqx-query-input-wide">
                        <label className="sqx-input-label">Query Type</label>
                        <select
                          className="sqx-select"
                          value={q.type}
                          onChange={(e) => handleQueryChange(q.id, 'type', e.target.value)}
                        >
                          {queryTypes.map((qt) => (
                            <option key={qt.value} value={qt.value}>
                              {qt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                className="sqx-btn sqx-btn-success sqx-btn-lg sqx-btn-full sqx-run-btn"
                onClick={handleRun}
                disabled={isRunning}
                whileTap={{ scale: 0.98 }}
              >
                {isRunning ? (
                  <span className="sqx-run-spinner" />
                ) : (
                  <HiOutlinePlay />
                )}
                <span>{isRunning ? 'Processing...' : 'Run Queries'}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        <style>{`
          .sqx-analyzer-header {
            text-align: center;
            margin-bottom: 3rem;
          }

          .sqx-analyzer-header .sqx-section-subtitle {
            margin: 0 auto;
          }

          .sqx-analyzer-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          @media (min-width: 768px) {
            .sqx-analyzer-grid {
              grid-template-columns: 1fr 1.5fr;
              gap: 2rem;
              align-items: start;
            }
          }

          .sqx-analyzer-card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.25rem;
            flex-wrap: wrap;
            gap: 0.75rem;
          }

          .sqx-analyzer-card-title {
            font-size: 1.125rem;
            font-weight: 700;
            color: var(--text-primary);
            letter-spacing: -0.01em;
          }

          .sqx-queries-list {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            margin-bottom: 1.5rem;
          }

          .sqx-query-card {
            background: var(--bg-input);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            padding: 1rem 1.25rem;
            transition: all 0.3s ease;
          }

          .sqx-query-card:hover {
            background: var(--bg-input-focus);
            border-color: var(--border-hover);
          }

          .sqx-query-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.75rem;
          }

          .sqx-query-number {
            font-size: 0.75rem;
            font-weight: 700;
            color: var(--accent-light);
            text-transform: uppercase;
            letter-spacing: 0.08em;
          }

          .sqx-query-delete {
            width: 28px;
            height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--accent-danger-subtle);
            border: 1px solid rgba(220, 38, 38, 0.2);
            border-radius: var(--radius-sm);
            color: var(--accent-danger);
            cursor: pointer;
            transition: all 0.2s ease;
            font-size: 0.875rem;
          }

          .sqx-query-delete:hover {
            background: rgba(220, 38, 38, 0.15);
            border-color: rgba(220, 38, 38, 0.35);
            transform: rotate(90deg);
          }

          .sqx-query-inputs {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
          }

          @media (min-width: 640px) {
            .sqx-query-inputs {
              grid-template-columns: 1fr 1fr 2fr;
            }

            .sqx-query-input-wide {
              grid-column: auto;
            }
          }

          .sqx-query-input-wide {
            grid-column: span 2;
          }

          @media (min-width: 640px) {
            .sqx-query-input-wide {
              grid-column: span 1;
            }
          }

          .sqx-run-btn {
            margin-top: 0.5rem;
          }

          .sqx-run-spinner {
            width: 18px;
            height: 18px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-top-color: white;
            border-radius: 50%;
            animation: sqx-spin 0.6s linear infinite;
          }

          @keyframes sqx-spin {
            to { transform: rotate(360deg); }
          }

          .sqx-run-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }
        `}</style>
      </section>

      {results.length > 0 && (
        <ResultsSection results={results} queries={queries} />
      )}
    </>
  );
}
