'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/lib/animations/useReducedMotion';
import { useTheme } from '@/lib/theme/ThemeContext';
import { createHeroScene, type HeroSceneHandle } from '@/lib/three/heroScene';

/**
 * Mounts the Three.js particle field behind the hero. The scene is created once
 * and then only told about changes — theme palette, reduced motion, and whether
 * the hero is still on screen (no reason to render frames behind the work grid).
 */
export function HeroCanvas() {
  const { scene: palette } = useTheme();
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<HeroSceneHandle | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handle = createHeroScene(canvas, { palette, reducedMotion });
    handleRef.current = handle;

    if (!handle) return;

    const wrap = canvas.parentElement;
    const observer =
      wrap && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => handle.setPaused(!entries[0]?.isIntersecting),
            { threshold: 0.01 },
          )
        : null;
    if (wrap) observer?.observe(wrap);

    const onVisibility = () => handle.setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      handle.dispose();
      handleRef.current = null;
    };
    // Created once: palette and reduced motion are pushed in through the
    // effects below rather than by rebuilding the scene.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    handleRef.current?.setPalette(palette);
  }, [palette]);

  useEffect(() => {
    handleRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  return (
    <div className="hero__canvas-wrap" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
