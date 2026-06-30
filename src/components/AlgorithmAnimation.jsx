import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiOutlinePlay, HiOutlinePause, HiOutlineRefresh } from 'react-icons/hi';

const ARRAY = [120, 121, 119, 125, 130, 130, 129, 140];
const QUERIES = [
  { l: 0, r: 3 },
  { l: 2, r: 5 },
  { l: 1, r: 6 },
  { l: 0, r: 7 },
];

function sortQueriesMo(queries, blockSize) {
  return [...queries].map((q, i) => ({ ...q, idx: i })).sort((a, b) => {
    const ba = Math.floor(a.l / blockSize);
    const bb = Math.floor(b.l / blockSize);
    if (ba !== bb) return ba - bb;
    return ba % 2 === 0 ? a.r - b.r : b.r - a.r;
  });
}

function generateNaiveSteps(queries) {
  const steps = [];
  queries.forEach((q, qi) => {
    for (let i = q.l; i <= q.r; i++) {
      steps.push({ l: q.l, r: q.r, current: i, query: qi, type: 'scan' });
    }
    steps.push({ l: q.l, r: q.r, current: -1, query: qi, type: 'done' });
  });
  return steps;
}

function generateMoSteps(queries) {
  const blockSize = Math.max(1, Math.floor(Math.sqrt(ARRAY.length)));
  const sorted = sortQueriesMo(queries, blockSize);
  const steps = [];
  let curL = 0, curR = -1;
  sorted.forEach((q) => {
    while (curR < q.r) { curR++; steps.push({ l: curL, r: curR, action: 'expand-r', query: q.idx, type: 'move' }); }
    while (curL > q.l) { curL--; steps.push({ l: curL, r: curR, action: 'expand-l', query: q.idx, type: 'move' }); }
    while (curL < q.l) { steps.push({ l: curL, r: curR, action: 'shrink-l', query: q.idx, type: 'move' }); curL++; }
    while (curR > q.r) { steps.push({ l: curL, r: curR, action: 'shrink-r', query: q.idx, type: 'move' }); curR--; }
    steps.push({ l: curL, r: curR, query: q.idx, type: 'done' });
  });
  return steps;
}

function ArrayViz({ array, l, r, current, label, stepCount, totalSteps }) {
  return (
    <div className="sqx-algo-viz">
      <div className="sqx-algo-viz-header">
        <span className="sqx-algo-viz-label">{label}</span>
        <span className="sqx-algo-viz-counter">{stepCount} / {totalSteps} steps</span>
      </div>
      <div className="sqx-algo-viz-array">
        {array.map((val, i) => {
          const inRange = i >= l && i <= r && l >= 0;
          const isCurrent = i === current;
          const isLeft = i === l;
          const isRight = i === r;
          let cls = 'sqx-algo-cell';
          if (inRange) cls += ' in-range';
          if (isCurrent) cls += ' current';
          if (isLeft) cls += ' pointer-l';
          if (isRight) cls += ' pointer-r';
          return (
            <div key={i} className={cls}>
              <span className="sqx-algo-cell-idx">{i}</span>
              <span className="sqx-algo-cell-val">{val}</span>
              {isLeft && <span className="sqx-algo-pointer">L</span>}
              {isRight && <span className="sqx-algo-pointer sqx-algo-pointer-r">R</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AlgorithmAnimation() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(400);
  const [naiveStep, setNaiveStep] = useState(0);
  const [moStep, setMoStep] = useState(0);
  const intervalRef = useRef(null);

  const naiveSteps = useRef(generateNaiveSteps(QUERIES)).current;
  const moSteps = useRef(generateMoSteps(QUERIES)).current;

  const maxStep = Math.max(naiveSteps.length, moSteps.length);

  const reset = useCallback(() => {
    setPlaying(false);
    setNaiveStep(0);
    setMoStep(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const togglePlay = useCallback(() => {
    setPlaying(p => !p);
  }, []);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (playing) {
      intervalRef.current = setInterval(() => {
        setNaiveStep(p => {
          if (p >= naiveSteps.length - 1) return p;
          return p + 1;
        });
        setMoStep(p => {
          if (p >= moSteps.length - 1) return p;
          return p + 1;
        });
      }, speed);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [playing, speed, naiveSteps.length, moSteps.length]);

  useEffect(() => {
    if (naiveStep >= naiveSteps.length - 1 && moStep >= moSteps.length - 1) {
      setPlaying(false);
    }
  }, [naiveStep, moStep, naiveSteps.length, moSteps.length]);

  const ns = naiveSteps[naiveStep] || { l: -1, r: -1, current: -1 };
  const ms = moSteps[moStep] || { l: -1, r: -1 };

  return (
    <section id="algorithm" className="sqx-section sqx-algo" ref={ref}>
      <div className="sqx-container">
        <motion.div className="sqx-algo-header" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <span className="sqx-section-label">Interactive</span>
          <h2 className="sqx-section-title">Algorithm <span className="sqx-accent-text">Visualization</span></h2>
          <p className="sqx-section-subtitle">Watch how Mo's Algorithm minimizes pointer movement compared to the naive approach.</p>
        </motion.div>

        <motion.div className="sqx-algo-content" initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }}>
          {/* Controls */}
          <div className="sqx-algo-controls">
            <button className="sqx-btn sqx-btn-primary" onClick={togglePlay} style={{ minWidth: 120 }}>
              {playing ? <><HiOutlinePause /> Pause</> : <><HiOutlinePlay /> Play</>}
            </button>
            <button className="sqx-btn sqx-btn-ghost" onClick={reset}><HiOutlineRefresh /> Reset</button>
            <div className="sqx-algo-speed">
              <label className="sqx-input-label" style={{ marginBottom: 0 }}>Speed</label>
              <input type="range" min="100" max="800" step="50" value={800 - speed + 100}
                onChange={(e) => setSpeed(800 - Number(e.target.value) + 100)} className="sqx-algo-slider" />
            </div>
          </div>

          {/* Queries display */}
          <div className="sqx-algo-queries">
            <span className="sqx-input-label">Queries</span>
            <div className="sqx-algo-query-pills">
              {QUERIES.map((q, i) => (
                <span key={i} className={`sqx-algo-pill ${ns.query === i || ms.query === i ? 'active' : ''}`}>
                  Q{i + 1}: [{q.l}, {q.r}]
                </span>
              ))}
            </div>
          </div>

          {/* Side-by-side */}
          <div className="sqx-algo-side">
            <div className="sqx-glass-card">
              <ArrayViz array={ARRAY} l={ns.l} r={ns.r} current={ns.current} label="Naive O(N×Q)" stepCount={naiveStep + 1} totalSteps={naiveSteps.length} />
            </div>
            <div className="sqx-glass-card">
              <ArrayViz array={ARRAY} l={ms.l} r={ms.r} current={-1} label="Mo's O((N+Q)√N)" stepCount={moStep + 1} totalSteps={moSteps.length} />
            </div>
          </div>

          {/* Explanation */}
          <div className="sqx-algo-explanation">
            <div className="sqx-algo-exp-card">
              <h4>Naive Approach</h4>
              <p>For each query, scans the entire range from L to R, processing every element independently. Previous computations are discarded entirely.</p>
              <div className="sqx-algo-exp-metric"><span className="sqx-algo-exp-val" style={{ color: 'var(--accent-danger)' }}>{naiveSteps.length}</span><span>total operations</span></div>
            </div>
            <div className="sqx-algo-exp-card">
              <h4>Mo's Algorithm</h4>
              <p>Sorts queries by blocks, then incrementally moves L and R pointers. Each element is added or removed at most O(√N) times across all queries.</p>
              <div className="sqx-algo-exp-metric"><span className="sqx-algo-exp-val" style={{ color: 'var(--accent-secondary)' }}>{moSteps.length}</span><span>total operations</span></div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .sqx-algo-header { text-align: center; margin-bottom: 3rem; }
        .sqx-algo-header .sqx-section-subtitle { margin: 0 auto; }
        .sqx-algo-controls { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .sqx-algo-speed { display: flex; align-items: center; gap: 0.75rem; margin-left: auto; }
        .sqx-algo-slider { width: 120px; accent-color: var(--accent); }
        .sqx-algo-queries { margin-bottom: 1.5rem; }
        .sqx-algo-query-pills { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.5rem; }
        .sqx-algo-pill { font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600; padding: 0.375rem 0.75rem; background: var(--bg-glass); border: 1px solid var(--border); border-radius: 999px; color: var(--text-secondary); transition: all 0.3s ease; }
        .sqx-algo-pill.active { background: var(--accent-subtle); border-color: var(--accent-border); color: var(--accent-light); }
        .sqx-algo-side { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 2rem; }
        @media (max-width: 768px) { .sqx-algo-side { grid-template-columns: 1fr; } }
        .sqx-algo-viz-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
        .sqx-algo-viz-label { font-size: 0.875rem; font-weight: 700; color: var(--text-primary); }
        .sqx-algo-viz-counter { font-size: 0.6875rem; font-weight: 600; font-family: var(--font-mono); color: var(--text-muted); }
        .sqx-algo-viz-array { display: flex; gap: 0.375rem; flex-wrap: wrap; }
        .sqx-algo-cell { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.125rem; padding: 0.5rem 0.625rem; background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-sm); min-width: 48px; transition: all 0.3s ease; }
        .sqx-algo-cell.in-range { background: var(--accent-subtle); border-color: var(--accent-border); }
        .sqx-algo-cell.current { background: var(--accent-danger-subtle); border-color: rgba(220,38,38,0.3); }
        .sqx-algo-cell-idx { font-size: 0.5625rem; font-weight: 600; color: var(--text-dim); font-family: var(--font-mono); }
        .sqx-algo-cell-val { font-size: 0.8125rem; font-weight: 700; color: var(--text-primary); font-family: var(--font-mono); }
        .sqx-algo-pointer { position: absolute; bottom: -18px; font-size: 0.5625rem; font-weight: 800; color: var(--accent-secondary-light); font-family: var(--font-mono); }
        .sqx-algo-pointer-r { color: var(--accent-secondary-light); }
        .sqx-algo-explanation { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        @media (max-width: 768px) { .sqx-algo-explanation { grid-template-columns: 1fr; } }
        .sqx-algo-exp-card { padding: 1.5rem; background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-xl); }
        .sqx-algo-exp-card h4 { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; }
        .sqx-algo-exp-card p { font-size: 0.8125rem; color: var(--text-secondary); line-height: 1.65; margin-bottom: 1rem; }
        .sqx-algo-exp-metric { display: flex; align-items: baseline; gap: 0.5rem; }
        .sqx-algo-exp-val { font-size: 2rem; font-weight: 800; font-family: var(--font-mono); }
        .sqx-algo-exp-metric span:last-child { font-size: 0.8125rem; color: var(--text-muted); }
      `}</style>
    </section>
  );
}
