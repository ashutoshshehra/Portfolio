import { motion } from 'framer-motion';
import { GraduationCap, Terminal } from 'lucide-react';
import { timelineData } from '../../data/timeline';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion';

export function Timeline() {
  const education = timelineData.find((t) => t.kind === 'education')!;
  const trainings = timelineData.filter((t) => t.kind === 'training');

  return (
    <section
      id="timeline"
      className="scroll-mt-24 border-b border-hairline bg-band py-24 md:py-32"
    >
      <div className="layout-shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="meta-label text-accent">04 — Education &amp; Training</span>
            <h2 className="display-section mt-3 text-ink">Academic Foundation</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Computer Science degree at Swami Vivekanand College of Engineering paired with focused
              Java and Data Structures training at Softwaves Technologies.
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-8">
          {/* Primary Featured Education Card */}
          <motion.article
            initial={{ opacity: 0.94, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, ease: EASE_EDITORIAL }}
            className="rounded-2xl border border-hairline bg-surface p-7 shadow-[var(--shadow-card)] md:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-accent">
                <GraduationCap className="h-4 w-4" />
                <span className="meta-label">Education</span>
              </span>
              <span className="rounded-full border border-accent/30 bg-[var(--accent-soft)] px-3 py-1 font-mono-tech text-[11px] text-ink">
                {education.periodLabel}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-3xl">
              {education.title}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-ink-secondary">
              {education.organization}
            </p>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-6">
              <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
                {education.detail}
              </p>
              <div className="text-left sm:text-right">
                <span className="meta-label block text-[10px] text-ink-muted">Through 3rd Year</span>
                <span className="royal-gradient-text font-display text-3xl font-bold tracking-[-0.04em]">
                  {education.badge}
                </span>
              </div>
            </div>
          </motion.article>

          {/* Paired Training Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {trainings.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0.94, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-violet/50 md:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-violet">
                      <Terminal className="h-3.5 w-3.5" />
                      <span className="meta-label text-[10px]">Training</span>
                    </span>
                    <span className="font-mono-tech text-[10px] text-ink-muted">
                      {item.periodLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-accent">{item.organization}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">{item.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
