import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black py-16 border-t border-white/10 font-sans">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="md:col-span-1 flex flex-col items-start">
            <Link href="/" className="group flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-white flex items-center justify-center">
                <span className="text-black font-display font-bold text-sm leading-none">N</span>
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-accent transition-colors">
                NEXUS_
              </span>
            </Link>
            <p className="text-secondary text-sm leading-relaxed max-w-xs">
              Premium Digital Product Design Studio. Engineering the future of interactive web experiences.
            </p>
          </div>

          {/* Links Col 1 */}
          <div className="md:col-span-1">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-2 inline-block">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Work", href: "/work" },
                { label: "Services", href: "/#services" },
                { label: "About", href: "/#about" },
                { label: "Labs", href: "/work" }
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-secondary hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-4"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="md:col-span-1">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-2 inline-block">
              Socials
            </h4>
            <ul className="space-y-3">
              {["Twitter", "LinkedIn", "Instagram", "Dribbble"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-secondary hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    {item}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* System Data Col */}
          <div className="md:col-span-1 flex flex-col items-start md:items-end text-left md:text-right">
             <div className="font-sans text-[10px] tracking-widest text-secondary uppercase border border-white/10 p-4 inline-block bg-cards">
              <span className="text-accent block mb-2">// SYSTEM LOG</span>
              STATUS: ONLINE <br />
              FRAMEWORK: NEXT.JS <br />
              ENGINE: V 1.0.0
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/30 tracking-widest uppercase">
          <p>© {currentYear} NEXUS WORLD. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
