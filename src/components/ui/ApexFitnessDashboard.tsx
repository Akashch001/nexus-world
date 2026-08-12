"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Heart, Activity, Zap, ShieldCheck, Play, Pause, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface DashboardStyle {
  id: string;
  title: string;
  badge: string;
  image: string;
  description: string;
  stat1: { label: string; value: string };
  stat2: { label: string; value: string };
}

const DASHBOARD_STYLES: DashboardStyle[] = [
  {
    id: "biometric",
    title: "Style 1: Biometric & SpO2 Telemetry",
    badge: "REAL-TIME ECG",
    image: "/images/apex_fitness_dashboard1.png",
    description: "Continuous heart rate zone monitoring with oxygen saturation (SpO2 98%) and anaerobic threshold tracking.",
    stat1: { label: "Current HR", value: "156 BPM" },
    stat2: { label: "Oxygen Saturation", value: "98% SpO2" }
  },
  {
    id: "heatmap",
    title: "Style 2: Muscle Strain & Recovery Heatmap",
    badge: "3D ANATOMICAL HEATMAP",
    image: "/images/apex_fitness_dashboard2.png",
    description: "3D muscle fatigue visualization, sleep debt analysis, and Heart Rate Variability (HRV 84ms) readiness scoring.",
    stat1: { label: "Recovery Score", value: "92% (Optimal)" },
    stat2: { label: "HRV Readiness", value: "84 ms" }
  },
  {
    id: "power",
    title: "Style 3: AI Power Output & Calorie Velocity",
    badge: "AI STRENGTH ANALYTICS",
    image: "/images/apex_fitness_dashboard3.png",
    description: "Session watt load capacity graphs, set-by-set peak power telemetry (1045W), and burn velocity meters.",
    stat1: { label: "Peak Power", value: "1045 Watts" },
    stat2: { label: "Burn Velocity", value: "650 kcal/hr" }
  }
];

export function ApexFitnessDashboard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [bpm, setBpm] = useState(156);

  // Auto-animated carousel cycle
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % DASHBOARD_STYLES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Live heart rate pulse fluctuation
  useEffect(() => {
    const pulseTimer = setInterval(() => {
      setBpm(Math.floor(154 + Math.random() * 5));
    }, 2000);
    return () => clearInterval(pulseTimer);
  }, []);

  const activeStyle = DASHBOARD_STYLES[currentIndex];

  return (
    <div className="w-full bg-cards border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,240,255,0.12)] relative group">
      
      {/* Header HUD */}
      <div className="bg-black/90 border-b border-white/10 px-6 py-4 flex flex-wrap justify-between items-center gap-4 relative z-10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="font-sans text-xs tracking-widest text-white uppercase font-bold flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            APEX FITNESS // TELEMETRY SYSTEM DASHBOARD
          </span>
        </div>

        {/* Live ECG Animated Waveform & Heart Rate HUD */}
        <div className="flex items-center gap-6 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md font-sans text-xs">
          <div className="flex items-center gap-2 text-cyan-400 font-bold">
            <Heart className="w-4 h-4 text-rose-500 animate-ping" />
            <span>{bpm} BPM</span>
          </div>

          {/* Animated SVG Heartbeat ECG Wave */}
          <div className="w-24 h-4 relative overflow-hidden">
            <svg viewBox="0 0 100 20" className="w-full h-full stroke-cyan-400 fill-none stroke-[2]">
              <path d="M0,10 L20,10 L25,3 L30,17 L35,2 L40,18 L45,10 L100,10" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Main Grid: Auto-Animated Showcase + Interactive Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        
        {/* Left Side: Auto-Animated Dashboard Image Carousel */}
        <div className="lg:col-span-7 bg-black/90 p-8 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="flex justify-between items-center mb-4 relative z-10">
            <span className="font-sans text-[10px] uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full font-bold">
              {activeStyle.badge}
            </span>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 font-sans text-xs text-secondary hover:text-white bg-white/5 border border-white/10 px-3 py-1 rounded-full transition-colors"
            >
              {isPlaying ? <Pause className="w-3 h-3 text-cyan-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
              <span>{isPlaying ? "Pause Auto-Cycle" : "Play Auto-Cycle"}</span>
            </button>
          </div>

          {/* Auto-Framed Animated Image Box */}
          <div className="w-full aspect-[4/3] relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl my-auto group/box">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStyle.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                className="w-full h-full relative"
              >
                <Image
                  src={activeStyle.image}
                  alt={activeStyle.title}
                  fill
                  priority
                  className="object-cover object-center filter grayscale group-hover/box:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Arrow Controls */}
            <button
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? DASHBOARD_STYLES.length - 1 : prev - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % DASHBOARD_STYLES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4 relative z-10">
            {DASHBOARD_STYLES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? "w-8 bg-cyan-400" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Interactive Style Selector & Live Metrics */}
        <div className="lg:col-span-5 bg-black/40 p-8 flex flex-col justify-between">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-widest text-cyan-400 font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> 3 SAMPLE DASHBOARD STYLES
            </p>

            <div className="space-y-3">
              {DASHBOARD_STYLES.map((style, idx) => {
                const isActive = currentIndex === idx;
                return (
                  <button
                    key={style.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsPlaying(false);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex flex-col gap-1 ${
                      isActive
                        ? "bg-cyan-500/10 border-cyan-400/60 text-white shadow-[0_0_30px_rgba(0,240,255,0.15)]"
                        : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-display text-sm font-bold uppercase">{style.title}</h4>
                      {isActive && <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>}
                    </div>
                    <p className="font-sans text-xs text-secondary line-clamp-2 mt-0.5">{style.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Style Stat Telemetry Cards */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 font-sans">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <span className="text-[10px] uppercase tracking-widest text-secondary flex items-center gap-1">
                <Zap className="w-3 h-3 text-cyan-400" /> {activeStyle.stat1.label}
              </span>
              <p className="text-lg font-bold text-white font-display mt-1">{activeStyle.stat1.value}</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <span className="text-[10px] uppercase tracking-widest text-secondary flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> {activeStyle.stat2.label}
              </span>
              <p className="text-lg font-bold text-emerald-400 font-display mt-1">{activeStyle.stat2.value}</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
