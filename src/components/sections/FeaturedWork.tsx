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
    image: "/images/apex_fitness_ui.png",
    aspect: "square" // or wide, tall
  },
  {
    id: "02",
    title: "Nexus AI Chatbot",
    category: "AI Interface Design",
    image: "/images/chatbot-v2.png",
    aspect: "wide"
  },
  {
    id: "03",
    title: "Urban Kitchen",
    category: "E-Commerce Platform",
    image: "/images/urban_kitchen_ui.png",
    aspect: "tall"
  },
  {
    id: "04",
    title: "Dental Clinic",
    category: "Web Experience",
    image: "/images/dental_clinic_ui.png",
    aspect: "square"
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
              /04 — FEATURED WORK
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter text-white">
              Selected <br /> Archives
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 md:mt-0"
          >
            <Link href="/work" className="group flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-secondary hover:text-white transition-colors">
              View All Projects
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
              <span>// PRJ_01</span>
              <span>2026.1</span>
            </div>
            <Link href="#project" className="block relative aspect-[4/3] overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[0].image} 
                alt={projects[0].title}
                fill
                className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
              
              {/* Floating Meta */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <div>
                  <h3 className="font-display text-4xl md:text-5xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[0].title}</h3>
                  <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[0].category}</p>
                </div>
                <div className="w-14 h-14 bg-white flex items-center justify-center rounded-none text-black">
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
              <span>// PRJ_02</span>
              <span>2025.4</span>
            </div>
            <Link href="#project" className="block relative aspect-[3/4] overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[1].image} 
                alt={projects[1].title}
                fill
                className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[1].title}</h3>
                  <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[1].category}</p>
                </div>
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none text-black">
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
              <span>// PRJ_03</span>
              <span>2025.3</span>
            </div>
            <Link href="#project" className="block relative aspect-square overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[2].image} 
                alt={projects[2].title}
                fill
                className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[2].title}</h3>
                  <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[2].category}</p>
                </div>
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none text-black">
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
              <span>// PRJ_04</span>
              <span>2025.2</span>
            </div>
            <Link href="#project" className="block relative aspect-[4/3] overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500">
              <Image 
                src={projects[3].image} 
                alt={projects[3].title}
                fill
                className="object-cover object-top filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <div>
                  <h3 className="font-display text-4xl md:text-5xl font-bold text-white leading-none mb-2 drop-shadow-lg">{projects[3].title}</h3>
                  <p className="font-sans text-sm text-highlight uppercase tracking-[0.2em]">{projects[3].category}</p>
                </div>
                <div className="w-14 h-14 bg-white flex items-center justify-center rounded-none text-black">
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
