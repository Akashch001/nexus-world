"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Lazy state initializer avoids calling setState synchronously inside useEffect
  const [shouldRender] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem("nexus_loaded");
  });

  useEffect(() => {
    if (!shouldRender) return;

    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    const duration = 2800; // 2.8 seconds total count up time
    const startTime = performance.now();

    let frameId: number;

    const animateProgress = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      
      setProgress(pct);

      if (pct < 100) {
        frameId = requestAnimationFrame(animateProgress);
      } else {
        // When progress reaches 100%, hold briefly then trigger slide-up exit
        const timer = setTimeout(() => {
          setIsLoading(false);
          sessionStorage.setItem("nexus_loaded", "true");
          document.body.style.overflow = "auto";
        }, 500);

        return () => clearTimeout(timer);
      }
    };

    frameId = requestAnimationFrame(animateProgress);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      document.body.style.overflow = "auto";
    };
  }, [shouldRender]);

  if (!shouldRender || !isLoading) return null;

  // Dynamic system status text as progress counts up
  const getStatusText = (pct: number) => {
    if (pct < 30) return "INITIALIZING CORE...";
    if (pct < 70) return "LOADING SHADERS...";
    if (pct < 100) return "OPTIMIZING ASSETS...";
    return "SYSTEM OPERATIONAL";
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
        >
          {/* Logo / Text */}
          <div className="flex flex-col items-center gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-white flex items-center justify-center">
                <span className="text-black font-display font-bold text-3xl leading-none">N</span>
              </div>
              <span className="font-display font-bold text-5xl tracking-tight text-white">
                NEXUS
              </span>
            </motion.div>
            
            {/* Loading Bar Container */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="w-72 sm:w-80 h-[2px] bg-white/10 relative overflow-hidden mt-4 rounded-full"
            >
              {/* Synchronized Live Progress Bar */}
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-white via-accent to-highlight shadow-[0_0_15px_rgba(0,240,255,0.9)] transition-all duration-75 ease-linear"
              />
            </motion.div>

            {/* Status text + Live Synchronized 1% -> 100% Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="text-[11px] font-sans uppercase tracking-[0.25em] text-secondary mt-1 flex justify-between w-72 sm:w-80 font-mono"
            >
              <span className="text-white/70">{getStatusText(progress)}</span>
              <span className="text-accent font-bold font-mono">
                {progress}%
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
