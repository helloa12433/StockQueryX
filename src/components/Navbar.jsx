import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Analyzer', href: '#analyzer' },
  { label: 'Performance', href: '#performance' },
];

const themes = ['dark', 'light'];
const themeIcons = { dark: <HiOutlineMoon />, light: <HiOutlineSun /> };
const themeLabels = { dark: 'Dark', light: 'Light' };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sqx-theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sqx-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cycleTheme = () => {
    const idx = themes.indexOf(theme);
    setTheme(themes[(idx + 1) % themes.length]);
  };

  return (
    <motion.nav
      className={`sqx-navbar ${scrolled ? 'sqx-navbar--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="sqx-navbar-inner">
        <a href="#" className="sqx-navbar-logo">
          <span className="sqx-navbar-logo-text">StockQueryX</span>
        </a>

        <div className="sqx-navbar-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="sqx-navbar-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="sqx-navbar-right">
          <button
            className="sqx-theme-toggle"
            onClick={cycleTheme}
            aria-label={`Switch theme (current: ${themeLabels[theme]})`}
            title={`Theme: ${themeLabels[theme]}`}
          >
            {themeIcons[theme]}
            <span className="sqx-theme-label">{themeLabels[theme]}</span>
          </button>

          <a href="#analyzer" className="sqx-btn sqx-btn-primary sqx-navbar-cta">
            Launch Analyzer
          </a>
        </div>

        <button
          className="sqx-navbar-burger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`sqx-burger-line ${mobileOpen ? 'open' : ''}`} />
          <span className={`sqx-burger-line ${mobileOpen ? 'open' : ''}`} />
          <span className={`sqx-burger-line ${mobileOpen ? 'open' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="sqx-navbar-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="sqx-navbar-mobile-link"
                onClick={() => setMobileOpen(false)}>{link.label}</a>
            ))}
            <button className="sqx-theme-toggle sqx-theme-toggle-mobile" onClick={cycleTheme}>
              {themeIcons[theme]} <span>Theme: {themeLabels[theme]}</span>
            </button>
            <a href="#analyzer" className="sqx-btn sqx-btn-primary sqx-btn-full"
              onClick={() => setMobileOpen(false)}>Launch Analyzer</a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .sqx-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: var(--z-nav);
          padding: 1.25rem 2rem;
          transition: all 0.3s ease;
        }
        .sqx-navbar--scrolled {
          background: var(--nav-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
        }
        .sqx-navbar-inner {
          max-width: var(--container-max);
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }
        .sqx-navbar-logo {
          text-decoration: none;
          flex-shrink: 0;
        }
        .sqx-navbar-logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .sqx-navbar-links {
          display: flex;
          align-items: center;
          gap: 0.125rem;
        }
        .sqx-navbar-link {
          padding: 0.5rem 1rem;
          font-size: 1.0625rem;
          font-weight: 500;
          color: var(--text-muted);
          text-decoration: none;
          border-radius: var(--radius-sm);
          transition: all 0.2s ease;
        }
        .sqx-navbar-link:hover {
          color: var(--text-primary);
          background: var(--bg-glass);
        }
        .sqx-navbar-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .sqx-navbar-cta {
          padding: 0.625rem 1.5rem;
          font-size: 1.0625rem;
          text-decoration: none;
        }
        .sqx-theme-toggle {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1rem;
          font-size: 1.0625rem;
          font-weight: 500;
          color: var(--text-muted);
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .sqx-theme-toggle:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
        }
        .sqx-theme-label {
          font-size: 0.9375rem;
        }
        .sqx-navbar-burger {
          display: none;
          flex-direction: column;
          gap: 4px;
          padding: 0.5rem;
          background: none;
          border: none;
          cursor: pointer;
        }
        .sqx-burger-line {
          display: block;
          width: 18px;
          height: 1.5px;
          background: var(--text-secondary);
          border-radius: 2px;
          transition: all 0.3s ease;
        }
        .sqx-burger-line.open:nth-child(1) { transform: translateY(5.5px) rotate(45deg); }
        .sqx-burger-line.open:nth-child(2) { opacity: 0; }
        .sqx-burger-line.open:nth-child(3) { transform: translateY(-5.5px) rotate(-45deg); }
        .sqx-navbar-mobile {
          overflow: hidden;
          padding: 0.5rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          max-width: var(--container-max);
          margin: 0 auto;
        }
        .sqx-navbar-mobile-link {
          display: block;
          padding: 0.625rem 0.75rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          border-radius: var(--radius-sm);
          transition: all 0.2s ease;
        }
        .sqx-navbar-mobile-link:hover {
          color: var(--text-primary);
          background: var(--bg-glass);
        }
        .sqx-theme-toggle-mobile {
          width: 100%;
          justify-content: center;
          margin: 0.25rem 0;
        }
        @media (max-width: 768px) {
          .sqx-navbar-links, .sqx-navbar-right { display: none; }
          .sqx-navbar-burger { display: flex; }
        }
      `}</style>
    </motion.nav>
  );
}
