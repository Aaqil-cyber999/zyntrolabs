"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { siteContent } from "@/content/site";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#101216]/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9298A3] backdrop-blur-md"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#8DBBFF]"
              aria-hidden="true"
            />
            <span>{siteContent.hero.availability}</span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-7 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-7xl lg:text-8xl lg:leading-[0.98]"
          >
            <motion.span
              className="block"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {siteContent.hero.headlineLine1}
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-[#F5F5F5] via-[#9298A3] to-[#8DBBFF] bg-clip-text text-transparent"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              {siteContent.hero.headlineLine2}
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#9298A3] sm:text-lg"
          >
            {siteContent.hero.subheadline}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              href="#work"
              className="group inline-flex -skew-x-12 items-center gap-2 bg-[#F5F5F5] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#08090B] transition-all duration-150 hover:bg-[#8DBBFF] active:scale-[0.97]"
            >
              <span className="inline-flex skew-x-12 items-center gap-2">
                {siteContent.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex -skew-x-12 items-center gap-2 border border-white/15 bg-[#101216]/80 px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-[#F5F5F5] backdrop-blur-md transition-all duration-150 hover:border-[#8DBBFF]/60 hover:bg-[#15181D] active:scale-[0.97]"
            >
              <span className="skew-x-12">{siteContent.hero.secondaryCta}</span>
            </a>
          </motion.div>
        </div>
        <p className="sr-only">{siteContent.hero.canvasDescription}</p>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute right-6 bottom-8 hidden items-center gap-2.5 rounded-full border border-white/10 bg-[#101216]/75 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A3] backdrop-blur-md transition-colors hover:border-[#8DBBFF]/40 hover:text-[#F5F5F5] sm:inline-flex"
      >
        <span>Scroll to enter</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#8DBBFF]" aria-hidden="true" />
      </a>
    </section>
  );
}
