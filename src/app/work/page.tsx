"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/ui/GridOverlay";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { DepthParallaxWords } from "@/components/ui/depth-parallax-words";

export default function WorkArchive() {
  const projects = [
    {
      id: "01",
      title: "Apex Fitness",
      category: "Mobile App UI/UX",
      year: "2026",
      slug: "apex-fitness",
      image: "/images/apex_fitness_hero.png",
    },
    {
      id: "02",
      title: "Nexus AI Chatbot",
      category: "AI Interface Design",
      year: "2026",
      slug: "nexus-ai-chatbot",
      image: "/images/nexus_ai_chatbot_hero.png",
    },
    {
      id: "03",
      title: "Urban Kitchen",
      category: "E-Commerce Culinary Platform",
      year: "2026",
      slug: "urban-kitchen",
      image: "/images/urban_kitchen_hero.png",
    },
    {
      id: "04",
      title: "Dental Clinic",
      category: "Web Experience",
      year: "2025",
      slug: "dental-clinic",
      image: "/images/dental_clinic_ui.png",
    }
  ];

  return (
    <main className="relative min-h-screen bg-background text-primary selection:bg-accent/30 selection:text-highlight">
      <Navbar />
      <GridOverlay />

      <section className="relative pt-40 pb-20 border-b border-white/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              / FEATURED WORK
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter text-white leading-none">
              <DepthParallaxWords text="OUR ARCHIVE" />
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative group ${isEven ? 'md:mt-0' : 'md:mt-24'}`}
                >
                  <div className="font-sans text-secondary text-[10px] tracking-widest mb-3 flex justify-between border-b border-white/10 pb-2">
                    <span>{"// PRJ_"}{project.id}</span>
                    <span>{project.year}</span>
                  </div>
                  
                  <Link href={`/work/${project.slug}`}>
                    <div className="relative overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500 aspect-[4/5] md:aspect-square">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-700"></div>
                      
                      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        <div>
                          <h3 className="font-display text-3xl font-bold text-white leading-none mb-1 drop-shadow-md">{project.title}</h3>
                          <p className="font-sans text-[10px] text-accent uppercase tracking-widest">{project.category}</p>
                        </div>
                        <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none text-black shrink-0">
                          <ArrowUpRight className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
