import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/content/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.company.url),
  title: `${siteContent.company.name} — Custom Software & SaaS Studio in Sri Lanka`,
  description:
    "ZyntroLabs engineers custom software, booking systems, web/mobile apps, and payment integrations for Sri Lankan businesses.",
  keywords: [
    "Custom Software Sri Lanka",
    "Web Development Colombo",
    "Booking System Sri Lanka",
    "PayHere Integration",
    "SaaS Studio Sri Lanka",
    siteContent.company.name,
  ],
  openGraph: {
    title: `${siteContent.company.name} — Custom Software & SaaS Studio in Sri Lanka`,
    description: siteContent.company.tagline,
    url: siteContent.company.url,
    siteName: siteContent.company.name,
    locale: "en_LK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.company.name} — Custom Software & SaaS Studio`,
    description: siteContent.company.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteContent.company.name,
        url: siteContent.company.url,
        email: siteContent.company.email,
        telephone: siteContent.company.phone,
        description: siteContent.company.tagline,
      },
      {
        "@type": "LocalBusiness",
        name: siteContent.company.name,
        url: siteContent.company.url,
        telephone: siteContent.company.phone,
        email: siteContent.company.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteContent.company.address,
          addressLocality: "Colombo",
          addressCountry: "LK",
        },
        areaServed: "LK",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#050507] text-[#F8FAFC] selection:bg-[#38BDF8]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
