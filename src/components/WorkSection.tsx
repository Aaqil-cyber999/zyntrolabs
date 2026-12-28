"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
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
      className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6 lg:px-8"
    >
      <MotionSection>
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            02 // {siteContent.products.eyebrow}
          </p>
          <h2
            id="work-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl"
          >
            {siteContent.products.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#94A3B8]">
            {siteContent.products.subtitle}
          </p>
        </div>
      </MotionSection>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {siteContent.products.items.map((product, idx) => (
          <MotionSection key={product.id} delay={idx * 0.08}>
            <article className="group hairline-card flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:border-[#38BDF8]/40">
              <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-[#050507]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {product.category}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {product.oneLiner}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4">
                  {product.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[11px] text-[#64748B]">
                        {metric.label}
                      </dt>
                      <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {product.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#94A3B8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelected(product)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:text-[#38BDF8] active:scale-[0.98]"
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

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/15 bg-[#0C0D12] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                  {selected.category}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F8FAFC]"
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

            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              {selected.summary}
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                  The Challenge
                </h4>
                <p className="mt-1.5 text-sm text-[#E2E8F0]">
                  {selected.challenge}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                  Engineered Solution
                </h4>
                <p className="mt-1.5 text-sm text-[#E2E8F0]">
                  {selected.solution}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-[#94A3B8]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-[#94A3B8] hover:bg-white/5 hover:text-white"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#050507] hover:bg-[#E2E8F0]"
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
