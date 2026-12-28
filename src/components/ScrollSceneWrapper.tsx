"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ScrollScene3D = dynamic(() => import("./ScrollScene3D"), {
  ssr: false,
});

function MobileOrbitalBackdrop() {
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

export function ScrollSceneWrapper() {
  const [load3D, setLoad3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    const hasCores =
      typeof navigator.hardwareConcurrency !== "number" ||
      navigator.hardwareConcurrency > 4;

    if (isDesktop && hasCores) {
      setLoad3D(true);
    }
  }, []);

  return load3D ? <ScrollScene3D /> : <MobileOrbitalBackdrop />;
}
