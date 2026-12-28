import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-white/10 bg-[#101216]/40 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8DBBFF]">
            01 // {siteContent.about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl lg:leading-[1.05]"
          >
            {siteContent.about.headlineLine1}
            <br />
            <span className="text-[#9298A3]">
              {siteContent.about.headlineLine2}
            </span>
          </h2>
        </MotionSection>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <MotionSection delay={0.08} className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-[#9298A3] sm:text-xl">
              {siteContent.about.description}
            </p>
          </MotionSection>

          <MotionSection delay={0.14} className="lg:col-span-5">
            <div className="flex flex-wrap gap-2.5 lg:justify-end">
              {siteContent.about.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-white/10 bg-[#15181D] px-4 py-2 font-mono text-xs text-[#F5F5F5]"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
