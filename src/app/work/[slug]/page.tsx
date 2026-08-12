"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/ui/GridOverlay";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Sparkles, Activity } from "lucide-react";
import { useParams } from "next/navigation";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";
import { NexusAIChatbotDemo } from "@/components/ui/NexusAIChatbotDemo";
import { UrbanKitchenExperience } from "@/components/ui/UrbanKitchenExperience";
import { ApexFitnessDashboard } from "@/components/ui/ApexFitnessDashboard";

interface CaseStudy {
  title: string;
  category: string;
  role: string;
  year: string;
  heroImage: string;
  challenge: string;
  solution: string;
  detailImage1: string;
  detailImage2: string;
  detailImage3?: string;
}

const caseStudiesData: Record<string, CaseStudy> = {
  "apex-fitness": {
    title: "Apex Fitness",
    category: "Mobile App UI/UX & Biometrics",
    role: "Product Architecture, Mobile Engineering",
    year: "2026",
    heroImage: "/images/apex_fitness_hero.png",
    challenge: "Building a high-performance athlete tracking platform required processing real-time biometric metrics without cluttering the mobile UI. The primary challenge was to architect a dark-mode first interface that displays complex heart-rate zones, 3D anatomical muscle strain heatmaps, and recovery readiness scores at a glance during high-intensity training.",
    solution: "We engineered a dynamic telemetry system featuring real-time ECG waveform pulses, auto-animated dashboard style carousels, oxygen saturation dials, and set-by-set peak wattage power analytics.",
    detailImage1: "/images/apex_fitness_dashboard1.png",
    detailImage2: "/images/apex_fitness_dashboard2.png",
    detailImage3: "/images/apex_fitness_dashboard3.png",
  },
  "nexus-ai-chatbot": {
    title: "Nexus AI Chatbot",
    category: "AI Interface Design",
    role: "AI Architecture, 3D Entity & UI Engineering",
    year: "2026",
    heroImage: "/images/nexus_ai_chatbot_hero.png",
    challenge: "Designing a next-generation conversational AI workspace required creating a friction-free interface that supports multimodal prompt chains, real-time vector streaming, and an expressive 3D AI face entity that reacts dynamically to processing states.",
    solution: "We developed a cinematic, high-density AI dashboard with a responsive 3D holographic neural face, real-time token streaming, preset prompts, and live telemetry graphs wrapped in dark glassmorphism.",
    detailImage1: "/images/nexus_ai_chatbot_detail1.png",
    detailImage2: "/images/nexus_ai_chatbot_detail2.png",
  },
  "urban-kitchen": {
    title: "Urban Kitchen",
    category: "E-Commerce Culinary Platform",
    role: "Culinary UX, Brand Identity & Full-Stack App",
    year: "2026",
    heroImage: "/images/urban_kitchen_hero.png",
    challenge: "Crafting a luxury culinary digital platform demanded an experience as exquisite as fine dining itself. The challenge was to combine mood-lit urban kitchen aesthetics with a seamless ordering engine, real-time kitchen queue telemetry, and bespoke sommelier wine pairings.",
    solution: "We designed an atmospheric, media-rich restaurant platform featuring gold glassmorphism cards, interactive Chef's Table customization, and live kitchen order telemetry.",
    detailImage1: "/images/urban_kitchen_detail1.png",
    detailImage2: "/images/urban_kitchen_detail2.png",
  },
  "dental-clinic": {
    title: "Dental Clinic",
    category: "Web Experience",
    role: "Brand Identity, Web Platform",
    year: "2025",
    heroImage: "/images/dental_clinic_ui.png",
    challenge: "Modernizing a medical practice website meant balancing clinical trust with cutting-edge digital elegance, ensuring patients can easily schedule appointments and review specialized procedures.",
    solution: "We delivered a clean, ultra-responsive web platform featuring interactive service grids, patient testimonials, and instant online booking.",
    detailImage1: "/images/dental_clinic_ui.png",
    detailImage2: "/images/partners-grid-v2.png",
  }
};

export default function CaseStudyPage() {
  const params = useParams();
  const slug = (params?.slug as string) || "apex-fitness";

  const study = caseStudiesData[slug] || {
    title: slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    category: "Digital Product",
    role: "UI/UX & Engineering",
    year: "2026",
    heroImage: "/images/apex_fitness_hero.png",
    challenge: "Building a cohesive digital experience requires aligning business objectives with user needs. The primary challenge was to architect a solution that is both highly functional and aesthetically premium.",
    solution: "We unified multiple disparate systems into a single, intuitive interface without compromising on performance or scalability.",
    detailImage1: "/images/apex_fitness_dashboard1.png",
    detailImage2: "/images/apex_fitness_dashboard2.png",
  };

  const isAIChatbot = slug === "nexus-ai-chatbot";
  const isUrbanKitchen = slug === "urban-kitchen";
  const isApexFitness = slug === "apex-fitness";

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
            <div className="mb-12">
              <Link href="/work" className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-secondary hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Archive
              </Link>
            </div>
            
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              / CASE STUDY
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter text-white leading-none mb-12">
              <DepthParallaxWords text={study.title} />
            </h1>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-8 mt-16">
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Client</h4>
                <p className="font-sans text-sm text-white font-semibold">{study.title}</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Role</h4>
                <p className="font-sans text-sm text-white">{study.role}</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Year</h4>
                <p className="font-sans text-sm text-white">{study.year}</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Category</h4>
                <p className="font-sans text-sm text-accent font-semibold">{study.category}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Main Hero Showcase */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full aspect-[16/9] relative bg-cards border border-white/10 rounded-3xl overflow-hidden mb-24 shadow-[0_0_80px_rgba(0,240,255,0.15)] group"
          >
            <Image 
              src={study.heroImage} 
              alt={study.title}
              fill
              priority
              className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 font-sans text-xs tracking-widest text-secondary uppercase bg-black/70 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              {"// APEX_FITNESS_HERO_SHOWCASE"}
            </div>
          </motion.div>

          {/* Interactive Apex Fitness Telemetry Dashboard */}
          {isApexFitness && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-24"
            >
              <div className="mb-8 text-center flex flex-col items-center">
                <span className="font-sans text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase mb-2 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" /> LIVE INTERACTIVE TELEMETRY
                </span>
                <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-white">
                  Transformative Fitness System Dashboard
                </h2>
                <p className="font-sans text-secondary text-sm max-w-xl mt-3">
                  Experience our auto-animated fitness dashboard. Toggle between 3 unique sample dashboard styles featuring live ECG waveforms, 3D muscle strain heatmaps, and AI strength load analytics.
                </p>
              </div>

              <ApexFitnessDashboard />
            </motion.div>
          )}

          {/* Interactive AI Chatbot Playground */}
          {isAIChatbot && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-24"
            >
              <div className="mb-8 text-center flex flex-col items-center">
                <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent" /> LIVE INTERACTIVE DEMO
                </span>
                <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-white">
                  Experience NEXUS AI Core
                </h2>
                <p className="font-sans text-secondary text-sm max-w-xl mt-3">
                  Interact with our live AI 3D Holographic Entity. Click preset prompts or type your own to see real-time token streaming and state transitions.
                </p>
              </div>

              <NexusAIChatbotDemo />
            </motion.div>
          )}

          {/* Interactive Urban Kitchen Experience */}
          {isUrbanKitchen && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-24"
            >
              <div className="mb-8 text-center flex flex-col items-center">
                <span className="font-sans text-amber-500 text-xs font-bold tracking-[0.2em] uppercase mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" /> CHEF&apos;S TABLE EXPERIENCE
                </span>
                <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-white">
                  Atmospheric Kitchen Ordering Engine
                </h2>
                <p className="font-sans text-secondary text-sm max-w-xl mt-3">
                  Select gourmet dishes, customize sommelier wine pairings, and simulate instant ticket transmission to our real-time kitchen queue.
                </p>
              </div>

              <UrbanKitchenExperience />
            </motion.div>
          )}

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
            <div className="md:col-span-4">
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-white tracking-tight">The Challenge</h2>
            </div>
            <div className="md:col-span-8 font-sans text-secondary text-lg leading-relaxed space-y-6">
              <p>{study.challenge}</p>
              <p>{study.solution}</p>
            </div>
          </div>

          {/* 3 Sample Dashboard Style Showcases */}
          {isApexFitness && (
            <div className="mb-32">
              <div className="mb-12 text-center">
                <span className="font-sans text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase mb-2 block">
                  3 DISTINCT STYLES SHOWCASE
                </span>
                <h3 className="font-display text-3xl md:text-4xl font-bold uppercase text-white">
                  Designed For Deep Performance Analysis
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="aspect-square relative bg-cards border border-white/10 rounded-2xl overflow-hidden shadow-2xl group"
                >
                  <Image 
                    src={study.detailImage1} 
                    alt={`${study.title} Style 1`}
                    fill
                    className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 font-sans text-xs tracking-widest text-secondary uppercase bg-black/70 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                    {"// STYLE_1_BIOMETRICS"}
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="aspect-square relative bg-cards border border-white/10 rounded-2xl overflow-hidden shadow-2xl group"
                >
                  <Image 
                    src={study.detailImage2} 
                    alt={`${study.title} Style 2`}
                    fill
                    className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 font-sans text-xs tracking-widest text-secondary uppercase bg-black/70 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                    {"// STYLE_2_MUSCLE_HEATMAP"}
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="aspect-square relative bg-cards border border-white/10 rounded-2xl overflow-hidden shadow-2xl group"
                >
                  <Image 
                    src={study.detailImage3!} 
                    alt={`${study.title} Style 3`}
                    fill
                    className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 font-sans text-xs tracking-widest text-secondary uppercase bg-black/70 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                    {"// STYLE_3_POWER_OUTPUT"}
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Regular Detail Showcase for non-Apex Fitness */}
          {!isApexFitness && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="aspect-square relative bg-cards border border-white/10 rounded-2xl overflow-hidden shadow-2xl group"
              >
                <Image 
                  src={study.detailImage1} 
                  alt={`${study.title} Detail 1`}
                  fill
                  className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 font-sans text-xs tracking-widest text-secondary uppercase bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                  {"// DETAIL_SHOWCASE_01"}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="aspect-square relative bg-cards border border-white/10 rounded-2xl overflow-hidden shadow-2xl group"
              >
                <Image 
                  src={study.detailImage2} 
                  alt={`${study.title} Detail 2`}
                  fill
                  className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 font-sans text-xs tracking-widest text-secondary uppercase bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                  {"// DETAIL_SHOWCASE_02"}
                </div>
              </motion.div>
            </div>
          )}

        </div>
      </section>

      <section className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center flex flex-col items-center">
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Next Steps
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase text-white mb-8">
            Explore All Projects
          </h2>
          <Link href="/work">
            <button className="group relative overflow-hidden bg-white text-black px-12 py-6 font-sans text-lg uppercase tracking-widest font-semibold inline-flex items-center gap-4 transition-transform hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-4">
                View Archive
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
