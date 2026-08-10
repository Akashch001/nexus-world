"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const logosRow1 = Array.from({ length: 4 }, (_, i) => `/images/partners/partner-${i + 1}.svg`);
const logosRow2 = Array.from({ length: 4 }, (_, i) => `/images/partners/partner-${i + 5}.svg`);

export function ClientMarquee() {
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  if (isReducedMotion) {
    return (
      <section className="py-20 bg-background border-y border-white/5 relative z-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center opacity-70">
            {[...logosRow1, ...logosRow2].map((src, i) => (
              <div key={i} className="relative w-32 h-12 grayscale hover:grayscale-0 transition-all duration-300">
                <Image src={src} alt={`Partner logo ${i + 1}`} fill className="object-contain" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // To create a seamless infinite marquee, we duplicate the array multiple times
  const createMarqueeContent = (logos: string[]) => {
    return [...logos, ...logos, ...logos, ...logos].map((src, i) => (
      <div 
        key={i} 
        className="relative w-40 h-16 md:w-56 md:h-20 shrink-0 mx-8 md:mx-12 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-500 hover:scale-105 cursor-pointer"
      >
        <Image 
          src={src} 
          alt="Partner logo" 
          fill 
          className="object-contain"
          loading="lazy"
        />
      </div>
    ));
  };

  return (
    <section className="py-16 md:py-24 bg-background border-y border-white/5 relative z-20 overflow-hidden flex flex-col gap-8 md:gap-12">
      
      {/* Decorative gradient masks for smooth fade at edges */}
      <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

      {/* Row 1: Scrolling Left */}
      <div className="group flex w-max items-center animate-marquee-left hover:[animation-play-state:paused]">
        {createMarqueeContent(logosRow1)}
      </div>

      {/* Row 2: Scrolling Right */}
      <div className="group flex w-max items-center animate-marquee-right hover:[animation-play-state:paused] ml-[-50vw]">
        {createMarqueeContent(logosRow2)}
      </div>

    </section>
  );
}
