"use client";

import { motion } from "framer-motion";
import { Search, Map, PenTool, Code2, Rocket } from "lucide-react";

const processes = [
  { id: "01", title: "Discovery", icon: Search, desc: "We learn about your business, users, and goals." },
  { id: "02", title: "Strategy", icon: Map, desc: "We define the roadmap and technical architecture." },
  { id: "03", title: "Design", icon: PenTool, desc: "We create intuitive flows and premium interfaces." },
  { id: "04", title: "Build", icon: Code2, desc: "We engineer scalable and performant solutions." },
  { id: "05", title: "Launch", icon: Rocket, desc: "We deploy, monitor, and iterate based on data." }
];

export function Process() {
  return (
    <section className="relative bg-background py-32 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl mb-16">
        <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
          <span className="w-8 h-[1px] bg-accent"></span>
          /06 — WHY NEXUS
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
          From Idea To <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
            Product
          </span>
        </h2>
        <p className="font-sans text-secondary mt-6 max-w-lg">
          From discovery to launch, we bring strategy, design and technology together.
        </p>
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
          {[...processes, ...processes, ...processes].map((p, i) => (
            <div 
              key={i} 
              className="w-[300px] md:w-[350px] shrink-0 bg-cards border border-white/10 p-8 flex flex-col justify-between group hover:border-white/30 hover:bg-white/5 transition-colors duration-500"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans text-accent text-[10px] tracking-widest border border-white/10 px-2 py-1 bg-black/50">
                    {"// PHASE_"}{p.id}
                  </span>
                  <p.icon className="w-6 h-6 text-white/20 group-hover:text-accent transition-colors duration-500" />
                </div>
                
                <h3 className="font-display text-2xl text-white font-bold mb-4 group-hover:-translate-y-1 transition-transform duration-500">
                  {p.title}
                </h3>
                <p className="font-sans text-secondary text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
