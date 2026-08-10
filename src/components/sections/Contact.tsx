"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail, Phone, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <section id="contact" className="relative bg-background py-32 border-t border-white/5 overflow-hidden">
      
      {/* Decorative Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <span className="font-sans text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              /07 — INITIATE SEQUENCE
            </span>
            
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-none mt-4 mb-6">
              Get in touch
            </h2>
            
            <p className="font-sans text-secondary text-lg max-w-md mb-12 leading-relaxed">
              If you have any questions regarding Nexus services or need help, please fill out the form here. We do our best to respond within 1 business day.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-white mb-1">Email</span>
                  <span className="font-sans text-secondary text-sm">contact@nexus.dev</span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-white mb-1">Phone</span>
                  <span className="font-sans text-secondary text-sm">+1(222) 343-4545</span>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="flex flex-col gap-6 relative" onSubmit={handleSubmit}>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-sans text-sm font-semibold text-white">Name</label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 font-sans text-white focus:outline-none focus:border-accent transition-colors disabled:opacity-50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-sans text-sm font-semibold text-white">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 font-sans text-white focus:outline-none focus:border-accent transition-colors disabled:opacity-50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="font-sans text-sm font-semibold text-white">Phone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 font-sans text-white focus:outline-none focus:border-accent transition-colors disabled:opacity-50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-sans text-sm font-semibold text-white">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 font-sans text-white focus:outline-none focus:border-accent transition-colors resize-none disabled:opacity-50"
                />
              </div>

              <button 
                type="submit" 
                disabled={status === "submitting"}
                className="group relative overflow-hidden bg-white text-black px-8 py-4 font-sans text-sm font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] mt-2 disabled:opacity-50 disabled:hover:scale-100"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    "Submit"
                  )}
                </span>
                {status !== "submitting" && (
                  <>
                    <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                    <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      Submit <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </>
                )}
              </button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-16 left-0 right-0 flex items-center justify-center gap-2 text-green-400 font-sans text-sm bg-green-400/10 py-3 rounded-lg border border-green-400/20"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Message sent successfully!
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-16 left-0 right-0 flex items-center justify-center gap-2 text-red-400 font-sans text-sm bg-red-400/10 py-3 rounded-lg border border-red-400/20"
                  >
                    <AlertCircle className="w-4 h-4" />
                    Something went wrong. Please try again.
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
