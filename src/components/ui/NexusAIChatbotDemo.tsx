"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, Cpu, Zap, Activity, Sparkles, Code, Check, Terminal } from "lucide-react";
import { NexusAIFace } from "@/components/3d/NexusAIFace";

interface Message {
  id: string;
  sender: "user" | "nexus";
  text: string;
  codeSnippet?: string;
  timestamp: string;
}

const PRESET_PROMPTS = [
  "⚡ Architect a high-concurrency backend for Nexus",
  "🎨 Generate dark glassmorphic UI layout components",
  "🧠 Optimize neural network inference latency to under 15ms"
];

const PRESET_RESPONSES: Record<string, { text: string; code?: string }> = {
  "⚡ Architect a high-concurrency backend for Nexus": {
    text: "Analyzing system telemetry... I recommend a event-driven microservices architecture using Rust for core worker nodes, Redis for distributed state caching, and WebSockets for real-time bidirectional streaming.",
    code: `// Nexus Core Cluster Architecture
export async function dispatchTask(payload: CoreTask) {
  const node = await Telemetry.selectOptimalNode({ maxLatencyMs: 12 });
  return await node.executeStream(payload, {
    concurrency: "auto",
    bufferStrategy: "zero-copy"
  });
}`
  },
  "🎨 Generate dark glassmorphic UI layout components": {
    text: "Generated high-contrast glassmorphism tokens matching the Nexus World aesthetic with backdrop blur filters and subtle luminous border highlights.",
    code: `<div className="relative bg-black/60 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,240,255,0.1)]">
  <div className="text-accent text-xs font-mono">// NEXUS_GLASS_SURFACE</div>
  <h3 className="text-white font-display text-2xl font-bold mt-2">Next-Gen Interface</h3>
</div>`
  },
  "🧠 Optimize neural network inference latency to under 15ms": {
    text: "Neural quantization applied. By applying FP16 tensor core acceleration, KV cache compression, and token streaming, inference latency drops to 11.4ms at 185 tokens/sec.",
    code: `# Tensor Core Optimization
import nexus_tensor as nt

model = nt.load_quantized("nexus-70b-v2.pt", precision="fp16")
stream = model.generate_stream(prompt, max_tokens=1024, target_latency_ms=15)
for token in stream:
    emit_telemetry(token)`
  }
};

export function NexusAIChatbotDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "nexus",
      text: "System initialized. I am NEXUS-AI Core. How can we build what's next?",
      timestamp: "10:00:00"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [status, setStatus] = useState<"idle" | "thinking" | "speaking">("idle");
  const [activeModel, setActiveModel] = useState("Nexus-Ultra 70B");
  const [tokensPerSec, setTokensPerSec] = useState(148);
  const [latency, setLatency] = useState(14);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: Message = {
      // eslint-disable-next-line react-hooks/purity
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setStatus("thinking");
    // eslint-disable-next-line react-hooks/purity
    setLatency(Math.floor(10 + Math.random() * 8));

    // Simulate AI Processing & Response
    setTimeout(() => {
      setStatus("speaking");
      const matchedPreset = PRESET_RESPONSES[query] || {
        text: `Processing query "${query}" using ${activeModel}... Neural weights calculated successfully with optimized throughput.`,
        code: `// Nexus Dynamic Telemetry Response
const response = await NexusEngine.synthesize({
  input: "${query}",
  model: "${activeModel}",
  latencyMs: ${latency}
});`
      };

      const nexusMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "nexus",
        text: matchedPreset.text,
        codeSnippet: matchedPreset.code,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, nexusMsg]);
      setTokensPerSec(Math.floor(140 + Math.random() * 30));

      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }, 1500);
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full bg-cards border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] relative group">
      
      {/* Top Controls Header */}
      <div className="bg-black/80 border-b border-white/10 px-6 py-4 flex flex-wrap justify-between items-center gap-4 relative z-10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-accent animate-pulse"></div>
          <span className="font-sans text-xs tracking-widest text-white uppercase font-bold flex items-center gap-2">
            <Bot className="w-4 h-4 text-accent" />
            NEXUS AI CORE // DEMO PLAYGROUND
          </span>
        </div>

        {/* Model Selector */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs font-sans">
          <Cpu className="w-3.5 h-3.5 text-accent" />
          <span className="text-secondary">Model:</span>
          <select 
            value={activeModel}
            onChange={(e) => setActiveModel(e.target.value)}
            className="bg-transparent text-white font-semibold outline-none cursor-pointer"
          >
            <option value="Nexus-Ultra 70B" className="bg-black text-white">Nexus-Ultra (70B)</option>
            <option value="Nexus-V1 Fast" className="bg-black text-white">Nexus-V1 (Fast)</option>
            <option value="Quantum-Zero" className="bg-black text-white">Quantum-Zero (Exp)</option>
          </select>
        </div>

        {/* Live Telemetry Bar */}
        <div className="flex items-center gap-6 text-[10px] font-sans text-secondary uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-accent" />
            <span>{tokensPerSec} tokens/s</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-emerald-400" />
            <span>{latency} ms latency</span>
          </div>
        </div>
      </div>

      {/* Main Grid: 3D Animated AI Face + Interactive Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[550px]">
        
        {/* Left Side: 3D Holographic AI Face Entity */}
        <div className="lg:col-span-5 bg-gradient-to-b from-black/90 via-black/60 to-black/90 border-b lg:border-b-0 lg:border-r border-white/10 relative flex flex-col items-center justify-center p-6 overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.08)_0%,transparent_70%)] pointer-events-none"></div>

          {/* 3D Canvas Face */}
          <div className="w-full h-64 lg:h-80 relative">
            <NexusAIFace status={status} />
          </div>

          {/* AI Entity State Status HUD */}
          <div className="mt-4 flex flex-col items-center gap-2 relative z-10">
            <div className="flex items-center gap-2 bg-black/60 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
              <span className={`w-2 h-2 rounded-full ${status === 'thinking' ? 'bg-pink-500 animate-ping' : status === 'speaking' ? 'bg-sky-400 animate-bounce' : 'bg-accent'}`}></span>
              <span className="font-sans text-xs tracking-widest uppercase font-bold text-white">
                STATE: {status.toUpperCase()}
              </span>
            </div>
            <p className="font-sans text-[11px] text-secondary text-center max-w-xs">
              {status === 'idle' && "Ready for natural language prompt inputs"}
              {status === 'thinking' && "Calculating neural vector weights & context..."}
              {status === 'speaking' && "Streaming response via high-throughput pipeline"}
            </p>
          </div>
        </div>

        {/* Right Side: Interactive Chat Conversation */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-black/40 p-6">
          
          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto max-h-[380px] space-y-4 pr-2 custom-scrollbar">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-sans text-[10px] text-white/40 uppercase tracking-widest">
                      {msg.sender === "user" ? "YOU" : "NEXUS CORE"}
                    </span>
                    <span className="font-sans text-[9px] text-white/20">{msg.timestamp}</span>
                  </div>

                  <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-sm font-sans leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-white text-black font-medium shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                      : "bg-white/5 border border-white/10 text-white backdrop-blur-md"
                  }`}>
                    {msg.text}
                  </div>

                  {/* Code Snippet if present */}
                  {msg.codeSnippet && (
                    <div className="mt-3 w-full max-w-[90%] bg-black/90 border border-white/10 rounded-xl overflow-hidden font-mono text-xs text-emerald-400 p-4 relative group">
                      <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/10 text-[10px] text-secondary">
                        <span className="flex items-center gap-1.5"><Terminal className="w-3 h-3 text-accent" /> CODE_OUTPUT</span>
                        <button
                          onClick={() => handleCopyCode(msg.codeSnippet!, msg.id)}
                          className="hover:text-white transition-colors flex items-center gap-1"
                        >
                          {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Code className="w-3 h-3" />}
                          {copiedId === msg.id ? "Copied" : "Copy"}
                        </button>
                      </div>
                      <pre className="overflow-x-auto">
                        <code>{msg.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {status === "thinking" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-accent text-xs font-sans py-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                NEXUS-AI is synthesizing vector weights...
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Presets */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="font-sans text-[10px] uppercase tracking-widest text-secondary mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-accent" /> TRY PRESET PROMPTS:
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {PRESET_PROMPTS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(preset)}
                  className="font-sans text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white px-3 py-1.5 rounded-full transition-all duration-300 hover:scale-102"
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center gap-3 bg-black/80 border border-white/10 rounded-2xl p-2 focus-within:border-accent/60 transition-colors"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask Nexus AI Core anything..."
                className="flex-1 bg-transparent px-4 py-2 font-sans text-sm text-white placeholder:text-white/30 outline-none"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || status === "thinking"}
                className="w-10 h-10 bg-white text-black hover:bg-accent transition-colors rounded-xl flex items-center justify-center disabled:opacity-30 disabled:hover:bg-white"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
