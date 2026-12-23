import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotionPref } from '../../hooks/useReducedMotion';

export function CustomCursor() {
  const isPointerFine = usePointerFine();
  const prefersReduced = useReducedMotionPref();
  const enabled = isPointerFine && !prefersReduced;

  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [role="button"], input, textarea');

      if (cursorEl?.dataset.cursor) {
        setLabel(cursorEl.dataset.cursor);
        setActive(true);
      } else if (interactiveEl) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size = label ? 76 : active ? 40 : 22;

  return (
    <div className="pointer-events-none fixed inset-0 z-[110]" aria-hidden="true">
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible && !label ? 1 : 0,
        }}
      />

      <motion.div
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-accent/80 backdrop-blur-[1px]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: size,
          height: size,
          scale: pressed ? 0.86 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor: label ? 'var(--accent-cobalt)' : active ? 'var(--accent-soft)' : 'transparent',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {label && (
          <span className="font-mono-tech text-[9px] font-medium uppercase tracking-[0.12em] text-[var(--accent-ink)]">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
