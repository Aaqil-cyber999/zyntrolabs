"use client";

import { useState, useEffect, type MouseEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { siteContent, type ProductCaseStudy } from "@/content/site";
import { MotionSection } from "./MotionSection";

function ProjectCard3D({
  product,
  index,
  onSelect,
}: {
  product: ProductCaseStudy;
  index: number;
  onSelect: (p: ProductCaseStudy) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 9,
      gx: x * 100,
      gy: y * 100,
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }

  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="group relative grid overflow-hidden rounded-3xl border border-white/10 bg-[#101216]/70 backdrop-blur-xl transition-colors duration-300 hover:border-[#8DBBFF]/50 lg:grid-cols-12"
    >
      {/* Dynamic cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${tilt.gx}% ${tilt.gy}%, rgba(141,187,255,0.12), transparent 45%)`,
        }}
      />

      {/* Preview Image */}
      <div className="relative h-72 w-full overflow-hidden border-b border-white/10 bg-[#08090B] sm:h-96 lg:col-span-7 lg:h-auto lg:min-h-[380px] lg:border-r lg:border-b-0">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08090B]/80 via-transparent to-transparent"
        />
        <span className="absolute top-5 left-5 rounded-full border border-white/15 bg-[#08090B]/80 px-3 py-1 font-mono text-xs text-[#8DBBFF] backdrop-blur-md">
          {num} // {product.category}
        </span>
      </div>

      {/* Editorial Details */}
      <div className="relative z-10 flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            {product.name}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#9298A3] sm:text-base">
            {product.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {product.tech.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-[#08090B]/80 px-3 py-1 font-mono text-[11px] text-[#9298A3] transition-colors group-hover:border-[#8DBBFF]/30 group-hover:text-[#F5F5F5]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#08090B] transition-all duration-150 hover:bg-[#8DBBFF] active:scale-[0.97]"
          >
            View Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="font-mono text-xs text-[#9298A3] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Case Study →
          </span>
        </div>
      </div>
    </article>
  );
}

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
      className="border-t border-white/10 py-28 sm:py-36"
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

        <div className="mt-14 space-y-12">
          {siteContent.products.items.map((product, idx) => (
            <MotionSection key={product.id} delay={idx * 0.06}>
              <ProjectCard3D
                product={product}
                index={idx}
                onSelect={setSelected}
              />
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
