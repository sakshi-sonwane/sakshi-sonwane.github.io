'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { EASE_OUT } from '@/lib/animations/variants';
import { useTheme } from '@/lib/theme/ThemeContext';
import { THEME_LIST } from '@/lib/theme/themes';

/**
 * Always-visible control in the nav bar. Renders as a radiogroup rather than a
 * cycling button so every theme is reachable in one action and screen readers
 * announce which one is active.
 */
export function ThemeSwitcher() {
  const { theme, meta, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        rootRef.current?.querySelector<HTMLButtonElement>('.switcher__trigger')?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      const activeIndex = THEME_LIST.findIndex((entry) => entry.id === theme);
      optionRefs.current[Math.max(activeIndex, 0)]?.focus();
    }
  }, [open, theme]);

  const moveFocus = (from: number, delta: number) => {
    const next = (from + delta + THEME_LIST.length) % THEME_LIST.length;
    optionRefs.current[next]?.focus();
  };

  return (
    <div className="switcher" ref={rootRef}>
      <button
        type="button"
        className="switcher__trigger"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Change visual theme. Current theme: ${meta.label}`}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="palette" />
        <span className="switcher__swatch" aria-hidden="true">
          {meta.swatch.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </span>
        <span className="switcher__label">{meta.label}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25, ease: EASE_OUT }}>
          <Icon name="chevron-down" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="switcher__menu"
            role="radiogroup"
            aria-label="Visual theme"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
          >
            {THEME_LIST.map((entry, index) => (
              <button
                key={entry.id}
                ref={(node) => {
                  optionRefs.current[index] = node;
                }}
                type="button"
                role="radio"
                aria-checked={entry.id === theme}
                className="switcher__option"
                onClick={(event) => {
                  // The wipe starts from the control that was pressed.
                  const rect = event.currentTarget.getBoundingClientRect();
                  setTheme(entry.id, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
                  setOpen(false);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    moveFocus(index, 1);
                  }
                  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                    event.preventDefault();
                    moveFocus(index, -1);
                  }
                }}
              >
                <span className="switcher__swatch" aria-hidden="true">
                  {entry.swatch.map((color) => (
                    <span key={color} style={{ background: color }} />
                  ))}
                </span>
                <span>
                  <span className="switcher__option-name">{entry.label}</span>
                  <span className="switcher__option-desc">{entry.description}</span>
                </span>
                <span className="switcher__check">
                  {entry.id === theme ? <Icon name="check" label={`${entry.label} is active`} /> : null}
                </span>
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
