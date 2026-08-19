import * as THREE from 'three';
import type { ScenePalette } from '@/lib/theme/palette';

/**
 * Hero background: a GPU-side particle field. Every visual decision that
 * differs per theme is a uniform, so a theme change is a colour tween and a
 * mode switch rather than a new scene.
 */

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uMode;
  uniform float uSpeed;
  uniform float uPointSize;
  uniform float uPixelRatio;
  uniform vec2 uMouse;

  attribute float aSeed;
  attribute float aScale;

  varying float vSeed;
  varying float vDepth;

  float hash(float n) {
    return fract(sin(n) * 43758.5453123);
  }

  void main() {
    vSeed = aSeed;
    vec3 p = position;
    float t = uTime * uSpeed;

    if (uMode < 0.5) {
      // Cybercore: quantised drift with an occasional one-frame glitch offset.
      p.y += sin(t * 0.6 + aSeed * 6.2831) * 0.35;
      float glitch = step(0.986, hash(floor(t * 3.0) + aSeed * 17.0));
      p.x += glitch * (hash(aSeed * 77.0) - 0.5) * 2.2;
      p.x = floor(p.x * 5.0) / 5.0;
      p.y = floor(p.y * 5.0) / 5.0;
    } else if (uMode < 1.5) {
      // Aero: wide, slow, air-over-water flow.
      p.x += sin(t * 0.35 + p.y * 0.32 + aSeed) * 0.6;
      p.y += cos(t * 0.28 + p.x * 0.30 + aSeed * 2.0) * 0.5;
      p.z += sin(t * 0.20 + aSeed * 4.0) * 0.45;
    } else if (uMode < 2.5) {
      // Wabi-sabi: dust in a still room. Uneven, almost static.
      p.y += sin(t * 0.15 + aSeed * 3.0) * 0.24;
      p.x += sin(t * 0.11 + aSeed * 5.0) * 0.20;
    } else {
      // Glassmorphism: slow orbit so layers pass in front of each other.
      float a = t * 0.13 + aSeed * 6.2831;
      p.x += cos(a) * 0.55;
      p.z += sin(a) * 0.55;
      p.y += sin(t * 0.2 + aSeed) * 0.32;
    }

    p.x += uMouse.x * (0.45 + aScale * 0.7);
    p.y += uMouse.y * (0.32 + aScale * 0.55);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = clamp((mv.z + 13.0) / 15.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPointSize * aScale * uPixelRatio * (18.0 / max(-mv.z, 0.001));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform vec3 uAccent0;
  uniform vec3 uAccent1;
  uniform vec3 uAccent2;
  uniform float uIntensity;
  uniform float uMode;

  varying float vSeed;
  varying float vDepth;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float alpha;

    if (uMode < 0.5) {
      // Sharp square sprites read as pixels rather than dust.
      float sq = max(abs(c.x), abs(c.y));
      alpha = 1.0 - smoothstep(0.32, 0.48, sq);
    } else {
      alpha = 1.0 - smoothstep(0.0, 0.5, length(c));
      alpha = pow(alpha, 1.7);
    }

    vec3 col = mix(uAccent0, uAccent1, smoothstep(0.0, 0.62, vSeed));
    col = mix(col, uAccent2, smoothstep(0.72, 1.0, vSeed));

    alpha *= uIntensity * mix(0.30, 1.0, vDepth);
    if (alpha < 0.012) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

export type HeroSceneHandle = {
  setPalette: (palette: ScenePalette) => void;
  setReducedMotion: (reduced: boolean) => void;
  setPaused: (paused: boolean) => void;
  dispose: () => void;
};

type Options = {
  palette: ScenePalette;
  reducedMotion: boolean;
};

export function createHeroScene(canvas: HTMLCanvasElement, options: Options): HeroSceneHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
  } catch {
    // No WebGL context available — the caller keeps its CSS-only fallback.
    return null;
  }

  const parent = canvas.parentElement ?? canvas;
  let reducedMotion = options.reducedMotion;
  let paused = false;

  renderer.setClearAlpha(0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 9;

  // Fewer points on small screens: this runs behind text, not in front of it.
  const isNarrow = window.innerWidth < 768;
  const count = reducedMotion ? 900 : isNarrow ? 1400 : 3000;

  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const scales = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    seeds[i] = Math.random();
    scales[i] = 0.45 + Math.random() * 0.85;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

  const accents = options.palette.accents.map((hex) => new THREE.Color(hex));
  const targetAccents = accents.map((c) => c.clone());

  const uniforms = {
    uTime: { value: 0 },
    uMode: { value: options.palette.mode },
    uSpeed: { value: options.palette.speed },
    uIntensity: { value: options.palette.intensity },
    uPointSize: { value: options.palette.pointSize },
    uPixelRatio: { value: renderer.getPixelRatio() },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uAccent0: { value: accents[0] },
    uAccent1: { value: accents[1] },
    uAccent2: { value: accents[2] },
  };

  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: options.palette.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  const targetUniforms = {
    speed: options.palette.speed,
    intensity: options.palette.intensity,
    pointSize: options.palette.pointSize,
  };

  const pointer = { x: 0, y: 0 };
  const pointerTarget = { x: 0, y: 0 };

  function resize() {
    const width = parent.clientWidth || window.innerWidth;
    const height = parent.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    uniforms.uPixelRatio.value = renderer.getPixelRatio();
  }

  function renderFrame() {
    renderer.render(scene, camera);
  }

  const clock = new THREE.Clock();
  let frameId = 0;

  function tick() {
    frameId = requestAnimationFrame(tick);
    if (paused) return;

    uniforms.uTime.value += clock.getDelta();

    // Tween towards the active theme instead of snapping, so the wipe and the
    // shader finish at roughly the same moment.
    for (let i = 0; i < 3; i += 1) {
      (uniforms[`uAccent${i}` as 'uAccent0'].value as THREE.Color).lerp(targetAccents[i], 0.07);
    }
    uniforms.uSpeed.value += (targetUniforms.speed - uniforms.uSpeed.value) * 0.07;
    uniforms.uIntensity.value += (targetUniforms.intensity - uniforms.uIntensity.value) * 0.07;
    uniforms.uPointSize.value += (targetUniforms.pointSize - uniforms.uPointSize.value) * 0.07;

    pointer.x += (pointerTarget.x - pointer.x) * 0.045;
    pointer.y += (pointerTarget.y - pointer.y) * 0.045;
    uniforms.uMouse.value.set(pointer.x, pointer.y);

    points.rotation.y = pointer.x * 0.08;
    points.rotation.x = -pointer.y * 0.05;

    renderFrame();
  }

  function onPointerMove(event: PointerEvent) {
    pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
    pointerTarget.y = -(event.clientY / window.innerHeight - 0.5) * 2;
  }

  const observer =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          resize();
          if (reducedMotion) renderFrame();
        })
      : null;

  observer?.observe(parent);
  window.addEventListener('resize', resize);

  resize();

  if (reducedMotion) {
    // One static frame, no loop, no pointer tracking.
    renderFrame();
  } else {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    frameId = requestAnimationFrame(tick);
  }

  return {
    setPalette(palette: ScenePalette) {
      palette.accents.forEach((hex, i) => targetAccents[i].set(hex));
      targetUniforms.speed = palette.speed;
      targetUniforms.intensity = palette.intensity;
      targetUniforms.pointSize = palette.pointSize;
      uniforms.uMode.value = palette.mode;
      material.blending = palette.additive ? THREE.AdditiveBlending : THREE.NormalBlending;
      material.needsUpdate = true;

      if (reducedMotion) {
        accents.forEach((color, i) => color.copy(targetAccents[i]));
        uniforms.uSpeed.value = palette.speed;
        uniforms.uIntensity.value = palette.intensity;
        uniforms.uPointSize.value = palette.pointSize;
        renderFrame();
      }
    },
    setReducedMotion(reduced: boolean) {
      if (reduced === reducedMotion) return;
      reducedMotion = reduced;
      if (reduced) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        window.removeEventListener('pointermove', onPointerMove);
        uniforms.uMouse.value.set(0, 0);
        renderFrame();
      } else {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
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
      window.removeEventListener('pointermove', onPointerMove);
      observer?.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
