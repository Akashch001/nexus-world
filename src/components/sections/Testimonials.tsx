"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Nexus engineered a digital experience that completely redefined our brand. The architecture is flawless.",
    client: "Sarah Jenkins",
    role: "CMO, Apex Systems",
    sector: "FINTECH"
  },
  {
    quote: "We didn't want a website; we wanted a platform. They delivered a technical masterpiece.",
    client: "David Chen",
    role: "Founder, UrbanTech",
    sector: "E-COMMERCE"
  },
  {
    quote: "Their brutalist approach to design mixed with high-performance code gave us an unmatched edge.",
    client: "Elena Rostova",
    role: "Product Lead, SynthAI",
    sector: "ARTIFICIAL INTELLIGENCE"
  },
  {
    quote: "A true engineering partner. The motion, the grids, the logic—it's all perfectly calculated.",
    client: "Marcus Wright",
    role: "CEO, NextGen Medical",
    sector: "HEALTHCARE"
  }
];

export function Testimonials() {
  return (
    <section className="relative bg-background py-32 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl mb-16">
        <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
          <span className="w-8 h-[1px] bg-accent"></span>
          /05 — VERIFICATION
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
          Client <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
            Telemetry
          </span>
        </h2>
      </div>

      {/* Infinite Horizontal Marquee */}
      <div className="relative w-full flex overflow-hidden">
        {/* Gradients to fade edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex gap-8 px-8 w-max"
        >
          {/* Double the array for seamless infinite scroll */}
          {[...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i} 
              className="w-[350px] md:w-[450px] shrink-0 bg-cards border border-white/10 p-8 flex flex-col justify-between group hover:border-white/30 hover:bg-white/5 transition-colors duration-500"
            >
              <div>
                <Quote className="w-8 h-8 text-white/20 mb-6 group-hover:text-accent transition-colors duration-500" />
                <p className="font-display text-xl md:text-2xl text-white leading-tight mb-8">
                  &quot;{t.quote}&quot;
                </p>
              </div>
              <div className="border-t border-white/10 pt-6">
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="font-sans font-bold text-white uppercase tracking-wider text-sm">{t.client}</h4>
                    <p className="font-sans text-secondary text-xs mt-1">{t.role}</p>
                  </div>
                  <div className="font-sans text-accent text-[10px] tracking-widest border border-white/10 px-2 py-1 bg-black/50">
                    {"// "}{t.sector}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
