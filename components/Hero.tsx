"use client";

import React, { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Bot, ArrowRight, Mail } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.48 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Spring-smoothed values for mouse coordinates to enable butter-smooth parallax
  const springConfig = { damping: 40, stiffness: 200, mass: 0.8 };
  const mouseXSpring = useSpring(useMotionValue(0), springConfig);
  const mouseYSpring = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate coordinates relative to screen center
      const x = (e.clientX - rect.left - rect.width / 2) / 35;
      const y = (e.clientY - rect.top - rect.height / 2) / 35;
      mouseXSpring.set(x);
      mouseYSpring.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseXSpring, mouseYSpring]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#030303] px-6 pt-20"
    >
      {/* Ambient Grid overlay */}
      <div className="absolute inset-0 grid-bg-ambient pointer-events-none opacity-60 z-0" />

      {/* Glow highlight behind hero content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-0" />

      {/* Floating System Cards (Parallax Elements) */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block z-10">
        {/* Card 1: Lexer stream compiler (Top Left) */}
        <motion.div
          style={{ x: mouseXSpring, y: mouseYSpring }}
          className="absolute top-[20%] left-[8%] w-64 p-4 rounded-lg border border-white/5 bg-[#0c0c0e]/85 backdrop-blur-md shadow-xl select-none"
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
            <span className="font-mono text-[9px] text-zinc-500 tracking-wider">lexer.c</span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" />
            </div>
          </div>
          <pre className="font-mono text-[10px] leading-relaxed text-zinc-400">
            <span className="text-blue-400">Token</span> t = lexNextToken(src);<br />
            <span className="text-zinc-500">if</span> (t.type == <span className="text-emerald-400">ERR_TOKEN</span>) &#123;<br />
            &nbsp;&nbsp;printf(<span className="text-amber-400">&quot;%s: err at L%d\n&quot;</span>, ...);<br />
            &#125;
          </pre>
        </motion.div>

        {/* Card 2: INferen GEO score (Top Right) */}
        <motion.div
          style={{
            x: useSpring(useMotionValue(0), springConfig),
            y: useSpring(useMotionValue(0), springConfig),
          }}
          className="absolute top-[22%] right-[10%] w-60 p-4 rounded-lg border border-white/5 bg-[#0c0c0e]/85 backdrop-blur-md shadow-xl select-none"
          // Invert spring for dynamic depth mapping
          animate={{
            x: mouseXSpring.get() * -1.2,
            y: mouseYSpring.get() * -1.2,
          }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Bot className="w-3.5 h-3.5 text-violet-400" />
            <span className="font-mono text-[9px] text-zinc-400 tracking-wider">INFEREN.AI AUDITOR</span>
          </div>
          <div className="text-center py-2">
            <div className="text-xs text-zinc-500">GEO Visibility Index</div>
            <div className="text-2xl font-bold font-heading text-violet-400 tracking-tight mt-0.5">88.45 / 100</div>
          </div>
          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1">
            <div className="bg-gradient-to-r from-violet-500 to-cyan-400 h-full w-[88%]" />
          </div>
        </motion.div>

        {/* Card 3: Kolam loop coordinate (Bottom Left) */}
        <motion.div
          style={{
            x: useSpring(useMotionValue(0), springConfig),
            y: useSpring(useMotionValue(0), springConfig),
          }}
          className="absolute bottom-[20%] left-[10%] w-56 p-4 rounded-lg border border-white/5 bg-[#0c0c0e]/85 backdrop-blur-md shadow-xl select-none"
          animate={{
            x: mouseXSpring.get() * -0.8,
            y: mouseYSpring.get() * 0.8,
          }}
        >
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block mb-2">KolamAI Loop Matrix</span>
          <div className="flex justify-between items-center gap-2">
            <div className="w-12 h-12 border border-white/10 rounded flex items-center justify-center relative overflow-hidden bg-white/5">
              <svg className="w-full h-full stroke-amber-400/40 fill-none" viewBox="0 0 40 40">
                <path d="M 20,5 Q 10,20 20,35 Q 30,20 20,5" strokeWidth="1.5" />
                <circle cx="20" cy="20" r="1.5" fill="#f59e0b" />
              </svg>
            </div>
            <div className="font-mono text-[9px] text-zinc-400 flex-1 leading-normal">
              ViT Classification: <span className="text-amber-500 font-bold">Loops (97%)</span><br />
              Synthesizer: <span className="text-zinc-500">CycleGAN-v2</span>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Arcade Picman screen (Bottom Right) */}
        <motion.div
          style={{
            x: useSpring(useMotionValue(0), springConfig),
            y: useSpring(useMotionValue(0), springConfig),
          }}
          className="absolute bottom-[22%] right-[8%] w-60 p-4 rounded-lg border border-white/5 bg-[#0c0c0e]/85 backdrop-blur-md shadow-xl select-none"
          animate={{
            x: mouseXSpring.get() * 0.7,
            y: mouseYSpring.get() * -0.9,
          }}
        >
          <div className="flex justify-between items-center mb-1">
            <span className="font-mono text-[9px] text-[#facc15] tracking-widest uppercase">PICMAN ARCADE</span>
            <span className="font-mono text-[9px] text-zinc-500">SCORE: 004850</span>
          </div>
          <div className="h-16 rounded bg-black flex items-center justify-center relative overflow-hidden border border-white/10">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 font-mono text-[10px] text-[#facc15] font-bold animate-pulse">
              <span>INSERT COIN</span>
              <span className="text-[7px] text-zinc-500">READY PLAYER 1</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Hero Content Frame */}
      <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Decorative micro-tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-glow-pulse" />
          <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
            B.Tech CSE Undergraduate · MS RUAAS
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#f5f5f7] tracking-tight leading-[1.05] max-w-3xl"
        >
          English is the new <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">Programming Language</span>
        </motion.h1>

        {/* Tagline sentence */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-zinc-400 font-sans text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed"
        >
          AI systems, compiler internals, and software products built with sharp engineering, research-backed depth, and visual polish.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        >
          {/* Main CTA: View Projects */}
          <button
            onClick={() => scrollToSection("systems")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans font-medium text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg bg-[#f5f5f7] text-[#030303] hover:bg-white hover:shadow-lg hover:shadow-white/5 transition-all duration-200 cursor-pointer"
          >
            Explore Systems
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Secondary CTA: GitHub */}
          <a
            href="https://github.com/Viz-07"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            GitHub Profile
          </a>

          {/* Tertiary subtle link */}
          <button
            onClick={() => scrollToSection("contact")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 font-mono text-[11px] text-zinc-500 hover:text-[#f5f5f7] transition-colors duration-200 py-2"
          >
            <Mail className="w-3.5 h-3.5" />
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* Decorative ambient indicators for low-level systems */}
      <div className="absolute bottom-6 left-6 font-mono text-[9px] text-zinc-600 hidden md:block">
        <span>sys_status: </span>
        <span className="text-[#10b981]">ONLINE</span>
        <span className="mx-2">|</span>
        <span>gcc_ver: </span>
        <span>13.2.0</span>
      </div>

      <div className="absolute bottom-6 right-6 font-mono text-[9px] text-zinc-600 hidden md:block">
        <span>location: </span>
        <span>Bangalore, IN</span>
        <span className="mx-2">|</span>
        <span>cgpa: </span>
        <span className="text-[#3b82f6]">9.45</span>
      </div>
    </section>
  );
};
