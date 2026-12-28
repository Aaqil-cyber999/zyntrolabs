"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState<string>(
    siteContent.contact.projectTypes[0]
  );
  const [budget, setBudget] = useState<string>("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your full name, email, and project description.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          projectType,
          budget,
          message,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setBudget("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Could not send message right now. Please email us directly.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/10 bg-[#101216]/40 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <MotionSection className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8DBBFF]">
              05 // {siteContent.contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl lg:leading-[1.06]"
            >
              {siteContent.contact.headlineLine1}
              <br />
              <span className="text-[#9298A3]">
                {siteContent.contact.headlineLine2}
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#9298A3]">
              {siteContent.contact.subtitle}
            </p>

            <div className="mt-10 space-y-2 border-t border-white/10 pt-6 font-mono text-xs text-[#9298A3]">
              <div>
                Email:{" "}
                <a
                  href={`mailto:${siteContent.company.email}`}
                  className="text-[#F5F5F5] hover:text-[#8DBBFF]"
                >
                  {siteContent.company.email}
                </a>
              </div>
              <div>
                Location: <span className="text-[#F5F5F5]">{siteContent.company.location}</span>
              </div>
            </div>
          </MotionSection>

          <MotionSection delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9298A3]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9298A3]/50 focus:border-[#8DBBFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9298A3]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9298A3]/50 focus:border-[#8DBBFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9298A3]"
                  >
                    Company Name (Optional)
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or organization"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9298A3]/50 focus:border-[#8DBBFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9298A3]"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#8DBBFF] focus:outline-none"
                  >
                    {siteContent.contact.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-budget"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9298A3]"
                  >
                    Estimated Budget (Optional)
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#8DBBFF] focus:outline-none"
                  >
                    <option value="">Select a range (optional)</option>
                    {siteContent.contact.budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#9298A3]"
                >
                  Project Description *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you're planning, your goals, and any key integrations..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9298A3]/50 focus:border-[#8DBBFF] focus:outline-none"
                />
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Thank you. Your project enquiry has been received.
                  </span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#08090B] transition-all duration-150 hover:bg-[#8DBBFF] active:scale-[0.98] disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? "Sending..." : siteContent.contact.cta}
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
