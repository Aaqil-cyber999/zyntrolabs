import { Quote } from "lucide-react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";

export function TestimonialsAndTech() {
  return (
    <>
      {/* Testimonials */}
      <section
        aria-labelledby="testimonials-heading"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <MotionSection>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A75FF]">
              {siteContent.testimonials.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              {siteContent.testimonials.title}
            </h2>
          </div>
        </MotionSection>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteContent.testimonials.items.map((item, idx) => (
            <MotionSection key={item.author} delay={idx * 0.06}>
              <figure className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <Quote
                    className="h-5 w-5 text-[#8A75FF]/70"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <div className="text-sm font-medium text-white">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#9CA3AF]">{item.role}</div>
                </figcaption>
              </figure>
            </MotionSection>
          ))}
        </div>
      </section>

      {/* Tech Stack Row */}
      <section
        aria-label="Technology stack"
        className="border-y border-white/10 bg-[#0A0C12]/50 py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-[#6B7280]">
            Core Engineering Stack
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {siteContent.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-[#D1D5DB] transition-colors hover:border-[#6E56FF]/40 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
