import { siteContent } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050608]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              {siteContent.company.name}
            </span>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              {siteContent.company.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            {siteContent.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-[#9CA3AF] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {siteContent.footer.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-xs text-[#9CA3AF] transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteContent.company.name}. All rights reserved.
          </p>
          <p>Built by {siteContent.company.name}</p>
        </div>
      </div>
    </footer>
  );
}
