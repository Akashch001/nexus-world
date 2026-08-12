import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { AboutNexus } from "@/components/sections/AboutNexus";
import { Services } from "@/components/sections/Services";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Process } from "@/components/sections/Process";
import { ClientNetwork } from "@/components/sections/ClientNetwork";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-primary selection:bg-accent/30 selection:text-highlight">
      <Navbar />
      <Hero />
      <ClientMarquee />
      <AboutNexus />
      <Services />
      <FeaturedWork />
      <Process />
      <ClientNetwork />
      <PrivacySection />
      <Contact />
      <Footer />
    </main>
  );
}
