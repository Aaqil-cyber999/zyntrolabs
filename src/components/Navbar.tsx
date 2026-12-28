"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/content/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass-nav" : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-[#F5F5F5] transition-opacity active:scale-[0.98]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#15181D] text-[#8DBBFF] transition-colors duration-200 group-hover:border-[#8DBBFF]/50">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M5 7h14L5 17h14"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-display)] text-base tracking-tight">
            {siteContent.company.name}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {siteContent.nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm text-[#9298A3] transition-colors duration-150 hover:text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex -skew-x-12 items-center gap-1.5 border border-white/15 bg-[#F5F5F5] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#08090B] transition-all duration-150 hover:bg-[#8DBBFF] active:scale-[0.97]"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              {siteContent.hero.secondaryCta}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-sheet"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#15181D] text-[#F5F5F5] transition-colors hover:bg-white/10 active:scale-95 md:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden"
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col border-l border-white/10 bg-[#101216] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F5F5F5]">
                {siteContent.company.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#F5F5F5] hover:bg-white/10 active:scale-95"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ul className="mt-8 flex flex-col gap-3">
              {siteContent.nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-lg font-medium text-[#9298A3] transition-colors hover:bg-white/5 hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#08090B] transition-all hover:bg-[#8DBBFF] active:scale-[0.98]"
              >
                {siteContent.hero.secondaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
