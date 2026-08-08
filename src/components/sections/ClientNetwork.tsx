"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Use our available logos to populate the rows
const allLogos = Array.from({ length: 15 }, (_, i) => `/images/partners/partner-${i + 1}.svg`);

// Distribute logos into 4 rows
const row1 = allLogos.slice(0, 4);
const row2 = allLogos.slice(4, 8);
const row3 = allLogos.slice(8, 12);
const row4 = allLogos.slice(11, 15);

export function ClientNetwork() {
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  if (isReducedMotion) {
    return (
      <section className="py-24 bg-[#050505] relative z-20 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tighter">
              Trusted by Industry Leaders
            </h2>
            <p className="font-sans text-secondary max-w-2xl mx-auto">
              From ambitious startups to enterprise organizations, we design digital experiences that drive real business impact.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center justify-items-center opacity-70">
            {allLogos.map((src, i) => (
              <div key={i} className="relative w-24 h-12 grayscale">
                <Image src={src} alt="Client Logo" fill className="object-contain" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Create infinite repeating content for the marquees
  const createMarqueeContent = (logos: string[]) => {
    return [...logos, ...logos, ...logos, ...logos].map((src, i) => (
      <div 
        key={i} 
        className="relative w-32 h-12 md:w-48 md:h-16 shrink-0 mx-6 md:mx-10 grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-500 hover:scale-[1.08] hover:drop-shadow-[0_0_15px_rgba(37,99,235,0.4)] cursor-pointer"
      >
        <Image 
          src={src} 
          alt="Client Logo" 
          fill 
          className="object-contain drop-shadow-md"
          loading="lazy"
        />
      </div>
    ));
  };

  return (
    <section className="relative bg-[#050505] py-32 border-t border-white/5 overflow-hidden">
      
      {/* Background Ambience & Noise */}
      <div className="absolute inset-0 z-0 bg-[url('/noise.svg')] opacity-[0.015] pointer-events-none mix-blend-overlay"></div>
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.05) 0%, transparent 60%)`
      }}></div>
      
      {/* Subtle Animated Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-accent"></span>
            / CLIENT NETWORK
            <span className="w-8 h-[1px] bg-accent"></span>
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-white mb-6">
            Trusted by <br className="md:hidden" /> Industry Leaders
          </h2>
          <p className="font-sans text-secondary text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            From ambitious startups to enterprise organizations, we design digital experiences that drive real business impact.
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 w-full flex flex-col gap-10 md:gap-14">
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-64 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 md:w-64 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none"></div>

        {/* Row 1 -> Left */}
        <div className="group flex w-max items-center animate-marquee-left hover:[animation-play-state:paused]">
          {createMarqueeContent(row1)}
        </div>

        {/* Row 2 -> Right */}
        <div className="group flex w-max items-center animate-marquee-right hover:[animation-play-state:paused] ml-[-30vw]">
          {createMarqueeContent(row2)}
        </div>

        {/* Row 3 -> Left (Hidden on Mobile) */}
        <div className="group hidden md:flex w-max items-center animate-marquee-left hover:[animation-play-state:paused] ml-[-15vw]">
          {createMarqueeContent(row3)}
        </div>

        {/* Row 4 -> Right (Hidden on Tablet & Mobile) */}
        <div className="group hidden lg:flex w-max items-center animate-marquee-right hover:[animation-play-state:paused] ml-[-45vw]">
          {createMarqueeContent(row4)}
        </div>
      </div>
      
    </section>
  );
}
