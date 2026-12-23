import { useState } from 'react';
import { projectsData } from '../../data/projects';
import type { PreviewVariant } from '../../types/portfolio';
import { cn } from '../../lib/utils';

interface ProjectEditorialPreviewProps {
  variant: PreviewVariant;
  compact?: boolean;
  interactive?: boolean;
  className?: string;
}

/* Spatial coordinates for VoltGrid radial-hub topology (viewBox 800x470) */
const VG_LAYOUT: Record<string, { x: number; y: number }> = {
  user: { x: 145, y: 155 },
  vehicle: { x: 145, y: 315 },
  station: { x: 400, y: 112 },
  booking: { x: 280, y: 235 },
  session: { x: 525, y: 235 },
  billing: { x: 655, y: 315 },
  feedback: { x: 655, y: 155 },
};

/* Spatial coordinates for Vehicle Rental layered flow diagram (viewBox 800x470) */
const VR_LAYOUT: Record<string, { x: number; y: number }> = {
  customer: { x: 145, y: 138 },
  vehicle: { x: 145, y: 238 },
  driver: { x: 145, y: 338 },
  booking: { x: 395, y: 238 },
  payment: { x: 635, y: 138 },
  trip: { x: 635, y: 238 },
  feedback: { x: 635, y: 338 },
};

/**
 * Interactive, theme-adaptive conceptual microservice architecture diagrams
 * using ONLY the verified service names, Eureka discovery, and OpenFeign links.
 */
export function ProjectEditorialPreview({
  variant,
  compact = false,
  interactive = true,
  className,
}: ProjectEditorialPreviewProps) {
  const project = projectsData.find((p) => p.previewVariant === variant)!;
  const [activeId, setActiveId] = useState<string>(variant === 'voltgrid' ? 'booking' : 'booking');

  const activeService = project.services.find((s) => s.id === activeId) ?? project.services[0];
  const canInteract = interactive && !compact;

  if (variant === 'voltgrid') {
    const hub = { x: 400, y: 235 };

    return (
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-2xl border border-hairline bg-[var(--diag-bg)] text-[var(--diag-ink)] shadow-[var(--shadow-card)]',
          compact ? 'aspect-[16/10]' : 'aspect-[16/11] sm:aspect-[16/10]',
          className
        )}
      >
        {/* Architectural grid backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--diag-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--diag-grid) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, var(--accent-soft) 0%, transparent 56%)',
          }}
        />

        {/* Top header bar */}
        {!compact && (
          <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3.5 sm:px-6 sm:pt-4">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
              <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[var(--diag-muted)] sm:text-[10px]">
                VoltGrid · Eureka + OpenFeign
              </span>
            </div>
            <span className="shrink-0 rounded-full border border-accent/35 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-tech text-[8.5px] uppercase tracking-[0.1em] text-[var(--diag-ink)] sm:text-[9.5px]">
              Conceptual Diagram
            </span>
          </div>
        )}

        {/* Interactive Radial Topology SVG */}
        <div className={cn('absolute inset-0 z-[2]', !compact && 'pb-[68px] pt-10')}>
          <svg
            viewBox="0 0 800 440"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Conceptual interactive architecture diagram of VoltGrid showing seven microservices connected via Netflix Eureka and OpenFeign"
          >
            {/* Outer architectural ellipse */}
            <ellipse
              cx={hub.x}
              cy={hub.y}
              rx="258"
              ry="140"
              fill="none"
              stroke="var(--diag-line-soft)"
              strokeDasharray="4 8"
            />

            {/* Service-to-Eureka thin discovery spokes */}
            {project.services.map((svc) => {
              const pt = VG_LAYOUT[svc.id];
              const isAct = svc.id === activeId;
              return (
                <line
                  key={`hub-${svc.id}`}
                  x1={hub.x}
                  y1={hub.y}
                  x2={pt.x}
                  y2={pt.y}
                  stroke={isAct ? 'var(--accent-cyan)' : 'var(--diag-line-soft)'}
                  strokeOpacity={isAct ? 0.85 : 0.7}
                  strokeWidth={isAct ? 1.5 : 1}
                  strokeDasharray="3 5"
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Inter-service OpenFeign links for active service */}
            {activeService.interactsWith.map((peerId) => {
              const a = VG_LAYOUT[activeService.id];
              const b = VG_LAYOUT[peerId];
              if (!a || !b) return null;
              return (
                <line
                  key={`feign-${activeService.id}-${peerId}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="var(--accent-cobalt)"
                  strokeWidth="2.2"
                  strokeDasharray="6 6"
                  className="animate-dash-flow"
                />
              );
            })}

            {/* Central Netflix Eureka Registry Hub */}
            <g transform={`translate(${hub.x}, ${hub.y})`}>
              <polygon
                points="0,-36 44,0 0,36 -44,0"
                fill="var(--diag-panel)"
                stroke="var(--accent-cyan)"
                strokeWidth="1.6"
              />
              <text
                y="-3"
                textAnchor="middle"
                fill="var(--accent-cyan)"
                fontFamily="var(--font-mono)"
                fontSize="8.5"
                fontWeight="500"
              >
                EUREKA
              </text>
              <text
                y="10"
                textAnchor="middle"
                fill="var(--diag-muted)"
                fontFamily="var(--font-mono)"
                fontSize="7"
              >
                REGISTRY
              </text>
            </g>

            {/* 7 Verified VoltGrid Service Nodes */}
            {project.services.map((svc) => {
              const pt = VG_LAYOUT[svc.id];
              const isActive = svc.id === activeId;
              const isPeer = activeService.interactsWith.includes(svc.id);
              const w = 114;
              const h = 44;
              return (
                <g
                  key={svc.id}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  onMouseEnter={canInteract ? () => setActiveId(svc.id) : undefined}
                  onClick={
                    canInteract
                      ? (e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setActiveId(svc.id);
                        }
                      : undefined
                  }
                  className={canInteract ? 'cursor-pointer' : undefined}
                >
                  <rect
                    x={-w / 2}
                    y={-h / 2}
                    width={w}
                    height={h}
                    rx="10"
                    fill={isActive ? 'var(--accent-cobalt)' : 'var(--diag-node)'}
                    stroke={
                      isActive
                        ? 'var(--accent-cyan)'
                        : isPeer
                          ? 'var(--accent-cobalt)'
                          : 'var(--diag-line)'
                    }
                    strokeWidth={isActive ? 1.8 : isPeer ? 1.4 : 1}
                    className="transition-all duration-250"
                  />
                  <text
                    x={-w / 2 + 11}
                    y="-4"
                    fill={isActive ? 'var(--accent-ink)' : 'var(--accent-cyan)'}
                    fontFamily="var(--font-mono)"
                    fontSize="8.5"
                  >
                    {svc.index}
                  </text>
                  <text
                    x={0}
                    y="10"
                    textAnchor="middle"
                    fill={isActive ? 'var(--accent-ink)' : 'var(--diag-ink)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {svc.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom interactive inspector bar */}
        {!compact && (
          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 border-t border-hairline bg-[var(--diag-panel)]/92 px-4 py-2.5 backdrop-blur-md sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-mono-tech text-[10px] font-medium uppercase tracking-[0.08em] text-accent">
                {activeService.index} · {activeService.name}
              </p>
              <p className="truncate text-[11px] text-[var(--diag-muted)]">
                {activeService.role}
              </p>
            </div>
            <span className="hidden shrink-0 font-mono-tech text-[9.5px] text-[var(--diag-muted)] sm:inline">
              Hover / tap service
            </span>
          </div>
        )}
      </div>
    );
  }

  /* ==================================================================
     VARIANT 2: VEHICLE RENTAL & BOOKING SYSTEM (Layered Flow Diagram)
     ================================================================== */
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-2xl border border-hairline bg-[var(--diag-bg)] text-[var(--diag-ink)] shadow-[var(--shadow-card)]',
        compact ? 'aspect-[16/10]' : 'aspect-[16/11] sm:aspect-[16/10]',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--diag-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--diag-grid) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 52% at 50% 50%, var(--violet-soft) 0%, transparent 66%)',
        }}
      />

      {!compact && (
        <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3.5 sm:px-6 sm:pt-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
            <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[var(--diag-muted)] sm:text-[10px]">
              Vehicle Rental · Layered Flow
            </span>
          </div>
          <span className="shrink-0 rounded-full border border-violet/35 bg-[var(--violet-soft)] px-2.5 py-0.5 font-mono-tech text-[8.5px] uppercase tracking-[0.1em] text-[var(--diag-ink)] sm:text-[9.5px]">
            Conceptual Diagram
          </span>
        </div>
      )}

      <div className={cn('absolute inset-0 z-[2]', !compact && 'pb-[68px] pt-10')}>
        <svg
          viewBox="0 0 800 440"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Conceptual interactive layered architecture diagram of Vehicle Rental and Booking System showing seven microservices connected via Eureka and OpenFeign"
        >
          {/* Discovery Bus Footer Bar inside SVG */}
          <rect
            x="84"
            y="400"
            width="632"
            height="28"
            rx="14"
            fill="var(--diag-panel)"
            stroke="var(--diag-line)"
          />
          <text
            x="400"
            y="418"
            textAnchor="middle"
            fill="var(--accent-cyan)"
            fontFamily="var(--font-mono)"
            fontSize="9"
            letterSpacing="1.4"
          >
            NETFLIX EUREKA DISCOVERY  ·  OPENFEIGN REST  ·  MYSQL
          </text>

          {/* Subtle layer column captions */}
          <text x="145" y="76" textAnchor="middle" fill="var(--diag-muted)" fontFamily="var(--font-mono)" fontSize="8.5" letterSpacing="1.2">
            CORE ENTITIES
          </text>
          <text x="395" y="76" textAnchor="middle" fill="var(--diag-muted)" fontFamily="var(--font-mono)" fontSize="8.5" letterSpacing="1.2">
            ORCHESTRATION
          </text>
          <text x="635" y="76" textAnchor="middle" fill="var(--diag-muted)" fontFamily="var(--font-mono)" fontSize="8.5" letterSpacing="1.2">
            EXECUTION
          </text>

          {/* Structural base arrows */}
          {project.services.flatMap((svc) =>
            svc.interactsWith
              .filter((peerId) => peerId > svc.id)
              .map((peerId) => {
                const a = VR_LAYOUT[svc.id];
                const b = VR_LAYOUT[peerId];
                if (!a || !b) return null;
                const activeLink =
                  svc.id === activeId || peerId === activeId;
                const midX = (a.x + b.x) / 2;
                return (
                  <path
                    key={`${svc.id}-${peerId}`}
                    d={`M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`}
                    fill="none"
                    stroke={activeLink ? 'var(--accent-violet)' : 'var(--diag-line-soft)'}
                    strokeWidth={activeLink ? 2.1 : 1}
                    strokeDasharray={activeLink ? '6 6' : undefined}
                    className={cn('transition-all duration-300', activeLink && 'animate-dash-flow')}
                  />
                );
              })
          )}

          {/* 7 Verified Vehicle Rental Service Nodes */}
          {project.services.map((svc) => {
            const pt = VR_LAYOUT[svc.id];
            const isActive = svc.id === activeId;
            const isPeer = activeService.interactsWith.includes(svc.id);
            const isCenter = svc.id === 'booking';
            const w = isCenter ? 138 : 124;
            const h = isCenter ? 54 : 46;
            return (
              <g
                key={svc.id}
                transform={`translate(${pt.x}, ${pt.y})`}
                onMouseEnter={canInteract ? () => setActiveId(svc.id) : undefined}
                onClick={
                  canInteract
                    ? (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setActiveId(svc.id);
                      }
                    : undefined
                }
                className={canInteract ? 'cursor-pointer' : undefined}
              >
                <rect
                  x={-w / 2}
                  y={-h / 2}
                  width={w}
                  height={h}
                  rx="11"
                  fill={isActive ? 'var(--accent-violet)' : 'var(--diag-node)'}
                  stroke={
                    isActive
                      ? 'var(--accent-cyan)'
                      : isPeer
                        ? 'var(--accent-violet)'
                        : 'var(--diag-line)'
                  }
                  strokeWidth={isActive ? 1.8 : isPeer ? 1.4 : 1}
                  className="transition-all duration-250"
                />
                <text
                  x={-w / 2 + 12}
                  y="-4"
                  fill={isActive ? 'var(--accent-ink)' : 'var(--accent-violet)'}
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                >
                  {svc.index}
                </text>
                <text
                  x={0}
                  y="11"
                  textAnchor="middle"
                  fill={isActive ? 'var(--accent-ink)' : 'var(--diag-ink)'}
                  fontFamily="var(--font-sans)"
                  fontSize="12"
                  fontWeight="600"
                >
                  {svc.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {!compact && (
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 border-t border-hairline bg-[var(--diag-panel)]/92 px-4 py-2.5 backdrop-blur-md sm:px-6">
          <div className="min-w-0">
            <p className="truncate font-mono-tech text-[10px] font-medium uppercase tracking-[0.08em] text-violet">
              {activeService.index} · {activeService.name}
            </p>
            <p className="truncate text-[11px] text-[var(--diag-muted)]">
              {activeService.role}
            </p>
          </div>
          <span className="hidden shrink-0 font-mono-tech text-[9.5px] text-[var(--diag-muted)] sm:inline">
            Hover / tap service
          </span>
        </div>
      )}
    </div>
  );
}
