'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { gsap, initGsap } from '@/lib/animations/gsap';
import { prefersReducedMotion } from '@/lib/animations/reduced-motion';
import { SCENE_PALETTES, type ScenePalette } from './palette';
import {
  DEFAULT_THEME,
  isThemeId,
  THEMES,
  THEME_STORAGE_KEY,
  type ThemeId,
  type ThemeMeta,
} from './themes';

type ThemeContextValue = {
  theme: ThemeId;
  meta: ThemeMeta;
  scene: ScenePalette;
  /** `origin` lets the wipe start from the control that was clicked. */
  setTheme: (next: ThemeId, origin?: { x: number; y: number }) => void;
  isTransitioning: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const TRANSITION_CLASS = 'theme-transitioning';

/**
 * The `data-theme` attribute is the source of truth, not a copy of React state:
 * the inline bootstrap script writes it before first paint, CSS reads it, and
 * the WebGL scenes key off it. React subscribes rather than duplicating it.
 */
const listeners = new Set<() => void>();

function subscribeTheme(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
  };
}

function readTheme(): ThemeId {
  const attr = document.documentElement.getAttribute('data-theme');
  if (isThemeId(attr)) return attr;
  // Only reachable if the bootstrap script never ran.
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }
  return isThemeId(stored) ? stored : DEFAULT_THEME;
}

const readServerTheme = () => DEFAULT_THEME;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, readServerTheme);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const animating = useRef(false);

  // Covers the no-bootstrap-script case: readTheme() found the stored value, so
  // put it back on the element the stylesheets are actually looking at.
  useEffect(() => {
    if (document.documentElement.getAttribute('data-theme') !== theme) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const commit = useCallback((next: ThemeId) => {
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.classList.add(TRANSITION_CLASS);
    window.setTimeout(() => document.documentElement.classList.remove(TRANSITION_CLASS), 700);
    listeners.forEach((listener) => listener());
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private browsing: the theme still applies for this session.
    }
  }, []);

  const setTheme = useCallback(
    (next: ThemeId, origin?: { x: number; y: number }) => {
      if (next === theme || animating.current) return;

      const overlay = overlayRef.current;
      if (!overlay || prefersReducedMotion()) {
        commit(next);
        return;
      }

      initGsap();
      animating.current = true;
      setIsTransitioning(true);

      const x = origin?.x ?? window.innerWidth - 96;
      const y = origin?.y ?? 44;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      overlay.style.background = THEMES[next].themeColor;
      overlay.style.opacity = '1';

      gsap
        .timeline({
          onComplete: () => {
            overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
            animating.current = false;
            setIsTransitioning(false);
          },
        })
        .fromTo(
          overlay,
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          {
            clipPath: `circle(${radius}px at ${x}px ${y}px)`,
            duration: 0.52,
            ease: 'power2.inOut',
          },
        )
        // Swap tokens while the incoming colour covers the viewport, so the
        // change reads as a wipe rather than a flicker.
        .add(() => commit(next))
        .to(overlay, { opacity: 0, duration: 0.42, ease: 'power2.out' }, '+=0.04');
    },
    [commit, theme],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      meta: THEMES[theme],
      scene: SCENE_PALETTES[theme],
      setTheme,
      isTransitioning,
    }),
    [theme, setTheme, isTransitioning],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <div ref={overlayRef} className="theme-wipe" aria-hidden="true" />
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
