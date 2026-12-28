"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  reducedMotion: boolean;
  onInteract: () => void;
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
      groupRef.current.rotation.y += dt * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.22,
        0.045
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.16,
        0.045
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.24;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= dt * 0.18;
    }

    const scrollProgress = Math.min(window.scrollY / 650, 1);
    const targetZ = 5.4 - scrollProgress * 1.15;
    const targetY = -scrollProgress * 0.4;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.22}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* Precision-machined dark titanium torus knot */}
        <mesh>
          <torusKnotGeometry args={[0.92, 0.26, 180, 32]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.96}
            roughness={0.14}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Subtle electric-blue inner ring */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.85, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Outer brushed silver orbital ring */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.45, 0]}>
          <torusGeometry args={[2.22, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#94a3b8"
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
      <directionalLight position={[6, 6, 5]} intensity={1.4} color="#f8fafc" />
      <pointLight position={[-5, -3, 3]} intensity={1.6} color="#38BDF8" />

      <MetallicSculpture reducedMotion={reducedMotion} />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 5, 2]}
          scale={[8, 2, 1]}
          color="#e2e8f0"
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[-5, 0, 3]}
          scale={[3, 6, 1]}
          color="#38BDF8"
        />
        <Lightformer
          form="circle"
          intensity={1.5}
          position={[4, -4, 2]}
          scale={4}
          color="#94a3b8"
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
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0F1118] via-[#07080C] to-[#0B1120]">
      <div
        className="absolute h-64 w-64 rounded-full bg-[#38BDF8]/15 blur-[100px]"
        aria-hidden="true"
      />
      <div className="relative h-48 w-48 rounded-full border border-white/15 bg-gradient-to-tr from-[#1E293B]/60 to-white/5 shadow-[0_0_80px_rgba(56,189,248,0.18)]">
        <div className="absolute inset-5 rounded-full border border-white/10" />
        <div className="absolute inset-11 rounded-full border border-[#38BDF8]/35" />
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
              className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#050507]/80 px-3.5 py-1 font-mono text-[11px] text-[#94A3B8] backdrop-blur-md transition-opacity duration-500 ${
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
