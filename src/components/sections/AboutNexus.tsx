"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const words = [
  "Nexus", "is", "a", "premium", "digital", "product", "studio.", 
  "We", "don't", "just", "build", "websites.", "We", "engineer", 
  "interactive", "systems", "that", "redefine", "the", "intersection", 
  "of", "technology,", "architecture,", "and", "editorial", "design.",
  "Every", "pixel", "is", "calculated.", "Every", "motion", "is", 
  "intentional.", "Welcome", "to", "the", "future", "of", "digital", "experiences."
];

function Word({ children, progress, range }: { children: string, progress: MotionValue<number>, range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.1, 1]);
  return (
    <span className="relative mr-3 mt-3 inline-block">
      <span className="absolute opacity-10">{children}</span>
      <motion.span style={{ opacity }} className="text-white">
        {children}
      </motion.span>
    </span>
  );
}

export function AboutNexus() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.8", "start 0.2"]
  });

  return (
    <section id="about" className="relative bg-background border-t border-white/5 py-32">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-16 md:gap-8">
          
          <div className="w-full md:w-1/3 flex flex-col justify-start">
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              /02 — Core Principles
            </span>
            <div className="font-sans text-secondary text-sm space-y-6 max-w-xs border-l border-white/10 pl-6">
              <p>
                <strong className="text-white block mb-1">Systems Thinking</strong>
                Grids. Modules. Data. Everything is connected in our architecture.
              </p>
              <p>
                <strong className="text-white block mb-1">Digital Aesthetics</strong>
                Glitch, noise, scanlines, and raw hardware vibes mixed with premium typography.
              </p>
              <p>
                <strong className="text-white block mb-1">Raw & Authentic</strong>
                No fluff. No unnecessary polish. Only what serves the function.
              </p>
            </div>
          </div>

          <div className="w-full md:w-2/3" ref={container}>
            <p className="font-display text-3xl md:text-5xl lg:text-6xl font-medium leading-[1.2] tracking-tight flex flex-wrap">
              {words.map((word, i) => {
                const start = i / words.length;
                const end = start + (1 / words.length);
                return (
                  <Word key={i} progress={scrollYProgress} range={[start, end]}>
                    {word}
                  </Word>
                );
              })}
            </p>
          </div>

        </div>
      </div>
      
      {/* Decorative Cyber Background Element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
    </section>
  );
}
