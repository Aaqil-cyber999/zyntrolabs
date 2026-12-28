export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "code" | "globe" | "smartphone" | "calendar" | "layers" | "cloud";
}

export interface ProductCaseStudy {
  id: string;
  name: string;
  oneLiner: string;
  category: string;
  metrics: { label: string; value: string }[];
  tech: string[];
  summary: string;
  challenge: string;
  solution: string;
  image: string;
  imageAlt: string;
}

export interface StatItem {
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  /** TODO: Replace with real client name */
  author: string;
  /** TODO: Replace with real client role & company */
  role: string;
}

export const siteContent = {
  company: {
    name: "ZyntroLabs", // TODO: Confirm or replace [COMPANY_NAME]
    tagline: "Engineered software & SaaS products built for Sri Lankan businesses.",
    location: "Colombo, Sri Lanka",
    email: "hello@zyntrolabs.lk", // TODO: Replace [EMAIL]
    phone: "+94 77 000 0000", // TODO: Replace [PHONE]
    whatsapp: "https://wa.me/94770000000", // TODO: Replace [WHATSAPP]
    address: "Level 4, Galle Road, Colombo 03, Sri Lanka", // TODO: Replace [ADDRESS]
    foundedYear: 2022,
    url: "https://zyntrolabs.lk", // TODO: Replace with production domain
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Products", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#stats" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    badge: "Product & Software Studio · Sri Lanka",
    headlinePrefix: "We engineer",
    headlineHighlight: "resilient",
    headlineSuffix: "digital products.",
    subheadline:
      "Custom software, booking platforms, payment integrations, and SaaS products crafted for ambitious Sri Lankan businesses.",
    primaryCta: "Start a project",
    secondaryCta: "See our work",
    trustRow: "Built in Sri Lanka · 25+ projects · 4+ years", // TODO: Update [N]+ projects · [X] years
    canvasDescription:
      "Interactive 3D geometric core with orbiting rings representing ZyntroLabs engineered software systems.",
  },
  services: {
    eyebrow: "Capabilities",
    title: "Software built to ship and scale",
    subtitle:
      "From local payment gateways to multi-tenant SaaS, we handle architecture, design, and production operations.",
    items: [
      {
        id: "custom-software",
        title: "Custom Software",
        description: "Tailored internal tools, ERPs, and workflow automation built around your operations.",
        icon: "code",
      },
      {
        id: "web-apps",
        title: "Web Applications",
        description: "Fast, SEO-ready Next.js and React platforms engineered for high conversion.",
        icon: "globe",
      },
      {
        id: "mobile-apps",
        title: "Mobile Apps",
        description: "Cross-platform iOS and Android apps with offline-first sync and push alerts.",
        icon: "smartphone",
      },
      {
        id: "booking-payments",
        title: "Booking & Payments",
        description: "Real-time seat/slot reservations integrated with PayHere, Stripe, and local banks.",
        icon: "calendar",
      },
      {
        id: "ui-ux",
        title: "UI/UX Engineering",
        description: "Design systems, interactive prototypes, and accessible interfaces that feel effortless.",
        icon: "layers",
      },
      {
        id: "cloud-maintenance",
        title: "Cloud & Maintenance",
        description: "Zero-downtime deployments, monitoring, and ongoing SLA support.",
        icon: "cloud",
      },
    ] as ServiceItem[],
  },
  products: {
    eyebrow: "Featured Work & Products",
    title: "Systems running in production",
    subtitle:
      "Our flagship SaaS products and custom client platforms serving businesses across Sri Lanka.",
    items: [
      {
        id: "trimslot",
        name: "TrimSlot", // TODO: Replace [PRODUCT_1_NAME]
        oneLiner: "Multi-branch barbershop & salon booking SaaS with SMS reminders.",
        category: "SaaS Product",
        metrics: [
          { label: "Monthly bookings", value: "12,400+" },
          { label: "No-show reduction", value: "-42%" },
        ],
        tech: ["Next.js", "PostgreSQL", "PayHere", "WhatsApp API"],
        summary:
          "A self-serve appointment engine built for Sri Lankan barbershops and studios, featuring staff rosters, instant deposits, and automated reminders.",
        challenge:
          "Salons relied on manual WhatsApp replies and paper books, leading to double-bookings and high no-show rates.",
        solution:
          "Engineered a mobile-first booking flow under 30 seconds with automated SMS/WhatsApp confirmations and branch analytics.",
        image: "/images/trimslot.jpg",
        imageAlt: "TrimSlot barbershop and salon booking SaaS dashboard mockup",
      },
      {
        id: "routepass",
        name: "RoutePass", // TODO: Replace [PRODUCT_2_NAME]
        oneLiner: "Intercity bus seat reservation & fleet dispatch platform.",
        category: "Transport & Ticketing",
        metrics: [
          { label: "Tickets issued", value: "85,000+" },
          { label: "Checkout time", value: "18s" },
        ],
        tech: ["React", "Node.js", "Redis", "QR Ticketing"],
        summary:
          "Real-time seat map reservation system for private bus operators with conductor QR validation and live route manifests.",
        challenge:
          "Overlapping counter and online bookings caused seat conflicts during peak holiday travel.",
        solution:
          "Built an atomic seat-locking engine with Redis and offline-capable QR ticket scanning for conductors.",
        image: "/images/routepass.jpg",
        imageAlt: "RoutePass intercity bus seat reservation and fleet dispatch mockup",
      },
      {
        id: "paybridge",
        name: "PayBridge", // TODO: Replace [PRODUCT_3_NAME]
        oneLiner: "Unified Sri Lankan payment & invoice reconciliation portal.",
        category: "FinTech Integration",
        metrics: [
          { label: "Uptime", value: "99.98%" },
          { label: "Reconciliation", value: "Auto" },
        ],
        tech: ["TypeScript", "Cloudflare Workers", "PayHere", "Webhooks"],
        summary:
          "A lightweight middleware and merchant portal that unifies local card gateways, bank transfers, and automated PDF invoicing.",
        challenge:
          "SMEs spent hours matching bank slips and gateway payouts against customer orders.",
        solution:
          "Automated webhook verification, instant receipt generation, and one-click CSV/Xero exports.",
        image: "/images/paybridge.jpg",
        imageAlt: "PayBridge unified payment and invoice reconciliation console mockup",
      },
    ] as ProductCaseStudy[],
  },
  stats: [
    { value: "25+", numericTarget: 25, suffix: "+", label: "Projects Delivered" },
    { value: "99.9%", numericTarget: 99.9, suffix: "%", label: "Production Uptime" },
    { value: "4+", numericTarget: 4, suffix: "+", label: "Years Engineering" },
    { value: "<24h", numericTarget: 24, suffix: "h", label: "Support Response" },
  ] as StatItem[],
  process: {
    eyebrow: "How We Work",
    title: "From brief to production",
    subtitle: "A predictable, transparent four-stage delivery pipeline.",
    steps: [
      {
        step: "01",
        title: "Discover",
        description: "We map your business rules, user flows, and technical constraints in a focused sprint.",
      },
      {
        step: "02",
        title: "Design",
        description: "Interactive wireframes and high-contrast UI systems reviewed before a single line of app code.",
      },
      {
        step: "03",
        title: "Build",
        description: "Weekly staging builds, automated tests, and clean TypeScript architecture.",
      },
      {
        step: "04",
        title: "Launch & Support",
        description: "Zero-downtime rollout, analytics setup, and ongoing SLA maintenance.",
      },
    ] as ProcessStep[],
  },
  testimonials: {
    eyebrow: "Client Notes",
    title: "Trusted by operators",
    items: [
      {
        quote:
          "Replacing our manual WhatsApp booking sheet with TrimSlot cut our no-shows in half within the first month.",
        author: "Client Placeholder A", // TODO: Replace with real client name
        role: "Founder, Colombo Grooming Studio (Placeholder)",
      },
      {
        quote:
          "RoutePass handled our Sinhala & Tamil New Year rush without a single double-booked seat. Solid engineering.",
        author: "Client Placeholder B", // TODO: Replace with real client name
        role: "Operations Lead, Express Coach Line (Placeholder)",
      },
      {
        quote:
          "Fast communication, clear weekly demos, and they actually understand Sri Lankan payment gateways.",
        author: "Client Placeholder C", // TODO: Replace with real client name
        role: "Director, Retail & Logistics Group (Placeholder)",
      },
    ] as TestimonialItem[],
  },
  techStack: [
    "Next.js",
    "TypeScript",
    "React Native",
    "Tailwind CSS",
    "Three.js",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Cloudflare",
    "PayHere",
    "Stripe",
  ],
  contact: {
    eyebrow: "Start a Project",
    title: "Let’s build something that lasts",
    subtitle:
      "Tell us what you’re shipping. We’ll reply within one business day with a clear scope and timeline.",
    projectTypes: [
      "Custom Software / ERP",
      "Web Application",
      "Mobile App (iOS / Android)",
      "Booking & Payment System",
      "SaaS Product",
      "UI/UX & Frontend",
    ],
  },
  footer: {
    socials: [
      { label: "GitHub", href: "https://github.com/Aaqil-cyber999" }, // TODO: Update social links
      { label: "LinkedIn", href: "#" },
      { label: "X / Twitter", href: "#" },
    ],
  },
} as const;
