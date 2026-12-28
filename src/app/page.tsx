import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { StatsAndProcess } from "@/components/StatsAndProcess";
import { TestimonialsAndTech } from "@/components/TestimonialsAndTech";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";

export default function Home() {
  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-[#07080B] text-[#F4F5F8] bg-grid-pattern">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <ServicesSection />
          <WorkSection />
          <StatsAndProcess />
          <TestimonialsAndTech />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
