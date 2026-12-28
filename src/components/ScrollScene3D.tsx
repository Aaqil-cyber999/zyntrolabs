"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function FlyThroughWorld({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, pointer } = useThree();
  const coreRef = useRef<THREE.Mesh>(null);
  const tunnelRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7) % 233280) / 233280;
      const r3 = ((seed * 13) % 233280) / 233280;
      const angle = r1 * Math.PI * 2;
      const radius = 2.2 + r2 * 4.5;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = Math.sin(angle) * radius;
      arr[i * 3 + 2] = 6 - r3 * 28; // Spread along the Z fly-through corridor
    }
    return arr;
  }, []);

  const ringZPositions = useMemo(
    () => [2, -2, -6, -10, -14, -18, -22],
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

    // Camera flies from outside (z=6.5) through the inside of the rings & core (z=-18)
    const targetZ = THREE.MathUtils.lerp(6.5, -18, progress);
    const targetRotZ = progress * Math.PI * 1.35;
    const targetX = pointer.x * 0.45;
    const targetY = pointer.y * 0.35;

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, targetRotZ, 0.05);

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.25;
      coreRef.current.rotation.x += dt * 0.12;
    }

    if (tunnelRef.current) {
      tunnelRef.current.rotation.z -= dt * 0.08;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.z += dt * 0.03;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#08090B", 4, 24]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 6, 6]} intensity={1.5} color="#F5F5F5" />
      <pointLight position={[-4, -3, 2]} intensity={1.8} color="#8DBBFF" />
      <pointLight position={[0, 0, -10]} intensity={2.2} color="#8DBBFF" />

      {/* Central metallic chrome sculpture */}
      <mesh ref={coreRef} position={[1.4, 0, 0.5]}>
        <torusKnotGeometry args={[1.05, 0.28, 180, 32]} />
        <meshStandardMaterial
          color="#e2e8f0"
          metalness={0.97}
          roughness={0.12}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* Tunnel of metallic chrome & electric-blue rings you fly through */}
      <group ref={tunnelRef}>
        {ringZPositions.map((z, idx) => (
          <mesh
            key={z}
            position={[0, 0, z]}
            rotation={[0, 0, idx * 0.4]}
          >
            <torusGeometry args={[2.8 + (idx % 2) * 0.5, 0.018, 16, 120]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#9298A3" : "#8DBBFF"}
              emissive={idx % 2 === 0 ? "#000000" : "#8DBBFF"}
              emissiveIntensity={idx % 2 === 0 ? 0 : 0.65}
              metalness={0.95}
              roughness={0.16}
            />
          </mesh>
        ))}
      </group>

      {/* Floating metallic/electric-blue particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#8DBBFF"
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 5, 2]}
          scale={[8, 2, 1]}
          color="#F5F5F5"
        />
        <Lightformer
          form="rect"
          intensity={2}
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
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_75%_25%,rgba(141,187,255,0.08),transparent_45%)]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.5], fov: 48 }}
        frameloop={isDocHidden ? "never" : reducedMotion ? "demand" : "always"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <FlyThroughWorld reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
