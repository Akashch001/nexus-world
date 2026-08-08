"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Contact() {
  return (
    <section id="contact" className="relative bg-background py-32 border-t border-white/5 overflow-hidden">
      
      {/* Decorative Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-accent"></span>
            /06 — INITIATE SEQUENCE
            <span className="w-8 h-[1px] bg-accent"></span>
          </span>
          <h2 className="font-display text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter text-white leading-none mt-8">
            Ready to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-highlight">
              Build?
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="font-sans text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-16 leading-relaxed">
            Stop building generic websites. Start engineering premium digital ecosystems. 
            Connect with us to architect your next digital product.
          </p>

          <Link href="mailto:hello@nexusworld.com">
            <button className="group relative overflow-hidden bg-white text-black px-12 py-6 font-sans text-lg uppercase tracking-widest font-semibold inline-flex items-center gap-4 transition-transform hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-4">
                Start a Project
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                Start a Project
                <ArrowRight className="w-6 h-6" />
              </span>
            </button>
          </Link>
        </motion.div>

        {/* Technical Decorators */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 font-sans text-[10px] text-white/20 tracking-widest">
          <span>// STATUS: READY</span>
          <span>// CHANNELS: SECURE</span>
          <span>// ENCRYPTION: 256-BIT</span>
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 text-right font-sans text-[10px] text-white/20 tracking-widest">
          <span>LAT. 40.7128</span>
          <span>LONG. -74.0060</span>
          <span>SYS.TIME_SYNC</span>
        </div>

      </div>
    </section>
  );
}
