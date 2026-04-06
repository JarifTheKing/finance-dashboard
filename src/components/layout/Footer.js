"use client";
import { ArrowUpRight, Globe, Shield, Terminal, MoveUp } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#030712] border-t border-purple-900/10 text-white font-sans antialiased overflow-hidden">
      {/* 🔮 Background Tech Ambiance */}
      <div className="absolute top-0 left-1/4 w-96 h-20 bg-[#ff6a00]/5 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-20 bg-[#A855F7]/5 blur-[80px] rounded-full pointer-events-none" />

      {/* Subtle glowing grid line at top border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff6a00]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* 🛰️ Core Horizon: Ultra-Modern Grid layout */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-8 border-b border-purple-900/10">
          {/* Cyber Brand Node */}
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#ff6a00]/20 blur-md rounded-lg group-hover:blur-xl transition-all duration-500" />
              <div className="relative h-10 w-10 min-w-10 rounded-lg bg-[#0a0d1d] border border-orange-500/30 flex items-center justify-center text-white font-black text-sm">
                F
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-black tracking-[0.15em] text-white">
                  FINANCE PRO
                </h2>
                <div className="w-1 h-1 bg-[#ff6a00] rounded-full animate-pulse" />
              </div>
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest leading-none mt-0.5">
                Next-Gen OpSys
              </p>
            </div>
          </div>

          {/* Holographic Nav Links */}
          <nav>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-bold uppercase tracking-[0.15em]">
              {/* 🛠️ UPDATED: Changed "Personnel" to "Team" in this array */}
              {["Dashboard", "Transactions", "Analytics", "Team"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/${item === "Dashboard" ? "" : item.toLowerCase()}`}
                      className="text-gray-500 hover:text-white transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {item}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all text-[#ff6a00]" />
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          {/* Minimal Terminal Broadcast */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex border border-purple-900/20 rounded-lg overflow-hidden bg-[#070a14] p-1 focus-within:border-[#ff6a00]/30 transition-all duration-500 w-full sm:w-auto sm:min-w-[280px]"
          >
            <input
              type="email"
              required
              placeholder="JOIN_NEWSLETTER"
              className="bg-transparent border-0 text-[10px] font-bold uppercase tracking-wider px-3 focus:outline-none focus:ring-0 text-white placeholder-gray-700 w-full"
            />
            <button
              type="submit"
              className="bg-[#ff6a00]/10 border border-[#ff6a00]/30 text-[#ff6a00] text-[9px] font-black uppercase tracking-wider px-3 py-1.5 rounded-md hover:bg-[#ff6a00] hover:text-black transition-all cursor-pointer"
            >
              Sync
            </button>
          </form>
        </div>

        {/* 🤖 Sub-Horizon Metrics */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-6 text-[9px] font-bold uppercase tracking-[0.2em]">
          {/* Diagnostic States */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-gray-600">
            <span className="text-gray-700 font-bold">
              © {currentYear} Labs by Jarif
            </span>

            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default group">
              <Shield className="w-3 h-3 text-emerald-500 group-hover:animate-pulse" />
              Secure_SSL
            </span>

            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default">
              <Terminal className="w-3 h-3 text-[#ff6a00]" />
              v2.0.4
            </span>

            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default">
              <Globe className="w-3 h-3 text-[#A855F7]/80 animate-[spin_4s_linear_infinite]" />
              Ping: 14ms
            </span>
          </div>

          {/* Utility & Jump */}
          <div className="flex items-center gap-6 text-gray-600">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>

            <button
              onClick={handleScrollToTop}
              className="group border border-purple-900/30 bg-[#070a14] hover:border-[#ff6a00]/30 px-3 py-1.5 rounded-md transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 text-gray-500 hover:text-[#ff6a00]"
            >
              Top{" "}
              <MoveUp className="w-3 h-3 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}