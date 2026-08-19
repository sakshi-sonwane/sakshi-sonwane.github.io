'use client';

import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { pageTransition } from '@/lib/animations/variants';

/**
 * Route transitions. Keyed on the pathname so AnimatePresence sees a new child
 * on every navigation; `mode="wait"` lets the outgoing page finish before the
 * incoming one animates in.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={pathname}
        id="main"
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
