"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
            NEXUS
          </span>
        </Link>

        {/* Navigation Links with shadcn NavigationMenu */}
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

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end text-[10px] font-sans text-secondary uppercase tracking-widest mr-4">
            <span>SYS.TIME</span>
            <span className="text-white">23:47:12 UTC+0</span>
          </div>
          <Link href="/#contact">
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
