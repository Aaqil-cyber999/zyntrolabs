"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  reducedMotion: boolean;
  onInteract: () => void;
}

function SculpturalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const { pointer, camera } = useThree();

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.25,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.18,
        0.05
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.35;
      ring1Ref.current.rotation.x += dt * 0.15;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= dt * 0.28;
      ring2Ref.current.rotation.z -= dt * 0.12;
    }

    // Subtle scroll-driven camera transition
    const scrollProgress = Math.min(window.scrollY / 600, 1);
    const targetZ = 5.2 - scrollProgress * 1.1;
    const targetY = -scrollProgress * 0.45;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.3}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        {/* Inner glowing core */}
        <mesh>
          <icosahedronGeometry args={[0.82, 1]} />
          <meshStandardMaterial
            color="#6E56FF"
            emissive="#6E56FF"
            emissiveIntensity={1.1}
            roughness={0.2}
            metalness={0.8}
            wireframe
          />
        </mesh>

        {/* Outer glass/chrome shell */}
        <mesh>
          <icosahedronGeometry args={[1.18, 2]} />
          <meshPhysicalMaterial
            color="#c7d2fe"
            metalness={0.15}
            roughness={0.08}
            transmission={0.85}
            thickness={0.6}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Orbiting Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.75, 0.022, 16, 96]} />
          <meshStandardMaterial
            color="#8A75FF"
            emissive="#6E56FF"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Orbiting Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.5, 0]}>
          <torusGeometry args={[2.1, 0.015, 16, 96]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>
      </Float>
    </group>
  );
}

function Scene({ reducedMotion, onInteract }: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={1.8} color="#6E56FF" />

      <SculpturalCore reducedMotion={reducedMotion} />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.5}
          position={[0, 4, 2]}
          scale={[6, 2, 1]}
          color="#a5b4fc"
        />
        <Lightformer
          form="circle"
          intensity={2}
          position={[-4, -2, 3]}
          scale={3}
          color="#6E56FF"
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
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#121426] via-[#090B12] to-[#1A1336]">
      <div
        className="absolute h-64 w-64 rounded-full bg-[#6E56FF]/25 blur-[90px]"
        aria-hidden="true"
      />
      <div className="relative h-44 w-44 rounded-full border border-[#8A75FF]/35 bg-gradient-to-tr from-[#6E56FF]/20 to-white/5 shadow-[0_0_80px_rgba(110,86,255,0.35)]">
        <div className="absolute inset-4 rounded-full border border-white/15" />
        <div className="absolute inset-10 rounded-full border border-[#8A75FF]/40" />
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

    // Mobile & low-end device guard
    const isSmallViewport = window.innerWidth < 768;
    const isLowConcurrency =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    // WebGL availability check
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
      className="relative h-[340px] w-full sm:h-[420px] lg:h-[500px]"
    >
      {canRender3D && !webglFailed ? (
        <>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 5.2], fov: 42 }}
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
              className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#07080B]/70 px-3.5 py-1 font-mono text-[11px] text-[#9CA3AF] backdrop-blur-md transition-opacity duration-500 ${
                hasInteracted ? "opacity-0" : "opacity-100"
              }`}
            >
              Drag to explore · Move cursor
            </div>
          )}
        </>
      ) : (
        <StaticFallback />
      )}
    </div>
  );
}
