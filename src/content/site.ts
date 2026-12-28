export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
}

export interface ProductCaseStudy {
  id: string;
  name: string;
  category: string;
  description: string;
  summary: string;
  challenge: string;
  solution: string;
  tech: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export const siteContent = {
  company: {
    name: "ZyntroLabs",
    tagline:
      "We design and develop digital experiences, powerful software and intelligent solutions that move businesses forward.",
    location: "Sri Lanka",
    email: "hello@zyntrolabs.lk",
    phone: "+94 77 000 0000",
    whatsapp: "https://wa.me/94770000000",
    address: "Colombo, Sri Lanka",
    url: "https://zyntrolabs.lk",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    availability: "Available for Q1/Q2 Projects",
    headlineLine1: "WE ENGINEER",
    headlineLine2: "WHAT'S NEXT.",
    subheadline:
      "We design and develop digital experiences, powerful software and intelligent solutions that move businesses forward.",
    primaryCta: "Explore Our Work",
    secondaryCta: "Start a Project",
    canvasDescription:
      "Interactive metallic chrome 3D sculpture with subtle electric-blue reflections and floating particles.",
  },
  about: {
    eyebrow: "About",
    headlineLine1: "WE TURN IDEAS",
    headlineLine2: "INTO DIGITAL REALITY.",
    description:
      "ZyntroLabs is a software engineering and digital product studio focused on building reliable, high-performance systems. We combine disciplined engineering with creative problem-solving to craft business-focused technology and modern digital experiences.",
    pillars: [
      "Software Engineering",
      "Creative Problem-Solving",
      "Business-Focused Technology",
      "Quality & Reliability",
    ],
  },
  services: {
    eyebrow: "Capabilities",
    heading: "WHAT WE CREATE.",
    items: [
      {
        number: "01",
        id: "web-development",
        title: "Web Development",
        description: "Modern, fast, responsive and scalable websites.",
      },
      {
        number: "02",
        id: "software-development",
        title: "Software Development",
        description: "Custom software engineered around business requirements.",
      },
      {
        number: "03",
        id: "ui-ux-design",
        title: "UI/UX Design",
        description: "Beautiful, intuitive and user-focused digital experiences.",
      },
      {
        number: "04",
        id: "business-automation",
        title: "Business Automation",
        description: "Smarter workflows and technology-driven efficiency.",
      },
      {
        number: "05",
        id: "digital-solutions",
        title: "Digital Solutions",
        description: "Integrated solutions that help businesses operate and grow.",
      },
    ] as ServiceItem[],
  },
  products: {
    eyebrow: "Selected Work",
    heading: "BUILT WITH PURPOSE.",
    items: [
      {
        id: "ransilu-express",
        name: "Ransilu Express",
        category: "Bus Booking Platform",
        description:
          "Intercity bus seat reservation and fleet dispatch platform engineered for real-time seat locking and QR ticketing.",
        summary:
          "A real-time seat map reservation system for intercity coach operators with conductor QR validation and live route manifests.",
        challenge:
          "Overlapping counter and online bookings caused seat conflicts during peak travel periods.",
        solution:
          "Engineered an atomic seat-locking flow with fast checkout and offline-capable QR ticket verification.",
        tech: ["Next.js", "TypeScript", "Redis", "QR Ticketing"],
        image: "/images/routepass.jpg",
        imageAlt: "Ransilu Express bus booking platform interface preview",
      },
      {
        id: "bookbarber",
        name: "BookBarber",
        category: "Salon Booking Platform",
        description:
          "Multi-branch barbershop and salon booking platform with staff rosters, slot management, and automated reminders.",
        summary:
          "A self-serve appointment engine built for salons and grooming studios, featuring stylist schedules and instant confirmations.",
        challenge:
          "Manual message-based bookings led to scheduling gaps and missed appointments.",
        solution:
          "Built a mobile-first booking flow with automated reminders and branch-level calendar management.",
        tech: ["React", "PostgreSQL", "Tailwind CSS", "SMS API"],
        image: "/images/trimslot.jpg",
        imageAlt: "BookBarber salon booking platform interface preview",
      },
      {
        id: "step-up-unity",
        name: "Step Up Unity",
        category: "Cricket Management Platform",
        description:
          "Integrated cricket club, match, and player management platform for organizing tournaments and team operations.",
        summary:
          "A centralized operations portal for cricket academies and clubs to manage squads, fixtures, and performance records.",
        challenge:
          "Club administrators relied on disconnected spreadsheets for player registrations and match schedules.",
        solution:
          "Delivered a unified web platform for squad management, fixture tracking, and administrative reporting.",
        tech: ["TypeScript", "Next.js", "PostgreSQL", "Cloudflare"],
        image: "/images/paybridge.jpg",
        imageAlt: "Step Up Unity cricket management platform interface preview",
      },
    ] as ProductCaseStudy[],
  },
  process: {
    eyebrow: "Process",
    heading: "FROM CONCEPT TO CREATION.",
    stages: [
      {
        step: "01",
        title: "DISCOVER",
        description: "Understand the problem, goals and requirements.",
      },
      {
        step: "02",
        title: "DESIGN",
        description: "Develop the structure, experience and visual direction.",
      },
      {
        step: "03",
        title: "DEVELOP",
        description: "Engineer the solution with attention to quality and performance.",
      },
      {
        step: "04",
        title: "DEPLOY",
        description: "Launch, test and refine the final product.",
      },
    ] as ProcessStage[],
  },
  contact: {
    eyebrow: "Contact",
    headlineLine1: "HAVE AN IDEA?",
    headlineLine2: "LET'S BUILD IT.",
    subtitle:
      "Have a project in mind? Tell us what you're planning, and let's explore how we can bring it to life.",
    cta: "Start a Conversation",
    projectTypes: [
      "Web Development",
      "Software Development",
      "UI/UX Design",
      "Business Automation",
      "Digital Solutions",
    ],
    budgets: [
      "Under $5,000",
      "$5,000 – $15,000",
      "$15,000 – $30,000",
      "$30,000+",
    ],
  },
  footer: {
    socials: [
      { label: "GitHub", href: "https://github.com/Aaqil-cyber999" },
      { label: "LinkedIn", href: "#" },
      { label: "X / Twitter", href: "#" },
    ],
  },
} as const;
