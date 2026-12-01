"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, PerformanceMonitor, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { LOGO_CENTER, LOGO_STROKE, LOGO_STROKES } from "./logoPaths";

type Props = { reduced: boolean; lite: boolean };

const MINT = new THREE.Color("#00f5a0");
const S = 1 / 100; // px → world units

/*
 * Scroll choreography: the neon logo travels through the page.
 * [progress, x (× viewport width), y, scale, glow]
 */
const KEYS: [number, number, number, number, number][] = [
  // Glow stays high everywhere: the sign is a lamp that never dims.
  [0.0, 0.26, 0.15, 0.9, 3.4], // hero — big, bright, right of headline
  [0.16, -0.3, 0.2, 0.62, 3.2],
  [0.38, 0.32, 0.0, 0.55, 3.2],
  [0.6, -0.3, 0.1, 0.6, 3.2],
  [0.8, 0.3, 0.0, 0.55, 3.2],
  [1.0, 0.0, 0.35, 0.85, 3.4], // contact — centered finale
];

function sample(p: number) {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (p <= b[0]) {
      const t = THREE.MathUtils.smootherstep(p, a[0], b[0]);
      return a.map((v, k) => THREE.MathUtils.lerp(v, b[k], t)) as typeof a;
    }
  }
  return KEYS[KEYS.length - 1];
}

function useTubes() {
  return useMemo(
    () =>
      LOGO_STROKES.map(({ pts, closed }) => {
        const v = pts.map(([x, y]) => new THREE.Vector3((x - LOGO_CENTER.x) * S, -(y - LOGO_CENTER.y) * S, 0));
        if (closed) v.pop(); // last point duplicates the first
        const curve = new THREE.CatmullRomCurve3(v, !!closed, "centripetal");
        // Modest tessellation: tubes are thin, more segments are invisible but cost vertices.
        const seg = closed ? 200 : 130;
        return {
          shell: new THREE.TubeGeometry(curve, seg, (LOGO_STROKE / 2) * S, 12, !!closed),
          filament: new THREE.TubeGeometry(curve, seg, (LOGO_STROKE / 2) * S * 0.38, 6, !!closed),
        };
      }),
    [],
  );
}

function NeonLogo({ reduced, lite }: Props) {
  const rig = useRef<THREE.Group>(null!);
  const tilt = useRef<THREE.Group>(null!);
  const tubes = useTubes();
  const progress = useRef(0);
  const draw = useRef(reduced ? 1 : 0);
  const started = useRef(reduced);
  const startAt = useRef(0);
  const { viewport } = useThree();
  const wide = viewport.width > 7;

  // Glass shell: translucent mint. Filament: hot, near-white mint core that drives the bloom.
  const neon = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: MINT, emissive: MINT, emissiveIntensity: 1, toneMapped: false,
        roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.45, depthWrite: false,
      }),
    [],
  );
  const coreBase = useMemo(() => new THREE.Color("#7dffd0"), []);
  const core = useMemo(() => new THREE.MeshBasicMaterial({ color: coreBase.clone(), toneMapped: false }), [coreBase]);

  // Start the "neon switching on" once the preloader is gone.
  useEffect(() => {
    if (reduced) return;
    const go = () => { started.current = true; startAt.current = performance.now(); };
    if ((window as unknown as { __nomuReady?: boolean }).__nomuReady) go();
    else window.addEventListener("nomu:ready", go, { once: true });
    return () => window.removeEventListener("nomu:ready", go);
  }, [reduced]);

  useFrame((state, delta) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = max > 0 ? window.scrollY / max : 0;
    progress.current = reduced ? target : THREE.MathUtils.damp(progress.current, target, 4, delta);
    const p = progress.current;
    const [, xf, y, s, glow] = sample(p);

    // Phones: logo floats in the upper third, above the headline.
    rig.current.position.set(wide ? xf * viewport.width : 0, wide ? y : y + viewport.height * 0.27, 0);
    rig.current.scale.setScalar(wide ? s : s * 0.5);
    rig.current.rotation.y = p * Math.PI * 2;

    // Draw-on + flicker intro
    let flicker = 1;
    if (started.current && draw.current < 1) {
      const t = (performance.now() - startAt.current) / 1000;
      draw.current = Math.min(1, t / 1.6);
      flicker = draw.current < 1 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 38) * Math.sin(t * 11)) : 1;
    }
    const d = THREE.MathUtils.smootherstep(draw.current, 0, 1);
    tubes.forEach(({ shell, filament }) => {
      for (const g of [shell, filament]) {
        const total = g.index!.count;
        g.setDrawRange(0, Math.floor((total * d) / 3) * 3);
      }
    });
    const on = glow * flicker * (started.current ? 1 : 0);
    neon.emissiveIntensity = on * 0.5;
    core.color.copy(coreBase).multiplyScalar(on);

    if (reduced) return;
    const { pointer } = state;
    tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, pointer.x * 0.5, 3, delta);
    tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, -pointer.y * 0.35, 3, delta);
  });

  return (
    <>
      <group ref={rig}>
        <group ref={tilt}>
          <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.3} floatIntensity={0.5}>
            {tubes.map(({ shell, filament }, i) => (
              <group key={i}>
                <mesh geometry={filament} material={core} />
                <mesh geometry={shell} material={neon} />
              </group>
            ))}
          </Float>
        </group>
        <Sparkles count={lite ? 30 : 60} scale={[8, 5, 4]} size={2.2} speed={reduced ? 0 : 0.3} color="#00f5a0" opacity={0.7} />
      </group>
    </>
  );
}

/** Integrated / mobile GPUs (e.g. Intel UHD) start at native-1 resolution. */
function detectWeakGpu() {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /Intel|UHD|Iris|Mali|Adreno|PowerVR|SwiftShader|llvmpipe|Microsoft Basic/i.test(renderer);
  } catch {
    return false;
  }
}

export default function HeroScene({ reduced, lite }: Props) {
  // Adaptive quality: weak devices get lower resolution and a cheaper glow,
  // but the neon glow itself is never switched off — the sign always shines.
  const [weak] = useState(detectWeakGpu);
  const [dpr, setDpr] = useState(lite || weak ? 1 : 1.25);
  const [bloomScale, setBloomScale] = useState(lite || weak ? 0.35 : 0.5);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.5, 7], fov: 40 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false }}
      frameloop="always"
      // Canvas sits under the content with pointer-events:none; track the pointer on the page.
      eventSource={document.body}
      eventPrefix="client"
    >
      <PerformanceMonitor
        bounds={() => [45, 58]}
        flipflops={3}
        onDecline={() => setDpr((d) => (d > 1 ? 1 : d))}
        onFallback={() => {
          setDpr(1);
          setBloomScale(0.25);
        }}
      />
      <fog attach="fog" args={["#000000", 8, 22]} />
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 2]} intensity={6} color="#00f5a0" distance={8} />
      <NeonLogo reduced={reduced} lite={lite} />
      <EffectComposer multisampling={0} enableNormalPass={false}>
        {/* Reduced-resolution bloom: the glow is soft anyway, so it looks the same at a fraction of the cost */}
        <Bloom mipmapBlur resolutionScale={bloomScale} intensity={1.5} luminanceThreshold={0.4} luminanceSmoothing={0.25} radius={0.75} />
      </EffectComposer>
    </Canvas>
  );
}
