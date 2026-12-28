import {
  Code2,
  Globe,
  Smartphone,
  CalendarCheck,
  Layers,
  Cloud,
} from "lucide-react";
import { siteContent, type ServiceItem } from "@/content/site";
import { MotionSection } from "./MotionSection";

const iconMap: Record<ServiceItem["icon"], typeof Code2> = {
  code: Code2,
  globe: Globe,
  smartphone: Smartphone,
  calendar: CalendarCheck,
  layers: Layers,
  cloud: Cloud,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <MotionSection>
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A75FF]">
            {siteContent.services.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {siteContent.services.title}
          </h2>
          <p className="mt-4 text-base text-[#9CA3AF]">
            {siteContent.services.subtitle}
          </p>
        </div>
      </MotionSection>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {siteContent.services.items.map((service, idx) => {
          const Icon = iconMap[service.icon];
          return (
            <MotionSection key={service.id} delay={idx * 0.05}>
              <article className="group glass-panel relative h-full rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#6E56FF]/40 hover:shadow-[0_12px_40px_-12px_rgba(110,86,255,0.28)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#6E56FF]/15 text-[#8A75FF] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-medium text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {service.description}
                </p>
              </article>
            </MotionSection>
          );
        })}
      </div>
    </section>
  );
}
