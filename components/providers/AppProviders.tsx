'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/lib/theme/ThemeContext';

/**
 * `reducedMotion="user"` makes every Framer Motion component honour the OS
 * setting without each one checking for itself. GSAP and Anime.js are covered by
 * their own guards in /lib/animations.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>{children}</ThemeProvider>
    </MotionConfig>
  );
}
