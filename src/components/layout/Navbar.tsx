"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-8 h-8 bg-white flex items-center justify-center">
            <span className="text-black font-display font-bold text-xl leading-none">N</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-accent transition-colors">
            NEXUS_
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Work", href: "/work" },
            { label: "Services", href: "/#services" },
            { label: "About", href: "/#about" },
            { label: "Labs", href: "/work" },
            { label: "Contact", href: "/#contact" }
          ].map((item) => (
            <Link 
              key={item.label} 
              href={item.href}
              className="text-xs font-sans uppercase tracking-widest text-secondary hover:text-white transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end text-[10px] font-sans text-secondary uppercase tracking-widest mr-4">
            <span>SYS.TIME</span>
            <span className="text-white">23:47:12 UTC+0</span>
          </div>
          <Link href="#contact">
            <button className="group relative overflow-hidden bg-white text-black px-6 py-3 font-sans text-xs uppercase tracking-widest font-semibold flex items-center gap-2 transition-transform hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Start a Project
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </Link>
        </div>

      </div>
    </motion.header>
  );
}
