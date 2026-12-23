import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Server } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { ProjectEditorialPreview } from '../components/previews/ProjectEditorialPreview';
import { EASE_EDITORIAL } from '../lib/motion';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIdx = projectsData.findIndex((p) => p.slug === slug);
  const project = currentIdx >= 0 ? projectsData[currentIdx] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="layout-shell flex min-h-[70svh] flex-col items-start justify-center pt-32">
        <span className="meta-label text-accent">404</span>
        <h1 className="display-section mt-3 text-ink">Project not found.</h1>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return home</span>
        </Link>
      </main>
    );
  }

  const nextProject = projectsData[(currentIdx + 1) % projectsData.length];

  return (
    <main className="pb-16 pt-28 md:pt-36">
      <div className="layout-shell">
        <Link
          to="/#work"
          className="group mb-10 inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Featured Projects</span>
        </Link>

        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0.94, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
          className="mb-10 max-w-4xl"
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="meta-label text-accent">{project.index}</span>
            <span className="h-px w-6 bg-hairline" aria-hidden="true" />
            <span className="meta-label text-ink-secondary">{project.category}</span>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-[1.68] text-ink-secondary md:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-hairline bg-surface px-3 py-1 font-mono-tech text-[11px] text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Interactive 7-service architecture diagram */}
        <motion.div
          initial={{ opacity: 0.96, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
        >
          <ProjectEditorialPreview variant={project.previewVariant} />
        </motion.div>

        {/* Honest conceptual artwork note */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-hairline bg-band px-5 py-3.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
          <p className="text-xs leading-relaxed text-ink-secondary md:text-sm">
            <strong className="font-medium text-ink">{project.previewDisclaimer}.</strong>{' '}
            {project.communicationSummary}
          </p>
        </div>

        {/* 7 Verified Microservices Cards Grid */}
        <section className="mt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="meta-label text-accent">Backend Architecture</span>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-3xl">
                Seven Independent Services
              </h2>
            </div>
            <div className="flex gap-2">
              {project.dashboards.map((dash) => (
                <span
                  key={dash}
                  className="rounded-full border border-hairline bg-surface px-3 py-1 font-mono-tech text-[10px] text-ink-secondary"
                >
                  {dash}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.services.map((svc) => (
              <div
                key={svc.id}
                className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-5 transition-colors hover:border-accent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-medium text-accent">
                      SERVICE {svc.index}
                    </span>
                    <Server className="h-3.5 w-3.5 text-ink-muted" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{svc.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{svc.role}</p>
                </div>
                <p className="mt-4 border-t border-hairline pt-3 font-mono-tech text-[10px] text-ink-muted">
                  OpenFeign peers: {svc.interactsWith.length} services
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Features + Chapters */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-hairline bg-band p-6 lg:sticky lg:top-28">
              <span className="meta-label text-accent">Verified Features</span>
              <ul className="mt-4 space-y-3">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-hairline pt-4">
                <span className="meta-label block text-[10px] text-ink-muted">Repository / Live</span>
                <span className="mt-1 block text-xs text-ink-muted">
                  {project.repoUrl || project.liveUrl ? 'Available' : 'Unavailable — pending links'}
                </span>
              </div>
            </div>
          </aside>

          <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
            {project.chapters.map((chapter) => (
              <section key={chapter.index} className="py-9">
                <div className="flex items-center gap-3">
                  <span className="meta-label text-accent">{chapter.index}</span>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink">
                    {chapter.heading}
                  </h2>
                </div>
                <p className="mt-4 max-w-2xl text-[0.98rem] leading-[1.74] text-ink-secondary">
                  {chapter.body}
                </p>
                {chapter.bullets && (
                  <ul className="mt-4 space-y-2 pl-1">
                    {chapter.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Next Project Card */}
        <Link
          to={`/work/${nextProject.slug}`}
          data-cursor="NEXT"
          className="group mt-20 grid grid-cols-1 items-center gap-8 rounded-2xl border border-hairline bg-band p-6 transition-colors hover:border-accent md:grid-cols-12 md:p-10"
        >
          <div className="md:col-span-7">
            <span className="meta-label text-accent">Next Project · {nextProject.index}</span>
            <p className="mt-3 font-display text-3xl font-bold tracking-[-0.035em] text-ink transition-colors group-hover:text-accent md:text-4xl">
              {nextProject.title}
            </p>
            <p className="mt-2 text-sm text-ink-secondary">{nextProject.subtitle}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
              <span>Explore Architecture</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
          <div className="md:col-span-5">
            <ProjectEditorialPreview
              variant={nextProject.previewVariant}
              compact
              interactive={false}
            />
          </div>
        </Link>
      </div>
    </main>
  );
}
