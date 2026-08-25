"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail, CheckCircle2, AlertCircle, Loader2, Sparkles, ShieldCheck, ChevronDown, Globe } from "lucide-react";

const COUNTRY_CODES = [
  { code: "+1", country: "US/CA", flag: "🇺🇸" },
  { code: "+91", country: "IN", flag: "🇮🇳" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+49", country: "DE", flag: "🇩🇪" },
  { code: "+61", country: "AU", flag: "🇦🇺" },
  { code: "+81", country: "JP", flag: "🇯🇵" },
  { code: "+65", country: "SG", flag: "🇸🇬" },
  { code: "+971", country: "UAE", flag: "🇦🇪" }
];

const SERVICE_PILLS = [
  "AI & Machine Learning",
  "Mobile App UI/UX",
  "Full-Stack Web Platform",
  "Brand & Digital Product"
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [selectedCountryCode, setSelectedCountryCode] = useState("+1");
  const [selectedService, setSelectedService] = useState("AI & Machine Learning");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "0b1af7f3-a76e-449d-8c87-bb0a2906fe1d",
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: `${selectedCountryCode} ${formData.phone}`,
          country: formData.country,
          service_interest: selectedService,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          country: "",
          message: ""
        });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative bg-background py-32 border-t border-white/5 overflow-hidden">

      {/* Decorative Glow Grid */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center flex flex-col items-center"
        >
          <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" /> /07 — INITIATE CONTACT
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white uppercase max-w-4xl leading-tight">
            Let&apos;s Solve Your Business Problems
          </h2>
          <p className="font-sans text-secondary text-base md:text-lg max-w-xl mt-4">
            Reach us anytime via <a href="mailto:connect@nexusworld.in" className="text-accent hover:underline font-semibold">connect@nexusworld.in</a> or fill out the project enquiry below.
          </p>
        </motion.div>

        {/* Main Grid: Info + Apple Dark Glass Card Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Quick Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-2xl shadow-xl flex flex-col justify-between min-h-[360px]">
              <div>
                <span className="font-sans text-xs tracking-widest text-accent font-bold uppercase block mb-4">
                  {"// DIRECT CHANNELS"}
                </span>
                <h3 className="font-display text-2xl font-bold text-white uppercase mb-6">
                  Ready to architect what&apos;s next?
                </h3>
                <p className="font-sans text-secondary text-sm leading-relaxed mb-8">
                  We partner with ambitious leaders to build world-class mobile apps, AI interfaces, and full-stack web platforms.
                </p>

                <div className="space-y-6">
                  {/* Email Card */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] text-white/40 uppercase tracking-widest block">EMAIL INQUIRIES</span>
                      <a href="mailto:connect@nexusworld.in" className="font-sans font-semibold text-white hover:text-accent transition-colors text-sm">
                        connect@nexusworld.in
                      </a>
                    </div>
                  </div>

                  {/* Studio Location & Global Availability Card */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-colors">
                      <Globe className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] text-white/40 uppercase tracking-widest block">STUDIO LOCATION</span>
                      <span className="font-sans font-semibold text-white text-sm flex items-center gap-2">
                        India &amp; Global Remote
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10 flex items-center gap-2 text-xs font-sans text-emerald-400">
                <ShieldCheck className="w-4 h-4" /> Response time: Within 1 business day
              </div>
            </div>
          </motion.div>

          {/* Right Column: Apple-Inspired Dark Glass Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8"
          >
            <div className="bg-black/70 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.8)] relative">

              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>

                {/* Service Interest Pill Selector */}
                <div>
                  <label className="font-sans text-xs font-bold text-white uppercase tracking-widest mb-3 block">
                    What can we build for you?
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {SERVICE_PILLS.map((service, idx) => {
                      const isSelected = selectedService === service;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className={`font-sans text-xs px-4 py-2.5 rounded-full border transition-all duration-300 ${isSelected
                              ? "bg-white text-black font-bold border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-[1.02]"
                              : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white"
                            }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name Grid: First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="firstName" className="font-sans text-xs font-bold text-white/80 uppercase tracking-wider">
                      First Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      disabled={status === "submitting"}
                      className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 disabled:opacity-50"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="lastName" className="font-sans text-xs font-bold text-white/80 uppercase tracking-wider">
                      Last Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      disabled={status === "submitting"}
                      className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 disabled:opacity-50"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-sans text-xs font-bold text-white/80 uppercase tracking-wider">
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === "submitting"}
                    className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 disabled:opacity-50"
                  />
                </div>

                {/* Phone & Country Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  {/* Phone with Country Code Dropdown */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="font-sans text-xs font-bold text-white/80 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl focus-within:border-accent transition-colors overflow-hidden">
                      <div className="relative flex items-center bg-white/5 px-3 border-r border-white/10">
                        <select
                          value={selectedCountryCode}
                          onChange={(e) => setSelectedCountryCode(e.target.value)}
                          disabled={status === "submitting"}
                          className="bg-transparent font-sans text-xs text-white appearance-none pr-5 py-3.5 outline-none cursor-pointer"
                        >
                          {COUNTRY_CODES.map((item, idx) => (
                            <option key={idx} value={item.code} className="bg-black text-white">
                              {item.flag} {item.code} ({item.country})
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-white/40 absolute right-2 pointer-events-none" />
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Your Number"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        className="flex-1 bg-transparent px-4 py-3.5 font-sans text-sm text-white placeholder:text-white/20 outline-none disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* Country Field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="country" className="font-sans text-xs font-bold text-white/80 uppercase tracking-wider">
                      Country / Region
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      placeholder="Your Country"
                      value={formData.country}
                      onChange={handleChange}
                      disabled={status === "submitting"}
                      className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 disabled:opacity-50"
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-sans text-xs font-bold text-white/80 uppercase tracking-wider">
                    Message / Project Requirements <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your project goals, timelines, or requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === "submitting"}
                    className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 resize-none disabled:opacity-50"
                  />
                </div>

                {/* Glowing Apple-Style Submit Button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group relative overflow-hidden bg-white text-black font-sans text-sm font-bold uppercase tracking-widest py-4 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] mt-3 shadow-[0_0_30px_rgba(255,255,255,0.2)] disabled:opacity-50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-black" />
                        Transmitting Inquiry...
                      </>
                    ) : (
                      <>
                        Get Started
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                </button>

                {/* Toast Feedback */}
                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2 text-emerald-400 font-sans text-sm bg-emerald-500/10 py-3.5 px-4 rounded-2xl border border-emerald-500/30 shadow-lg"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Your inquiry has been received! Our team will reach out within 24 hours.
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2 text-rose-400 font-sans text-sm bg-rose-500/10 py-3.5 px-4 rounded-2xl border border-rose-500/30 shadow-lg"
                    >
                      <AlertCircle className="w-4 h-4" />
                      Transmission failed. Please check your network and try again.
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
