import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ThemeMode } from '../../types/portfolio';
import { useReducedMotionPref } from '../../hooks/useReducedMotion';

interface HeroArchitectureSceneProps {
  theme: ThemeMode;
}

/**
 * Custom Three.js 3D Connected Systems Sculpture representing
 * Java Microservices Architecture: a central Service Registry core (Eureka)
 * connected to 7 orbiting service nodes with traveling signal packets (OpenFeign).
 */
export function HeroArchitectureScene({ theme }: HeroArchitectureSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const prefersReduced = useReducedMotionPref();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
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
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / Math.max(height, 1), 0.1, 100);
    camera.position.set(0, 0.9, 8.6);
    camera.lookAt(0, 0, 0);

    // Master tilted architectural group
    const root = new THREE.Group();
    root.rotation.x = 0.24;
    root.rotation.z = -0.14;
    scene.add(root);

    // Lighting — crisp cool studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x8cb2ff, 1.8);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x8b6dff, 1.2);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);
    const cyanPoint = new THREE.PointLight(0x22d3ee, 1.4, 14);
    cyanPoint.position.set(0, 0.2, 2.5);
    scene.add(cyanPoint);

    // Theme-linked materials
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b6cff,
      emissive: 0x1d3fc4,
      emissiveIntensity: 0.45,
      roughness: 0.22,
      metalness: 0.65,
      clearcoat: 1,
      transparent: true,
      opacity: 0.92,
    });

    const coreWireMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.55,
    });

    const ringMatPrimary = new THREE.MeshBasicMaterial({
      color: 0x3b6cff,
      transparent: true,
      opacity: 0.26,
    });

    const ringMatSecondary = new THREE.MeshBasicMaterial({
      color: 0x7c5cff,
      transparent: true,
      opacity: 0.22,
    });

    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: 0x162244,
      emissive: 0x3b6cff,
      emissiveIntensity: 0.22,
      roughness: 0.25,
      metalness: 0.72,
      clearcoat: 0.9,
    });

    const nodeAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x7c5cff,
      emissive: 0x5634d6,
      emissiveIntensity: 0.4,
      roughness: 0.22,
      metalness: 0.65,
    });

    const nodeWireMat = new THREE.LineBasicMaterial({
      color: 0x9bb8ff,
      transparent: true,
      opacity: 0.45,
    });

    const conduitMat = new THREE.LineBasicMaterial({
      color: 0x5b86ff,
      transparent: true,
      opacity: 0.34,
    });

    const packetMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

    // Central Discovery Core (Octahedral Registry prism)
    const coreGroup = new THREE.Group();
    const coreGeo = new THREE.OctahedronGeometry(0.76, 0);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    const coreEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.06, 0)), coreWireMat);
    coreGroup.add(coreMesh, coreEdges);
    root.add(coreGroup);

    // Three precision orbital rings
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.012, 12, 128), ringMatPrimary);
    ring1.rotation.x = Math.PI / 2;
    root.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.92, 0.01, 12, 128), ringMatSecondary);
    ring2.rotation.x = Math.PI / 2 + 0.48;
    ring2.rotation.y = 0.28;
    root.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.008, 10, 96), ringMatPrimary);
    ring3.rotation.x = Math.PI / 2 - 0.55;
    ring3.rotation.y = -0.35;
    root.add(ring3);

    // 7 Floating Microservice Nodes on layered radii + conduits + traveling signal packets
    const nodeCount = 7;
    const nodeGeo = new THREE.BoxGeometry(0.38, 0.38, 0.38);
    const nodeEdgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.46, 0.46, 0.46));
    const packetGeo = new THREE.SphereGeometry(0.055, 12, 12);

    interface ServiceOrb {
      pivot: THREE.Group;
      mesh: THREE.Group;
      basePos: THREE.Vector3;
      linePos: Float32Array;
      lineGeo: THREE.BufferGeometry;
      packet: THREE.Mesh;
      phase: number;
      speed: number;
    }

    const orbs: ServiceOrb[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = i % 2 === 0 ? 2.55 : 2.92;
      const yOffset = Math.sin(angle * 2) * 0.72;
      const basePos = new THREE.Vector3(Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius);

      const pivot = new THREE.Group();
      const meshGroup = new THREE.Group();
      const box = new THREE.Mesh(nodeGeo, i === 0 || i === 4 ? nodeAccentMat : nodeMat);
      const wire = new THREE.LineSegments(nodeEdgeGeo, nodeWireMat);
      meshGroup.add(box, wire);
      meshGroup.position.copy(basePos);
      pivot.add(meshGroup);

      // Conduit line from origin (core) to node
      const linePos = new Float32Array([0, 0, 0, basePos.x, basePos.y, basePos.z]);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      const conduit = new THREE.Line(lineGeo, conduitMat);
      pivot.add(conduit);

      // Inter-service packet moving along conduit
      const packet = new THREE.Mesh(packetGeo, packetMat);
      pivot.add(packet);

      root.add(pivot);
      orbs.push({
        pivot,
        mesh: meshGroup,
        basePos,
        linePos,
        lineGeo,
        packet,
        phase: (i / nodeCount) * Math.PI * 2,
        speed: 0.48 + (i % 3) * 0.14,
      });
    }

    // Ring neighbor edges connecting the 7 services
    const meshNetGeo = new THREE.BufferGeometry();
    const netVerts: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const a = orbs[i].basePos;
      const b = orbs[(i + 1) % nodeCount].basePos;
      netVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
    meshNetGeo.setAttribute('position', new THREE.Float32BufferAttribute(netVerts, 3));
    const meshNet = new THREE.LineSegments(meshNetGeo, new THREE.LineBasicMaterial({
      color: 0x7c5cff,
      transparent: true,
      opacity: 0.22,
    }));
    root.add(meshNet);

    const applyThemePalette = (t: ThemeMode) => {
      if (t === 'light') {
        coreMat.color.setHex(0x1e4ed8);
        coreMat.emissive.setHex(0x173eb0);
        coreMat.emissiveIntensity = 0.22;
        coreWireMat.color.setHex(0x0891b2);
        coreWireMat.opacity = 0.52;
        ringMatPrimary.color.setHex(0x1e4ed8);
        ringMatPrimary.opacity = 0.28;
        ringMatSecondary.color.setHex(0x5b3fd9);
        ringMatSecondary.opacity = 0.22;
        nodeMat.color.setHex(0xffffff);
        nodeMat.emissive.setHex(0x1e4ed8);
        nodeMat.emissiveIntensity = 0.14;
        nodeAccentMat.color.setHex(0x5b3fd9);
        nodeAccentMat.emissive.setHex(0x4a31b5);
        nodeWireMat.color.setHex(0x1e4ed8);
        nodeWireMat.opacity = 0.45;
        conduitMat.color.setHex(0x1e4ed8);
        conduitMat.opacity = 0.3;
        packetMat.color.setHex(0x0891b2);
        (meshNet.material as THREE.LineBasicMaterial).color.setHex(0x5b3fd9);
        ambient.intensity = 1.1;
      } else {
        coreMat.color.setHex(0x3b6cff);
        coreMat.emissive.setHex(0x1d3fc4);
        coreMat.emissiveIntensity = 0.48;
        coreWireMat.color.setHex(0x22d3ee);
        coreWireMat.opacity = 0.55;
        ringMatPrimary.color.setHex(0x3b6cff);
        ringMatPrimary.opacity = 0.28;
        ringMatSecondary.color.setHex(0x7c5cff);
        ringMatSecondary.opacity = 0.24;
        nodeMat.color.setHex(0x152042);
        nodeMat.emissive.setHex(0x3b6cff);
        nodeMat.emissiveIntensity = 0.24;
        nodeAccentMat.color.setHex(0x7c5cff);
        nodeAccentMat.emissive.setHex(0x5634d6);
        nodeWireMat.color.setHex(0x9bb8ff);
        nodeWireMat.opacity = 0.42;
        conduitMat.color.setHex(0x5b86ff);
        conduitMat.opacity = 0.34;
        packetMat.color.setHex(0x22d3ee);
        (meshNet.material as THREE.LineBasicMaterial).color.setHex(0x7c5cff);
        ambient.intensity = 0.65;
      }
    };

    applyThemePalette(themeRef.current);
    let lastTheme = themeRef.current;

    const targetPtr = { x: 0, y: 0 };
    const currentPtr = { x: 0, y: 0 };
    let inView = true;
    let visible = !document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onResize = () => {
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onMove = (e: PointerEvent) => {
      targetPtr.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetPtr.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const onVis = () => {
      visible = !document.hidden;
    };

    const onLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };

    const observer = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.01 });
    observer.observe(container);

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    renderer.domElement.addEventListener('webglcontextlost', onLost);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || !visible) return;

      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        applyThemePalette(lastTheme);
      }

      const t = clock.getElapsedTime();
      currentPtr.x += (targetPtr.x - currentPtr.x) * 0.045;
      currentPtr.y += (targetPtr.y - currentPtr.y) * 0.045;

      root.rotation.y = t * 0.14 + currentPtr.x * 0.34;
      root.rotation.x = 0.24 + currentPtr.y * 0.16;

      coreGroup.rotation.y = -t * 0.32;
      coreGroup.rotation.x = Math.sin(t * 0.45) * 0.18;

      orbs.forEach((orb) => {
        const floatY = Math.sin(t * 1.1 + orb.phase) * 0.12;
        orb.mesh.position.y = orb.basePos.y + floatY;
        orb.mesh.rotation.x = t * 0.4 + orb.phase;
        orb.mesh.rotation.y = t * 0.55 + orb.phase;

        // Update conduit endpoint
        orb.linePos[4] = orb.mesh.position.y;
        (orb.lineGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

        // Traveling signal packet along conduit
        const progress = (t * orb.speed + orb.phase) % 1;
        orb.packet.position.set(
          orb.mesh.position.x * progress,
          orb.mesh.position.y * progress,
          orb.mesh.position.z * progress
        );
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      coreGeo.dispose();
      nodeGeo.dispose();
      nodeEdgeGeo.dispose();
      packetGeo.dispose();
      meshNetGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReduced]);

  if (fallback) {
    return (
      <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 360 360" className="h-full max-h-[380px] w-full max-w-[380px]" fill="none">
          <circle cx="180" cy="180" r="142" stroke="var(--accent-cobalt)" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="180" cy="180" r="102" stroke="var(--accent-violet)" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 8" />
          {Array.from({ length: 7 }, (_, i) => {
            const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
            const x = 180 + Math.cos(a) * 118;
            const y = 180 + Math.sin(a) * 118;
            return (
              <g key={i}>
                <line x1="180" y1="180" x2={x} y2={y} stroke="var(--accent-cobalt)" strokeOpacity="0.4" />
                <rect x={x - 10} y={y - 10} width="20" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
              </g>
            );
          })}
          <polygon points="180,148 210,180 180,212 150,180" fill="var(--accent-cobalt)" fillOpacity="0.2" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <circle cx="180" cy="180" r="6" fill="var(--accent-cyan)" />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
