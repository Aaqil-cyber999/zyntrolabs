"use client";

import { useState } from "react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";
import { cn } from "@/lib/utils";

export function StatsAndProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <section
        id="stats"
        aria-label="Company metrics"
        className="border-y border-white/10 bg-[#0C0D12]/60"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {siteContent.stats.map((stat, idx) => (
              <MotionSection key={stat.label} delay={idx * 0.05}>
                <div className="text-center sm:text-left">
                  <div className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 font-mono text-xs uppercase tracking-wider text-[#64748B]">
                    {stat.label}
                  </div>
                </div>
              </MotionSection>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        aria-labelledby="process-heading"
        className="mx-auto max-w-6xl px-4 py-28 sm:px-6 lg:px-8"
      >
        <MotionSection>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
              03 // {siteContent.process.eyebrow}
            </p>
            <h2
              id="process-heading"
              className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl"
            >
              {siteContent.process.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#94A3B8]">
              {siteContent.process.subtitle}
            </p>
          </div>
        </MotionSection>

        <div className="mt-14 grid gap-4 md:grid-cols-4">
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
                    "hairline-card flex h-full w-full flex-col rounded-2xl p-6 text-left transition-all duration-200",
                    isActive
                      ? "border-[#38BDF8]/50 bg-[#0F172A]/40"
                      : "hover:border-white/20"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold",
                      isActive ? "text-[#38BDF8]" : "text-[#64748B]"
                    )}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-medium text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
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
