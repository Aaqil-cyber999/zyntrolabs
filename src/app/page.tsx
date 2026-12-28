import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { StatsAndProcess } from "@/components/StatsAndProcess";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { ScrollSceneWrapper } from "@/components/ScrollSceneWrapper";

export default function Home() {
  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-[#08090B] text-[#F5F5F5]">
        <ScrollSceneWrapper />
        <Navbar />
        <main id="main-content" className="relative z-10 overflow-x-hidden">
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
