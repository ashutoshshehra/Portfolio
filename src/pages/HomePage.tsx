import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { ThemeMode } from '../types/portfolio';
import { scrollToTarget } from '../lib/lenis';
import { Hero } from '../components/sections/Hero';
import { Manifesto } from '../components/sections/Manifesto';
import { WorkShowcase } from '../components/sections/WorkShowcase';
import { Capabilities } from '../components/sections/Capabilities';
import { About } from '../components/sections/About';
import { Timeline } from '../components/sections/Timeline';

interface HomePageProps {
  theme: ThemeMode;
}

export function HomePage({ theme }: HomePageProps) {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => {
      scrollToTarget(hash);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main>
      <Hero theme={theme} />
      <Manifesto />
      <WorkShowcase />
      <Capabilities />
      <About />
      <Timeline />
    </main>
  );
}
