import * as THREE from 'three';
import type { ScenePalette } from '@/lib/theme/palette';

/**
 * The second (and last) 3D surface on the site: a single full-bleed quad with a
 * fragment shader, sitting behind the contact panel. No geometry, no lights —
 * the whole visual is the shader, which is the cheapest way to get a moving
 * field that still respects the active theme.
 */

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform float uMode;
  uniform float uIntensity;
  uniform vec2 uResolution;
  uniform vec3 uAccent0;
  uniform vec3 uAccent1;
  uniform vec3 uAccent2;

  varying vec2 vUv;

  float bands(vec2 uv, float t, float freq, float phase) {
    return sin(uv.x * freq + sin(uv.y * 2.2 + t * 0.5 + phase) * 1.6 + t * 0.35 + phase);
  }

  void main() {
    // Correct for aspect so the bands do not stretch on wide viewports.
    vec2 uv = vUv;
    uv.x *= max(uResolution.x / max(uResolution.y, 1.0), 0.001) * 0.5;

    float t = uTime;
    float a = bands(uv, t, 5.0, 0.0);
    float b = bands(uv, t * 0.8, 3.2, 2.1);
    float c = bands(uv, t * 0.6, 7.5, 4.2);

    vec3 col = mix(uAccent0, uAccent1, smoothstep(-1.0, 1.0, a));
    col = mix(col, uAccent2, smoothstep(-0.4, 1.0, b) * 0.55);

    float mask = smoothstep(-1.0, 1.0, (a + b + c) / 3.0);

    if (uMode < 0.5) {
      // Cybercore: hard scanline steps instead of a smooth ramp.
      mask = step(0.45, fract(vUv.y * 90.0)) * mask;
      mask *= step(0.35, mask) * 1.2;
    } else if (uMode > 1.5 && uMode < 2.5) {
      // Wabi-sabi: break the gradient up with grain so it reads as paper.
      float grain = fract(sin(dot(vUv * uResolution, vec2(12.9898, 78.233))) * 43758.5453);
      mask = mask * 0.75 + grain * 0.12;
    }

    // Fade at the edges so the quad never shows a visible seam.
    float vignette = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
    vignette *= smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);

    float alpha = mask * vignette * uIntensity;
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

export type AuroraHandle = {
  setPalette: (palette: ScenePalette) => void;
  setReducedMotion: (reduced: boolean) => void;
  setPaused: (paused: boolean) => void;
  dispose: () => void;
};

export function createAuroraField(
  canvas: HTMLCanvasElement,
  options: { palette: ScenePalette; reducedMotion: boolean },
): AuroraHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
  } catch {
    return null;
  }

  const parent = canvas.parentElement ?? canvas;
  let reducedMotion = options.reducedMotion;
  let paused = false;

  renderer.setClearAlpha(0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.Camera();

  const accents = options.palette.accents.map((hex) => new THREE.Color(hex));
  const targetAccents = accents.map((color) => color.clone());

  const uniforms = {
    uTime: { value: 0 },
    uMode: { value: options.palette.mode },
    uIntensity: { value: options.palette.intensity * 0.55 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uAccent0: { value: accents[0] },
    uAccent1: { value: accents[1] },
    uAccent2: { value: accents[2] },
  };

  let targetIntensity = uniforms.uIntensity.value;

  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  });

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  function resize() {
    const width = parent.clientWidth || 1;
    const height = parent.clientHeight || 1;
    renderer.setSize(width, height, false);
    uniforms.uResolution.value.set(width, height);
  }

  function renderFrame() {
    renderer.render(scene, camera);
  }

  const clock = new THREE.Clock();
  let frameId = 0;

  function tick() {
    frameId = requestAnimationFrame(tick);
    if (paused) return;

    uniforms.uTime.value += clock.getDelta() * 0.55;
    for (let i = 0; i < 3; i += 1) {
      (uniforms[`uAccent${i}` as 'uAccent0'].value as THREE.Color).lerp(targetAccents[i], 0.07);
    }
    uniforms.uIntensity.value += (targetIntensity - uniforms.uIntensity.value) * 0.07;
    renderFrame();
  }

  const observer =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          resize();
          if (reducedMotion || paused) renderFrame();
        })
      : null;

  observer?.observe(parent);
  window.addEventListener('resize', resize);
  resize();

  if (reducedMotion) {
    renderFrame();
  } else {
    frameId = requestAnimationFrame(tick);
  }

  return {
    setPalette(palette: ScenePalette) {
      palette.accents.forEach((hex, i) => targetAccents[i].set(hex));
      targetIntensity = palette.intensity * 0.55;
      uniforms.uMode.value = palette.mode;
      material.needsUpdate = true;
      if (reducedMotion) {
        accents.forEach((color, i) => color.copy(targetAccents[i]));
        uniforms.uIntensity.value = targetIntensity;
        renderFrame();
      }
    },
    setReducedMotion(reduced: boolean) {
      if (reduced === reducedMotion) return;
      reducedMotion = reduced;
      if (reduced) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        renderFrame();
      } else {
        clock.getDelta();
        frameId = requestAnimationFrame(tick);
      }
    },
    setPaused(next: boolean) {
      paused = next;
      if (!next) clock.getDelta();
    },
    dispose() {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      observer?.disconnect();
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
