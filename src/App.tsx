import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { initLenis } from './lib/lenis';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/chrome/Header';
import { Preloader } from './components/chrome/Preloader';
import { CustomCursor } from './components/chrome/CustomCursor';
import { Footer } from './components/sections/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

export function App() {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const cleanup = initLenis();
    return cleanup;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        {/* Subtle editorial grain texture */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Fast, skippable opening preloader */}
        <Preloader />

        {/* Desktop magnetic reticle cursor */}
        <CustomCursor />

        {/* Persistent navigation chrome */}
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <Routes>
          <Route path="/" element={<HomePage theme={theme} />} />
          <Route path="/work/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<HomePage theme={theme} />} />
        </Routes>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
