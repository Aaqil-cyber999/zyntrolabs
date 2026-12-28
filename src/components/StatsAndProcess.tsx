"use client";

import { useState } from "react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";
import { cn } from "@/lib/utils";

export function StatsAndProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* Stats Strip */}
      <section
        id="stats"
        aria-label="Company metrics"
        className="border-y border-white/10 bg-[#0A0C12]/70"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {siteContent.stats.map((stat, idx) => (
              <MotionSection key={stat.label} delay={idx * 0.05}>
                <div className="text-center sm:text-left">
                  <div className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm text-[#9CA3AF]">
                    {stat.label}
                  </div>
                </div>
              </MotionSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
      >
        <MotionSection>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A75FF]">
              {siteContent.process.eyebrow}
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              {siteContent.process.title}
            </h2>
            <p className="mt-4 text-base text-[#9CA3AF]">
              {siteContent.process.subtitle}
            </p>
          </div>
        </MotionSection>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {siteContent.process.steps.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <MotionSection key={item.step} delay={idx * 0.06}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onFocus={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "glass-panel flex h-full w-full flex-col rounded-2xl p-6 text-left transition-all duration-200",
                    isActive
                      ? "border-[#6E56FF]/60 bg-[#6E56FF]/10 shadow-[0_0_30px_-10px_rgba(110,86,255,0.35)]"
                      : "hover:border-white/20"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold",
                      isActive ? "text-[#8A75FF]" : "text-[#6B7280]"
                    )}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.description}
                  </p>
                </button>
              </MotionSection>
            );
          })}
        </div>
      </section>
    </>
  );
}
