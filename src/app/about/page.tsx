"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/ui/GridOverlay";
import { motion } from "framer-motion";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-background text-primary selection:bg-accent/30 selection:text-highlight">
      <Navbar />
      <GridOverlay />

      <section className="relative pt-40 pb-32 border-b border-white/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              / ABOUT NEXUS WORLD
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-8xl font-bold uppercase tracking-tighter text-white leading-none mb-8 max-w-5xl">
              <DepthParallaxWords text="BUILDING DIGITAL EXPERIENCES THAT MOVE BUSINESSES FORWARD." />
            </h1>
            <p className="font-sans text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
              Nexus World is a boutique digital product design agency focused on creating digital products and experiences across UI/UX, strategy, web, mobile, SaaS, branding, design systems and AI.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative py-32 bg-background border-b border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-white mb-6">
                More Than A <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
                  Web Design Agency
                </span>
              </h2>
              <p className="font-sans text-secondary text-lg leading-relaxed">
                Nexus doesn&apos;t simply build websites. We design and engineer digital products around the way people use technology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-white mb-6">
                Our <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
                  Approach
                </span>
              </h2>
              <div className="font-sans text-lg text-white space-y-4 border-l border-accent pl-6">
                <p>Strategy</p>
                <p>Design</p>
                <p>Technology</p>
                <p>Functionality</p>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-background border-b border-white/5">
        <div className="container mx-auto px-6 max-w-7xl text-center flex flex-col items-center">
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-accent"></span>
            / WHAT WE BELIEVE
            <span className="w-8 h-[1px] bg-accent"></span>
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase text-white mb-12">
            Every interaction matters.
          </h2>
          
          <div className="font-sans text-secondary text-lg md:text-2xl space-y-6 max-w-2xl text-center">
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Every interface should have a purpose.</motion.p>
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>Every animation should communicate something.</motion.p>
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>Every component should contribute to the experience.</motion.p>
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>Every line of code should support the product.</motion.p>
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-[#050505] overflow-hidden">
        {/* Background Ambience */}
        <div className="absolute inset-0 z-0 bg-[url('/noise.svg')] opacity-[0.015] pointer-events-none mix-blend-overlay"></div>
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center flex flex-col items-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-white mb-8">
            BUILT FOR AMBITIOUS PRODUCTS
          </h2>
          <p className="font-sans text-secondary text-lg max-w-2xl mx-auto mb-16">
            Nexus World works with entrepreneurs, startups, technology companies and businesses building or transforming digital products.
          </p>

          <Link href="/#contact">
            <button className="group relative overflow-hidden bg-white text-black px-12 py-6 font-sans text-lg uppercase tracking-widest font-semibold inline-flex items-center gap-4 transition-transform hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-4">
                Let&apos;s Build What&apos;s Next
                <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                Let&apos;s Build What&apos;s Next
                <ArrowUpRight className="w-6 h-6" />
              </span>
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
