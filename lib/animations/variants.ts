import type { Transition, Variants } from 'framer-motion';

export const EASE_OUT: Transition['ease'] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: Transition['ease'] = [0.65, 0, 0.35, 1];

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.28, ease: EASE_IN_OUT } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export const cardMotion: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
  exit: { opacity: 0, y: -12, scale: 0.98, transition: { duration: 0.25, ease: EASE_IN_OUT } },
};

/** Buttons, links and cards share one hover/press feel. */
export const pressable = {
  whileHover: { y: -2 },
  whileTap: { y: 0, scale: 0.985 },
  transition: { type: 'spring' as const, stiffness: 420, damping: 28 },
};

export const menuPanel: Variants = {
  closed: { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.3, ease: EASE_IN_OUT } },
  open: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.38, ease: EASE_OUT } },
};

export const menuItem: Variants = {
  closed: { opacity: 0, y: 12 },
  open: { opacity: 1, y: 0 },
};

export const formFeedback: Variants = {
  hidden: { opacity: 0, y: -8, height: 0 },
  visible: { opacity: 1, y: 0, height: 'auto', transition: { duration: 0.35, ease: EASE_OUT } },
  exit: { opacity: 0, y: -8, height: 0, transition: { duration: 0.22, ease: EASE_IN_OUT } },
};

/** Applied to any variant set when the visitor asked for reduced motion. */
export const reducedVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { duration: 0 } },
  exit: { opacity: 1, transition: { duration: 0 } },
  initial: { opacity: 1 },
  animate: { opacity: 1, transition: { duration: 0 } },
  closed: { opacity: 1 },
  open: { opacity: 1 },
};
