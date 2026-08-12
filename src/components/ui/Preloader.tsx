"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [shouldRender, setShouldRender] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if the user has already seen the preloader in this session
    const hasLoaded = typeof window !== "undefined" && sessionStorage.getItem("nexus_loaded");
    if (hasLoaded) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShouldRender(true);

    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    // After 4 seconds, mark as loaded and start the exit animation
    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem("nexus_loaded", "true");
      document.body.style.overflow = "auto";
    }, 4000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  if (!shouldRender || !isLoading) return null;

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
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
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
              transition={{ duration: 0.5, delay: 0.6 }}
              className="w-64 h-[1px] bg-white/10 relative overflow-hidden mt-4"
            >
              {/* Animated Progress Bar */}
              <motion.div
                initial={{ width: "0%", x: "-100%" }}
                animate={{ width: "100%", x: "0%" }}
                transition={{ duration: 3.4, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
                className="absolute top-0 left-0 h-full bg-white"
              />
            </motion.div>

            {/* Status text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="text-[10px] font-sans uppercase tracking-[0.3em] text-secondary mt-2 flex justify-between w-64"
            >
              <span>Loading System...</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
                className="text-accent"
              >
                100%
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
