"use client";

import { useState } from "react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";
import { cn } from "@/lib/utils";

const nodePositions = [
  "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
  "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
  "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
  "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
];

export function StatsAndProcess() {
  const [activeStage, setActiveStage] = useState(0);
  const current = siteContent.process.stages[activeStage];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-white/10 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8DBBFF]">
            04 // {siteContent.process.eyebrow}
          </p>
          <h2
            id="process-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl"
          >
            {siteContent.process.heading}
          </h2>
        </MotionSection>

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-12">
          {/* Interactive Circular Orbital Wheel */}
          <div className="flex items-center justify-center overflow-hidden py-6 lg:col-span-6">
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-96 sm:w-96">
              {/* Rotating outer orbital ring */}
              <div
                aria-hidden="true"
                style={{
                  transform: `rotate(${activeStage * 90}deg)`,
                  transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute inset-0 rounded-full border border-dashed border-[#8DBBFF]/40"
              />
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full border border-white/10"
              />

              {/* Center Stage Display */}
              <div className="relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-white/15 bg-[#101216]/90 p-5 text-center backdrop-blur-xl sm:h-56 sm:w-56">
                <span className="font-mono text-xs text-[#8DBBFF]">
                  {current.step}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#F5F5F5] sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9298A3]">
                  {current.description}
                </p>
              </div>

              {/* 4 Orbital Stage Nodes */}
              {siteContent.process.stages.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    onMouseEnter={() => setActiveStage(idx)}
                    aria-label={`${stage.step} ${stage.title}`}
                    className={cn(
                      "absolute z-20 flex h-12 w-12 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-all duration-200 sm:h-14 sm:w-14",
                      nodePositions[idx],
                      isActive
                        ? "scale-110 border-[#8DBBFF] bg-[#8DBBFF] text-[#08090B] shadow-[0_0_24px_rgba(141,187,255,0.45)]"
                        : "border-white/15 bg-[#15181D] text-[#9298A3] hover:border-[#8DBBFF]/60 hover:text-[#F5F5F5]"
                    )}
                  >
                    {stage.step}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage Selector List */}
          <div className="space-y-3 lg:col-span-6">
            {siteContent.process.stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={cn(
                    "flex w-full items-start gap-5 rounded-2xl border p-5 text-left transition-all duration-200",
                    isActive
                      ? "border-[#8DBBFF]/60 bg-[#15181D]/90"
                      : "border-white/10 bg-[#101216]/60 hover:border-white/20"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-sm font-semibold",
                      isActive ? "text-[#8DBBFF]" : "text-[#9298A3]"
                    )}
                  >
                    {stage.step}
                  </span>
                  <div>
                    <div className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F5F5F5]">
                      {stage.title}
                    </div>
                    <p className="mt-1 text-sm text-[#9298A3]">
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
