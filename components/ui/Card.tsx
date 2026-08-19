'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
  /** Renders as <article> inside a list, <div> otherwise. */
  as?: 'article' | 'div' | 'li';
  interactive?: boolean;
};

/**
 * The single surface primitive. Theme files decorate `.card` with their own
 * pseudo-elements (gloss, cut corner, refraction), so nothing theme-specific
 * belongs in here.
 */
export function Card({ children, className, as = 'div', interactive = true }: CardProps) {
  const MotionTag = as === 'article' ? motion.article : as === 'li' ? motion.li : motion.div;

  return (
    <MotionTag
      className={className ? `card ${className}` : 'card'}
      whileHover={interactive ? { y: -6 } : undefined}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
    >
      {children}
    </MotionTag>
  );
}
