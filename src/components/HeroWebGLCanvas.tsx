import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroWebGLCanvasProps {
  /** Shared pointer coordinates normalized to hero bounds: x/y in [-1, 1], active flag */
  pointerRef: React.MutableRefObject<{
    x: number;
    y: number;
    active: boolean;
    pulseTime: number;
    pulseX: number;
    pulseY: number;
  }>;
}

// Pre-allocated math helpers outside render loop (zero per-frame GC)
const _mouseNdc = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _intersectPt = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroWebGLCanvas({ pointerRef }: HeroWebGLCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.042);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 6.2, 13.5);
    camera.lookAt(0, -0.5, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // 1. Architectural Wave Grid (Points + Wireframe Lattice)
    const gridWidth = 34;
    const gridDepth = 22;
    const segX = 96;
    const segZ = 64;

    const planeGeo = new THREE.PlaneGeometry(gridWidth, gridDepth, segX, segZ);
    planeGeo.rotateX(-Math.PI / 2);

    const sharedUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(0, 0, 0) },
      uHover: { value: 0 },
      uMouseSpeed: { value: 0 },
      uPulseAge: { value: 10 },
      uPulseOrigin: { value: new THREE.Vector3(0, 0, 0) },
      uPixelRatio: { value: renderer.getPixelRatio() },
    };

    const vertexDisplacementGLSL = `
      uniform float uTime;
      uniform vec3 uMouse;
      uniform float uHover;
      uniform float uMouseSpeed;
      uniform float uPulseAge;
      uniform vec3 uPulseOrigin;

      float waveElevation(vec3 p, out float cursorInfluence, out float pulseRing) {
        // Organic architectural wave field
        float w1 = sin(p.x * 0.34 + uTime * 0.72) * cos(p.z * 0.38 + uTime * 0.55) * 0.58;
        float w2 = sin(p.x * 0.75 - uTime * 0.45 + p.z * 0.5) * 0.24;
        float baseWave = w1 + w2;

        // Cursor magnetic lift + harmonic ripple
        float dist = length(p.xz - uMouse.xz);
        float radius = 4.8 + uMouseSpeed * 1.4;
        cursorInfluence = exp(-(dist * dist) / (radius * 1.6)) * uHover;
        float cursorRipple = sin(dist * 2.4 - uTime * 5.2) * exp(-dist * 0.36) * 0.48 * uHover;
        float cursorLift = cursorInfluence * (1.55 + uMouseSpeed * 0.65);

        // Click shockwave ring
        float pulseDist = length(p.xz - uPulseOrigin.xz);
        float waveFront = uPulseAge * 11.0;
        pulseRing = exp(-pow(pulseDist - waveFront, 2.0) * 0.42) * exp(-uPulseAge * 1.15);
        float pulseLift = pulseRing * 1.25;

        return baseWave + cursorLift + cursorRipple + pulseLift;
      }
    `;

    // Wireframe lattice lines shader
    const wireframeMat = new THREE.ShaderMaterial({
      uniforms: sharedUniforms,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        ${vertexDisplacementGLSL}
        varying float vElevation;
        varying float vCursorGlow;
        varying float vPulse;
        varying float vDistFog;

        void main() {
          vec3 pos = position;
          float cursorInf = 0.0;
          float pulse = 0.0;
          pos.y += waveElevation(pos, cursorInf, pulse);

          vElevation = pos.y;
          vCursorGlow = cursorInf;
          vPulse = pulse;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          vDistFog = -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vElevation;
        varying float vCursorGlow;
        varying float vPulse;
        varying float vDistFog;

        void main() {
          vec3 baseCol = vec3(0.24, 0.28, 0.45);
          vec3 crestCol = vec3(0.68, 0.72, 1.0);
          vec3 cursorCol = vec3(1.0, 1.0, 1.0);

          float elevFactor = smoothstep(-0.6, 1.4, vElevation);
          vec3 col = mix(baseCol, crestCol, elevFactor);
          col = mix(col, cursorCol, clamp(vCursorGlow * 0.95 + vPulse, 0.0, 1.0));

          float fogFactor = smoothstep(26.0, 7.5, vDistFog);
          float alpha = (0.09 + elevFactor * 0.14 + vCursorGlow * 0.36 + vPulse * 0.4) * fogFactor;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const latticeMesh = new THREE.Mesh(planeGeo, wireframeMat);
    latticeMesh.position.y = -1.6;
    scene.add(latticeMesh);

    // Luminous vertex nodes at grid intersections
    const pointsMat = new THREE.ShaderMaterial({
      uniforms: sharedUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uPixelRatio;
        ${vertexDisplacementGLSL}
        varying float vCursorGlow;
        varying float vPulse;
        varying float vElev;
        varying float vDepth;

        void main() {
          vec3 pos = position;
          float cursorInf = 0.0;
          float pulse = 0.0;
          pos.y += waveElevation(pos, cursorInf, pulse);

          vCursorGlow = cursorInf;
          vPulse = pulse;
          vElev = pos.y;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          vDepth = -mvPosition.z;

          float pointScale = 1.6 + cursorInf * 3.4 + pulse * 3.2 + smoothstep(0.0, 1.2, pos.y) * 1.1;
          gl_PointSize = pointScale * uPixelRatio * (18.0 / max(1.0, -mvPosition.z));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vCursorGlow;
        varying float vPulse;
        varying float vElev;
        varying float vDepth;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          float core = smoothstep(0.5, 0.05, d);
          vec3 dimBlue = vec3(0.42, 0.48, 0.88);
          vec3 brightViolet = vec3(0.76, 0.72, 1.0);
          vec3 pureWhite = vec3(1.0, 1.0, 1.0);

          float e = smoothstep(-0.4, 1.3, vElev);
          vec3 col = mix(dimBlue, brightViolet, e);
          col = mix(col, pureWhite, clamp(vCursorGlow * 1.15 + vPulse, 0.0, 1.0));

          float fog = smoothstep(25.0, 7.0, vDepth);
          float alpha = core * (0.28 + e * 0.26 + vCursorGlow * 0.55 + vPulse * 0.55) * fog;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const nodePoints = new THREE.Points(planeGeo, pointsMat);
    nodePoints.position.y = -1.6;
    scene.add(nodePoints);

    // 2. Ambient Floating Sovereign Data Particles reacting to cursor field
    const particleCount = 420;
    const pPositions = new Float32Array(particleCount * 3);
    const pSeeds = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 26;
      pPositions[i * 3 + 1] = Math.random() * 7.5 - 1.0;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 16;

      pSeeds[i * 3] = Math.random() * Math.PI * 2;
      pSeeds[i * 3 + 1] = 0.4 + Math.random() * 0.8;
      pSeeds[i * 3 + 2] = 0.5 + Math.random() * 1.5;
    }

    const ambientGeo = new THREE.BufferGeometry();
    ambientGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    ambientGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeeds, 3));

    const ambientMat = new THREE.ShaderMaterial({
      uniforms: sharedUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uTime;
        uniform vec3 uMouse;
        uniform float uHover;
        uniform float uPixelRatio;
        attribute vec3 aSeed;
        varying float vGlow;
        varying float vDepth;

        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * aSeed.y + aSeed.x) * 0.38;
          pos.x += cos(uTime * 0.35 * aSeed.y + aSeed.x) * 0.28;

          // Subtle magnetic drift toward/around cursor plane
          vec2 toMouse = uMouse.xz - pos.xz;
          float d = length(toMouse);
          float pull = exp(-d * 0.25) * uHover;
          pos.xz += normalize(toMouse + 0.001) * pull * 0.55;
          pos.y += pull * 0.65;

          vGlow = pull;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          vDepth = -mvPosition.z;

          gl_PointSize = (1.5 + aSeed.z + pull * 2.2) * uPixelRatio * (16.0 / max(1.0, -mvPosition.z));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vGlow;
        varying float vDepth;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          float soft = smoothstep(0.5, 0.0, d);
          vec3 col = mix(vec3(0.7, 0.76, 1.0), vec3(1.0, 1.0, 1.0), vGlow);
          float fog = smoothstep(24.0, 5.0, vDepth);
          gl_FragColor = vec4(col, soft * (0.3 + vGlow * 0.5) * fog);
        }
      `,
    });

    const ambientParticles = new THREE.Points(ambientGeo, ambientMat);
    scene.add(ambientParticles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      sharedUniforms.uPixelRatio.value = renderer.getPixelRatio();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Smooth animation state
    let frameId = 0;
    let isDisposed = false;
    let isVisible = true;
    const clock = new THREE.Clock();
    const smoothMouseWorld = new THREE.Vector3(0, 0, 0);
    const prevMouseWorld = new THREE.Vector3(0, 0, 0);
    let smoothHover = 0;
    let smoothSpeed = 0;
    let lastSeenPulseTime = pointerRef.current.pulseTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (isDisposed || !isVisible) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (isDisposed || !isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced) {
        sharedUniforms.uTime.value = elapsed;
      }

      const ptr = pointerRef.current;

      // Project cursor NDC onto the lattice ground plane (y = -1.6)
      _groundPlane.constant = 1.6;
      _mouseNdc.set(ptr.x, ptr.y);
      _raycaster.setFromCamera(_mouseNdc, camera);
      const hit = _raycaster.ray.intersectPlane(_groundPlane, _intersectPt);

      if (hit && ptr.active) {
        smoothMouseWorld.x = THREE.MathUtils.damp(smoothMouseWorld.x, _intersectPt.x, 9, delta);
        smoothMouseWorld.z = THREE.MathUtils.damp(smoothMouseWorld.z, _intersectPt.z, 9, delta);
      }

      const instantSpeed = smoothMouseWorld.distanceTo(prevMouseWorld) / Math.max(delta, 0.001);
      prevMouseWorld.copy(smoothMouseWorld);
      smoothSpeed = THREE.MathUtils.damp(smoothSpeed, Math.min(instantSpeed * 0.08, 1.5), 6, delta);
      smoothHover = THREE.MathUtils.damp(smoothHover, ptr.active ? 1.0 : 0.0, 5, delta);

      // Handle click ripple trigger
      if (ptr.pulseTime !== lastSeenPulseTime) {
        lastSeenPulseTime = ptr.pulseTime;
        _mouseNdc.set(ptr.pulseX, ptr.pulseY);
        _raycaster.setFromCamera(_mouseNdc, camera);
        if (_raycaster.ray.intersectPlane(_groundPlane, _intersectPt)) {
          sharedUniforms.uPulseOrigin.value.copy(_intersectPt);
        } else {
          sharedUniforms.uPulseOrigin.value.copy(smoothMouseWorld);
        }
        sharedUniforms.uPulseAge.value = 0;
      } else {
        sharedUniforms.uPulseAge.value = Math.min(sharedUniforms.uPulseAge.value + delta, 10);
      }

      sharedUniforms.uMouse.value.copy(smoothMouseWorld);
      sharedUniforms.uHover.value = smoothHover;
      sharedUniforms.uMouseSpeed.value = smoothSpeed;

      // Subtle camera parallax tracking pointer
      const targetCamX = ptr.active ? ptr.x * 0.65 : 0;
      const targetCamY = 6.2 + (ptr.active ? ptr.y * 0.35 : 0);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, delta);
      camera.lookAt(0, -0.5, 0);

      renderer.render(scene, camera);

      if (prefersReduced) {
        return; // Render single frame when reduced motion is preferred
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries.some((e) => e.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          clock.getDelta();
          tick();
        } else {
          isVisible = nextVisible;
          if (!isVisible) {
            cancelAnimationFrame(frameId);
            clearTimeout(frameId);
          }
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    tick();

    return () => {
      isDisposed = true;
      visibilityObserver.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();

      planeGeo.dispose();
      wireframeMat.dispose();
      pointsMat.dispose();
      ambientGeo.dispose();
      ambientMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    />
  );
}
