"use client";

import { motion } from "framer-motion";
import { 
  Target, 
  PenTool, 
  Layers, 
  Globe, 
  Smartphone, 
  Cloud, 
  Cpu, 
  Shapes 
} from "lucide-react";
import { useState } from "react";

const services = [
  { id: "01", title: "Product Strategy", icon: Target, desc: "Define the product, its users and the path forward." },
  { id: "02", title: "UI/UX Design", icon: PenTool, desc: "Create clear flows, interfaces and digital experiences." },
  { id: "03", title: "Design Systems", icon: Layers, desc: "Build reusable systems that keep products consistent and scalable." },
  { id: "04", title: "Web Development", icon: Globe, desc: "Turn designs into fast, responsive digital experiences." },
  { id: "05", title: "Mobile Apps", icon: Smartphone, desc: "Design and build thoughtful mobile experiences." },
  { id: "06", title: "SaaS Products", icon: Cloud, desc: "Design and develop scalable software products." },
  { id: "07", title: "AI Experiences", icon: Cpu, desc: "Bring useful AI into products and workflows." },
  { id: "08", title: "Branding", icon: Shapes, desc: "Create digital identities that help brands stand out." },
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

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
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
              /04 — CAPABILITIES
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
              What We <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white/40">
                Do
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
              MODULES: 08 ACTIVE
            </div>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10 border border-white/10">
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
                    {"// SVC_"}{service.id}
                  </span>
                  <service.icon 
                    className={`w-5 h-5 transition-colors duration-500 ${isHovered ? 'text-accent' : 'text-white/20'}`} 
                  />
                </div>

                <div className="relative z-10 mt-8">
                  <h3 className="font-display text-xl font-bold tracking-tight text-white mb-2 transition-transform duration-500 group-hover:-translate-y-1">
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
