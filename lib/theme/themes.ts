export const THEME_IDS = ['cybercore', 'aero', 'wabi', 'glass'] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const DEFAULT_THEME: ThemeId = 'cybercore';

export const THEME_STORAGE_KEY = 'sakshi-portfolio-theme';

export type ThemeMeta = {
  id: ThemeId;
  /** Short label used in the switcher. */
  label: string;
  /** One line describing the look, read out to screen readers. */
  description: string;
  /** Three swatches used to render the theme's chip in the switcher. */
  swatch: [string, string, string];
  /** Matches the CSS token set so the browser UI follows the theme. */
  themeColor: string;
  colorScheme: 'dark' | 'light';
};

export const THEMES: Record<ThemeId, ThemeMeta> = {
  cybercore: {
    id: 'cybercore',
    label: 'Cybercore',
    description: 'Dark terminal surfaces, neon accents, scanlines.',
    swatch: ['#05060a', '#35d0ff', '#ff3ea5'],
    themeColor: '#05060a',
    colorScheme: 'dark',
  },
  aero: {
    id: 'aero',
    label: 'Neo Frutiger Aero',
    description: 'Bright gradients, glass and water, rounded shapes.',
    swatch: ['#e6f6ff', '#06788f', '#6c5cf6'],
    themeColor: '#e6f6ff',
    colorScheme: 'light',
  },
  wabi: {
    id: 'wabi',
    label: 'Wabi-Sabi',
    description: 'Paper grain, clay and moss tones, asymmetric spacing.',
    swatch: ['#efe9df', '#6b5642', '#5d6b4c'],
    themeColor: '#efe9df',
    colorScheme: 'light',
  },
  glass: {
    id: 'glass',
    label: 'Glassmorphism',
    description: 'Frosted panels layered over a deep blurred field.',
    swatch: ['#140e33', '#8ab4ff', '#7ef0d2'],
    themeColor: '#140e33',
    colorScheme: 'dark',
  },
};

export const THEME_LIST: ThemeMeta[] = THEME_IDS.map((id) => THEMES[id]);

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && (THEME_IDS as readonly string[]).includes(value);
}

/**
 * Runs before first paint so the correct token set is on <html> and there is no
 * flash of the default theme. Kept as a string because it is injected inline.
 */
export const THEME_BOOTSTRAP_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var t=localStorage.getItem(k);var allowed=${JSON.stringify(
  THEME_IDS,
)};if(allowed.indexOf(t)===-1){t='${DEFAULT_THEME}';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','${DEFAULT_THEME}');}})();`;
