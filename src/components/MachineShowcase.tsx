import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Lock, Layers, ChevronRight, Wrench } from 'lucide-react';
import { PROJECTS, type MechanicalPartId, type ProjectEntry } from '../data/portfolioData';
import { ExtractedPart3D } from './ExtractedPart3D';
import {
  AyuMockup,
  LimitroomMockup,
  SyntaxLabMockup,
  VeilMockup,
  WapasMockup,
} from './ProjectMockups';

gsap.registerPlugin(ScrollTrigger);

const MACHINE_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MACHINE_FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform vec2 uTexelSize;
  uniform float uTime;
  uniform float uBrightness;
  uniform float uHighlight;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.02) discard;

    // Subtle GPU unsharp tap to preserve metallic & carbon crispness under zoom
    vec3 n = texture2D(uMap, vUv + vec2(0.0, uTexelSize.y)).rgb;
    vec3 s = texture2D(uMap, vUv - vec2(0.0, uTexelSize.y)).rgb;
    vec3 e = texture2D(uMap, vUv + vec2(uTexelSize.x, 0.0)).rgb;
    vec3 w = texture2D(uMap, vUv - vec2(uTexelSize.x, 0.0)).rgb;
    vec3 sharp = clamp(tex.rgb + (tex.rgb * 4.0 - (n + s + e + w)) * 0.18, 0.0, 1.0);

    vec3 col = sharp;
    float lum = dot(col, vec3(0.299, 0.587, 0.114));

    // Sweeping garage shop-light specular reflection across bodywork & exhaust
    float sweepPos = mod(uTime * 0.26, 2.2) - 0.55;
    float diag = vUv.x * 0.78 + vUv.y * 0.42;
    float band = exp(-pow((diag - sweepPos) * 7.2, 2.0));
    float specMask = smoothstep(0.16, 0.78, lum);
    col += vec3(0.88, 0.96, 0.92) * band * specMask * (0.28 + uHighlight * 0.22);

    // Alive pulse on Kawasaki-green trellis tubes
    float greenMask = clamp((col.g - max(col.r, col.b)) * 3.4, 0.0, 1.0);
    float pulse = 0.5 + 0.5 * sin(uTime * 2.3);
    col += vec3(0.0, 0.78, 0.32) * greenMask * (0.10 + 0.16 * pulse);

    // Subtle emerald rim energy when component is detached / focused
    if (uHighlight > 0.01) {
      float edgeGlow = smoothstep(0.25, 0.85, lum) * uHighlight * 0.14;
      col += vec3(0.0, 0.78, 0.34) * edgeGlow;
    }

    gl_FragColor = vec4(col * uBrightness, tex.a);
  }
`;

function createSpotlightConeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, 'rgba(232, 239, 235, 0.19)');
    grad.addColorStop(0.55, 'rgba(0, 200, 83, 0.05)');
    grad.addColorStop(1, 'rgba(6, 8, 7, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);
  }
  return new THREE.CanvasTexture(canvas);
}

// Timeline constants (normalized 0..1 across sticky scroll container)
const INTRO_END = 0.11;
const OUTRO_START = 0.89;
const CHAPTER_SPAN = (OUTRO_START - INTRO_END) / PROJECTS.length; // 0.156 per project

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface TimelineEval {
  chapter: number; // -1 = intro, 0..4 = projects, 5 = outro
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  detaches: Record<MechanicalPartId, number>;
  activePart: MechanicalPartId | null;
  reportOpacity: number;
}

function evaluateTimeline(p: number): TimelineEval {
  const detaches: Record<MechanicalPartId, number> = {
    cockpit: 0,
    fairing: 0,
    engine: 0,
    brakes: 0,
    gearbox: 0,
  };

  const wideCam = { x: 0.0, y: 0.36, z: 7.25, lookX: 0.0, lookY: 0.24 };

  if (p < INTRO_END) {
    const approach = smoothstep(0.05, INTRO_END, p);
    const first = PROJECTS[0].cameraTarget;
    return {
      chapter: -1,
      camX: wideCam.x + (first.x * 0.35 - wideCam.x) * approach,
      camY: wideCam.y + (first.y * 0.35 - wideCam.y) * approach,
      camZ: wideCam.z + (5.75 - wideCam.z) * approach,
      lookX: wideCam.lookX + 0.35 * approach,
      lookY: wideCam.lookY + (first.y * 0.35 - wideCam.lookY) * approach,
      detaches,
      activePart: null,
      reportOpacity: 0,
    };
  }

  if (p >= OUTRO_START) {
    const pullBack = smoothstep(OUTRO_START, 0.96, p);
    const last = PROJECTS[PROJECTS.length - 1].cameraTarget;
    return {
      chapter: 5,
      camX: last.x + (wideCam.x - last.x) * pullBack,
      camY: last.y + (wideCam.y - last.y) * pullBack,
      camZ: last.z + (7.25 - last.z) * pullBack,
      lookX: last.x + 0.85 * (1 - pullBack),
      lookY: last.y + (wideCam.lookY - last.y) * pullBack,
      detaches,
      activePart: null,
      reportOpacity: 0,
    };
  }

  const rel = p - INTRO_END;
  const idx = Math.min(PROJECTS.length - 1, Math.floor(rel / CHAPTER_SPAN));
  const local = (rel - idx * CHAPTER_SPAN) / CHAPTER_SPAN;
  const project = PROJECTS[idx];
  const target = project.cameraTarget;

  const prevTarget =
    idx === 0
      ? { x: target.x * 0.35, y: target.y * 0.35, z: 5.75 }
      : PROJECTS[idx - 1].cameraTarget;

  const camArrive = smoothstep(0.0, 0.24, local);
  const framingOffsetX = 0.88;
  const framingOffsetY = -0.14;

  const camX = prevTarget.x + (target.x - prevTarget.x) * camArrive;
  const camY = prevTarget.y + (target.y - prevTarget.y) * camArrive;
  const camZ = prevTarget.z + (target.z - prevTarget.z) * camArrive;
  const prevLookX = idx === 0 ? 0.35 : prevTarget.x + framingOffsetX;
  const lookX = prevLookX + (target.x + framingOffsetX - prevLookX) * camArrive;
  const prevLookY = idx === 0 ? target.y * 0.35 : prevTarget.y + framingOffsetY;
  const lookY = prevLookY + (target.y + framingOffsetY - prevLookY) * camArrive;

  let detach = 0;
  if (local < 0.38) {
    detach = smoothstep(0.14, 0.38, local);
  } else if (local <= 0.80) {
    detach = 1;
  } else {
    detach = 1 - smoothstep(0.80, 0.98, local);
  }

  detaches[project.partId] = detach;

  let reportOpacity = 0;
  if (local < 0.34) {
    reportOpacity = smoothstep(0.18, 0.34, local);
  } else if (local <= 0.84) {
    reportOpacity = 1;
  } else {
    reportOpacity = 1 - smoothstep(0.84, 0.96, local);
  }

  return {
    chapter: idx,
    camX,
    camY,
    camZ,
    lookX,
    lookY,
    detaches,
    activePart: detach > 0.05 ? project.partId : null,
    reportOpacity,
  };
}

function renderInteractiveMockup(id: string) {
  switch (id) {
    case 'limitroom':
      return <LimitroomMockup />;
    case 'veil':
      return <VeilMockup />;
    case 'ayu':
      return <AyuMockup />;
    case 'wapas':
      return <WapasMockup />;
    case 'syntaxlab':
      return <SyntaxLabMockup />;
    default:
      return null;
  }
}

function InspectionReportPanel({
  project,
  showMockup,
  onToggleMockup,
}: {
  project: ProjectEntry;
  showMockup: boolean;
  onToggleMockup: () => void;
}) {
  return (
    <div className="flex max-h-[calc(100vh-10rem)] flex-col overflow-y-auto border border-[#858D89]/30 bg-[#080A09]/92 p-4 shadow-2xl backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#858D89]/20 pb-2">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-3xl font-extrabold leading-none text-[#00C853]">
            {project.number}
          </span>
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#00C853]">
              {project.componentCode}
            </div>
            <div className="font-mono text-[10px] tracking-[0.14em] text-[#929B96]">
              {project.componentName}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="border border-[#00C853]/50 bg-[#00C853]/12 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#00C853]">
            {project.stageBadge}
          </span>
          <button
            type="button"
            onClick={onToggleMockup}
            className="inline-flex items-center gap-1.5 border border-[#858D89]/35 bg-[#111513] px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#E8EFEB] transition-colors hover:border-[#00C853] hover:text-[#00C853]"
          >
            <Layers className="h-3 w-3 text-[#00C853]" aria-hidden="true" />
            <span>{showMockup ? 'REPORT' : 'UI MOCKUP'}</span>
          </button>
        </div>
      </div>

      <div className="mt-2.5">
        <h3 className="font-display text-2xl font-extrabold uppercase leading-none tracking-[0.04em] text-[#E8EFEB] sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-1 text-xs font-medium leading-snug text-[#E8EFEB]/95 sm:text-[13px]">
          {project.tagline}
        </p>
      </div>

      <div className="mt-2 border-l-2 border-[#00C853] bg-[#111513]/90 px-3 py-1.5">
        <div className="font-mono text-[9px] tracking-[0.18em] text-[#00C853]">
          MECHANICAL CONNECTION // {project.componentRole.toUpperCase()}
        </div>
        <p className="mt-0.5 text-[11px] leading-snug text-[#929B96]">{project.componentConnection}</p>
      </div>

      {showMockup ? (
        <div className="mt-2.5">{renderInteractiveMockup(project.id)}</div>
      ) : (
        <div className="mt-2.5 space-y-2 text-[11px] leading-snug">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#858D89]">
                PROBLEM ADDRESSED
              </span>
              <p className="mt-0.5 text-[#929B96]">{project.problem}</p>
            </div>
            <div>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#858D89]">
                IMPLEMENTATION
              </span>
              <p className="mt-0.5 text-[#E8EFEB]/90">{project.built}</p>
            </div>
          </div>

          <div className="grid gap-3 border-y border-[#858D89]/15 py-2 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#858D89]">
                STATUS
              </span>
              <p className="mt-0.5 text-[#929B96]">{project.stage}</p>
            </div>
            <div>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#00C853]">
                CONTRIBUTION ({project.contributionType.toUpperCase()})
              </span>
              <p className="mt-0.5 text-[#E8EFEB]/90">{project.contribution}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[#858D89]/25 bg-[#111513] px-2 py-0.5 font-mono text-[9px] text-[#E8EFEB]/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#858D89]/20 pt-2">
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#E8EFEB] transition-colors hover:text-[#00C853]"
          >
            <span>VIEW REPOSITORY // {project.repoLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#00C853]" aria-hidden="true" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#929B96]">
            <Lock className="h-3.5 w-3.5 text-[#858D89]" aria-hidden="true" />
            <span>{project.repoLabel}</span>
          </span>
        )}
      </div>
    </div>
  );
}

export function MachineShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const reportOverlayRef = useRef<HTMLDivElement>(null);
  const hotspotRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);
  const [activeChapter, setActiveChapter] = useState<number>(-1);
  const [showMockupMap, setShowMockupMap] = useState<Record<string, boolean>>({});
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(PROJECTS[0].id);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setIsDesktopInteractive(mqDesktop.matches && !mqReduced.matches);
    sync();
    mqDesktop.addEventListener('change', sync);
    mqReduced.addEventListener('change', sync);
    return () => {
      mqDesktop.removeEventListener('change', sync);
      mqReduced.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!isDesktopInteractive) return;
    const track = trackRef.current;
    const mount = canvasMountRef.current;
    if (!track || !mount) return;

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060807);
    scene.fog = new THREE.FogExp2(0x060807, 0.036);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.36, 7.25);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
    const loader = new THREE.TextureLoader();

    // 1. Crisp Dark Garage Wall Backdrop (z = -4.1)
    const garageTex = loader.load('/assets/garage-dark.jpg');
    garageTex.colorSpace = THREE.SRGBColorSpace;
    garageTex.anisotropy = maxAnisotropy;
    const garageBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(21.5, 14.8),
      new THREE.MeshBasicMaterial({ map: garageTex, color: 0xedf2ef })
    );
    garageBackdrop.position.set(0, 1.35, -4.1);
    scene.add(garageBackdrop);

    // 2. Dark Seamless Concrete Floor Fade
    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 512;
    floorCanvas.height = 512;
    const fCtx = floorCanvas.getContext('2d');
    if (fCtx) {
      const grad = fCtx.createRadialGradient(256, 256, 20, 256, 256, 250);
      grad.addColorStop(0, 'rgba(28, 32, 30, 0.85)');
      grad.addColorStop(0.55, 'rgba(13, 16, 15, 0.55)');
      grad.addColorStop(1, 'rgba(6, 8, 7, 0.0)');
      fCtx.fillStyle = grad;
      fCtx.fillRect(0, 0, 512, 512);
    }
    const floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 14),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(floorCanvas),
        transparent: true,
        depthWrite: false,
      })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, -1.78, -0.5);
    scene.add(floorMesh);

    // 3. Soft Ground Contact Shadow
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 512;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const sg = sCtx.createRadialGradient(256, 64, 24, 256, 64, 248);
      sg.addColorStop(0, 'rgba(0,0,0,0.9)');
      sg.addColorStop(0.65, 'rgba(0,0,0,0.48)');
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = sg;
      sCtx.fillRect(0, 0, 512, 128);
    }
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 1.9),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, -1.76, 0.02);
    scene.add(contactShadow);

    // 4. Real Kawasaki Ninja H2R Base Chassis with Live GLSL Sheen Shader + Floor Mirror Reflection
    const BIKE_W = 7.4;
    const BIKE_H = 4.1625;
    const bikeYOffset = 0.26;

    const fullTex = loader.load('/assets/h2r-full.png');
    fullTex.colorSpace = THREE.SRGBColorSpace;
    fullTex.anisotropy = maxAnisotropy;
    fullTex.minFilter = THREE.LinearMipmapLinearFilter;
    fullTex.magFilter = THREE.LinearFilter;

    const baseUniforms = {
      uMap: { value: fullTex },
      uTexelSize: { value: new THREE.Vector2(1 / 2560, 1 / 1440) },
      uTime: { value: 0 },
      uBrightness: { value: 1.0 },
      uHighlight: { value: 0.0 },
    };
    const baseBikeMat = new THREE.ShaderMaterial({
      uniforms: baseUniforms,
      vertexShader: MACHINE_VERTEX_SHADER,
      fragmentShader: MACHINE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
    });
    const baseBikeMesh = new THREE.Mesh(new THREE.PlaneGeometry(BIKE_W, BIKE_H), baseBikeMat);
    baseBikeMesh.position.set(0, bikeYOffset, 0);
    scene.add(baseBikeMesh);

    const floorReflectionMat = new THREE.MeshBasicMaterial({
      map: fullTex,
      transparent: true,
      opacity: 0.19,
      depthWrite: false,
      color: new THREE.Color(0x9fb3a8),
    });
    const floorReflection = new THREE.Mesh(new THREE.PlaneGeometry(BIKE_W, BIKE_H), floorReflectionMat);
    floorReflection.scale.set(1, -0.7, 1);
    floorReflection.position.set(0, -3.26, -0.04);
    scene.add(floorReflection);

    // 5. Five Pixel-Aligned Sub-Assembly Meshes (GLSL Shader) + Leader Lines
    const socketMap: Record<MechanicalPartId, THREE.Vector3> = {
      cockpit: new THREE.Vector3(1.42, 0.96, 0.04),
      fairing: new THREE.Vector3(1.75, 0.34, 0.04),
      engine: new THREE.Vector3(-0.18, -0.02, 0.04),
      brakes: new THREE.Vector3(2.08, -0.76, 0.04),
      gearbox: new THREE.Vector3(-0.56, -0.66, 0.04),
    };

    const partMeshes: Record<
      MechanicalPartId,
      {
        mesh: THREE.Mesh;
        uniforms: {
          uMap: { value: THREE.Texture };
          uTexelSize: { value: THREE.Vector2 };
          uTime: { value: number };
          uBrightness: { value: number };
          uHighlight: { value: number };
        };
        socket: THREE.Vector3;
        leaderLine: THREE.Line;
        pinDot: THREE.Mesh;
      }
    > = {} as never;

    PROJECTS.forEach((proj) => {
      const pTex = loader.load(proj.partImage);
      pTex.colorSpace = THREE.SRGBColorSpace;
      pTex.anisotropy = maxAnisotropy;
      pTex.minFilter = THREE.LinearMipmapLinearFilter;
      pTex.magFilter = THREE.LinearFilter;
      const pUniforms = {
        uMap: { value: pTex },
        uTexelSize: { value: new THREE.Vector2(1 / 2560, 1 / 1440) },
        uTime: { value: 0 },
        uBrightness: { value: 1.0 },
        uHighlight: { value: 0.0 },
      };
      const pMat = new THREE.ShaderMaterial({
        uniforms: pUniforms,
        vertexShader: MACHINE_VERTEX_SHADER,
        fragmentShader: MACHINE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
      });
      const pMesh = new THREE.Mesh(new THREE.PlaneGeometry(BIKE_W, BIKE_H), pMat);
      pMesh.position.set(0, bikeYOffset, 0.02);
      scene.add(pMesh);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        socketMap[proj.partId],
        socketMap[proj.partId],
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x00c853,
        transparent: true,
        opacity: 0,
      });
      const leaderLine = new THREE.Line(lineGeo, lineMat);
      scene.add(leaderLine);

      const pinDot = new THREE.Mesh(
        new THREE.SphereGeometry(0.038, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x00c853, transparent: true, opacity: 0 })
      );
      pinDot.position.copy(socketMap[proj.partId]);
      scene.add(pinDot);

      partMeshes[proj.partId] = {
        mesh: pMesh,
        uniforms: pUniforms,
        socket: socketMap[proj.partId],
        leaderLine,
        pinDot,
      };
    });

    // 6. Volumetric Garage Light Cones & Dust Motes
    const coneTex = createSpotlightConeTexture();
    const coneMat = new THREE.MeshBasicMaterial({
      map: coneTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const cone1 = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 6.2), coneMat);
    cone1.position.set(-0.6, 1.65, 0.4);
    cone1.rotation.z = 0.12;
    const cone2 = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6.2), coneMat);
    cone2.position.set(1.5, 1.65, 0.4);
    cone2.rotation.z = -0.14;
    scene.add(cone1, cone2);

    const particleCount = 110;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 11;
      pPositions[i * 3 + 1] = Math.random() * 4.8 - 1.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 4.2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({ color: 0xd9efe2, size: 0.026, transparent: true, opacity: 0.35 })
    );
    scene.add(particles);

    // ScrollTrigger & interactive pointer state (adjusted frame of reference)
    const scrollState = { progress: 0 };
    const pointer = { targetX: 0, targetY: 0, currX: 0, currY: 0 };
    let currentSmoothProgress = 0;
    let lastReportedChapter = -99;

    const onPointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollState.progress = self.progress;
      },
    });

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3();
    const projVec = new THREE.Vector3();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      currentSmoothProgress += (scrollState.progress - currentSmoothProgress) * 0.14;
      pointer.currX += (pointer.targetX - pointer.currX) * 0.06;
      pointer.currY += (pointer.targetY - pointer.currY) * 0.06;

      const state = evaluateTimeline(currentSmoothProgress);

      if (state.chapter !== lastReportedChapter) {
        lastReportedChapter = state.chapter;
        setActiveChapter(state.chapter);
      }

      if (reportOverlayRef.current) {
        reportOverlayRef.current.style.opacity = String(state.reportOpacity);
        reportOverlayRef.current.style.pointerEvents = state.reportOpacity > 0.35 ? 'auto' : 'none';
      }

      // Live gimbal drift + pointer-driven adjusted frame of reference
      const gimbalX = Math.sin(elapsed * 0.5) * 0.09 + pointer.currX * 0.24;
      const gimbalY = Math.cos(elapsed * 0.42) * 0.045 - pointer.currY * 0.11;

      camera.position.set(state.camX + gimbalX, state.camY + gimbalY, state.camZ);
      lookTarget.set(state.lookX + pointer.currX * 0.07, state.lookY - pointer.currY * 0.04, 0);
      camera.lookAt(lookTarget);

      // Keep main H2R alive with subtle breathing suspension & shader sheen
      const maxDetach = Math.max(...Object.values(state.detaches));
      const hoverY = Math.sin(elapsed * 1.1) * 0.01 * (1 - maxDetach * 0.5);
      baseBikeMesh.position.y = bikeYOffset + hoverY;
      baseBikeMesh.rotation.y = pointer.currX * -0.028 * (1 - maxDetach * 0.4);

      baseUniforms.uTime.value = elapsed;
      baseUniforms.uBrightness.value = 1.0 - maxDetach * 0.66;
      floorReflectionMat.opacity = 0.19 * (1 - maxDetach * 0.48);

      // Update each of the 5 separated component meshes with continuous levitation & shader glow
      PROJECTS.forEach((proj) => {
        const entry = partMeshes[proj.partId];
        const d = state.detaches[proj.partId];
        const t = proj.cameraTarget;
        const isThisActive = state.activePart === proj.partId;

        const floatOffset = d > 0.05 ? Math.sin(elapsed * 1.65) * 0.028 * d : 0;
        const floatYaw = d > 0.05 ? Math.cos(elapsed * 1.2) * 0.045 * d : 0;

        entry.mesh.position.set(
          d * t.detachX,
          bikeYOffset + hoverY + d * t.detachY + floatOffset,
          0.02 + d * t.detachZ
        );
        entry.mesh.rotation.set(
          d * 0.06,
          d * -0.16 + floatYaw + pointer.currX * -0.03,
          d * 0.03
        );

        entry.uniforms.uTime.value = elapsed;
        entry.uniforms.uHighlight.value = d;
        entry.uniforms.uBrightness.value = state.activePart && !isThisActive ? 0.34 : 1.0;

        const lineMat = entry.leaderLine.material as THREE.LineBasicMaterial;
        const dotMat = entry.pinDot.material as THREE.MeshBasicMaterial;
        lineMat.opacity = d * (0.72 + 0.28 * Math.sin(elapsed * 3.0));
        dotMat.opacity = d * 0.95;

        if (d > 0.01) {
          const endPos = new THREE.Vector3(
            entry.socket.x + d * t.detachX,
            entry.socket.y + d * t.detachY + floatOffset,
            entry.socket.z + d * t.detachZ
          );
          entry.leaderLine.geometry.setFromPoints([entry.socket, endPos]);
        }

        // Project 3D socket coordinate onto screen for interactive hotspot pins during overview/outro
        const btn = hotspotRefs.current[proj.id];
        if (btn) {
          if (state.chapter === -1 || state.chapter === 5) {
            projVec.copy(entry.socket);
            projVec.y += hoverY;
            projVec.project(camera);
            const sx = (projVec.x * 0.5 + 0.5) * 100;
            const sy = (-projVec.y * 0.5 + 0.5) * 100;
            btn.style.left = `${sx}%`;
            btn.style.top = `${sy}%`;
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'auto';
          } else {
            btn.style.opacity = '0';
            btn.style.pointerEvents = 'none';
          }
        }
      });

      cone1.rotation.z = 0.12 + Math.sin(elapsed * 0.35) * 0.02;
      cone2.rotation.z = -0.14 + Math.cos(elapsed * 0.32) * 0.02;
      particles.rotation.y = elapsed * 0.018;

      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      trigger.kill();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [isDesktopInteractive]);

  const jumpToChapter = (chapterIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = track.offsetHeight - window.innerHeight;
    let targetProgress = 0.02;
    if (chapterIndex >= 0 && chapterIndex < PROJECTS.length) {
      targetProgress = INTRO_END + (chapterIndex + 0.52) * CHAPTER_SPAN;
    } else if (chapterIndex === 5) {
      targetProgress = 0.97;
    }
    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const toggleMockup = (id: string) => {
    setShowMockupMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeProject =
    activeChapter >= 0 && activeChapter < PROJECTS.length ? PROJECTS[activeChapter] : null;

  return (
    <section id="projects" className="relative bg-[#060807]">
      {isDesktopInteractive ? (
        <div ref={trackRef} className="relative h-[760vh]">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            {/* WebGL Three.js Garage + Live Shader-Animated H2R Scene */}
            <div ref={canvasMountRef} className="absolute inset-0 h-full w-full" />

            {/* Subtle top & bottom garage gradient vignette */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060807]/90 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060807]/95 to-transparent"
              aria-hidden="true"
            />

            {/* Interactive Mechanical Hotspots Projected onto the Full H2R */}
            <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
              {PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  ref={(el) => {
                    hotspotRefs.current[proj.id] = el;
                  }}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
                  style={{ opacity: 0 }}
                  aria-label={`Inspect ${proj.componentName} — ${proj.name}`}
                >
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[#00C853] bg-[#080A09]/80 shadow-[0_0_16px_rgba(0,200,83,0.45)] transition-transform group-hover:scale-125">
                    <span className="h-2 w-2 rounded-full bg-[#00C853]" />
                    <span className="absolute inset-0 animate-ping rounded-full border border-[#00C853]/60" />
                  </span>
                  <span className="pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 whitespace-nowrap border border-[#00C853]/50 bg-[#080A09]/92 px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-[#E8EFEB] opacity-0 transition-opacity group-hover:opacity-100">
                    {proj.number} // {proj.partId.toUpperCase()} → {proj.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Phase 1 Intro Title Overlay */}
            {activeChapter === -1 && (
              <div className="pointer-events-none absolute inset-x-0 top-20 z-20 mx-auto max-w-7xl px-8 pr-32 xl:pr-36">
                <div className="max-w-2xl border-l-2 border-[#00C853] bg-[#080A09]/72 px-5 py-4 backdrop-blur-sm">
                  <span className="font-mono text-[11px] tracking-[0.24em] text-[#00C853]">
                    03 // MACHINE DISASSEMBLY EXHIBITION
                  </span>
                  <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB] xl:text-5xl">
                    EVERY MACHINE HAS A STORY. THIS ONE IS BUILT FROM MY WORK.
                  </h2>
                  <p className="mt-2 font-mono text-xs tracking-[0.14em] text-[#929B96]">
                    SCROLL OR CLICK ANY GREEN COMPONENT PIN ON THE H2R TO DISASSEMBLE AND INSPECT.
                  </p>
                </div>
              </div>
            )}

            {/* Phase 6 Reassembly Wide-Shot Overlay */}
            {activeChapter === 5 && (
              <div className="pointer-events-none absolute inset-x-0 top-20 z-20 mx-auto max-w-7xl px-8 pr-32 xl:pr-36">
                <div className="max-w-2xl border-l-2 border-[#00C853] bg-[#080A09]/75 px-5 py-4 backdrop-blur-sm">
                  <span className="font-mono text-[11px] tracking-[0.24em] text-[#00C853]">
                    REASSEMBLY COMPLETE // 05 OF 05 SYSTEMS
                  </span>
                  <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB]">
                    ONE MACHINE. FIVE ENGINEERING SYSTEMS.
                  </h2>
                  <p className="mt-2 text-sm text-[#929B96]">
                    Cockpit telemetry, carbon privacy shell, engine diagnostics, safety braking,
                    and transmission rules—reassembled into a complete engineering body of work.
                  </p>
                </div>
              </div>
            )}

            {/* Active Project Inspection Composition (Left: 3D Extracted Part | Right: Inspection Report) */}
            <div
              ref={reportOverlayRef}
              className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-7xl items-center px-8 pb-20 pt-20 pr-32 xl:pr-36"
              style={{ opacity: 0 }}
            >
              {activeProject && (
                <div className="grid w-full items-center gap-6 lg:grid-cols-12">
                  <div className="pointer-events-auto lg:col-span-6">
                    <div className="relative flex flex-col justify-between">
                      <div className="mt-28 w-full max-w-[380px] border border-[#00C853]/35 bg-[#080A09]/82 p-3 backdrop-blur-md xl:mt-36">
                        <div className="flex items-center justify-between border-b border-[#858D89]/20 pb-1.5 font-mono text-[9px] tracking-[0.18em]">
                          <span className="text-[#00C853]">
                            EXTRACTED ASSEMBLY // {activeProject.partId.toUpperCase()}
                          </span>
                          <span className="text-[#858D89]">3D PBR VIEW</span>
                        </div>
                        <ExtractedPart3D
                          partId={activeProject.partId}
                          active
                          className="h-[195px] w-full"
                        />
                        <div className="flex items-center justify-between border-t border-[#858D89]/15 pt-1.5 font-mono text-[9px] text-[#929B96]">
                          <span>{activeProject.componentName}</span>
                          <span className="text-[#00C853]">DETACHED</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-auto lg:col-span-6">
                    <InspectionReportPanel
                      project={activeProject}
                      showMockup={Boolean(showMockupMap[activeProject.id])}
                      onToggleMockup={() => toggleMockup(activeProject.id)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Component Quick-Jump Telemetry Dock */}
            <div className="absolute inset-x-0 bottom-4 z-30 mx-auto max-w-7xl px-8 pr-32 xl:pr-36">
              <div className="flex flex-nowrap items-center justify-between gap-1 overflow-x-auto border border-[#858D89]/25 bg-[#080A09]/92 px-2.5 py-1.5 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => jumpToChapter(-1)}
                  className={`shrink-0 whitespace-nowrap px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                    activeChapter === -1
                      ? 'bg-[#00C853] font-semibold text-[#080A09]'
                      : 'text-[#929B96] hover:text-[#E8EFEB]'
                  }`}
                >
                  00 // MACHINE
                </button>
                {PROJECTS.map((proj, idx) => {
                  const isCurrent = activeChapter === idx;
                  const shortTitle =
                    proj.id === 'wapas' ? 'W.A.P.A.S.' : proj.id === 'veil' ? 'VEIL' : proj.name;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] transition-colors ${
                        isCurrent
                          ? 'bg-[#00C853] font-semibold text-[#080A09]'
                          : 'text-[#929B96] hover:text-[#E8EFEB]'
                      }`}
                    >
                      <span>{proj.number}</span>
                      <span>{shortTitle}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => jumpToChapter(5)}
                  className={`shrink-0 whitespace-nowrap px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                    activeChapter === 5
                      ? 'bg-[#00C853] font-semibold text-[#080A09]'
                      : 'text-[#929B96] hover:text-[#E8EFEB]'
                  }`}
                >
                  06 // FULL
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= MOBILE / TABLET / REDUCED-MOTION FALLBACK ================= */
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="mb-10 border border-[#858D89]/25 bg-[#0B0E0D] p-5 sm:p-7">
            <div className="border-l-2 border-[#00C853] pl-4">
              <span className="font-mono text-[11px] tracking-[0.24em] text-[#00C853]">
                03 // MACHINE DISASSEMBLY EXHIBITION
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB] sm:text-5xl">
                EVERY MACHINE HAS A STORY. THIS ONE IS BUILT FROM MY WORK.
              </h2>
            </div>

            <div className="relative mt-6 overflow-hidden border border-[#858D89]/25 bg-[#060807]">
              <img
                src="/assets/garage-dark.jpg"
                alt="Dark high-performance engineering motorcycle garage"
                className="h-56 w-full object-cover opacity-75 sm:h-72"
              />
              <img
                src="/assets/h2r-3quarter.png"
                alt="Kawasaki Ninja H2R carbon-fibre superbike parked in engineering garage"
                className="absolute inset-0 m-auto max-h-[84%] max-w-[90%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.95)]"
              />
            </div>
            <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-[#929B96]">
              EACH COMPONENT OF THE NINJA H2R MAPS TO A VERIFIED ENGINEERING BUILD BELOW.
            </p>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((project) => {
              const isExpanded = mobileExpandedId === project.id;
              return (
                <article
                  key={project.id}
                  className="border border-[#858D89]/25 bg-[#111513] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#858D89]/20 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-4xl font-extrabold text-[#00C853]">
                        {project.number}
                      </span>
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.18em] text-[#00C853]">
                          {project.componentCode}
                        </div>
                        <h3 className="font-display text-2xl font-extrabold uppercase text-[#E8EFEB]">
                          {project.name}
                        </h3>
                      </div>
                    </div>
                    <span className="border border-[#00C853]/50 bg-[#00C853]/10 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.16em] text-[#00C853]">
                      {project.stageBadge}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-center">
                    <div className="relative overflow-hidden border border-[#858D89]/20 bg-[#060807] p-3 md:col-span-5">
                      <div className="mb-1 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-[#858D89]">
                        <span className="flex items-center gap-1 text-[#00C853]">
                          <Wrench className="h-3 w-3" aria-hidden="true" />
                          {project.componentName}
                        </span>
                      </div>
                      <img
                        src={project.partImage}
                        alt={`Extracted ${project.componentName} from Kawasaki Ninja H2R`}
                        className="mx-auto h-44 w-full object-contain"
                      />
                    </div>

                    <div className="md:col-span-7">
                      <p className="text-sm font-medium leading-relaxed text-[#E8EFEB]">
                        {project.tagline}
                      </p>
                      <p className="mt-2 border-l-2 border-[#00C853] pl-3 text-xs leading-relaxed text-[#929B96]">
                        {project.componentConnection}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#858D89]/25 bg-[#080A09] px-2 py-0.5 font-mono text-[10px] text-[#E8EFEB]/90"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setMobileExpandedId(isExpanded ? null : project.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#00C853]"
                        >
                          <span>{isExpanded ? 'HIDE DETAILS' : 'INSPECT BUILD DOSSIER'}</span>
                          <ChevronRight
                            className={`h-3.5 w-3.5 transition-transform ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 space-y-3 border-t border-[#858D89]/20 pt-4 text-xs">
                      <p className="text-[#929B96]">
                        <strong className="font-mono text-[10px] text-[#E8EFEB]">PROBLEM: </strong>
                        {project.problem}
                      </p>
                      <p className="text-[#E8EFEB]/90">
                        <strong className="font-mono text-[10px] text-[#E8EFEB]">BUILT: </strong>
                        {project.built}
                      </p>
                      <p className="text-[#929B96]">
                        <strong className="font-mono text-[10px] text-[#00C853]">
                          CONTRIBUTION:{' '}
                        </strong>
                        {project.contribution}
                      </p>
                      <div className="pt-2">{renderInteractiveMockup(project.id)}</div>
                      <div className="pt-2">
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-[11px] text-[#E8EFEB] hover:text-[#00C853]"
                          >
                            <span>VIEW REPO // {project.repoLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#00C853]" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#929B96]">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{project.repoLabel}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
