import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { MechanicalPartId } from '../data/portfolioData';

interface ExtractedPart3DProps {
  partId: MechanicalPartId;
  active?: boolean;
  className?: string;
}

function createCarbonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#101412';
    ctx.fillRect(0, 0, 64, 64);
    for (let y = 0; y < 64; y += 8) {
      for (let x = 0; x < 64; x += 8) {
        ctx.fillStyle = (x + y) % 16 === 0 ? '#1e2421' : '#0b0e0c';
        ctx.fillRect(x, y, 4, 4);
        ctx.fillRect(x + 4, y + 4, 4, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function createCockpitScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070a09';
    ctx.fillRect(0, 0, 512, 320);

    // Subtle telemetry grid
    ctx.strokeStyle = 'rgba(133,141,137,0.18)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }

    // RPM / Quota arc
    ctx.beginPath();
    ctx.arc(165, 195, 110, Math.PI * 0.85, Math.PI * 1.95);
    ctx.strokeStyle = '#1c2420';
    ctx.lineWidth = 16;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(165, 195, 110, Math.PI * 0.85, Math.PI * 1.62);
    ctx.strokeStyle = '#00C853';
    ctx.lineWidth = 16;
    ctx.stroke();

    ctx.fillStyle = '#E8EFEB';
    ctx.font = 'bold 42px monospace';
    ctx.fillText('78%', 124, 206);
    ctx.fillStyle = '#929B96';
    ctx.font = '14px monospace';
    ctx.fillText('QUOTA WINDOW', 112, 232);

    // Right status bars
    const bars = [
      { label: 'CODEX CLI', pct: 0.78, y: 82 },
      { label: 'CLAUDE CODE', pct: 0.64, y: 152 },
      { label: 'ANTIGRAVITY', pct: 0.91, y: 222 },
    ];
    bars.forEach((b) => {
      ctx.fillStyle = '#E8EFEB';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(b.label, 305, b.y);
      ctx.fillStyle = '#181e1b';
      ctx.fillRect(305, b.y + 10, 170, 14);
      ctx.fillStyle = '#00C853';
      ctx.fillRect(305, b.y + 10, Math.round(170 * b.pct), 14);
    });
  }
  return new THREE.CanvasTexture(canvas);
}

function buildGearGeometry(teeth: number, outerR: number, innerR: number, thickness: number) {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.48;
    const a3 = a0 + step * 0.70;
    const rRoot = outerR * 0.85;
    if (i === 0) {
      shape.moveTo(Math.cos(a0) * rRoot, Math.sin(a0) * rRoot);
    } else {
      shape.lineTo(Math.cos(a0) * rRoot, Math.sin(a0) * rRoot);
    }
    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * rRoot, Math.sin(a3) * rRoot);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function ExtractedPart3D({ partId, active = true, className = '' }: ExtractedPart3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0, 0.35, 4.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Studio garage lighting
    const ambient = new THREE.AmbientLight(0xc8d2cd, 0.9);
    const keyLight = new THREE.DirectionalLight(0xf2f7f4, 2.4);
    keyLight.position.set(3.2, 4.2, 4.0);
    const rimLight = new THREE.DirectionalLight(0x00c853, 1.45);
    rimLight.position.set(-3.5, 1.2, -2.5);
    const fillLight = new THREE.PointLight(0x8fa39a, 1.2, 12);
    fillLight.position.set(-2.5, -1.5, 3.0);
    scene.add(ambient, keyLight, rimLight, fillLight);

    // Shared PBR materials
    const carbonTex = createCarbonTexture();
    const carbonMat = new THREE.MeshStandardMaterial({
      map: carbonTex,
      roughness: 0.36,
      metalness: 0.45,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x9aa39f,
      roughness: 0.24,
      metalness: 0.92,
    });
    const darkAlloyMat = new THREE.MeshStandardMaterial({
      color: 0x1b211e,
      roughness: 0.42,
      metalness: 0.78,
    });
    const greenAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x00c853,
      roughness: 0.3,
      metalness: 0.65,
      emissive: 0x003d19,
      emissiveIntensity: 0.45,
    });

    const root = new THREE.Group();
    scene.add(root);

    // Animation hooks
    const animatedMeshes: { mesh: THREE.Object3D; axis: 'x' | 'y' | 'z'; speed: number }[] = [];
    const floatLayers: { mesh: THREE.Object3D; baseZ: number; amp: number }[] = [];

    if (partId === 'cockpit') {
      // Instrument Cluster Housing + Backlit TFT + Clip-on Bar
      const housing = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.26, 0.24), darkAlloyMat);
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.22, 1.32, 0.08), carbonMat);
      bezel.position.z = 0.1;

      const screenTex = createCockpitScreenTexture();
      const screenMat = new THREE.MeshStandardMaterial({
        map: screenTex,
        emissiveMap: screenTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.75,
        roughness: 0.18,
      });
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.94, 1.08), screenMat);
      screen.position.z = 0.145;

      // Top carbon visor cowl
      const visor = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.16, 0.48), carbonMat);
      visor.position.set(0, 0.68, 0.16);
      visor.rotation.x = 0.24;

      // Clip-on stem & green CNC preload bolts
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.75, 24), steelMat);
      stem.position.set(0, -0.82, -0.1);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.75, 20), darkAlloyMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, -0.88, -0.1);

      [-0.75, 0.75].forEach((bx) => {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.14, 6), greenAnodizedMat);
        bolt.position.set(bx, -0.78, -0.1);
        root.add(bolt);
      });

      root.add(housing, bezel, screen, visor, stem, bar);
    } else if (partId === 'fairing') {
      // Exploded 3-layer Carbon-Fibre Aero Fairing Shell
      const outerShape = new THREE.Shape();
      outerShape.moveTo(-1.35, -0.65);
      outerShape.lineTo(1.25, -0.45);
      outerShape.lineTo(1.48, 0.42);
      outerShape.lineTo(0.25, 0.85);
      outerShape.lineTo(-1.15, 0.48);
      outerShape.closePath();

      const innerGeo = new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelSize: 0.03,
        bevelThickness: 0.03,
      });
      innerGeo.center();

      const backShield = new THREE.Mesh(innerGeo, darkAlloyMat);
      backShield.position.z = -0.45;

      const midStructure = new THREE.Mesh(innerGeo, greenAnodizedMat.clone());
      (midStructure.material as THREE.MeshStandardMaterial).wireframe = true;
      midStructure.position.z = 0;

      const outerCarbon = new THREE.Mesh(innerGeo, carbonMat);
      outerCarbon.position.z = 0.48;

      // Dual Aero Winglets on outer shell
      const wingGeo = new THREE.BoxGeometry(0.95, 0.06, 0.36);
      const wingTop = new THREE.Mesh(wingGeo, carbonMat);
      wingTop.position.set(0.55, 0.32, 0.68);
      wingTop.rotation.set(0.15, -0.18, 0.14);
      const wingLow = new THREE.Mesh(wingGeo, steelMat);
      wingLow.position.set(0.48, -0.05, 0.65);
      wingLow.rotation.set(0.15, -0.18, 0.08);

      root.add(backShield, midStructure, outerCarbon, wingTop, wingLow);
      floatLayers.push(
        { mesh: backShield, baseZ: -0.45, amp: -0.12 },
        { mesh: outerCarbon, baseZ: 0.48, amp: 0.15 },
      );
    } else if (partId === 'engine') {
      // Supercharger Volute Casing + Spinning Impeller + Trellis Struts
      const casing = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.22, 20, 48), darkAlloyMat);
      const backPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.16, 40), steelMat);
      backPlate.rotation.x = Math.PI / 2;
      backPlate.position.z = -0.14;

      const impellerGroup = new THREE.Group();
      const hub = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.42, 24), steelMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.z = 0.12;
      impellerGroup.add(hub);

      const bladeCount = 12;
      for (let i = 0; i < bladeCount; i++) {
        const angle = (i / bladeCount) * Math.PI * 2;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.22), steelMat);
        blade.position.set(Math.cos(angle) * 0.45, Math.sin(angle) * 0.45, 0.04);
        blade.rotation.set(0.32, 0, angle);
        impellerGroup.add(blade);
      }

      // Trellis frame tubes surrounding core
      const tubeGeo = new THREE.CylinderGeometry(0.055, 0.055, 2.35, 16);
      const strut1 = new THREE.Mesh(tubeGeo, greenAnodizedMat);
      strut1.position.set(-0.92, 0, 0.18);
      strut1.rotation.z = -0.35;
      const strut2 = new THREE.Mesh(tubeGeo, greenAnodizedMat);
      strut2.position.set(0.92, 0, 0.18);
      strut2.rotation.z = 0.35;

      root.add(casing, backPlate, impellerGroup, strut1, strut2);
      animatedMeshes.push({ mesh: impellerGroup, axis: 'z', speed: 1.4 });
    } else if (partId === 'brakes') {
      // Drilled Floating Brake Rotor + Radial Monobloc Caliper
      const rotorGroup = new THREE.Group();
      const outerRing = new THREE.Mesh(new THREE.RingGeometry(0.78, 1.24, 56), steelMat);
      const discBody = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 0.07, 56), steelMat);
      discBody.rotation.x = Math.PI / 2;

      const carrier = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.1, 32), darkAlloyMat);
      carrier.rotation.x = Math.PI / 2;

      rotorGroup.add(discBody, outerRing, carrier);

      // Carrier bobbins & cooling holes
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const bobbin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16), greenAnodizedMat);
        bobbin.rotation.x = Math.PI / 2;
        bobbin.position.set(Math.cos(a) * 0.76, Math.sin(a) * 0.76, 0);
        rotorGroup.add(bobbin);
      }

      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const rHole = i % 2 === 0 ? 0.96 : 1.09;
        const holeDot = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.085, 10), darkAlloyMat);
        holeDot.rotation.x = Math.PI / 2;
        holeDot.position.set(Math.cos(a) * rHole, Math.sin(a) * rHole, 0);
        rotorGroup.add(holeDot);
      }

      // Stationary Radial Caliper straddling top-right arc
      const caliper = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.92, 0.36), steelMat);
      const accent = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.64, 0.39), greenAnodizedMat);
      accent.position.x = 0.18;
      caliper.add(body, accent);
      caliper.position.set(0.92, 0.62, 0);
      caliper.rotation.z = -0.52;

      root.add(rotorGroup, caliper);
      animatedMeshes.push({ mesh: rotorGroup, axis: 'z', speed: 0.75 });
    } else if (partId === 'gearbox') {
      // Interlocking Multi-Shaft Transmission Gears
      const g1 = new THREE.Mesh(buildGearGeometry(18, 0.86, 0.24, 0.24), steelMat);
      g1.position.set(-0.56, 0.18, 0);

      const g2 = new THREE.Mesh(buildGearGeometry(12, 0.58, 0.18, 0.26), darkAlloyMat);
      g2.position.set(0.76, 0.18, 0);
      g2.rotation.z = Math.PI / 12;

      const g3 = new THREE.Mesh(buildGearGeometry(14, 0.66, 0.2, 0.24), steelMat);
      g3.position.set(0.12, -0.78, 0.16);

      // Spline shafts & green retention rings
      [
        [-0.56, 0.18],
        [0.76, 0.18],
        [0.12, -0.78],
      ].forEach(([sx, sy]) => {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.68, 20), steelMat);
        shaft.rotation.x = Math.PI / 2;
        shaft.position.set(sx, sy, 0);
        const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 12, 24), greenAnodizedMat);
        collar.position.set(sx, sy, 0.24);
        root.add(shaft, collar);
      });

      root.add(g1, g2, g3);
      animatedMeshes.push(
        { mesh: g1, axis: 'z', speed: 0.55 },
        { mesh: g2, axis: 'z', speed: -0.825 }, // 18/12 exact ratio!
        { mesh: g3, axis: 'z', speed: 0.7 },
      );
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const clock = new THREE.Clock();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const renderFrame = () => {
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion && active) {
        root.rotation.y = Math.sin(elapsed * 0.65) * 0.32;
        root.rotation.x = Math.cos(elapsed * 0.45) * 0.12 - 0.08;

        for (const item of animatedMeshes) {
          item.mesh.rotation[item.axis] += item.speed * dt;
        }
        for (const layer of floatLayers) {
          layer.mesh.position.z = layer.baseZ + Math.sin(elapsed * 1.1) * layer.amp;
        }
      } else {
        root.rotation.set(-0.14, 0.28, 0);
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        raf = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [partId, active]);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
