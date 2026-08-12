"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Target, 
  PenTool, 
  Layers, 
  Globe, 
  Smartphone, 
  Cloud, 
  Cpu, 
  Shapes,
  Terminal,
  Layout
} from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  subtext: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "01",
    title: "Product Strategy",
    desc: "Roadmap and architecture.",
    subtext: "Define the product, its users and the path forward.",
    icon: Target
  },
  {
    id: "02",
    title: "UI/UX Design",
    desc: "Interfaces and digital experiences.",
    subtext: "Create clear flows, interfaces and digital experiences.",
    icon: PenTool
  },
  {
    id: "03",
    title: "Design Systems",
    desc: "Reusable components and rules.",
    subtext: "Build reusable systems that keep products consistent and scalable.",
    icon: Layers
  },
  {
    id: "04",
    title: "Web Development",
    desc: "Fast, responsive web apps.",
    subtext: "Turn designs into fast, responsive digital experiences.",
    icon: Globe
  },
  {
    id: "05",
    title: "Mobile Apps",
    desc: "Native and cross-platform.",
    subtext: "Design and build thoughtful mobile experiences.",
    icon: Smartphone
  },
  {
    id: "06",
    title: "SaaS Products",
    desc: "Scalable software products.",
    subtext: "Design and develop scalable software products.",
    icon: Cloud
  },
  {
    id: "07",
    title: "AI Experiences",
    desc: "Useful AI into products and workflows.",
    subtext: "Bring useful AI into products and workflows.",
    icon: Cpu
  },
  {
    id: "08",
    title: "Branding",
    desc: "Digital identities that help brands stand out.",
    subtext: "Create digital identities that help brands stand out.",
    icon: Shapes
  }
];

export function InteractiveServicesShowcase() {
  const [activeId, setActiveId] = useState<string>("01");
  const containerRef = useRef<HTMLDivElement>(null);

  const activeService = SERVICES_LIST.find(s => s.id === activeId) || SERVICES_LIST[0];

  return (
    <div ref={containerRef} className="w-full relative">
      
      {/* Main Grid: Left Navigation List + Right Animated Interactive Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Panel: Service Item List */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {SERVICES_LIST.map((service) => {
            const isActive = activeId === service.id;
            const IconComp = service.icon;

            return (
              <motion.button
                key={service.id}
                onClick={() => setActiveId(service.id)}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                  isActive
                    ? "bg-white/10 border-accent/60 text-white shadow-[0_0_30px_rgba(0,240,255,0.12)]"
                    : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                {/* Active Indicator Bar */}
                {isActive && (
                  <motion.div
                    layoutId="activeBar"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-accent"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-xs font-bold ${isActive ? 'text-accent' : 'text-white/40'}`}>
                      {"// "}{service.id}
                    </span>
                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white">
                      {service.title}
                    </h3>
                  </div>
                  <IconComp className={`w-5 h-5 transition-colors ${isActive ? 'text-accent' : 'text-white/30'}`} />
                </div>

                <p className="font-sans text-xs text-secondary mt-1.5 font-medium">
                  {service.desc}
                </p>

                {/* Expanded Subtext when Active */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-3 pt-3 border-t border-white/10 text-[11px] font-sans text-white/80"
                    >
                      {service.subtext}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        {/* Right Panel: Subject-Specific Animated Interactive Visual Sandbox */}
        <div className="lg:col-span-7 sticky top-28 bg-black/80 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.9)] min-h-[520px] flex flex-col justify-between overflow-hidden relative group">
          
          {/* Top Canvas Header */}
          <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse"></div>
              <span className="font-sans text-xs tracking-widest text-white uppercase font-bold flex items-center gap-2">
                <activeService.icon className="w-4 h-4 text-accent" />
                SUBJECT INTERACTIVE DEMO // {activeService.title.toUpperCase()}
              </span>
            </div>
            <span className="font-mono text-[10px] text-white/40 uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              STATUS: LIVE_PREVIEW
            </span>
          </div>

          {/* Dynamic Subject Animated Sandbox Area */}
          <div className="flex-1 flex items-center justify-center relative z-10 my-4 min-h-[340px]">
            <AnimatePresence mode="wait">
              {activeId === "01" && <ProductStrategyVisual key="01" />}
              {activeId === "02" && <UIUXDesignVisual key="02" />}
              {activeId === "03" && <DesignSystemsVisual key="03" />}
              {activeId === "04" && <WebDevVisual key="04" />}
              {activeId === "05" && <MobileAppsVisual key="05" />}
              {activeId === "06" && <SaaSVisual key="06" />}
              {activeId === "07" && <AIVisual key="07" />}
              {activeId === "08" && <BrandingVisual key="08" />}
            </AnimatePresence>
          </div>

          {/* Bottom Footer HUD */}
          <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs font-sans text-secondary relative z-10">
            <span>Click any service on the left to inspect subject animation</span>
            <span className="text-accent font-bold font-mono">NEXUS CAPABILITIES</span>
          </div>

        </div>

      </div>

    </div>
  );
}

{/* 01: Product Strategy Subject Visual */}
function ProductStrategyVisual() {
  const [activeStep, setActiveStep] = useState(1);
  const steps = [
    { num: 1, name: "Discovery", detail: "Market research & user personas" },
    { num: 2, name: "Architecture", detail: "System topology & data flows" },
    { num: 3, name: "Roadmap", detail: "Milestone execution & KPI launch" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full flex flex-col items-center justify-center"
    >
      <div className="text-center mb-6">
        <span className="font-sans text-xs text-accent uppercase font-bold tracking-widest">ROADMAP & ARCHITECTURE</span>
        <h4 className="font-display text-2xl font-bold text-white uppercase mt-1">Strategic Product Pipeline</h4>
      </div>

      <div className="w-full max-w-md relative flex items-center justify-between my-8">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 z-0"></div>
        <motion.div
          className="absolute top-1/2 left-0 h-1 bg-accent -translate-y-1/2 z-0"
          animate={{ width: activeStep === 1 ? "0%" : activeStep === 2 ? "50%" : "100%" }}
          transition={{ duration: 0.5 }}
        />

        {steps.map((s) => (
          <button
            key={s.num}
            onClick={() => setActiveStep(s.num)}
            className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${
              activeStep >= s.num
                ? "bg-accent text-black shadow-[0_0_25px_rgba(0,240,255,0.5)] scale-110"
                : "bg-black border border-white/20 text-white/50"
            }`}
          >
            {s.num}
          </button>
        ))}
      </div>

      <div className="bg-white/5 border border-white/10 p-5 rounded-2xl w-full max-w-md text-center backdrop-blur-md">
        <h5 className="font-display text-lg font-bold text-white uppercase">{steps[activeStep - 1].name}</h5>
        <p className="font-sans text-xs text-secondary mt-1">{steps[activeStep - 1].detail}</p>
      </div>
    </motion.div>
  );
}

{/* 02: UI/UX Design Subject Visual */}
function UIUXDesignVisual() {
  const [wireframe, setWireframe] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md flex flex-col items-center"
    >
      <div className="flex justify-between items-center w-full mb-4">
        <span className="font-sans text-xs text-accent uppercase font-bold tracking-widest flex items-center gap-1.5">
          <Layout className="w-3.5 h-3.5" /> INTERFACES & EXPERIENCES
        </span>
        <button
          onClick={() => setWireframe(!wireframe)}
          className="font-sans text-xs bg-white/10 hover:bg-white/20 border border-white/10 text-white px-3 py-1 rounded-full transition-colors"
        >
          {wireframe ? "View Hi-Res UI" : "View Wireframe Mode"}
        </button>
      </div>

      <div className={`w-full p-6 rounded-2xl border transition-all duration-500 ${
        wireframe ? "bg-black border-dashed border-white/30" : "bg-gradient-to-br from-white/10 to-white/5 border-white/10 shadow-2xl backdrop-blur-xl"
      }`}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-rose-500"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
        </div>

        <div className="space-y-3">
          <div className={`h-8 rounded-xl ${wireframe ? "border border-white/30 border-dashed" : "bg-white/10"}`}></div>
          <div className="grid grid-cols-2 gap-3">
            <div className={`h-24 rounded-xl ${wireframe ? "border border-white/30 border-dashed" : "bg-accent/20 border border-accent/40"}`}></div>
            <div className={`h-24 rounded-xl ${wireframe ? "border border-white/30 border-dashed" : "bg-white/10"}`}></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

{/* 03: Design Systems Subject Visual */}
function DesignSystemsVisual() {
  const [radius, setRadius] = useState(16);
  const [accentColor, setAccentColor] = useState("#00F0FF");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md flex flex-col items-center"
    >
      <div className="text-center mb-4">
        <span className="font-sans text-xs text-accent uppercase font-bold tracking-widest">REUSABLE COMPONENTS & RULES</span>
        <h4 className="font-display text-xl font-bold text-white uppercase mt-1">Design Token Library</h4>
      </div>

      <div className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl space-y-6 backdrop-blur-md">
        {/* Live Token Component */}
        <div className="flex justify-center">
          <button
            style={{ borderRadius: `${radius}px`, borderColor: accentColor }}
            className="px-6 py-3 bg-black border text-white font-sans text-xs font-bold uppercase tracking-widest shadow-lg transition-all"
          >
            System Component Token
          </button>
        </div>

        {/* Radius Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-sans text-secondary">
            <span>Border Radius Token:</span>
            <span className="text-white font-bold">{radius}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="32"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-accent cursor-pointer"
          />
        </div>

        {/* Color Palette Switcher */}
        <div className="flex justify-between items-center text-xs font-sans">
          <span className="text-secondary">Color Tokens:</span>
          <div className="flex gap-2">
            {["#00F0FF", "#EC4899", "#10B981", "#F59E0B"].map((c) => (
              <button
                key={c}
                onClick={() => setAccentColor(c)}
                style={{ backgroundColor: c }}
                className="w-6 h-6 rounded-full border border-white/20 transition-transform hover:scale-110"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

{/* 04: Web Development Subject Visual */}
function WebDevVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md"
    >
      <div className="bg-black border border-white/10 rounded-2xl overflow-hidden font-mono text-xs shadow-2xl">
        <div className="bg-white/10 px-4 py-2 flex justify-between items-center border-b border-white/10">
          <span className="flex items-center gap-1.5 text-accent"><Terminal className="w-3.5 h-3.5" /> FAST_WEB_ENGINE.TS</span>
          <span className="text-emerald-400 font-bold">60 FPS</span>
        </div>
        <div className="p-4 space-y-2 text-white/80">
          <p className="text-emerald-400">{"// Next.js Turbopack Compilation"}</p>
          <p><span className="text-pink-400">export default async function</span> App() &#123;</p>
          <p className="pl-4 text-cyan-300">const latency = await Engine.render();</p>
          <p className="pl-4 text-secondary">return &lt;SpeedBoost fps=&#123;60&#125; /&gt;;</p>
          <p>&#125;</p>
        </div>
      </div>

      <div className="mt-4 flex justify-between items-center text-xs font-sans bg-white/5 border border-white/10 p-3 rounded-xl text-secondary">
        <span>Bundle Size: <strong className="text-white">3.2kb gzipped</strong></span>
        <span>LCP Performance: <strong className="text-emerald-400">99 / 100</strong></span>
      </div>
    </motion.div>
  );
}

{/* 05: Mobile Apps Subject Visual */}
function MobileAppsVisual() {
  const [platform, setPlatform] = useState<"iOS" | "Android">("iOS");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-sm flex flex-col items-center"
    >
      <div className="flex justify-between items-center w-full mb-4">
        <span className="font-sans text-xs text-accent uppercase font-bold tracking-widest">NATIVE & CROSS-PLATFORM</span>
        <div className="flex bg-white/10 p-1 rounded-full text-xs font-sans">
          <button
            onClick={() => setPlatform("iOS")}
            className={`px-3 py-1 rounded-full transition-colors ${platform === "iOS" ? "bg-accent text-black font-bold" : "text-white/60"}`}
          >
            iOS
          </button>
          <button
            onClick={() => setPlatform("Android")}
            className={`px-3 py-1 rounded-full transition-colors ${platform === "Android" ? "bg-accent text-black font-bold" : "text-white/60"}`}
          >
            Android
          </button>
        </div>
      </div>

      <div className="w-56 h-80 bg-black border-4 border-white/20 rounded-[36px] p-3 shadow-2xl relative overflow-hidden flex flex-col justify-between">
        <div className="w-20 h-4 bg-white/20 rounded-full mx-auto"></div>

        <div className="text-center my-auto space-y-2">
          <Smartphone className="w-10 h-10 text-accent mx-auto animate-bounce" />
          <h5 className="font-display text-sm font-bold uppercase text-white">{platform} Mobile App</h5>
          <p className="font-sans text-[10px] text-secondary">60FPS Smooth Haptic Touch</p>
        </div>

        <div className="w-28 h-1 bg-white/40 rounded-full mx-auto mb-1"></div>
      </div>
    </motion.div>
  );
}

{/* 06: SaaS Products Subject Visual */}
function SaaSVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md space-y-4"
    >
      <div className="text-center">
        <span className="font-sans text-xs text-accent uppercase font-bold tracking-widest">SCALABLE SOFTWARE PRODUCTS</span>
        <h4 className="font-display text-xl font-bold text-white uppercase mt-1">Multi-Tenant SaaS Telemetry</h4>
      </div>

      <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4 backdrop-blur-md">
        <div className="grid grid-cols-2 gap-4 text-xs font-sans">
          <div className="bg-black/60 p-3 rounded-xl border border-white/10">
            <span className="text-secondary block text-[10px]">Active Tenants</span>
            <span className="text-lg font-bold text-white font-display">12,450</span>
          </div>
          <div className="bg-black/60 p-3 rounded-xl border border-white/10">
            <span className="text-secondary block text-[10px]">API Latency</span>
            <span className="text-lg font-bold text-emerald-400 font-display">11.8 ms</span>
          </div>
        </div>

        <div className="space-y-1 font-sans text-xs">
          <div className="flex justify-between text-secondary">
            <span>Uptime SLA Status:</span>
            <span className="text-emerald-400 font-bold">99.99%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 w-[99.99%]"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

{/* 07: AI Experiences Subject Visual */}
function AIVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md text-center space-y-4"
    >
      <span className="font-sans text-xs text-accent uppercase font-bold tracking-widest">USEFUL AI INTO WORKFLOWS</span>
      <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent flex items-center justify-center mx-auto mb-3 animate-pulse">
          <Cpu className="w-8 h-8 text-accent" />
        </div>
        <h5 className="font-display text-lg font-bold text-white uppercase">Neural Vector Stream</h5>
        <p className="font-sans text-xs text-secondary mt-1">Autonomous AI Agent orchestration active</p>
      </div>
    </motion.div>
  );
}

{/* 08: Branding Subject Visual */}
function BrandingVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md text-center space-y-4"
    >
      <span className="font-sans text-xs text-accent uppercase font-bold tracking-widest">DIGITAL IDENTITIES THAT STAND OUT</span>
      <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md">
        <h4 className="font-display text-4xl font-bold tracking-tighter text-white uppercase mb-2">NEXUS</h4>
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-accent font-bold">Brand Design System // 2026</p>
      </div>
    </motion.div>
  );
}
