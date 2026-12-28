"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { siteContent } from "@/content/site";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-[340px] w-full rounded-3xl border border-white/10 bg-[#0B0D14]/60 sm:h-[420px] lg:h-[500px]"
    />
  ),
});

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#6E56FF]/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Copy Column (LCP element) */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#D1D5DB]">
            <Sparkles className="h-3.5 w-3.5 text-[#8A75FF]" aria-hidden="true" />
            <span>{siteContent.hero.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            {siteContent.hero.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-[#8A75FF] via-[#6E56FF] to-[#A78BFA] bg-clip-text text-transparent">
              {siteContent.hero.headlineHighlight}
            </span>{" "}
            {siteContent.hero.headlineSuffix}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            {siteContent.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#6E56FF] px-6 py-3.5 text-sm font-medium text-white shadow-[0_0_32px_rgba(110,86,255,0.4)] transition-all duration-150 hover:bg-[#836EFF] active:scale-[0.97]"
            >
              {siteContent.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white transition-all duration-150 hover:border-white/30 hover:bg-white/[0.07] active:scale-[0.97]"
            >
              {siteContent.hero.secondaryCta}
            </a>
          </div>

          <p className="mt-8 font-mono text-xs text-[#9CA3AF]">
            {siteContent.hero.trustRow}
          </p>
        </div>

        {/* 3D Canvas Column */}
        <div className="lg:col-span-5">
          <p className="sr-only">{siteContent.hero.canvasDescription}</p>
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
