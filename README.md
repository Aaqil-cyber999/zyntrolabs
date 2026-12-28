# ZyntroLabs — Company Website

Award-style 3D marketing website for **ZyntroLabs**, a custom software & SaaS studio in Sri Lanka.

## Tech Stack
- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + custom dark engineered design tokens (`#07080B` base, `#6E56FF` accent)
- **3D:** `three`, `@react-three/fiber`, `@react-three/drei` (client-only dynamic import, `ssr: false`)
- **Motion & Scroll:** `framer-motion` + `lenis` (respects `prefers-reduced-motion`)
- **Icons:** `lucide-react`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customizing Content & Placeholders
All company details, navigation, services, featured products/case studies, stats, process steps, testimonials, and contact info are centralized in:

- `src/content/site.ts` — search for `TODO:` comments to replace placeholder copy, emails, phone/WhatsApp numbers, and product screenshots.
- `src/app/api/contact/route.ts` — connect your email provider (e.g., Resend, Postmark, or SMTP) using server-side environment variables.

## Swapping the 3D Hero Scene
The 3D scene lives in `src/components/HeroCanvas.tsx` and is lazy-loaded in `src/components/HeroSection.tsx`:
- Uses a procedural glass/chrome icosahedron core with orbiting rings and `<Environment>` `<Lightformer>` lighting (no heavy HDRI).
- Automatically falls back to a styled static poster on viewports `< 768px`, low-concurrency devices (`hardwareConcurrency <= 4`), or when WebGL is unavailable.
- Pauses rendering when off-screen (`IntersectionObserver`) or when `document.hidden` is true.
- To swap in a `.glb` model, replace `SculpturalCore` in `src/components/HeroCanvas.tsx` with `useGLTF` from `@react-three/drei` (keep `.glb` under 1.5 MB).

## Browser Verification Results (Dev Server)
Verified in Chrome against `http://localhost:3000`:
- **Desktop (`1440x900`):** No horizontal overflow; hero `<h1>` and interactive 3D canvas render cleanly.
- **Mobile (`360x800`):** No horizontal overflow; responsive layout and mobile navigation sheet button work cleanly.
- **Interactive Flows:** Case study modal opens and closes cleanly; contact form client-side validation triggers accessible error alerts on empty submission.
- **Prerender Fix:** Replaced `new Date().getFullYear()` in `src/components/Footer.tsx` with a static year to eliminate Next.js 16 Cache Components prerender warnings.
