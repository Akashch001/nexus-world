"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/ui/GridOverlay";
import { motion } from "framer-motion";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";
import { Target, PenTool, Layers, Globe, Smartphone, Cloud, Cpu, Shapes, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InteractiveServicesShowcase } from "@/components/ui/InteractiveServicesShowcase";

const fullServices = [
  { 
    id: "01", 
    title: "Product Strategy", 
    icon: Target, 
    whatItIs: "The foundational roadmap for your product.", 
    whatWeDo: "Roadmap and architecture. We define the product, its users and the path forward.", 
    whatYouGet: "A clear product architecture, user personas, and a phased rollout plan." 
  },
  { 
    id: "02", 
    title: "UI/UX Design", 
    icon: PenTool, 
    whatItIs: "The visual and functional experience of the product.", 
    whatWeDo: "Interfaces and digital experiences. We create clear flows, interfaces and digital experiences.", 
    whatYouGet: "Wireframes, interactive prototypes, and premium interface designs." 
  },
  { 
    id: "03", 
    title: "Design Systems", 
    icon: Layers, 
    whatItIs: "A centralized library of design rules and components.", 
    whatWeDo: "Reusable components and rules. We build reusable systems that keep products consistent and scalable.", 
    whatYouGet: "A comprehensive component library, design tokens, and documentation." 
  },
  { 
    id: "04", 
    title: "Web Development", 
    icon: Globe, 
    whatItIs: "The engineering behind web-based digital experiences.", 
    whatWeDo: "Fast, responsive web apps. We turn designs into fast, responsive digital experiences.", 
    whatYouGet: "A high-performance, accessible, and scalable web application." 
  },
  { 
    id: "05", 
    title: "Mobile Apps", 
    icon: Smartphone, 
    whatItIs: "Native or cross-platform mobile software.", 
    whatWeDo: "Native and cross-platform. We design and build thoughtful mobile experiences.", 
    whatYouGet: "A polished, deployable iOS or Android application." 
  },
  { 
    id: "06", 
    title: "SaaS Products", 
    icon: Cloud, 
    whatItIs: "Software as a Service platforms.", 
    whatWeDo: "Scalable software products. We design and develop scalable software products.", 
    whatYouGet: "A secure, multi-tenant software architecture ready for scale." 
  },
  { 
    id: "07", 
    title: "AI Experiences", 
    icon: Cpu, 
    whatItIs: "Intelligent features and workflows powered by AI.", 
    whatWeDo: "Useful AI into products and workflows. We bring useful AI into products and workflows.", 
    whatYouGet: "Custom integrations, AI agents, or conversational interfaces." 
  },
  { 
    id: "08", 
    title: "Branding", 
    icon: Shapes, 
    whatItIs: "The visual identity of your company or product.", 
    whatWeDo: "Digital identities that help brands stand out. We create digital identities that help brands stand out.", 
    whatYouGet: "Logos, typography, color systems, and brand guidelines." 
  },
];

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-background text-primary selection:bg-accent/30 selection:text-highlight">
      <Navbar />
      <GridOverlay />

      <section className="relative pt-40 pb-20 border-b border-white/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              / CAPABILITIES
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter text-white leading-none mb-6">
              <DepthParallaxWords text="WHAT WE DO" />
            </h1>
            <p className="font-sans text-secondary text-base md:text-lg max-w-xl">
              Explore our core capabilities with interactive subject showcases. Click any service to inspect its live visual sandbox.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Capabilities Showcase */}
      <section className="relative py-20 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <InteractiveServicesShowcase />
        </div>
      </section>

      {/* Comprehensive Service Breakdown */}
      <section className="relative py-20 bg-background border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-16 md:gap-24">
            {fullServices.map((service) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 border-t border-white/10 pt-16 relative group"
              >
                <div className="md:col-span-4 flex flex-col justify-start">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-sans text-secondary text-xs tracking-widest font-medium border border-white/10 px-2.5 py-1 bg-white/5 rounded-md">
                      {"// SVC_"}{service.id}
                    </span>
                    <service.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-white uppercase group-hover:text-accent transition-colors duration-500">
                    {service.title}
                  </h2>
                </div>
                
                <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-sans text-xs text-white uppercase tracking-widest mb-4 pb-2 border-b border-white/10">What It Is</h4>
                    <p className="font-sans text-secondary text-sm leading-relaxed">{service.whatItIs}</p>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs text-white uppercase tracking-widest mb-4 pb-2 border-b border-white/10">What Nexus Does</h4>
                    <p className="font-sans text-secondary text-sm leading-relaxed">{service.whatWeDo}</p>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs text-white uppercase tracking-widest mb-4 pb-2 border-b border-white/10">What You Get</h4>
                    <p className="font-sans text-secondary text-sm leading-relaxed text-highlight">{service.whatYouGet}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center flex flex-col items-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase text-white mb-8">
            Ready to start?
          </h2>
          <Link href="/#contact">
            <button className="group relative overflow-hidden bg-white text-black px-12 py-6 font-sans text-lg uppercase tracking-widest font-semibold inline-flex items-center gap-4 transition-transform hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-4">
                Initiate Project
                <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
