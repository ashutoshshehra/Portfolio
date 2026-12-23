import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Download, Phone } from 'lucide-react';
import { profileData } from '../../data/profile';
import { Magnetic } from '../ui/Magnetic';
import { scrollToTarget } from '../../lib/lenis';
import { formatISTClock } from '../../lib/utils';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion';

export function Footer() {
  const [clock, setClock] = useState(() => formatISTClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatISTClock(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pendingSlots = profileData.socials.filter((s) => s.status === 'pending');

  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden bg-canvas pt-24 md:pt-32">
      <div className="layout-shell">
        <div className="flex items-center justify-between gap-4">
          <span className="meta-label text-accent">05 — Contact</span>
          <span className="meta-label text-ink-muted">Indore · IST {clock}</span>
        </div>

        <motion.div
          initial={{ opacity: 0.94, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
          className="mt-8 pb-14 md:pb-20"
        >
          <h2 className="font-display max-w-4xl text-[clamp(2.35rem,5.6vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ink">
            Let’s build reliable{' '}
            <span className="royal-gradient-text">Java systems.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-secondary md:text-base">
            Available to discuss software engineering roles, Java backend projects, and internships.
            Reach out directly by phone or download the PDF resume.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Magnetic cursorLabel="CALL">
              <a
                href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-[var(--accent-ink)] shadow-[0_12px_32px_-12px_var(--accent-cobalt)] transition-colors hover:bg-[var(--accent-cobalt-hover)]"
              >
                <Phone className="h-4 w-4" />
                <span>{profileData.phone}</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={profileData.resumeUrl}
                download="Ashutosh_Shehra_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-surface px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4 text-accent" />
                <span>Download Resume PDF</span>
              </a>
            </Magnetic>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-hairline pt-6">
            <span className="meta-label text-[10px] text-ink-muted">Unavailable until provided:</span>
            {pendingSlots.map((slot) => (
              <span
                key={slot.id}
                className="rounded-full border border-hairline bg-band px-3 py-1 font-mono-tech text-[10px] text-ink-muted"
              >
                {slot.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Monumental Closing Signature */}
        <div className="overflow-hidden border-t border-hairline pb-4 pt-10 md:pt-14">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-display text-[clamp(1.75rem,7vw,6.6rem)] font-bold leading-[0.94] tracking-[-0.045em] text-ink/90"
          >
            Ashutosh <span className="royal-gradient-text">Shehra</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline py-6">
          <span className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {profileData.fullName} · Java Developer · {profileData.locationLabel}
          </span>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
