"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

const projects = [
  {
    id: "01",
    title: "Apex Fitness",
    category: "Mobile App UI/UX",
    year: "2026",
    description: "A complete mobile ecosystem for fitness tracking and coaching.",
    image: "/images/apex_fitness_hero.png",
  },
  {
    id: "02",
    title: "Nexus AI Chatbot",
    category: "AI Interface Design",
    year: "2026",
    description: "3D Holographic conversational AI entity & telemetry workspace.",
    image: "/images/nexus_ai_chatbot_hero.png",
  },
  {
    id: "03",
    title: "Urban Kitchen",
    category: "E-Commerce Culinary Platform",
    year: "2026",
    description: "Atmospheric digital storefront & Chef's Table ordering engine.",
    image: "/images/urban_kitchen_hero.png",
  },
  {
    id: "04",
    title: "Dental Clinic",
    category: "Web Experience",
    year: "2025",
    description: "Modern patient portal and brand identity.",
    image: "/images/dental_clinic_ui.png",
  }
];

export function FeaturedWork() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="work" ref={containerRef} className="relative bg-background py-32 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              /05 — FEATURED WORK
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter text-white">
              Selected <br /> Work
            </h2>
            <p className="font-sans text-secondary text-sm mt-4 max-w-md">
              A selection of digital products and experiences we&apos;ve designed and built.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 md:mt-0"
          >
            <Link href="/work" className="group flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-secondary hover:text-white transition-colors">
              View All Work
              <div className="w-8 h-[1px] bg-secondary group-hover:bg-white group-hover:w-12 transition-all duration-300"></div>
            </Link>
          </motion.div>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
          
          {/* Project 01 (Wide, left) */}
          <motion.div 
            style={{ y: y1 }}
            className="md:col-span-7 relative group"
          >
            <div className="font-sans text-secondary text-xs tracking-widest mb-4 flex justify-between border-b border-white/10 pb-2">
              <span>{"// PRJ_"}{projects[0].id}</span>
              <span>{projects[0].year}</span>
            </div>
            <Link href="/work" className="block relative aspect-[4/3] overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[0].image} 
                alt={projects[0].title}
                fill
                className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-700"></div>
              
              {/* Meta */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div>
                  <h3 className="font-display text-4xl md:text-5xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[0].title}</h3>
                  <div className="flex flex-col gap-1">
                    <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[0].category}</p>
                    <p className="font-sans text-xs text-secondary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">{projects[0].description}</p>
                  </div>
                </div>
                <div className="w-14 h-14 bg-white flex items-center justify-center rounded-none text-black opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <ArrowUpRight className="w-7 h-7" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Project 02 (Tall, right, offset) */}
          <motion.div 
            style={{ y: y2 }}
            className="md:col-span-5 md:mt-48 relative group"
          >
            <div className="font-sans text-secondary text-xs tracking-widest mb-4 flex justify-between border-b border-white/10 pb-2">
              <span>{"// PRJ_"}{projects[1].id}</span>
              <span>{projects[1].year}</span>
            </div>
            <Link href="/work" className="block relative aspect-[3/4] overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[1].image} 
                alt={projects[1].title}
                fill
                className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-700"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[1].title}</h3>
                  <div className="flex flex-col gap-1">
                    <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[1].category}</p>
                    <p className="font-sans text-xs text-secondary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">{projects[1].description}</p>
                  </div>
                </div>
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none text-black opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Project 03 (Square, left) */}
          <motion.div 
            style={{ y: y1 }}
            className="md:col-span-5 relative group"
          >
            <div className="font-sans text-secondary text-xs tracking-widest mb-4 flex justify-between border-b border-white/10 pb-2">
              <span>{"// PRJ_"}{projects[2].id}</span>
              <span>{projects[2].year}</span>
            </div>
            <Link href="/work" className="block relative aspect-square overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[2].image} 
                alt={projects[2].title}
                fill
                className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-700"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[2].title}</h3>
                  <div className="flex flex-col gap-1">
                    <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[2].category}</p>
                    <p className="font-sans text-xs text-secondary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">{projects[2].description}</p>
                  </div>
                </div>
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none text-black opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Project 04 (Wide, right, offset) */}
          <motion.div 
            style={{ y: y2 }}
            className="md:col-span-7 md:-mt-32 relative group"
          >
            <div className="font-sans text-secondary text-xs tracking-widest mb-4 flex justify-between border-b border-white/10 pb-2">
              <span>{"// PRJ_"}{projects[3].id}</span>
              <span>{projects[3].year}</span>
            </div>
            <Link href="/work" className="block relative aspect-[4/3] overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[3].image} 
                alt={projects[3].title}
                fill
                className="object-cover object-top filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-700"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div>
                  <h3 className="font-display text-4xl md:text-5xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[3].title}</h3>
                  <div className="flex flex-col gap-1">
                    <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[3].category}</p>
                    <p className="font-sans text-xs text-secondary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">{projects[3].description}</p>
                  </div>
                </div>
                <div className="w-14 h-14 bg-white flex items-center justify-center rounded-none text-black opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <ArrowUpRight className="w-7 h-7" />
                </div>
              </div>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
