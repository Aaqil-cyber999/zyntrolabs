import { ArrowUpRight } from "lucide-react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-white/10 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8DBBFF]">
            02 // {siteContent.services.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl"
          >
            {siteContent.services.heading}
          </h2>
        </MotionSection>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {siteContent.services.items.map((service, idx) => (
            <MotionSection key={service.id} delay={idx * 0.04}>
              <a
                href="#contact"
                className="group grid items-center gap-4 py-7 transition-colors duration-200 hover:bg-[#101216]/70 sm:grid-cols-12 sm:px-4"
              >
                <span className="font-mono text-sm text-[#8DBBFF] sm:col-span-2">
                  {service.number}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#F5F5F5] transition-transform duration-200 group-hover:translate-x-1 sm:col-span-4">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9298A3] sm:col-span-5 sm:text-base">
                  {service.description}
                </p>
                <div className="hidden justify-end sm:col-span-1 sm:flex">
                  <ArrowUpRight
                    className="h-5 w-5 text-[#9298A3] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8DBBFF]"
                    aria-hidden="true"
                  />
                </div>
              </a>
            </MotionSection>
          ))}
        </div>
      </div>
    </section>
  );
}
