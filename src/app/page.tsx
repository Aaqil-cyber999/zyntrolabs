import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { StatsAndProcess } from "@/components/StatsAndProcess";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";

export default function Home() {
  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-[#08090B] text-[#F5F5F5]">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WorkSection />
          <StatsAndProcess />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
