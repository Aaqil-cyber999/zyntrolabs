"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { siteContent } from "@/content/site";
import { MotionSection } from "./MotionSection";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState<string>(
    siteContent.contact.projectTypes[0]
  );
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email, and project details.");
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
        body: JSON.stringify({ name, email, phone, projectType, message }),
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Could not send message right now. Please reach us via WhatsApp or email.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="grid gap-12 lg:grid-cols-5">
        <MotionSection className="lg:col-span-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A75FF]">
            {siteContent.contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {siteContent.contact.title}
          </h2>
          <p className="mt-4 text-base text-[#9CA3AF]">
            {siteContent.contact.subtitle}
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={siteContent.company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white transition-colors hover:border-[#6E56FF]/50 hover:bg-[#6E56FF]/10"
            >
              <MessageCircle className="h-5 w-5 text-[#8A75FF]" aria-hidden="true" />
              <div>
                <div className="font-medium">Chat on WhatsApp</div>
                <div className="text-xs text-[#9CA3AF]">Fastest response for Sri Lanka</div>
              </div>
            </a>

            <a
              href={`tel:${siteContent.company.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-[#D1D5DB] transition-colors hover:border-white/20 hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#8A75FF]" aria-hidden="true" />
              <span>{siteContent.company.phone}</span>
            </a>

            <a
              href={`mailto:${siteContent.company.email}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-[#D1D5DB] transition-colors hover:border-white/20 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#8A75FF]" aria-hidden="true" />
              <span>{siteContent.company.email}</span>
            </a>

            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-[#9CA3AF]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A75FF]" aria-hidden="true" />
              <span>{siteContent.company.address}</span>
            </div>
          </div>
        </MotionSection>

        <MotionSection delay={0.08} className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#9CA3AF]"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#07080B]/80 px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#6E56FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-wider text-[#9CA3AF]"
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
                  placeholder="you@company.lk"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#07080B]/80 px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#6E56FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-medium uppercase tracking-wider text-[#9CA3AF]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+94 77 000 0000"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#07080B]/80 px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#6E56FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium uppercase tracking-wider text-[#9CA3AF]"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#07080B] px-4 py-3 text-sm text-white focus:border-[#6E56FF] focus:outline-none"
                >
                  {siteContent.contact.projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-wider text-[#9CA3AF]"
              >
                Project Details *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your timeline, goals, and any integrations (e.g. PayHere, SMS, booking)..."
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#07080B]/80 px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#6E56FF] focus:outline-none"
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
                  Thanks! Your brief has been received. We&apos;ll reply within 1 business day.
                </span>
              </div>
            )}

            <div className="mt-6">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6E56FF] px-6 py-3.5 text-sm font-medium text-white shadow-[0_0_28px_rgba(110,86,255,0.35)] transition-all duration-150 hover:bg-[#836EFF] active:scale-[0.98] disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" ? "Sending..." : "Send Project Brief"}
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </MotionSection>
      </div>
    </section>
  );
}
