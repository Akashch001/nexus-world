"use client";

import { motion } from "framer-motion";
import { 
  PenTool, 
  Target, 
  Cloud, 
  Smartphone, 
  Globe, 
  Shapes, 
  Layers, 
  Code2, 
  Cpu 
} from "lucide-react";
import { useState } from "react";

const services = [
  { id: "01", title: "UI/UX Design", icon: PenTool, desc: "Architecting intuitive user journeys and premium interfaces." },
  { id: "02", title: "Product Strategy", icon: Target, desc: "Data-driven roadmaps for scalable digital products." },
  { id: "03", title: "SaaS Platforms", icon: Cloud, desc: "End-to-end development of robust enterprise software." },
  { id: "04", title: "Mobile Apps", icon: Smartphone, desc: "Native and cross-platform mobile experiences." },
  { id: "05", title: "Web Experiences", icon: Globe, desc: "Immersive, high-performance web applications." },
  { id: "06", title: "Branding", icon: Shapes, desc: "Forward-thinking visual identities and positioning." },
  { id: "07", title: "Design Systems", icon: Layers, desc: "Scalable component libraries and design tokens." },
  { id: "08", title: "Frontend Dev", icon: Code2, desc: "Pixel-perfect implementation with modern frameworks." },
  { id: "09", title: "AI Experiences", icon: Cpu, desc: "Integrating intelligent models into user workflows." },
];

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="relative bg-background py-32 border-t border-white/5 overflow-hidden">
      
      {/* Background Cyber Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              /03 — CAPABILITIES
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
              Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
                Arsenal
              </span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-right hidden md:block"
          >
            <div className="font-sans text-secondary text-xs tracking-widest uppercase border border-white/10 p-4 inline-block bg-cards">
              SYS.STATUS: OPERATIONAL <br />
              MODULES: 09 ACTIVE
            </div>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10">
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative bg-background p-8 min-h-[240px] flex flex-col justify-between group overflow-hidden cursor-default transition-colors duration-500 hover:bg-cards"
              >
                {/* Hover Glow Effect */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 transition-opacity duration-500 pointer-events-none ${isHovered ? 'opacity-100' : ''}`}
                />

                <div className="relative z-10 flex justify-between items-start">
                  <span className="font-sans text-secondary text-xs tracking-widest font-medium">
                    // SVC_{service.id}
                  </span>
                  <service.icon 
                    className={`w-5 h-5 transition-colors duration-500 ${isHovered ? 'text-accent' : 'text-white/20'}`} 
                  />
                </div>

                <div className="relative z-10 mt-12">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white mb-2 transition-transform duration-500 group-hover:-translate-y-1">
                    {service.title}
                  </h3>
                  <div className="h-0 overflow-hidden opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500">
                    <p className="font-sans text-sm text-secondary leading-relaxed mt-2">
                      {service.desc}
                    </p>
                  </div>
                </div>

                {/* Cyber corner accents on hover */}
                <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l border-accent opacity-0 transition-all duration-500 ${isHovered ? 'opacity-100 m-2' : 'm-0'}`}></div>
                <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accent opacity-0 transition-all duration-500 ${isHovered ? 'opacity-100 m-2' : 'm-0'}`}></div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
