import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const BIKE_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BIKE_FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uReveal;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.02) discard;

    vec3 col = tex.rgb;
    float lum = dot(col, vec3(0.299, 0.587, 0.114));

    // Sweeping overhead garage studio light reflection across metallic/carbon bodywork
    float sweepPos = mod(uTime * 0.28, 2.2) - 0.55;
    float diag = vUv.x * 0.78 + vUv.y * 0.42;
    float band = exp(-pow((diag - sweepPos) * 7.5, 2.0));
    float specMask = smoothstep(0.16, 0.78, lum);
    col += vec3(0.88, 0.96, 0.92) * band * specMask * 0.34;

    // Subtle alive pulse on Kawasaki-green tubular trellis frame pixels
    float greenMask = clamp((col.g - max(col.r, col.b)) * 3.5, 0.0, 1.0);
    float pulse = 0.5 + 0.5 * sin(uTime * 2.2);
    col += vec3(0.0, 0.78, 0.32) * greenMask * (0.12 + 0.16 * pulse);

    // Subtle rim highlight along upper silhouette edge
    float rim = smoothstep(0.35, 0.95, vUv.y) * specMask * 0.08;
    col += vec3(0.0, 0.8, 0.35) * rim;

    gl_FragColor = vec4(col * uReveal, tex.a * uReveal);
  }
`;

function createSpotlightConeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, 'rgba(232, 239, 235, 0.22)');
    grad.addColorStop(0.55, 'rgba(0, 200, 83, 0.06)');
    grad.addColorStop(1, 'rgba(6, 8, 7, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);
  }
  return new THREE.CanvasTexture(canvas);
}

export function HeroGarage3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060807);
    scene.fog = new THREE.FogExp2(0x060807, 0.036);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    // Start slightly wider for heroic entry dolly
    camera.position.set(reducedMotion ? 0.1 : -0.55, reducedMotion ? 0.1 : 0.42, reducedMotion ? 5.1 : 6.7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();

    // 1. Dark Engineering Garage Wall Backdrop (z = -4.2)
    const garageTex = loader.load('/assets/garage-dark.jpg');
    garageTex.colorSpace = THREE.SRGBColorSpace;
    const wallMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(18.5, 12.7),
      new THREE.MeshBasicMaterial({ map: garageTex, color: 0xf0f4f2 })
    );
    wallMesh.position.set(0.2, 1.18, -4.2);
    scene.add(wallMesh);

    // 2. Concrete Floor Plane + Workshop Bay Laser Corner Marks
    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 512;
    floorCanvas.height = 512;
    const fCtx = floorCanvas.getContext('2d');
    if (fCtx) {
      const fg = fCtx.createRadialGradient(290, 256, 30, 256, 256, 260);
      fg.addColorStop(0, '#323935');
      fg.addColorStop(0.5, '#151917');
      fg.addColorStop(1, '#060807');
      fCtx.fillStyle = fg;
      fCtx.fillRect(0, 0, 512, 512);
    }
    const floorTex = new THREE.CanvasTexture(floorCanvas);
    const floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 16),
      new THREE.MeshBasicMaterial({ map: floorTex })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, -1.66, -0.5);
    scene.add(floorMesh);

    // Precision bay perimeter bracket lines on the floor around the bike
    const padColor = new THREE.LineBasicMaterial({ color: 0x00c853, transparent: true, opacity: 0.42 });
    const bayCorners = [
      [new THREE.Vector3(-1.35, -1.64, -1.1), new THREE.Vector3(-0.75, -1.64, -1.1)],
      [new THREE.Vector3(-1.35, -1.64, -1.1), new THREE.Vector3(-1.35, -1.64, -0.55)],
      [new THREE.Vector3(3.75, -1.64, 1.05), new THREE.Vector3(3.15, -1.64, 1.05)],
      [new THREE.Vector3(3.75, -1.64, 1.05), new THREE.Vector3(3.75, -1.64, 0.5)],
    ];
    for (let i = 0; i < bayCorners.length; i++) {
      const g = new THREE.BufferGeometry().setFromPoints(bayCorners[i]);
      scene.add(new THREE.Line(g, padColor));
    }

    // 3. Soft Ground Contact Shadow beneath tyres & kickstand
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 512;
    shadowCanvas.height = 160;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const sg = sCtx.createRadialGradient(256, 80, 28, 256, 80, 245);
      sg.addColorStop(0, 'rgba(0,0,0,0.92)');
      sg.addColorStop(0.55, 'rgba(0,0,0,0.52)');
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = sg;
      sCtx.fillRect(0, 0, 512, 160);
    }
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(6.1, 2.2),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(1.22, -1.64, 0.04);
    scene.add(contactShadow);

    // 4. Real 3/4 Kawasaki Ninja H2R with Custom Animated Specular/Rim Shader
    const bikeTex = loader.load('/assets/h2r-3quarter.png');
    bikeTex.colorSpace = THREE.SRGBColorSpace;
    const BIKE_W = 5.45;
    const BIKE_H = 3.826; // exact 866:608 ratio

    const bikeUniforms = {
      uMap: { value: bikeTex },
      uTime: { value: 0 },
      uReveal: { value: reducedMotion ? 1.0 : 0.0 },
    };

    const bikeMat = new THREE.ShaderMaterial({
      uniforms: bikeUniforms,
      vertexShader: BIKE_VERTEX_SHADER,
      fragmentShader: BIKE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
    });

    const bikeMesh = new THREE.Mesh(new THREE.PlaneGeometry(BIKE_W, BIKE_H), bikeMat);
    const bikeBaseX = 1.24;
    const bikeBaseY = 0.24;
    bikeMesh.position.set(bikeBaseX, bikeBaseY, 0.12);
    scene.add(bikeMesh);

    // Inverted Floor Reflection of the 3/4 H2R
    const reflMat = new THREE.MeshBasicMaterial({
      map: bikeTex,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      color: new THREE.Color(0x9cb3a7),
    });
    const reflMesh = new THREE.Mesh(new THREE.PlaneGeometry(BIKE_W, BIKE_H), reflMat);
    reflMesh.scale.set(1, -0.58, 1);
    reflMesh.position.set(bikeBaseX, -2.78, 0.06);
    scene.add(reflMesh);

    // 5. Overhead Volumetric Garage Light Cones
    const coneTex = createSpotlightConeTexture();
    const coneMat = new THREE.MeshBasicMaterial({
      map: coneTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const cone1 = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.8), coneMat);
    cone1.position.set(1.35, 1.55, 0.45);
    cone1.rotation.z = -0.14;
    const cone2 = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.4), coneMat);
    cone2.position.set(0.55, 1.65, -0.9);
    cone2.rotation.z = 0.12;
    scene.add(cone1, cone2);

    // 6. Floating Atmospheric Garage Dust Motes
    const moteCount = 130;
    const mPos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      mPos[i * 3] = (Math.random() - 0.3) * 10;
      mPos[i * 3 + 1] = Math.random() * 4.8 - 1.5;
      mPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
    const motes = new THREE.Points(
      moteGeo,
      new THREE.PointsMaterial({ color: 0xdff5e8, size: 0.026, transparent: true, opacity: 0.36 })
    );
    scene.add(motes);

    // Pointer + scroll frame-of-reference state
    const pointer = { targetX: 0, targetY: 0, currX: 0, currY: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reducedMotion) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3(0.45, 0.02, 0);

    const renderLoop = () => {
      const elapsed = clock.getElapsedTime();
      bikeUniforms.uTime.value = elapsed;

      if (!reducedMotion) {
        // Entry fade/reveal
        bikeUniforms.uReveal.value = Math.min(1, elapsed / 0.9);
        const entryEase = 1 - Math.pow(1 - Math.min(1, elapsed / 1.4), 3);

        // Smooth pointer parallax
        pointer.currX += (pointer.targetX - pointer.currX) * 0.06;
        pointer.currY += (pointer.targetY - pointer.currY) * 0.06;

        // Scroll-coupled forward camera push as user scrolls down out of Hero
        const scrollFrac = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));

        // Continuous subtle automotive gimbal breathing (never static!)
        const driftX = Math.sin(elapsed * 0.52) * 0.14;
        const driftY = Math.cos(elapsed * 0.41) * 0.06;

        // Responsive framing adjustment for narrow screens
        const isNarrow = (container.clientWidth || 1200) < 1024;
        const baseCamX = isNarrow ? 1.15 : 0.08;
        const baseCamZ = isNarrow ? 5.65 : 5.08;
        const baseLookX = isNarrow ? 1.18 : 0.42;

        const startX = -0.65;
        const startZ = 6.95;

        const camX =
          startX + (baseCamX - startX) * entryEase + driftX + pointer.currX * 0.34 + scrollFrac * 0.55;
        const camY = 0.42 + (0.08 - 0.42) * entryEase + driftY - pointer.currY * 0.14 - scrollFrac * 0.08;
        const camZ = startZ + (baseCamZ - startZ) * entryEase - scrollFrac * 1.15;

        camera.position.set(camX, camY, camZ);
        lookTarget.set(baseLookX + pointer.currX * 0.08 + scrollFrac * 0.45, 0.04, 0);
        camera.lookAt(lookTarget);

        // Subtle dynamic bike tilt & suspension settle
        bikeMesh.position.y = bikeBaseY + Math.sin(elapsed * 1.15) * 0.014;
        bikeMesh.rotation.y = pointer.currX * -0.045 + Math.sin(elapsed * 0.48) * 0.018;
        bikeMesh.rotation.x = pointer.currY * 0.02;

        // Gentle volumetric light sway & dust drift
        cone1.rotation.z = -0.14 + Math.sin(elapsed * 0.35) * 0.025;
        cone2.rotation.z = 0.12 + Math.cos(elapsed * 0.3) * 0.025;
        motes.rotation.y = elapsed * 0.022;
      } else {
        const isNarrow = (container.clientWidth || 1200) < 1024;
        camera.position.set(isNarrow ? 1.15 : 0.08, 0.08, isNarrow ? 5.65 : 5.08);
        camera.lookAt(isNarrow ? 1.18 : 0.42, 0.04, 0);
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        raf = window.requestAnimationFrame(renderLoop);
      }
    };

    renderLoop();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
