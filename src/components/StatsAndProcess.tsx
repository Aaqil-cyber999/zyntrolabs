"use client";

import { useState } from "react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";
import { cn } from "@/lib/utils";

export function StatsAndProcess() {
  const [activeStage, setActiveStage] = useState(0);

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

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {siteContent.process.stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <MotionSection key={stage.step} delay={idx * 0.05}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStage(idx)}
                    onFocus={() => setActiveStage(idx)}
                    onClick={() => setActiveStage(idx)}
                    className={cn(
                      "flex w-full items-start gap-6 rounded-2xl border p-6 text-left transition-all duration-200",
                      isActive
                        ? "border-[#8DBBFF]/60 bg-[#15181D]"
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
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#F5F5F5]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9298A3]">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                </MotionSection>
              );
            })}
          </div>

          {/* Connected Progress Visual */}
          <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center">
            <div className="surface-card relative flex h-80 w-full flex-col justify-between rounded-2xl p-8">
              <div className="flex items-center justify-between font-mono text-xs text-[#9298A3]">
                <span>STAGE // {siteContent.process.stages[activeStage].step}</span>
                <span className="text-[#8DBBFF]">ACTIVE</span>
              </div>
              <div className="my-auto">
                <div className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[#F5F5F5]">
                  {siteContent.process.stages[activeStage].title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9298A3]">
                  {siteContent.process.stages[activeStage].description}
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {siteContent.process.stages.map((s, idx) => (
                  <div
                    key={s.step}
                    className={cn(
                      "h-1 rounded-full transition-colors duration-300",
                      idx <= activeStage ? "bg-[#8DBBFF]" : "bg-white/10"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
