"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  reducedMotion: boolean;
  onInteract: () => void;
}

function FloatingParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7) % 233280) / 233280;
      const r3 = ((seed * 13) % 233280) / 233280;
      arr[i * 3] = (r1 - 0.5) * 7.5;
      arr[i * 3 + 1] = (r2 - 0.5) * 6.0;
      arr[i * 3 + 2] = (r3 - 0.5) * 4.5;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#8DBBFF"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function MetallicSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const { pointer, camera } = useThree();

  useFrame((_, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.2,
        0.045
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.15,
        0.045
      );
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.22;
    if (ring2Ref.current) ring2Ref.current.rotation.y -= dt * 0.16;

    const scrollProgress = Math.min(window.scrollY / 650, 1);
    const targetZ = 5.4 - scrollProgress * 1.1;
    const targetY = -scrollProgress * 0.35;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.3}
        rotationIntensity={reducedMotion ? 0 : 0.2}
        floatIntensity={reducedMotion ? 0 : 0.3}
      >
        <mesh>
          <torusKnotGeometry args={[0.92, 0.26, 180, 32]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.97}
            roughness={0.12}
            envMapIntensity={1.7}
          />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.85, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#8DBBFF"
            emissive="#8DBBFF"
            emissiveIntensity={0.75}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.45, 0]}>
          <torusGeometry args={[2.22, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#9298A3"
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>
      </Float>
    </group>
  );
}

function Scene({ reducedMotion, onInteract }: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 6, 5]} intensity={1.5} color="#f5f5f5" />
      <pointLight position={[-5, -3, 3]} intensity={1.6} color="#8DBBFF" />

      <MetallicSculpture reducedMotion={reducedMotion} />
      <FloatingParticles reducedMotion={reducedMotion} />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 5, 2]}
          scale={[8, 2, 1]}
          color="#f5f5f5"
        />
        <Lightformer
          form="rect"
          intensity={2}
          position={[-5, 0, 3]}
          scale={[3, 6, 1]}
          color="#8DBBFF"
        />
        <Lightformer
          form="circle"
          intensity={1.5}
          position={[4, -4, 2]}
          scale={4}
          color="#9298A3"
        />
      </Environment>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={!reducedMotion}
        dampingFactor={0.05}
        onStart={onInteract}
      />
    </>
  );
}

function StaticFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#101216] via-[#08090B] to-[#15181D]">
      <div
        className="absolute h-64 w-64 rounded-full bg-[#8DBBFF]/15 blur-[100px]"
        aria-hidden="true"
      />
      <div className="relative h-48 w-48 rounded-full border border-white/15 bg-gradient-to-tr from-[#15181D] to-white/5 shadow-[0_0_80px_rgba(141,187,255,0.16)]">
        <div className="absolute inset-5 rounded-full border border-white/10" />
        <div className="absolute inset-11 rounded-full border border-[#8DBBFF]/35" />
      </div>
    </div>
  );
}

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isDocHidden, setIsDocHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const isSmallViewport = window.innerWidth < 768;
    const isLowConcurrency =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
      );
    } catch {
      hasWebGL = false;
    }

    if (!isSmallViewport && !isLowConcurrency && hasWebGL) {
      setCanRender3D(true);
    }

    const onVisibility = () => setIsDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mq.removeEventListener("change", onMqChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRenderLoop = canRender3D && !webglFailed && isVisible && !isDocHidden;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerDown={() => setHasInteracted(true)}
      className="relative h-[340px] w-full sm:h-[440px] lg:h-[540px]"
    >
      {canRender3D && !webglFailed ? (
        <>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 5.4], fov: 40 }}
            frameloop={shouldRenderLoop ? (reducedMotion ? "demand" : "always") : "never"}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                setWebglFailed(true);
              });
            }}
            className="h-full w-full cursor-grab active:cursor-grabbing"
          >
            <Scene
              reducedMotion={reducedMotion}
              onInteract={() => setHasInteracted(true)}
            />
          </Canvas>
          {!reducedMotion && (
            <div
              className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#08090B]/80 px-3.5 py-1 font-mono text-[11px] text-[#9298A3] backdrop-blur-md transition-opacity duration-500 ${
                hasInteracted ? "opacity-0" : "opacity-100"
              }`}
            >
              Drag to orbit · Move cursor
            </div>
          )}
        </>
      ) : (
        <StaticFallback />
      )}
    </div>
  );
}
