"use client";

import React, { useState, useEffect } from "react";
import { Terminal as TerminalIcon, ShieldAlert, Cpu, ArrowRight, Layers, BarChart, Server } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.48 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);
import { ProjectCard } from "./ProjectCard";

interface ProjectShowcaseProps {
  hoveredProjectId: string | null;
  setHoveredProjectId: (id: string | null) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  hoveredProjectId,
  setHoveredProjectId,
}) => {
  // Counters for INferen visibility dashboard mockup
  const [inferenScore, setInferenScore] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const frame = requestAnimationFrame(() => {
      if (hoveredProjectId !== "inferen-geo") {
        setInferenScore(88.45);
      } else {
        setInferenScore(0);
        interval = setInterval(() => {
          setInferenScore((prev) => {
            if (prev >= 88.4) {
              clearInterval(interval);
              return 88.45;
            }
            return parseFloat((prev + 3.2).toFixed(2));
          });
        }, 30);
      }
    });

    return () => {
      cancelAnimationFrame(frame);
      if (interval) clearInterval(interval);
    };
  }, [hoveredProjectId]);

  return (
    <section id="systems" className="relative py-24 px-6 bg-[#050507]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="font-mono text-[10px] text-blue-500 uppercase tracking-widest mb-3">
              Curated Production Code
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white">
              Systems & AI Architecture
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-zinc-400 font-sans text-xs md:text-sm max-w-sm leading-relaxed">
            Flagship low-level languages engineering alongside semantic data search systems. Hover cards to inspect diagnostics.
          </p>
        </div>

        {/* Flagship Projects: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Flagship 1: PyLite-C Compiler */}
          <div
            onMouseEnter={() => setHoveredProjectId("pylite-compiler")}
            onMouseLeave={() => setHoveredProjectId(null)}
          >
            <ProjectCard
              accentColor="blue"
              isHighlighted={hoveredProjectId === "pylite-compiler"}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded border border-blue-500/20 bg-blue-500/5 text-blue-400 font-semibold tracking-wider">
                      SYSTEMS
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">2025</span>
                  </div>
                  <span className="font-mono text-[9px] text-zinc-400 font-bold">FLAGSHIP</span>
                </div>

                <h3 className="font-heading text-2xl font-bold text-white mb-2">
                  PyLite-C Compiler
                </h3>
                <p className="text-zinc-400 font-sans text-xs md:text-sm mb-6 leading-relaxed">
                  A compiled language toolchain written in pure C for Python-like scripts. Supports nested loops, dynamic array allocations, safe string definitions, and generates detailed diagnostic mappings.
                </p>

                {/* Compiler Mockup Panel */}
                <div className="rounded-lg border border-white/5 bg-[#030303] overflow-hidden font-mono text-[10px] md:text-[11px] mb-6 shadow-inner">
                  {/* Window Bar */}
                  <div className="bg-[#0c0c0e] px-4 py-2 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <TerminalIcon className="w-3.5 h-3.5 text-blue-500" />
                      <span className="text-zinc-400 text-[10px] tracking-tight">diagnostics_run.sh</span>
                    </div>
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-zinc-800" />
                      <span className="w-2 h-2 rounded-full bg-zinc-800" />
                      <span className="w-2 h-2 rounded-full bg-zinc-800" />
                    </div>
                  </div>
                  {/* Editor contents split */}
                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">
                    {/* Left: Input */}
                    <div className="p-4 bg-[#050508] min-h-[120px]">
                      <div className="text-zinc-600 mb-2 border-b border-white/5 pb-1 font-bold text-[9px] uppercase tracking-wider">test.py (Source)</div>
                      <div className="text-zinc-400 leading-normal">
                        <span className="text-blue-400">def</span> <span className="text-emerald-400">calculate</span>(arr):<br />
                        &nbsp;&nbsp;val = <span className="text-red-400">&quot;unterminated str</span><br />
                        &nbsp;&nbsp;val2 = 12 * arr[0]<br />
                        &nbsp;&nbsp;<span className="text-blue-400">return</span> val2
                      </div>
                    </div>
                    {/* Right: Output */}
                    <div className="p-4 bg-[#08080c] min-h-[120px]">
                      <div className="text-zinc-600 mb-2 border-b border-white/5 pb-1 font-bold text-[9px] uppercase tracking-wider">Diagnostic Log</div>
                      <div className="leading-normal">
                        <span className="text-zinc-500">[LEXER] Initializing...</span><br />
                        <span className="text-zinc-500">L1: DEF, IDENT(&quot;calculate&quot;)</span><br />
                        <span className="text-red-400 font-bold flex items-center gap-1 mt-1">
                          <ShieldAlert className="w-3 h-3 text-red-500" />
                          test.py:2:8: Unterminated string
                        </span>
                        <span className="text-zinc-600 pl-4">&nbsp;&nbsp;val = &quot;unterminated str</span><br />
                        <span className="text-zinc-600 pl-4">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^</span>
                      </div>
                    </div>
                  </div>
                  {/* Bottom Pipeline */}
                  <div className="bg-[#0c0c0e]/60 px-4 py-2 border-t border-white/5 flex items-center justify-between text-[9px] text-zinc-500 overflow-x-auto">
                    <span>Source</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                    <span className="text-blue-400 font-semibold">Lexer</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                    <span>Tokens</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                    <span className="text-emerald-400">Parser</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                    <span>Diagnostics</span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['C', 'Compiler Design', 'Lexical Analysis', 'Parsing', 'Systems Programming'].map((s) => (
                    <span key={s} className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="font-mono text-[10px] text-zinc-500 font-semibold">C Pipeline / Core CS</span>
                  <a
                    href="https://github.com/Viz-07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white hover:text-blue-400 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>
            </ProjectCard>
          </div>

          {/* Flagship 2: INferen GEO Platform */}
          <div
            id="ai-platforms"
            onMouseEnter={() => setHoveredProjectId("inferen-geo")}
            onMouseLeave={() => setHoveredProjectId(null)}
          >
            <ProjectCard
              accentColor="violet"
              isHighlighted={hoveredProjectId === "inferen-geo"}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded border border-violet-500/20 bg-violet-500/5 text-violet-400 font-semibold tracking-wider">
                      AI PLATFORM
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">2025</span>
                  </div>
                  <span className="font-mono text-[9px] text-zinc-400 font-bold">LIVE API</span>
                </div>

                <h3 className="font-heading text-2xl font-bold text-white mb-2">
                  INferen
                </h3>
                <p className="text-zinc-400 font-sans text-xs md:text-sm mb-6 leading-relaxed">
                  A synchronous Generative Engine Optimization (GEO) auditor analyzing brand visibility across LLM search indexers. Analyzes crawling pipelines, profiles entity networks, and maps semantic search footprints.
                </p>

                {/* Dashboard Mockup Panel */}
                <div className="rounded-lg border border-white/5 bg-[#030303] overflow-hidden font-mono text-[10px] mb-6 shadow-inner">
                  {/* Window Bar */}
                  <div className="bg-[#0c0c0e] px-4 py-2 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-violet-400" />
                      <span className="text-zinc-400 text-[10px] tracking-tight">audit_dashboard.ts</span>
                    </div>
                    <div className="text-emerald-400 text-[9px] font-bold animate-pulse">● CRAWLER ACTIVE</div>
                  </div>
                  {/* Dashboard Content */}
                  <div className="p-4 grid grid-cols-5 gap-3 bg-[#050508] min-h-[120px]">
                    {/* Gauge Left */}
                    <div className="col-span-2 border border-white/5 rounded p-2 flex flex-col items-center justify-center bg-white/5 text-center">
                      <span className="text-[8px] text-zinc-500 uppercase font-semibold">Visibility</span>
                      <div className="text-lg font-bold text-violet-400 font-heading mt-1">{inferenScore}%</div>
                      <span className="text-[7px] text-zinc-500">GEO Score Index</span>
                    </div>
                    {/* Metrics Right */}
                    <div className="col-span-3 flex flex-col justify-between text-[9px]">
                      <div className="border-b border-white/5 pb-1 flex justify-between">
                        <span className="text-zinc-500">Crawled Pages:</span>
                        <span className="text-white font-bold">124</span>
                      </div>
                      <div className="border-b border-white/5 py-1 flex justify-between">
                        <span className="text-zinc-500">Entity Profiler:</span>
                        <span className="text-cyan-400 font-semibold">32 Identifiers</span>
                      </div>
                      <div className="border-b border-white/5 py-1 flex justify-between">
                        <span className="text-zinc-500">SERP Nodes:</span>
                        <span className="text-emerald-400 font-semibold">18 Keywords</span>
                      </div>
                      <div className="pt-1 flex justify-between">
                        <span className="text-zinc-500">Audit Status:</span>
                        <span className="text-white">Success (1.2s)</span>
                      </div>
                    </div>
                  </div>
                  {/* Bottom Pipeline */}
                  <div className="bg-[#0c0c0e]/60 px-4 py-1.5 border-t border-white/5 text-[8px] text-zinc-600 flex justify-between overflow-x-auto whitespace-nowrap">
                    <span className="text-violet-400 font-bold">AuditReq</span> → Crawler → Profiler → SerpCollect → <span className="text-cyan-400 font-bold">SemanticScoring</span> → Report
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['FastAPI', 'Python', 'Crawling', 'SERP Analysis', 'NLP', 'Scoring'].map((s) => (
                    <span key={s} className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="font-mono text-[10px] text-zinc-500 font-semibold">FastAPI Auditor / Python</span>
                  <a
                    href="https://github.com/Viz-07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white hover:text-violet-400 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>
            </ProjectCard>
          </div>

        </div>

        {/* Secondary Projects: Bento Grid (3 Columns) */}
        <div className="mb-8 border-b border-white/5 pb-4">
          <h4 className="font-heading text-lg font-bold text-white tracking-tight">
            Additional Technical Artifacts
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Project 5: Kolam Recreation Research */}
          <div
            onMouseEnter={() => setHoveredProjectId("kolam-recreation")}
            onMouseLeave={() => setHoveredProjectId(null)}
          >
            <ProjectCard
              accentColor="amber"
              isHighlighted={hoveredProjectId === "kolam-recreation"}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[8px] px-2 py-0.5 rounded border border-amber-500/20 bg-amber-500/5 text-amber-400 tracking-wider">
                    RESEARCH
                  </span>
                  <span className="font-mono text-[9px] text-zinc-500">2025</span>
                </div>
                <h4 className="font-heading text-lg font-bold text-white mb-2">KolamAI Recreation</h4>
                <p className="text-zinc-400 text-xs font-sans leading-relaxed mb-4">
                  CNN + ViT hybrid classification system sorting traditional Indian Kolam graphics, leveraging ControlNet pipelines and CycleGAN for recreation.
                </p>
                <div className="border border-white/5 rounded p-3 mb-6 bg-white/5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-mono text-[9px] text-zinc-400">CNN-ViT pipeline</span>
                  </div>
                  <div className="font-mono text-[8px] text-zinc-500 leading-normal">
                    Categories: loop, creeper, geometry, loops...<br />
                    Generation: Edge-guided StableDiffusion / CycleGAN
                  </div>
                </div>
              </div>
              <div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {['PyTorch', 'Vision Transformer', 'CycleGAN', 'Dataset Eng'].map((s) => (
                    <span key={s} className="font-mono text-[8px] px-2 py-0.5 rounded bg-white/5 text-zinc-500">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/5 text-[9px] font-mono text-zinc-500">
                  Lead Researcher
                </div>
              </div>
            </ProjectCard>
          </div>

          {/* Project 6: HealthBridge AI */}
          <div
            onMouseEnter={() => setHoveredProjectId("healthbridge-ai")}
            onMouseLeave={() => setHoveredProjectId(null)}
          >
            <ProjectCard
              accentColor="emerald"
              isHighlighted={hoveredProjectId === "healthbridge-ai"}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[8px] px-2 py-0.5 rounded border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 tracking-wider">
                    AI ASSISTANT
                  </span>
                  <span className="font-mono text-[9px] text-zinc-500">2024</span>
                </div>
                <h4 className="font-heading text-lg font-bold text-white mb-2">HealthBridge RAG</h4>
                <p className="text-zinc-400 text-xs font-sans leading-relaxed mb-4">
                  A symptoms checker isolating medical query intents using Ollama/Groq, fetching local databases, and structuring conversational dialogs.
                </p>
                <div className="border border-white/5 rounded p-3 mb-6 bg-white/5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <BarChart className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-mono text-[9px] text-zinc-400">Context Search</span>
                  </div>
                  <div className="font-mono text-[8px] text-zinc-500 leading-normal">
                    Database: SQLite + Chroma Vector DB<br />
                    Framework: Flask Backend
                  </div>
                </div>
              </div>
              <div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {['Python', 'Flask', 'ChromaDB', 'Groq', 'RAG'].map((s) => (
                    <span key={s} className="font-mono text-[8px] px-2 py-0.5 rounded bg-white/5 text-zinc-500">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/5 text-[9px] font-mono text-zinc-500">
                  Full Stack / RAG Engineer
                </div>
              </div>
            </ProjectCard>
          </div>

          {/* Project 7: Agentic BFSI Loan Chatbot */}
          <div
            onMouseEnter={() => setHoveredProjectId("agentic-loan-system")}
            onMouseLeave={() => setHoveredProjectId(null)}
          >
            <ProjectCard
              accentColor="violet"
              isHighlighted={hoveredProjectId === "agentic-loan-system"}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[8px] px-2 py-0.5 rounded border border-violet-500/20 bg-violet-500/5 text-violet-400 tracking-wider">
                    AGENTIC AI
                  </span>
                  <span className="font-mono text-[9px] text-zinc-500">2025</span>
                </div>
                <h4 className="font-heading text-lg font-bold text-white mb-2">Agentic Loan Pipeline</h4>
                <p className="text-zinc-400 text-xs font-sans leading-relaxed mb-4">
                  Agentic NBFC loan routing built using LangGraph. Features credit checks, document verification, e-signing steps, and automatic letter generation.
                </p>
                <div className="border border-white/5 rounded p-3 mb-6 bg-white/5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Server className="w-3.5 h-3.5 text-violet-400" />
                    <span className="font-mono text-[9px] text-zinc-400">LangGraph states</span>
                  </div>
                  <div className="font-mono text-[8px] text-zinc-500 leading-normal">
                    Master Agent → Credit Checks → Document signer → PDF Originator
                  </div>
                </div>
              </div>
              <div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {['LangGraph', 'Python', 'APIs', 'Agentic Workflows'].map((s) => (
                    <span key={s} className="font-mono text-[8px] px-2 py-0.5 rounded bg-white/5 text-zinc-500">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/5 text-[9px] font-mono text-zinc-500">
                  Systems Architect
                </div>
              </div>
            </ProjectCard>
          </div>

        </div>

      </div>
    </section>
  );
};
