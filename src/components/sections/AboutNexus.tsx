"use client";

import { motion } from "framer-motion";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";

export function AboutNexus() {
  return (
    <section id="about" className="relative bg-background border-t border-white/5 py-32 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Positioning Section */}
        <div className="flex flex-col md:flex-row gap-16 md:gap-8 mb-32">
          <div className="w-full md:w-1/3 flex flex-col justify-start">
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              /02 — POSITIONING
            </span>
            <div className="font-sans text-secondary text-sm space-y-6 max-w-xs border-l border-white/10 pl-6">
              <p>
                Nexus World designs and builds digital products — from websites and SaaS platforms to mobile apps and AI-powered experiences.
              </p>
              <p>
                We combine strategy, UX, visual design and technology to turn complex ideas into simple, useful products.
              </p>
            </div>
          </div>

          <div className="w-full md:w-2/3">
            <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-8 uppercase">
              <DepthParallaxWords text="MORE THAN A WEBSITE." triggerOnView={true} />
            </h2>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="flex flex-col md:flex-row gap-16 md:gap-8">
          <div className="w-full md:w-1/3 flex flex-col justify-start order-2 md:order-1">
            <div className="font-sans text-secondary text-sm space-y-4 max-w-xs border-l border-white/10 pl-6">
              <motion.p initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                <strong className="text-white">Every interface should have a purpose.</strong>
              </motion.p>
              <motion.p initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                <strong className="text-white">Every animation should communicate something.</strong>
              </motion.p>
              <motion.p initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                <strong className="text-white">Every component should contribute to the experience.</strong>
              </motion.p>
              <motion.p initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                <strong className="text-white">Every line of code should support the product.</strong>
              </motion.p>
            </div>
          </div>

          <div className="w-full md:w-2/3 order-1 md:order-2 flex flex-col justify-end items-start md:items-end text-left md:text-right">
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-6 flex items-center gap-4 justify-end w-full">
              /03 — PHILOSOPHY
              <span className="w-8 h-[1px] bg-accent"></span>
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-8 uppercase">
              <DepthParallaxWords text="EVERY INTERACTION MATTERS." triggerOnView={true} />
            </h2>
          </div>
        </div>

      </div>
      
      {/* Decorative Cyber Background Element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
    </section>
  );
}
