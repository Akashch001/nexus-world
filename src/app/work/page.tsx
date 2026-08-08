"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/ui/GridOverlay";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function WorkArchive() {
  // Generate an array of 21 items for the projects
  const projects = Array.from({ length: 21 }, (_, i) => ({
    id: i + 1,
    image: `/images/work/project-${i + 1}.jpg`,
    title: `PROJECT_${String(i + 1).padStart(2, "0")}`,
    category: "DIGITAL PRODUCT",
  }));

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
              / LABS
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter text-white leading-none">
              Complete <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
                Archive
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Dense CSS Grid (Asymmetrical/Masonry feel) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {projects.map((project, index) => {
              // Create some varying aspect ratios to simulate masonry
              const isTall = index % 5 === 0;
              const isWide = index % 7 === 0 && index !== 0;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
                  className={`relative group ${isWide ? 'sm:col-span-2' : 'col-span-1'}`}
                >
                  <div className="font-sans text-secondary text-[10px] tracking-widest mb-3 flex justify-between border-b border-white/10 pb-2">
                    <span>// PRJ_{String(project.id).padStart(2, "0")}</span>
                    <span>ARCHIVE</span>
                  </div>
                  
                  <div className={`relative overflow-hidden bg-cards border border-white/10 group-hover:border-white/40 transition-colors duration-500 ${isTall ? 'aspect-[3/4]' : isWide ? 'aspect-[16/9]' : 'aspect-square'}`}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-700"></div>
                    
                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-white leading-none mb-1 drop-shadow-md">{project.title}</h3>
                        <p className="font-sans text-[10px] text-accent uppercase tracking-widest">{project.category}</p>
                      </div>
                      <div className="w-10 h-10 bg-white flex items-center justify-center rounded-none text-black shrink-0">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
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
