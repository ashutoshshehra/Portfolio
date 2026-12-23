import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import { profileData } from '../../data/profile';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion';
import { cn } from '../../lib/utils';

const ACCENT_MAP = {
  cobalt: {
    dot: 'bg-accent',
    borderHover: 'hover:border-accent/60',
    tagText: 'text-accent',
    pillBg: 'bg-[var(--accent-soft)] border-accent/25',
  },
  violet: {
    dot: 'bg-violet',
    borderHover: 'hover:border-violet/60',
    tagText: 'text-violet',
    pillBg: 'bg-[var(--violet-soft)] border-violet/25',
  },
  cyan: {
    dot: 'bg-cyan',
    borderHover: 'hover:border-cyan/60',
    tagText: 'text-cyan',
    pillBg: 'bg-[var(--cyan-soft)] border-cyan/25',
  },
};

export function Capabilities() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visible =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedId);

  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-b border-hairline bg-band py-24 md:py-32"
    >
      <div className="layout-shell">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="meta-label text-accent">02 — Technical Capabilities</span>
            <h2 className="display-section mt-3 text-ink">
              Engineering{' '}
              <span className="font-editorial font-normal italic text-violet">Toolkit</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary lg:col-span-5 lg:max-w-md lg:justify-self-end">
            Verified skills across Java, backend systems, databases, microservices, and web
            dashboards—no invented proficiency ratings or percentage bars.
          </p>
        </div>

        {/* Clean interactive filter pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
              selectedId === 'all'
                ? 'border-accent bg-accent text-[var(--accent-ink)]'
                : 'border-hairline bg-surface text-ink-secondary hover:border-accent hover:text-ink'
            )}
          >
            All (8)
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedId(cat.id === selectedId ? 'all' : cat.id)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                selectedId === cat.id
                  ? 'border-accent bg-accent text-[var(--accent-ink)]'
                  : 'border-hairline bg-surface text-ink-secondary hover:border-accent hover:text-ink'
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* 8-Category Architectural Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((cat, idx) => {
            const styles = ACCENT_MAP[cat.accent];
            return (
              <motion.article
                key={cat.id}
                layout
                initial={{ opacity: 0.94, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.03, ease: EASE_EDITORIAL }}
                className={cn(
                  'flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 transition-all duration-300',
                  styles.borderHover,
                  visible.length === 1 && 'sm:col-span-2 lg:col-span-4'
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={cn('meta-label text-[10px]', styles.tagText)}>
                      {cat.index}
                    </span>
                    <span className={cn('h-2 w-2 rounded-full', styles.dot)} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-ink">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">{cat.subtitle}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className={cn(
                          'rounded-md border px-2.5 py-1 font-mono-tech text-[10.5px] text-ink',
                          styles.pillBg
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {cat.note && (
                  <p className="mt-5 border-t border-hairline pt-3 text-[11px] text-ink-muted">
                    {cat.note}
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Soft Skills Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface px-6 py-5">
          <span className="meta-label text-ink-muted">Core Strengths</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {profileData.softSkills.map((s) => (
              <span key={s} className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
