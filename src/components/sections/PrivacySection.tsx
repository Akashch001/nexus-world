"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Lock, EyeOff, Server, FileText } from "lucide-react";

const PRIVACY_STATEMENT = "We believe privacy is an absolute right and the cornerstone of digital trust. At Nexus, your proprietary data, AI model prompts, biometric telemetry, and business intelligence are encrypted at rest, isolated in memory, and never harvested, sold, or trained on without your explicit consent.";

const PRIVACY_PILLARS = [
  {
    icon: Lock,
    title: "Zero Data Monetization",
    desc: "Your data is strictly yours. We never sell, monetize, or train public AI models on customer inputs."
  },
  {
    icon: ShieldCheck,
    title: "End-to-End Encryption",
    desc: "AES-256 bit encryption at rest and TLS 1.3 in transit across all production server nodes."
  },
  {
    icon: EyeOff,
    title: "Isolated Memory Enclaves",
    desc: "Enterprise tenant data is isolated in secure memory enclaves to prevent cross-contamination."
  },
  {
    icon: Server,
    title: "Global Compliance",
    desc: "Architected to comply with GDPR, CCPA, and SOC-2 Type II enterprise security standards."
  }
];

function ScrollWord({ word, index, totalWords, progress }: { word: string; index: number; totalWords: number; progress: MotionValue<number> }) {
  const start = index / totalWords;
  const end = start + (1 / totalWords);

  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const color = useTransform(progress, [start, end], ["rgba(255,255,255,0.18)", "rgba(255,255,255,1)"]);

  const isHighlightWord = ["privacy", "encrypted", "isolated", "explicit"].includes(word.toLowerCase().replace(/[^a-z]/g, ""));

  return (
    <motion.span
      style={{ opacity, color: isHighlightWord ? undefined : color }}
      className={`inline-block mr-[0.3em] my-1 transition-colors ${
        isHighlightWord ? "text-accent font-bold" : ""
      }`}
    >
      {word}
    </motion.span>
  );
}

export function PrivacySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.25"]
  });

  const words = PRIVACY_STATEMENT.split(" ");

  return (
    <section id="privacy" ref={containerRef} className="relative bg-background py-32 border-t border-white/5 overflow-hidden">
      
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center flex flex-col items-center">
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent" /> /08 — PRIVACY & DATA SECURITY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white">
            Our Privacy Commitment
          </h2>
        </div>

        {/* Word-By-Word Scroll Highlight Statement Box */}
        <div className="bg-black/70 border border-white/10 rounded-3xl p-8 sm:p-12 md:p-16 backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.9)] max-w-5xl mx-auto mb-20">
          <div className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight sm:leading-snug tracking-tight text-left">
            {words.map((word, i) => (
              <ScrollWord
                key={i}
                word={word}
                index={i}
                totalWords={words.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {PRIVACY_PILLARS.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold uppercase text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-xs text-secondary leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                  <FileText className="w-3 h-3" /> VERIFIED // SECURE
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
