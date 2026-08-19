import type { ThemeId } from './themes';

/**
 * Colours and motion settings handed to the WebGL shaders. Kept separate from
 * the CSS tokens because shaders need plain numeric hex, not `var(--token)`.
 */
export type ScenePalette = {
  /** Background clear colour of the canvas. */
  background: string;
  accents: [string, string, string];
  /** Particle/field opacity multiplier. */
  intensity: number;
  /** Drift speed multiplier. */
  speed: number;
  /** 0 = sharp grid glitch, 1 = soft flow, 2 = dry organic, 3 = liquid glass. */
  mode: number;
  /** Point size in world units. */
  pointSize: number;
  /** Additive blending suits the dark themes; the light ones need normal. */
  additive: boolean;
};

export const SCENE_PALETTES: Record<ThemeId, ScenePalette> = {
  cybercore: {
    background: '#05060a',
    accents: ['#35d0ff', '#ff3ea5', '#b6ff3d'],
    intensity: 1,
    speed: 1.15,
    mode: 0,
    pointSize: 13,
    additive: true,
  },
  aero: {
    background: '#e6f6ff',
    accents: ['#0aa6c2', '#6c5cf6', '#3aa0ff'],
    intensity: 0.62,
    speed: 0.7,
    mode: 1,
    pointSize: 17,
    additive: false,
  },
  wabi: {
    background: '#efe9df',
    accents: ['#6b5642', '#5d6b4c', '#a2543c'],
    intensity: 0.5,
    speed: 0.4,
    mode: 2,
    pointSize: 11,
    additive: false,
  },
  glass: {
    background: '#140e33',
    accents: ['#8ab4ff', '#ff9ecb', '#7ef0d2'],
    intensity: 0.85,
    speed: 0.55,
    mode: 3,
    pointSize: 19,
    additive: true,
  },
};
