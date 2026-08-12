"use client";

import { motion } from "framer-motion";
import { InteractiveServicesShowcase } from "@/components/ui/InteractiveServicesShowcase";

export function Services() {
  return (
    <section id="services" className="relative bg-background py-32 border-t border-white/5 overflow-hidden">
      
      {/* Background Cyber Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              /04 — CAPABILITIES
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
              What We <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
                Do
              </span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-right hidden md:block"
          >
            <div className="font-sans text-secondary text-xs tracking-widest uppercase border border-white/10 p-4 inline-block bg-cards rounded-2xl">
              SYS.STATUS: OPERATIONAL <br />
              MODULES: 08 INTERACTIVE SHOWCASES
            </div>
          </motion.div>
        </div>

        {/* Interactive Scroll-Driven Services Storyteller */}
        <InteractiveServicesShowcase />

      </div>
    </section>
  );
}
