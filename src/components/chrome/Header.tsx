import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Download, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { ThemeMode } from '../../types/portfolio';
import { profileData } from '../../data/profile';
import { scrollToTarget } from '../../lib/lenis';
import { cn } from '../../lib/utils';
import { EASE_EDITORIAL, SPRING_INDICATOR } from '../../lib/motion';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', id: 'work', target: '#work', index: '01' },
  { label: 'Capabilities', id: 'capabilities', target: '#capabilities', index: '02' },
  { label: 'About', id: 'about', target: '#about', index: '03' },
  { label: 'Education', id: 'timeline', target: '#timeline', index: '04' },
  { label: 'Contact', id: 'contact', target: '#contact', index: '05' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveId('work');
      return;
    }

    const elements = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveId('');
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    const onTop = () => {
      if (window.scrollY < 260) setActiveId('');
    };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNav = (target: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => scrollToTarget(target), 200);
      return;
    }
    scrollToTarget(target);
  };

  const handleLogo = () => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    scrollToTarget(0);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[var(--bg-glass)] py-3 backdrop-blur-lg lg:bg-transparent lg:backdrop-blur-none'
            : 'py-4'
        )}
      >
        <div className="layout-shell flex items-center justify-between gap-4">
          {/* Left personal portrait logo */}
          <button
            type="button"
            onClick={handleLogo}
            aria-label="Ashutosh Shehra — back to top"
            className="group flex items-center gap-2.5"
          >
            <span className="relative h-9 w-9 overflow-hidden rounded-full border border-hairline bg-surface shadow-[0_0_0_1px_var(--accent-soft)] transition-all group-hover:border-accent">
              <img
                src={profileData.photoUrl}
                alt={profileData.fullName}
                className="h-full w-full object-cover object-[50%_28%]"
              />
            </span>
            <span className="hidden text-sm font-semibold tracking-[-0.02em] text-ink xl:inline">
              {profileData.fullName}
            </span>
          </button>

          {/* Centered Floating Pill Nav (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              'hidden items-center gap-1 rounded-full border border-hairline bg-[var(--bg-glass)] p-1.5 backdrop-blur-xl transition-shadow lg:flex',
              scrolled && 'shadow-[var(--shadow-card)]'
            )}
          >
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => handleNav(link.target)}
                  className={cn(
                    'relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors',
                    active ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_INDICATOR}
                      className="absolute inset-0 rounded-full border border-hairline bg-surface"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right compact utilities */}
          <div className="flex items-center gap-2">
            <a
              href={profileData.resumeUrl}
              download="Ashutosh_Shehra_Resume.pdf"
              aria-label="Download Resume PDF"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-hairline bg-[var(--bg-glass)] px-3.5 text-xs font-medium text-ink-secondary backdrop-blur-xl transition-colors hover:border-accent hover:text-accent sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-accent" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'Porcelain light' : 'Midnight dark'} theme`}
              data-cursor="THEME"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-[var(--bg-glass)] text-ink backdrop-blur-xl transition-colors hover:border-accent"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -40, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 40, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Sun className="h-3.5 w-3.5 text-cyan" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 40, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -40, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Moon className="h-3.5 w-3.5 text-accent" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-[var(--bg-glass)] text-ink backdrop-blur-xl transition-colors hover:border-accent lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Reading progress gradient hairline */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
          initial={false}
        >
          <div
            className="h-full w-full"
            style={{
              background: 'linear-gradient(90deg, var(--accent-cobalt), var(--accent-violet), var(--accent-cyan))',
            }}
          />
        </motion.div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas px-6 pb-8 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col border-t border-hairline">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.target}
                  type="button"
                  onClick={() => handleNav(link.target)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.34, ease: EASE_EDITORIAL }}
                  className="flex items-center justify-between border-b border-hairline py-5 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="meta-label text-accent">{link.index}</span>
                    <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink-muted" />
                </motion.button>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-sm font-semibold text-[var(--accent-ink)]"
              >
                <Phone className="h-4 w-4" />
                <span>Call</span>
              </a>
              <a
                href={profileData.resumeUrl}
                download="Ashutosh_Shehra_Resume.pdf"
                className="flex items-center justify-center gap-2 rounded-full border border-hairline bg-surface py-3.5 text-sm font-medium text-ink"
              >
                <Download className="h-4 w-4 text-accent" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
