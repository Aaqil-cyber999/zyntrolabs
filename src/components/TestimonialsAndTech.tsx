import { Quote } from "lucide-react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";

export function TestimonialsAndTech() {
  return (
    <>
      <section
        aria-labelledby="testimonials-heading"
        className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
      >
        <MotionSection>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
              04 // {siteContent.testimonials.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl"
            >
              {siteContent.testimonials.title}
            </h2>
          </div>
        </MotionSection>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteContent.testimonials.items.map((item, idx) => (
            <MotionSection key={item.author} delay={idx * 0.06}>
              <figure className="hairline-card flex h-full flex-col justify-between rounded-2xl p-7">
                <div>
                  <Quote
                    className="h-5 w-5 text-[#38BDF8]/70"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-5 text-sm leading-relaxed text-[#E2E8F0]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <div className="text-sm font-medium text-[#F8FAFC]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#64748B]">{item.role}</div>
                </figcaption>
              </figure>
            </MotionSection>
          ))}
        </div>
      </section>

      <section
        aria-label="Technology stack"
        className="border-y border-white/10 bg-[#0C0D12]/50 py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center font-mono text-xs uppercase tracking-[0.22em] text-[#64748B]">
            Core Engineering Stack
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {siteContent.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-1.5 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-white"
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
