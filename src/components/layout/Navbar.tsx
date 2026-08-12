"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import * as React from "react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [estTime, setEstTime] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Live Eastern Standard Time (EST) clock ticking every second
  useEffect(() => {
    const updateEstTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-US", {
        timeZone: "America/New_York",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      setEstTime(`${formatted} EST`);
    };

    updateEstTime();
    const interval = setInterval(updateEstTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          {/* Brand / Logo */}
          <Link href="/" className="group flex items-center gap-2 relative z-50">
            <div className="w-8 h-8 bg-white flex items-center justify-center">
              <span className="text-black font-display font-bold text-xl leading-none">N</span>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-accent transition-colors">
              NEXUS
            </span>
          </Link>

          {/* Desktop Navigation Links with shadcn NavigationMenu */}
          <div className="hidden md:flex items-center">
            <NavigationMenu>
              <NavigationMenuList>
                
                {/* Work Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Work</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <Link
                            className="flex h-full w-full select-none flex-col justify-end overflow-hidden bg-cards border border-white/10 p-6 no-underline outline-none focus:shadow-md relative group"
                            href="/work"
                          >
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-40 filter grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                            <div className="relative z-10 mt-auto">
                              <div className="mb-2 text-lg font-display font-bold text-white uppercase">
                                Archive
                              </div>
                              <p className="text-sm leading-tight text-secondary font-sans">
                                Explore our full portfolio of digital products and premium experiences.
                              </p>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <ListItem href="/work/apex-fitness" title="Apex Fitness">
                        Mobile App UI/UX
                      </ListItem>
                      <ListItem href="/work/nexus-ai-chatbot" title="Nexus AI">
                        AI Interface Design
                      </ListItem>
                      <ListItem href="/work/urban-kitchen" title="Urban Kitchen">
                        E-Commerce Platform
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Services Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                      <ListItem href="/services" title="Product Strategy">
                        Roadmap and architecture.
                      </ListItem>
                      <ListItem href="/services" title="UI/UX Design">
                        Interfaces and digital experiences.
                      </ListItem>
                      <ListItem href="/services" title="Design Systems">
                        Reusable components and rules.
                      </ListItem>
                      <ListItem href="/services" title="Web Development">
                        Fast, responsive web apps.
                      </ListItem>
                      <ListItem href="/services" title="Mobile Apps">
                        Native and cross-platform.
                      </ListItem>
                      <ListItem href="/services" title="SaaS Products">
                        Scalable software products.
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Regular Links */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href="/about">
                      About
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href="/#contact">
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Desktop Right Action Button & Mobile Hamburger Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex flex-col items-end text-[10px] font-sans text-secondary uppercase tracking-widest mr-4">
              <span>SYS.TIME</span>
              <span className="text-white font-mono">{estTime || "14:47:12 EST"}</span>
            </div>

            <Link href="/#contact" className="hidden sm:block">
              <button className="group relative overflow-hidden bg-white text-black px-6 py-3 font-sans text-xs uppercase tracking-widest font-semibold flex items-center gap-2 transition-transform hover:scale-105 active:scale-95">
                <span className="relative z-10 flex items-center gap-2">
                  Start a Project
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              </button>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative z-50 w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </motion.header>

      {/* Full-Screen Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl pt-28 px-6 pb-12 flex flex-col justify-between overflow-y-auto md:hidden"
          >
            <div className="space-y-6">
              
              {/* Work Accordion */}
              <div className="border-b border-white/10 pb-4">
                <button
                  onClick={() => setMobileWorkOpen(!mobileWorkOpen)}
                  className="w-full flex items-center justify-between font-display text-2xl font-bold uppercase text-white py-2"
                >
                  <span>Work</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileWorkOpen ? "rotate-180 text-accent" : "text-white/40"}`} />
                </button>
                <AnimatePresence>
                  {mobileWorkOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 pt-3 pl-4"
                    >
                      <Link 
                        href="/work" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block font-sans text-xs uppercase tracking-widest text-accent font-bold"
                      >
                        → View Full Archive
                      </Link>
                      <Link 
                        href="/work/apex-fitness" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block font-sans text-sm text-secondary hover:text-white"
                      >
                        Apex Fitness (Mobile App)
                      </Link>
                      <Link 
                        href="/work/nexus-ai-chatbot" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block font-sans text-sm text-secondary hover:text-white"
                      >
                        Nexus AI (AI Chatbot)
                      </Link>
                      <Link 
                        href="/work/urban-kitchen" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block font-sans text-sm text-secondary hover:text-white"
                      >
                        Urban Kitchen (Culinary App)
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Services Accordion */}
              <div className="border-b border-white/10 pb-4">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between font-display text-2xl font-bold uppercase text-white py-2"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileServicesOpen ? "rotate-180 text-accent" : "text-white/40"}`} />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 pt-3 pl-4"
                    >
                      <Link 
                        href="/services" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block font-sans text-xs uppercase tracking-widest text-accent font-bold"
                      >
                        → View All Capabilities
                      </Link>
                      <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-sm text-secondary hover:text-white">
                        Product Strategy
                      </Link>
                      <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-sm text-secondary hover:text-white">
                        UI/UX Design
                      </Link>
                      <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-sm text-secondary hover:text-white">
                        Design Systems
                      </Link>
                      <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-sm text-secondary hover:text-white">
                        Web Development
                      </Link>
                      <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-sm text-secondary hover:text-white">
                        Mobile Apps
                      </Link>
                      <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-sm text-secondary hover:text-white">
                        SaaS Products
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Regular Mobile Links */}
              <div className="border-b border-white/10 pb-4">
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-display text-2xl font-bold uppercase text-white py-2"
                >
                  About
                </Link>
              </div>

              <div className="border-b border-white/10 pb-4">
                <Link
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-display text-2xl font-bold uppercase text-white py-2"
                >
                  Contact
                </Link>
              </div>

            </div>

            {/* Mobile Footer CTA */}
            <div className="pt-8 mt-auto">
              <Link href="/#contact" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full bg-white text-black font-sans font-bold text-sm uppercase tracking-widest py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg">
                  Start a Project <ArrowUpRight className="w-4 h-4" />
                </button>
              </Link>
              <p className="text-[10px] font-sans text-secondary uppercase tracking-widest text-center mt-4">
                NEXUS CREATIVE STUDIO // 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-sm p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5 hover:text-white focus:bg-white/5 focus:text-white",
            className
          )}
          {...props}
        >
          <div className="text-xs font-sans font-bold leading-none text-white uppercase tracking-widest mb-2">{title}</div>
          <p className="line-clamp-2 text-xs leading-snug text-secondary font-sans">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
