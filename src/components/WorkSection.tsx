"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, X, Layers } from "lucide-react";
import { siteContent, type ProductCaseStudy } from "@/content/site";
import { MotionSection } from "./MotionSection";

export function WorkSection() {
  const [selected, setSelected] = useState<ProductCaseStudy | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <MotionSection>
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A75FF]">
            {siteContent.products.eyebrow}
          </p>
          <h2
            id="work-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {siteContent.products.title}
          </h2>
          <p className="mt-4 text-base text-[#9CA3AF]">
            {siteContent.products.subtitle}
          </p>
        </div>
      </MotionSection>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {siteContent.products.items.map((product, idx) => (
          <MotionSection key={product.id} delay={idx * 0.08}>
            <article className="group glass-panel flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:border-[#6E56FF]/40">
              {/* Product UI Mockup Placeholder */}
              <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#121526] via-[#0B0D14] to-[#16122B] p-5">
                <div
                  className="absolute inset-0 opacity-30 bg-grid-pattern"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col items-center gap-2 text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#8A75FF]">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] text-[#9CA3AF]">
                    {product.imagePlaceholderLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#8A75FF]">
                    {product.category}
                  </span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {product.oneLiner}
                </p>

                {/* Outcome Metrics */}
                <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                  {product.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[11px] text-[#6B7280]">
                        {metric.label}
                      </dt>
                      <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Tech Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {product.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#D1D5DB]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelected(product)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#8A75FF] active:scale-[0.98]"
                  >
                    View case study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </MotionSection>
        ))}
      </div>

      {/* Case Study Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/15 bg-[#0D0F17] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-[#8A75FF]">
                  {selected.category}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-white"
                >
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 active:scale-95"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">
              {selected.summary}
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                  The Challenge
                </h4>
                <p className="mt-1.5 text-sm text-[#D1D5DB]">
                  {selected.challenge}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                  Engineered Solution
                </h4>
                <p className="mt-1.5 text-sm text-[#D1D5DB]">
                  {selected.solution}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-[#D1D5DB]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-[#D1D5DB] hover:bg-white/5"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#6E56FF] px-5 py-2 text-sm font-medium text-white hover:bg-[#836EFF]"
              >
                Build something similar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
