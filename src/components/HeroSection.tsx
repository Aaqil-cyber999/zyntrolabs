"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "@/content/site";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-[340px] w-full rounded-3xl border border-white/10 bg-[#0C0D12]/60 sm:h-[440px] lg:h-[540px]"
    />
  ),
});

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[92svh] items-center overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Subtle silver/blue ambient lighting */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[600px] rounded-full bg-[#38BDF8]/8 blur-[160px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            {siteContent.hero.badge}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[#F8FAFC] sm:text-6xl lg:text-7xl lg:leading-[1.03]"
          >
            {siteContent.hero.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-white via-[#94A3B8] to-[#38BDF8] bg-clip-text text-transparent">
              {siteContent.hero.headlineHighlight}
            </span>{" "}
            {siteContent.hero.headlineSuffix}
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {siteContent.hero.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#050507] transition-all duration-150 hover:bg-[#E2E8F0] active:scale-[0.97]"
            >
              {siteContent.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-7 py-3.5 text-sm font-medium text-[#F8FAFC] transition-all duration-150 hover:border-white/35 hover:bg-white/[0.04] active:scale-[0.97]"
            >
              {siteContent.hero.secondaryCta}
            </a>
          </div>

          <p className="mt-10 border-t border-white/10 pt-6 font-mono text-xs uppercase tracking-[0.15em] text-[#64748B]">
            {siteContent.hero.trustRow}
          </p>
        </div>

        <div className="lg:col-span-5">
          <p className="sr-only">{siteContent.hero.canvasDescription}</p>
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
