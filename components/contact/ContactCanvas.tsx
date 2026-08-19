'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/lib/animations/useReducedMotion';
import { useTheme } from '@/lib/theme/ThemeContext';
import { createAuroraField, type AuroraHandle } from '@/lib/three/auroraField';

/** The second and last WebGL surface: a shader field behind the contact panel. */
export function ContactCanvas() {
  const { scene: palette } = useTheme();
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<AuroraHandle | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handle = createAuroraField(canvas, { palette, reducedMotion });
    handleRef.current = handle;
    if (!handle) return;

    const wrap = canvas.parentElement;
    const observer =
      wrap && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => handle.setPaused(!entries[0]?.isIntersecting), {
            threshold: 0.01,
          })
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    handleRef.current?.setPalette(palette);
  }, [palette]);

  useEffect(() => {
    handleRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  return (
    <div className="contact__canvas-wrap" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
