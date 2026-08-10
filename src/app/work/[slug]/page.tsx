"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/ui/GridOverlay";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useParams } from "next/navigation";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";

export default function CaseStudyPage() {
  const params = useParams();
  const slug = params?.slug as string;

  // Derive title from slug for demo purposes
  const title = slug ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "Case Study";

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
              <DepthParallaxWords text={title} />
            </h1>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-8 mt-16">
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Client</h4>
                <p className="font-sans text-sm text-white">{title}</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Role</h4>
                <p className="font-sans text-sm text-white">Product Design, Development</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Year</h4>
                <p className="font-sans text-sm text-white">2026</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] text-white/40 uppercase tracking-widest mb-2">Link</h4>
                <Link href="#" className="font-sans text-sm text-accent hover:text-white transition-colors flex items-center gap-1">
                  Visit Site <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full aspect-[16/9] relative bg-cards border border-white/10 overflow-hidden mb-32"
          >
            {/* Placeholder Image */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center">
              <span className="font-sans text-secondary text-xs tracking-widest uppercase">// HERO_IMAGE</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-32">
            <div className="md:col-span-4">
              <h2 className="font-display text-3xl font-bold uppercase text-white">The Challenge</h2>
            </div>
            <div className="md:col-span-8 font-sans text-secondary text-lg leading-relaxed space-y-6">
              <p>
                Building a cohesive digital experience requires aligning business objectives with user needs. The primary challenge was to architect a solution that is both highly functional and aesthetically premium, reflecting the brand's position in the market.
              </p>
              <p>
                We needed to unify multiple disparate systems into a single, intuitive interface without compromising on performance or scalability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-square relative bg-cards border border-white/10 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center">
                <span className="font-sans text-secondary text-xs tracking-widest uppercase">// DETAIL_01</span>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="aspect-square relative bg-cards border border-white/10 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center">
                <span className="font-sans text-secondary text-xs tracking-widest uppercase">// DETAIL_02</span>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      <section className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center flex flex-col items-center">
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Next Project
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase text-white mb-8">
            Continue Exploring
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
