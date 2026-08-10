"use client";

import { motion } from "framer-motion";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";

export function ClientNetwork() {
  return (
    <section className="relative bg-[#050505] py-32 border-t border-white/5 overflow-hidden">
      
      {/* Background Ambience & Noise */}
      <div className="absolute inset-0 z-0 bg-[url('/noise.svg')] opacity-[0.015] pointer-events-none mix-blend-overlay"></div>
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.05) 0%, transparent 60%)`
      }}></div>
      
      {/* Subtle Animated Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-accent"></span>
            / FOR AMBITIOUS PRODUCTS
            <span className="w-8 h-[1px] bg-accent"></span>
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter text-white mb-8">
            <DepthParallaxWords text="BUILT FOR AMBITIOUS PRODUCTS" triggerOnView={true} />
          </h2>
          <p className="font-sans text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed border border-white/10 p-8 bg-black/40 backdrop-blur-sm">
            We work with entrepreneurs, startups, technology companies and businesses building or transforming digital products.
          </p>
        </motion.div>
      </div>
      
    </section>
  );
}
