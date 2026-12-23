import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ThemeMode } from '../../types/portfolio';
import { useReducedMotionPref } from '../../hooks/useReducedMotion';

interface HeroShaderCanvasProps {
  theme: ThemeMode;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Calm, satin volumetric gradient shader — replaces busy contour lines
 * with architectural studio lighting that preserves crisp text legibility
 * in both Warm Obsidian (dark) and Archival Paper (light) modes.
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uTheme; // 0.0 dark obsidian, 1.0 light paper

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (uPointer - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.22;

    // Gentle drifting light lobes
    vec2 lobeA = vec2(0.36 * aspect + sin(t) * 0.08, 0.14 + cos(t * 0.7) * 0.05);
    vec2 lobeB = vec2(-0.34 * aspect + cos(t * 0.6) * 0.07, -0.28 + sin(t * 0.5) * 0.06);
    vec2 cursorLobe = m * 0.62;

    float dA = exp(-dot(p - lobeA, p - lobeA) * 1.45);
    float dB = exp(-dot(p - lobeB, p - lobeB) * 1.15);
    float dC = exp(-dot(p - cursorLobe, p - cursorLobe) * 2.1);

    // Subtle horizontal silk horizon sweep
    float horizon = smoothstep(0.65, -0.2, abs(uv.y - 0.42 + sin(p.x * 1.8 + t * 0.4) * 0.05));

    // Dark theme: deep velvet obsidian + subtle warm vermilion studio glow
    vec3 darkBg     = vec3(0.039, 0.039, 0.035); // #0A0A09
    vec3 darkSlate  = vec3(0.092, 0.088, 0.080); // warm smoked stone
    vec3 darkAccent = vec3(0.910, 0.365, 0.149); // #E85D26
    vec3 colDark = darkBg;
    colDark = mix(colDark, darkSlate, dB * 0.65 + horizon * 0.22);
    colDark += darkAccent * (dA * 0.17 + dC * 0.08);

    // Light theme: warm cotton rag paper + faint sunlit blush wash
    vec3 lightBg     = vec3(0.965, 0.953, 0.925); // #F6F3EC
    vec3 lightWash   = vec3(0.914, 0.890, 0.847); // #E9E3D8
    vec3 lightAccent = vec3(0.788, 0.275, 0.086); // #C94616
    vec3 colLight = lightBg;
    colLight = mix(colLight, lightWash, dB * 0.55 + horizon * 0.18);
    colLight = mix(colLight, lightAccent, dA * 0.085 + dC * 0.04);

    vec3 color = mix(colDark, colLight, uTheme);

    // Subtle edge falloff
    float vig = smoothstep(1.38, 0.25, length(p * vec2(0.78, 1.0)));
    vec3 edge = mix(darkBg, lightBg, uTheme);
    color = mix(edge, color, vig * 0.92);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function HeroShaderCanvas({ theme }: HeroShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme === 'light' ? 1 : 0);
  const prefersReduced = useReducedMotionPref();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    themeRef.current = theme === 'light' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    if (prefersReduced || !containerRef.current) {
      setFallback(true);
      return;
    }

    const container = containerRef.current;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
      uPointer: { value: new THREE.Vector2(0.72, 0.56) },
      uTheme: { value: themeRef.current },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetPointer = new THREE.Vector2(0.72, 0.56);
    let inView = true;
    let pageVisible = !document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = e.clientX / Math.max(window.innerWidth, 1);
      targetPointer.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleVisibility = () => {
      pageVisible = !document.hidden;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || !pageVisible) return;

      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uPointer.value.lerp(targetPointer, 0.05);
      const targetTheme = themeRef.current;
      const diff = targetTheme - uniforms.uTheme.value;
      uniforms.uTheme.value = Math.abs(diff) < 0.01 ? targetTheme : uniforms.uTheme.value + diff * 0.25;
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReduced]);

  if (fallback) {
    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse 60% 55% at 75% 36%, rgba(232,93,38,0.16) 0%, rgba(16,16,14,0.4) 50%, #0A0A09 100%)'
              : 'radial-gradient(ellipse 60% 55% at 75% 36%, rgba(201,70,22,0.1) 0%, rgba(239,235,226,0.5) 50%, #F6F3EC 100%)',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
