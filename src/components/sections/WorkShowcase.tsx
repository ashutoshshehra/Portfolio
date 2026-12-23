import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData } from '../../data/projects';
import type { ProjectItem, ProjectViewMode } from '../../types/portfolio';
import { ProjectEditorialPreview } from '../previews/ProjectEditorialPreview';
import { EASE_EDITORIAL, SPRING_INDICATOR, VIEWPORT_ONCE } from '../../lib/motion';
import { cn } from '../../lib/utils';

export function WorkShowcase() {
  const [viewMode, setViewMode] = useState<ProjectViewMode>('spreads');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const previewX = useSpring(cursorX, { stiffness: 240, damping: 26, mass: 0.5 });
  const previewY = useSpring(cursorY, { stiffness: 240, damping: 26, mass: 0.5 });

  const handleIndexMove = (e: MouseEvent<HTMLDivElement>) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  return (
    <section
      id="work"
      className="relative scroll-mt-24 border-b border-hairline bg-canvas py-24 md:py-32"
    >
      <div className="layout-shell">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <span className="meta-label text-accent">01 — Featured Architecture</span>
            <h2 className="display-section mt-3 text-ink">
              Major Java{' '}
              <span className="font-editorial font-normal italic text-accent">Projects</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary md:text-[0.98rem]">
              Two seven-microservice backend platforms built with Java 21, Spring Boot, Spring
              Cloud, Netflix Eureka, OpenFeign, and MySQL. Architecture visuals are interactive
              conceptual diagrams — not app screenshots.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Project view mode"
            className="inline-flex shrink-0 items-center self-start rounded-full border border-hairline bg-surface p-1 md:self-auto"
          >
            {(
              [
                { id: 'spreads', label: 'Architecture', icon: LayoutGrid },
                { id: 'index', label: 'Index', icon: List },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setViewMode(id)}
                  className={cn(
                    'relative flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                    active ? 'text-[var(--accent-ink)]' : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="work-view-pill"
                      transition={SPRING_INDICATOR}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'spreads' ? (
            <motion.div
              key="spreads-view"
              initial={{ opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              className="space-y-24 md:space-y-32"
            >
              {projectsData.map((project, idx) => {
                const reverse = idx % 2 === 1;
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 1, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                    className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
                  >
                    {/* Interactive Architecture Diagram */}
                    <div className={cn('lg:col-span-7', reverse && 'lg:order-2')}>
                      <ProjectEditorialPreview variant={project.previewVariant} />
                    </div>

                    {/* Copy & Stack Column */}
                    <div className={cn('flex flex-col lg:col-span-5', reverse && 'lg:order-1')}>
                      <div className="mb-4 flex items-center gap-3">
                        <span className="meta-label text-accent">{project.index}</span>
                        <span className="h-px w-6 bg-hairline" aria-hidden="true" />
                        <span className="meta-label text-ink-muted">{project.category}</span>
                      </div>

                      <h3 className="font-display text-[clamp(1.9rem,3.3vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-accent">{project.subtitle}</p>

                      <p className="mt-5 text-[0.95rem] leading-[1.7] text-ink-secondary">
                        {project.summary}
                      </p>

                      {/* Verified tech pills */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-hairline bg-surface px-2.5 py-1 font-mono-tech text-[10.5px] text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                          to={`/work/${project.slug}`}
                          data-cursor="CASE"
                          className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-cobalt-hover)]"
                        >
                          <span>Explore Architecture</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="index-view"
              initial={{ opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              onMouseMove={handleIndexMove}
              onMouseLeave={() => setHoveredProject(null)}
              className="relative border-t border-hairline"
            >
              <div className="hidden grid-cols-12 gap-4 border-b border-hairline py-3.5 meta-label text-ink-muted md:grid">
                <span className="col-span-1">No.</span>
                <span className="col-span-4">Project</span>
                <span className="col-span-4">Verified Stack</span>
                <span className="col-span-2">Services</span>
                <span className="col-span-1 text-right">Open</span>
              </div>

              {projectsData.map((project) => (
                <Link
                  key={project.id}
                  to={`/work/${project.slug}`}
                  data-cursor="VIEW"
                  onMouseEnter={() => setHoveredProject(project)}
                  onFocus={() => setHoveredProject(project)}
                  className="group grid grid-cols-1 items-center gap-3 border-b border-hairline py-7 transition-colors hover:bg-band md:grid-cols-12 md:gap-4 md:px-3"
                >
                  <span className="meta-label text-accent md:col-span-1">{project.index}</span>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink transition-transform duration-300 group-hover:translate-x-2">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{project.subtitle}</p>
                  </div>
                  <span className="text-xs text-ink-secondary md:col-span-4">
                    {project.technologies.slice(0, 5).join(' · ')}
                  </span>
                  <span className="font-mono-tech text-xs text-cyan md:col-span-2">
                    7 Microservices
                  </span>
                  <div className="flex justify-end md:col-span-1">
                    <ArrowUpRight className="h-5 w-5 text-ink-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                </Link>
              ))}

              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    style={{
                      x: previewX,
                      y: previewY,
                      translateX: '-50%',
                      translateY: '-115%',
                    }}
                    className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[300px] shadow-[var(--shadow-card)] lg:block"
                  >
                    <ProjectEditorialPreview
                      variant={hoveredProject.previewVariant}
                      compact
                      interactive={false}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
