import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';
import { EditorialPortrait } from '../ui/EditorialPortrait';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion';

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-hairline bg-canvas py-24 md:py-32">
      <div className="layout-shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <EditorialPortrait />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <span className="meta-label text-accent">03 — About</span>

          <motion.h2
            initial={{ opacity: 0.94, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="display-section mt-3 text-ink"
          >
            Java backend focus with{' '}
            <span className="font-editorial font-normal italic text-cyan">structured</span>{' '}
            architecture.
          </motion.h2>

          <div className="mt-7 space-y-4">
            {profileData.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="max-w-2xl text-[0.98rem] leading-[1.74] text-ink-secondary">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {profileData.metadata.map((item) => {
              const card = (
                <div className="group flex h-full flex-col justify-between rounded-xl border border-hairline bg-surface p-5 transition-colors hover:border-accent">
                  <span className="meta-label text-[10px] text-ink-muted">{item.label}</span>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-ink transition-colors group-hover:text-accent">
                      {item.value}
                    </span>
                    {item.href && (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    )}
                  </div>
                </div>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  {card}
                </a>
              ) : (
                <div key={item.label}>{card}</div>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-ink-muted">
            Email, GitHub profile URL, and LinkedIn profile URL are intentionally marked unavailable
            until provided directly.
          </p>
        </div>
      </div>
    </section>
  );
}
