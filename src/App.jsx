import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import QueryAnalyzer from './components/QueryAnalyzer';
import PerformanceSection from './components/PerformanceSection';
import AlgorithmAnimation from './components/AlgorithmAnimation';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="sqx-app">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <QueryAnalyzer />
        <PerformanceSection />
        <AlgorithmAnimation />
      </main>
      <Footer />

      <style>{`
        .sqx-app {
          min-height: 100vh;
          background: var(--bg-primary);
          position: relative;
          overflow-x: hidden;
        }

        .sqx-app::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--gradient-mesh);
          pointer-events: none;
          z-index: 0;
        }

        .sqx-app > * {
          position: relative;
          z-index: 1;
        }
      `}</style>
    </div>
  );
}
