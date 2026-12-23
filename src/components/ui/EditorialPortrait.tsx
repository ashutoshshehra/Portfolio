import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Download, MapPin } from 'lucide-react';
import { profileData } from '../../data/profile';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotionPref } from '../../hooks/useReducedMotion';

/**
 * Refined Electric Royal Identity Card for Ashutosh Shehra.
 * Subtle pointer-reactive 3D tilt (max ±4°) on fine-pointer desktop devices.
 * No invented personal photograph.
 */
export function EditorialPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const isPointerFine = usePointerFine();
  const prefersReduced = useReducedMotionPref();
  const tiltEnabled = isPointerFine && !prefersReduced;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 180, damping: 24 });
  const sy = useSpring(py, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(sx, [0, 1], [-4, 4]);
  const rotateX = useTransform(sy, [0, 1], [4, -4]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={tiltEnabled ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-[var(--diag-bg)] p-6 shadow-[var(--shadow-card)] sm:p-7"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 18%, var(--accent-soft) 0%, transparent 56%), radial-gradient(circle at 18% 82%, var(--violet-soft) 0%, transparent 54%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--diag-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--diag-grid) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="meta-label text-[10px] text-cyan">Profile</span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--diag-muted)]">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            <span>{profileData.locationLabel}</span>
          </span>
        </div>

        <div className="relative z-10 my-5 flex flex-col items-center text-center">
          <div className="relative w-full max-w-[290px] overflow-hidden rounded-2xl border border-accent/35 bg-[var(--diag-panel)] shadow-[0_22px_48px_-20px_var(--accent-cobalt)] aspect-[4/4.6]">
            <img
              src={profileData.photoUrl}
              alt={`${profileData.fullName} — Java Developer`}
              className="h-full w-full object-cover object-[50%_22%]"
            />
          </div>
          <p className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--diag-ink)]">
            {profileData.fullName}
          </p>
          <p className="mt-1 font-mono-tech text-[11px] text-accent">
            Java Developer · Software Engineer
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-3 border-t border-hairline pt-4">
          <div>
            <span className="meta-label block text-[9.5px] text-[var(--diag-muted)]">
              B.Tech CS · 2023–2027
            </span>
            <span className="mt-0.5 block font-mono-tech text-sm font-medium text-[var(--diag-ink)]">
              CGPA 7.0 <span className="text-xs text-[var(--diag-muted)]">/ 3rd yr</span>
            </span>
          </div>
          <a
            href={profileData.resumeUrl}
            download="Ashutosh_Shehra_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-cobalt-hover)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
