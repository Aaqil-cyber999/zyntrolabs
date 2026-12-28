"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { siteContent } from "@/content/site";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-[340px] w-full rounded-3xl border border-white/10 bg-[#101216]/60 sm:h-[440px] lg:h-[540px]"
    />
  ),
});

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#101216] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9298A3]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#8DBBFF]"
              aria-hidden="true"
            />
            <span>{siteContent.hero.availability}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-7 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl lg:text-7xl lg:leading-[1.02]"
          >
            {siteContent.hero.headlineLine1}
            <br />
            <span className="bg-gradient-to-r from-[#F5F5F5] via-[#9298A3] to-[#8DBBFF] bg-clip-text text-transparent">
              {siteContent.hero.headlineLine2}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#9298A3] sm:text-lg">
            {siteContent.hero.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#08090B] transition-all duration-150 hover:bg-[#8DBBFF] active:scale-[0.97]"
            >
              {siteContent.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101216] px-7 py-3.5 text-sm font-medium text-[#F5F5F5] transition-all duration-150 hover:border-[#8DBBFF]/50 hover:bg-[#15181D] active:scale-[0.97]"
            >
              {siteContent.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="sr-only">{siteContent.hero.canvasDescription}</p>
          <HeroCanvas />
        </div>
      </div>

      {/* Gentle scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A3] transition-colors hover:text-[#F5F5F5] sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
