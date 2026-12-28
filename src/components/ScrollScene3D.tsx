"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function FlyThroughWorld({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, pointer } = useThree();
  const coreRef = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);
  const sat3Ref = useRef<THREE.Mesh>(null);
  const tunnelRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 520;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7) % 233280) / 233280;
      const r3 = ((seed * 13) % 233280) / 233280;
      const angle = r1 * Math.PI * 2;
      const radius = 1.8 + r2 * 5.2;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = Math.sin(angle) * radius;
      arr[i * 3 + 2] = 7 - r3 * 34;
    }
    return arr;
  }, []);

  const ringZPositions = useMemo(
    () => [3, -0.5, -4, -7.5, -11, -14.5, -18, -21.5, -25],
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const progress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);

    const targetZ = THREE.MathUtils.lerp(6.8, -21, progress);
    const targetRotZ = progress * Math.PI * 1.85;
    const targetX = pointer.x * 0.65;
    const targetY = pointer.y * 0.45;

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, targetRotZ, 0.05);

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.28;
      coreRef.current.rotation.x += dt * 0.14;
    }
    if (sat1Ref.current) {
      sat1Ref.current.rotation.y -= dt * 0.32;
      sat1Ref.current.rotation.z += dt * 0.18;
    }
    if (sat2Ref.current) {
      sat2Ref.current.rotation.x += dt * 0.26;
      sat2Ref.current.rotation.y += dt * 0.22;
    }
    if (sat3Ref.current) {
      sat3Ref.current.rotation.z -= dt * 0.3;
      sat3Ref.current.rotation.x += dt * 0.15;
    }
    if (tunnelRef.current) {
      tunnelRef.current.rotation.z -= dt * 0.09;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.z += dt * 0.035;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#08090B", 4, 26]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 6, 6]} intensity={1.6} color="#F5F5F5" />
      <pointLight position={[-4, -3, 2]} intensity={2.0} color="#8DBBFF" />
      <pointLight position={[2, 2, -12]} intensity={2.4} color="#8DBBFF" />
      <pointLight position={[-2, -2, -20]} intensity={2.0} color="#F5F5F5" />

      {/* Hero centerpiece: liquid chrome torus knot */}
      <mesh ref={coreRef} position={[1.4, 0, 0.5]}>
        <torusKnotGeometry args={[1.05, 0.28, 180, 32]} />
        <meshStandardMaterial
          color="#e2e8f0"
          metalness={0.97}
          roughness={0.11}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* Mid-corridor sculptural satellites you fly past */}
      <mesh ref={sat1Ref} position={[-1.8, 0.9, -6.5]}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.96}
          roughness={0.14}
          envMapIntensity={1.6}
        />
      </mesh>

      <mesh ref={sat2Ref} position={[1.9, -0.8, -13.0]}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial
          color="#8DBBFF"
          metalness={0.92}
          roughness={0.18}
          wireframe
        />
      </mesh>

      <mesh ref={sat3Ref} position={[-1.4, -0.6, -19.0]}>
        <torusKnotGeometry args={[0.85, 0.22, 140, 24]} />
        <meshStandardMaterial
          color="#e2e8f0"
          metalness={0.97}
          roughness={0.12}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* Tunnel of metallic chrome & electric-blue rings */}
      <group ref={tunnelRef}>
        {ringZPositions.map((z, idx) => (
          <mesh key={z} position={[0, 0, z]} rotation={[0, 0, idx * 0.4]}>
            <torusGeometry args={[2.7 + (idx % 2) * 0.55, 0.018, 16, 120]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#9298A3" : "#8DBBFF"}
              emissive={idx % 2 === 0 ? "#000000" : "#8DBBFF"}
              emissiveIntensity={idx % 2 === 0 ? 0 : 0.7}
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
        ))}
      </group>

      {/* 520 floating metallic/electric-blue particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.036}
          color="#8DBBFF"
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.2}
          position={[0, 5, 2]}
          scale={[8, 2, 1]}
          color="#F5F5F5"
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[-5, 0, 3]}
          scale={[3, 6, 1]}
          color="#8DBBFF"
        />
      </Environment>
    </>
  );
}

export default function ScrollScene3D() {
  const [enabled, setEnabled] = useState(false);
  const [isDocHidden, setIsDocHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const isSmall = window.innerWidth < 768;
    const isLowCore =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    let hasWebGL = false;
    try {
      const c = document.createElement("canvas");
      hasWebGL = !!(
        window.WebGLRenderingContext &&
        (c.getContext("webgl2") || c.getContext("webgl"))
      );
    } catch {
      hasWebGL = false;
    }

    if (!isSmall && !isLowCore && hasWebGL) {
      setEnabled(true);
    }

    const onVisibility = () => setIsDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mq.removeEventListener("change", onMqChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (!enabled) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#8DBBFF]/10 blur-[100px]" />
        <div className="animate-orbit-slow absolute top-24 right-[-60px] h-72 w-72 rounded-full border border-dashed border-[#8DBBFF]/25">
          <span className="absolute top-4 left-10 h-2 w-2 rounded-full bg-[#8DBBFF] shadow-[0_0_12px_#8DBBFF]" />
        </div>
        <div className="animate-orbit-reverse absolute top-16 right-[-90px] h-96 w-96 rounded-full border border-white/10">
          <span className="absolute bottom-10 left-8 h-1.5 w-1.5 rounded-full bg-[#F5F5F5]/70" />
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.8], fov: 48 }}
        frameloop={isDocHidden ? "never" : reducedMotion ? "demand" : "always"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <FlyThroughWorld reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
