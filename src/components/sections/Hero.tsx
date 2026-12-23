import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import type { ThemeMode } from '../../types/portfolio';
import { profileData } from '../../data/profile';
import { HeroArchitectureScene } from '../three/HeroArchitectureScene';
import { Magnetic } from '../ui/Magnetic';
import { scrollToTarget } from '../../lib/lenis';
import { EASE_EDITORIAL } from '../../lib/motion';

interface HeroProps {
  theme: ThemeMode;
}

export function Hero({ theme }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-hairline pb-7 pt-24 md:pb-9 md:pt-28"
    >
      {/* Subtle architectural radial lighting backdrop — works identically even without WebGL/motion */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 52% 48% at 74% 46%, var(--accent-soft) 0%, transparent 66%), radial-gradient(ellipse 40% 38% at 18% 82%, var(--violet-soft) 0%, transparent 62%), linear-gradient(to right, var(--diag-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--diag-grid) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 72px 72px, 72px 72px',
        }}
        aria-hidden="true"
      />

      {/* Main asymmetric centerpiece */}
      <div className="layout-shell relative z-10 my-auto grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-6">
        {/* Left: Powerful typographic Java Developer identity */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_EDITORIAL }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-[var(--bg-glass)] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-pulse-signal absolute inline-flex h-full w-full rounded-full bg-cyan" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            <span className="meta-label text-[10px] text-ink-secondary">
              {profileData.roleTitle}
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '104%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.82, delay: 0.12, ease: EASE_EDITORIAL }}
              className="display-hero text-ink"
            >
              {profileData.firstName}
            </motion.h1>
          </div>
          <div className="overflow-hidden pb-[0.06em]">
            <motion.span
              initial={{ y: '104%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.86, delay: 0.2, ease: EASE_EDITORIAL }}
              className="royal-gradient-text display-hero block"
            >
              {profileData.lastName}
            </motion.span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.32, ease: EASE_EDITORIAL }}
            className="mt-6 max-w-xl text-[0.98rem] leading-[1.68] text-ink-secondary md:text-lg"
          >
            {profileData.headlineThesis}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.42, ease: EASE_EDITORIAL }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Magnetic cursorLabel="PROJECTS">
              <button
                type="button"
                onClick={() => scrollToTarget('#work')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-[var(--accent-ink)] shadow-[0_12px_32px_-12px_var(--accent-cobalt)] transition-all hover:bg-[var(--accent-cobalt-hover)]"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href={profileData.resumeUrl}
                download="Ashutosh_Shehra_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-6 py-3.5 text-sm font-medium text-ink backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4 text-accent" />
                <span>Download Resume</span>
              </a>
            </Magnetic>
          </motion.div>

          {/* Verified Core Java Stack Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.56 }}
            className="mt-9 flex flex-wrap items-center gap-2"
          >
            {['Java 21', 'Spring Boot', 'Spring Cloud', 'Eureka', 'OpenFeign', 'MySQL'].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-hairline bg-surface/70 px-2.5 py-1 font-mono-tech text-[10.5px] text-ink-secondary backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right: Custom 3D Microservice Architecture Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.25, ease: EASE_EDITORIAL }}
          className="relative mx-auto flex h-[300px] w-full max-w-[440px] flex-col items-center justify-center sm:h-[360px] lg:col-span-5 lg:h-[470px] lg:max-w-none"
        >
          <HeroArchitectureScene theme={theme} />
          <div className="pointer-events-none absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-hairline bg-[var(--bg-glass)] px-3.5 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            <span className="meta-label text-[9.5px] text-ink-muted">
              Registry Core · 7 Service Nodes
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom single-row factual strip */}
      <div className="layout-shell relative z-10 flex items-center justify-between gap-4 border-t border-hairline pt-4">
        <div className="flex items-center gap-4 text-xs text-ink-secondary">
          <span className="font-medium text-ink">{profileData.locationLabel}</span>
          <span className="text-ink-muted" aria-hidden="true">/</span>
          <span className="sm:hidden">B.Tech CS ’27</span>
          <span className="hidden sm:inline">Swami Vivekanand College of Engineering · B.Tech CS (2023–2027)</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToTarget('#systems')}
          aria-label="Scroll to overview"
          className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          <span className="hidden sm:inline">Scroll</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline transition-colors group-hover:border-accent">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
        </button>
      </div>
    </section>
  );
}
