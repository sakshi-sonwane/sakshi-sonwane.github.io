'use client';

import { useSyncExternalStore } from 'react';
import { onReducedMotionChange, prefersReducedMotion } from './reduced-motion';

/**
 * Reads the media query directly instead of mirroring it into state: the server
 * and first client render both see `false`, then React swaps in the real value.
 */

const subscribe = (onStoreChange: () => void) => onReducedMotionChange(() => onStoreChange());
const getServerSnapshot = () => false;

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, getServerSnapshot);
}
