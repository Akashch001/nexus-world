"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Hero3D } from "@/components/3d/Hero3D";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import Link from "next/link";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-background">
      
      {/* 3D Background */}
      <Hero3D />

      {/* Cyber Brutalism Overlays */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-white/5"></div>
        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-white/5"></div>
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white/5"></div>
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-white/5"></div>
      </div>

      {/* Foreground Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center pointer-events-none"
      >
        <div className="w-full flex justify-between items-start mb-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-2">
              /01 — SYSTEM.INIT
            </span>
            <span className="font-sans text-secondary text-xs uppercase tracking-widest border border-white/10 px-2 py-1 inline-block w-fit backdrop-blur-md bg-black/40">
              V 1.0.0
            </span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden md:flex flex-col text-right font-sans text-secondary text-xs tracking-widest uppercase"
          >
            <span>LAT. 40.7128° N</span>
            <span>LONG. 74.0060° W</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[90vw]"
        >
          <h1 className="font-display font-bold uppercase tracking-tighter text-white leading-[0.85] text-[12vw] sm:text-[10vw] md:text-[8vw] mb-4">
            NEXUS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/20">
              WORLD
            </span>
          </h1>
          
          <div className="font-display text-2xl md:text-3xl lg:text-4xl text-white mb-8 tracking-tight">
            <DepthParallaxWords text="We design and build digital products." />
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="font-sans text-secondary text-sm md:text-base max-w-md leading-relaxed mb-10"
          >
            Strategy, design, technology and AI — working together to turn ideas into digital experiences.
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
          >
            <Link href="#contact" className="group relative overflow-hidden bg-white text-black px-8 py-4 font-sans text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95 w-fit">
              <span className="relative z-10 flex items-center gap-2">
                Start a Project
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
            
            <Link href="/work" className="group relative overflow-hidden bg-transparent border border-white/20 text-white px-8 py-4 font-sans text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition-colors hover:border-white/60 w-fit">
              View Our Work
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 right-6 flex flex-col items-center gap-4">
          <span className="font-sans text-[10px] tracking-widest text-secondary uppercase rotate-90 origin-right translate-x-4">
            Scroll
          </span>
          <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
          </div>
        </div>
      </motion.div>

      {/* Cyber corners */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/40 z-30 m-4"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/40 z-30 m-4"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/40 z-30 m-4"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/40 z-30 m-4"></div>
    </section>
  );
}
