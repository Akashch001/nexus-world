"use client";

import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";

interface DepthParallaxWordsProps {
  text: string;
  className?: string;
  triggerOnView?: boolean;
}

export function DepthParallaxWords({ 
  text, 
  className,
  triggerOnView = false
}: DepthParallaxWordsProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  
  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={clsx("inline-flex flex-wrap", className)} aria-label={text} style={{ perspective: "1000px" }}>
      {words.map((word, index) => {
        const delay = 0.25 + (index * 0.08);
        const initial = { opacity: 0, z: -100, rotateX: 45, y: 20 };
        const target = { opacity: 1, z: 0, rotateX: 0, y: 0 };

        return (
          <span key={index} className="inline-block overflow-visible pb-4 -mb-4 mr-[0.3em] last:mr-0">
            <motion.span
              className="inline-block transform-gpu"
              style={{ transformOrigin: "bottom center" }}
              aria-hidden="true"
              initial={initial}
              animate={!triggerOnView ? target : undefined}
              whileInView={triggerOnView ? target : undefined}
              viewport={triggerOnView ? { once: true, margin: "-10%" } : undefined}
              transition={{
                duration: 1.0,
                delay,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
