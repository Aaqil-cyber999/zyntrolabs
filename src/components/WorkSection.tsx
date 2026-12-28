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
      className="border-t border-white/10 bg-[#101216]/30 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8DBBFF]">
            03 // {siteContent.products.eyebrow}
          </p>
          <h2
            id="work-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl"
          >
            {siteContent.products.heading}
          </h2>
        </MotionSection>

        <div className="mt-14 space-y-10">
          {siteContent.products.items.map((product, idx) => (
            <MotionSection key={product.id} delay={idx * 0.06}>
              <article className="group surface-card grid overflow-hidden rounded-2xl transition-colors duration-200 hover:border-[#8DBBFF]/40 lg:grid-cols-12">
                <div className="relative h-64 w-full overflow-hidden border-b border-white/10 bg-[#08090B] sm:h-80 lg:col-span-7 lg:h-auto lg:min-h-[320px] lg:border-r lg:border-b-0">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#8DBBFF]">
                      {product.category}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                      {product.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#9298A3] sm:text-base">
                      {product.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {product.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-[#08090B] px-2.5 py-1 font-mono text-[11px] text-[#9298A3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#08090B] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-all duration-150 hover:border-[#8DBBFF] hover:text-[#8DBBFF] active:scale-[0.98]"
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </MotionSection>
          ))}
        </div>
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
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/10 bg-[#101216] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#8DBBFF]">
                  {selected.category}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F5F5F5]"
                >
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#F5F5F5] hover:bg-white/10 active:scale-95"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#9298A3]">
              {selected.summary}
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-white/10 bg-[#15181D] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#8DBBFF]">
                  The Challenge
                </h4>
                <p className="mt-1.5 text-sm text-[#F5F5F5]">
                  {selected.challenge}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#15181D] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#8DBBFF]">
                  Engineered Solution
                </h4>
                <p className="mt-1.5 text-sm text-[#F5F5F5]">
                  {selected.solution}
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-[#9298A3] hover:bg-white/5 hover:text-[#F5F5F5]"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-5 py-2 text-sm font-semibold text-[#08090B] hover:bg-[#8DBBFF]"
              >
                Start a Similar Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
