import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotionPref } from '../../hooks/useReducedMotion';
import { SPRING_MAGNETIC } from '../../lib/motion';
import { cn } from '../../lib/utils';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: (e: MouseEvent<HTMLDivElement>) => void;
  cursorLabel?: string;
}

export function Magnetic({
  children,
  className,
  strength = 0.24,
  onClick,
  cursorLabel,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isPointerFine = usePointerFine();
  const prefersReduced = useReducedMotionPref();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_MAGNETIC);
  const springY = useSpring(y, SPRING_MAGNETIC);

  const enabled = isPointerFine && !prefersReduced;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={enabled ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      data-cursor={cursorLabel}
      className={cn('inline-flex items-center justify-center', className)}
    >
      {children}
    </motion.div>
  );
}
