import type { Transition } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_SNAP = [0.16, 1, 0.3, 1] as const;

export const SPRING_MAGNETIC = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 22,
  mass: 0.65,
};

export const SPRING_INDICATOR = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export const TRANSITION_EDITORIAL: Transition = {
  duration: 0.72,
  ease: EASE_EDITORIAL,
};

export const TRANSITION_QUICK: Transition = {
  duration: 0.36,
  ease: EASE_SNAP,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
  margin: '120px 0px 120px 0px',
};
