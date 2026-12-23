import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import { EASE_EDITORIAL } from '../../lib/motion';

const SESSION_KEY = 'as-royal-preloader-seen';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    const duration = 820;
    let raf = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => dismiss(), 120);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Loading Ashutosh Shehra portfolio"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          onClick={dismiss}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-canvas px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between">
            <span className="meta-label text-ink-secondary">Ashutosh Shehra</span>
            <button
              type="button"
              onClick={dismiss}
              className="meta-label text-ink-muted transition-colors hover:text-accent"
            >
              Skip
            </button>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-accent/60 bg-surface shadow-[0_0_40px_-8px_var(--accent-cobalt)] md:h-32 md:w-32">
              <img
                src={profileData.photoUrl}
                alt={profileData.fullName}
                className="h-full w-full object-cover object-[50%_26%]"
              />
            </div>
            <p className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
              {profileData.fullName}
            </p>
            <p className="meta-label mt-1.5 text-[10px] text-ink-muted">
              Java Developer · Software Engineer
            </p>
          </div>

          <div>
            <div className="mb-3 flex items-end justify-between">
              <span className="meta-label text-ink-muted">Initializing</span>
              <span className="font-mono-tech text-2xl font-medium text-ink">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-hairline">
              <div
                className="h-full transition-all duration-75 ease-out"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, var(--accent-cobalt), var(--accent-violet), var(--accent-cyan))',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
