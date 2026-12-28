"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Sparkles, Pause } from "lucide-react";

const ScrollScene3D = dynamic(() => import("./ScrollScene3D"), {
  ssr: false,
});

function MobileOrbitalBackdrop({ animated }: { animated: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#8DBBFF]/10 blur-[100px]" />
      <div
        className={`${
          animated ? "animate-orbit-slow" : ""
        } absolute top-24 right-[-60px] h-72 w-72 rounded-full border border-dashed border-[#8DBBFF]/25`}
      >
        <span className="absolute top-4 left-10 h-2 w-2 rounded-full bg-[#8DBBFF] shadow-[0_0_12px_#8DBBFF]" />
      </div>
      <div
        className={`${
          animated ? "animate-orbit-reverse" : ""
        } absolute top-16 right-[-90px] h-96 w-96 rounded-full border border-white/10`}
      >
        <span className="absolute bottom-10 left-8 h-1.5 w-1.5 rounded-full bg-[#F5F5F5]/70" />
      </div>
    </div>
  );
}

export function ScrollSceneWrapper() {
  const [load3D, setLoad3D] = useState(false);
  const [animationsOn, setAnimationsOn] = useState(true);

  useEffect(() => {
    const saved = window.localStorage.getItem("zyntro-motion");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (saved === "off" || (saved === null && prefersReduced)) {
      setAnimationsOn(false);
    }

    const isDesktop = window.innerWidth >= 768;
    const hasCores =
      typeof navigator.hardwareConcurrency !== "number" ||
      navigator.hardwareConcurrency > 4;

    if (isDesktop && hasCores) {
      setLoad3D(true);
    }
  }, []);

  function toggleAnimations() {
    setAnimationsOn((prev) => {
      const next = !prev;
      window.localStorage.setItem("zyntro-motion", next ? "on" : "off");
      return next;
    });
  }

  return (
    <>
      {animationsOn && load3D ? (
        <ScrollScene3D />
      ) : (
        <MobileOrbitalBackdrop animated={animationsOn} />
      )}

      <button
        type="button"
        onClick={toggleAnimations}
        aria-pressed={animationsOn}
        aria-label={animationsOn ? "Turn animations off" : "Turn animations on"}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101216]/85 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5] backdrop-blur-md transition-all duration-150 hover:border-[#8DBBFF]/60 hover:text-[#8DBBFF] active:scale-95"
      >
        {animationsOn ? (
          <>
            <Sparkles className="h-3.5 w-3.5 text-[#8DBBFF]" aria-hidden="true" />
            <span>Motion: On</span>
          </>
        ) : (
          <>
            <Pause className="h-3.5 w-3.5 text-[#9298A3]" aria-hidden="true" />
            <span>Motion: Off</span>
          </>
        )}
      </button>
    </>
  );
}
