"use client";

import React from "react";
import { BookOpen, Award } from "lucide-react";

interface ResearchPaper {
  title: string;
  role: string;
  year: string;
  tags: string[];
  abstract: string;
  motif: "neural-symbolic" | "decision-tree" | "kolam-loop";
}

const papers: ResearchPaper[] = [
  {
    title: "Human Tacit Knowledge Capturing AI System",
    role: "Lead Author",
    year: "2025",
    tags: ["Tacit Knowledge", "Symbolic Reasoning", "Explainable AI", "Cognitive Science"],
    abstract: "A conceptual framework for capturing and formalizing tacit human knowledge using AI interpretative modelling. Combines symbolic reasoning rules with deep neural representations to train systems on unstructured experiential data.",
    motif: "neural-symbolic"
  },
  {
    title: "Computational Analysis of Ethical Frameworks for Designing Novel Life Forms",
    role: "Lead Author",
    year: "2025",
    tags: ["Computational Ethics", "De-extinction", "Synthetic Biology", "AI Alignment"],
    abstract: "A literature review analyzing responsible development in synthetic biology, de-extinction, and AI life design. Integrates deontological, utilitarian, and virtue ethics to structure conceptual foundations for computational safety models.",
    motif: "decision-tree"
  },
  {
    title: "Design Analysis of Kolams and their Digital Recreation",
    role: "Lead Researcher (Ongoing)",
    year: "2025",
    tags: ["Traditional Art", "Computer Vision", "ViT", "Generative Networks"],
    abstract: "A mathematical analysis of traditional South Indian Kolams. Organizes classification indices and utilizes vision pipelines to recreationally vectorise loops, grids, and geometric motifs.",
    motif: "kolam-loop"
  }
];

export const ResearchSection: React.FC = () => {
  const renderMotif = (motif: string) => {
    switch (motif) {
      case "neural-symbolic":
        return (
          <svg className="w-16 h-16 stroke-violet-500/30 fill-none" viewBox="0 0 80 80">
            {/* Neural nodes connecting to symbolic blocks */}
            <circle cx="20" cy="20" r="4" className="stroke-violet-400 fill-violet-950/40" />
            <circle cx="20" cy="60" r="4" className="stroke-violet-400 fill-violet-950/40" />
            <circle cx="60" cy="40" r="4" className="stroke-emerald-400 fill-emerald-950/40" />
            <line x1="24" y1="20" x2="56" y2="40" strokeWidth="1" />
            <line x1="24" y1="60" x2="56" y2="40" strokeWidth="1" />
            <rect x="48" y="12" width="24" height="12" rx="2" className="stroke-blue-500/30 fill-blue-950/20" />
            <line x1="20" y1="24" x2="20" y2="56" strokeWidth="1" strokeDasharray="2" />
            <path d="M 60,24 L 60,36" strokeWidth="1" />
          </svg>
        );
      case "decision-tree":
        return (
          <svg className="w-16 h-16 stroke-blue-500/30 fill-none" viewBox="0 0 80 80">
            {/* Tree nodes */}
            <circle cx="40" cy="15" r="4" className="stroke-blue-400 fill-blue-950/40" />
            <circle cx="20" cy="45" r="4" className="stroke-zinc-500 fill-zinc-900/40" />
            <circle cx="60" cy="45" r="4" className="stroke-zinc-500 fill-zinc-900/40" />
            <circle cx="10" cy="70" r="3" className="stroke-emerald-500 fill-emerald-950/40" />
            <circle cx="30" cy="70" r="3" className="stroke-red-500 fill-red-950/40" />
            <line x1="37" y1="18" x2="23" y2="42" strokeWidth="1" />
            <line x1="43" y1="18" x2="57" y2="42" strokeWidth="1" />
            <line x1="18" y1="48" x2="12" y2="67" strokeWidth="1" />
            <line x1="22" y1="48" x2="28" y2="67" strokeWidth="1" />
          </svg>
        );
      case "kolam-loop":
        return (
          <svg className="w-16 h-16 stroke-amber-500/30 fill-none" viewBox="0 0 80 80">
            {/* Loop patterns */}
            <path d="M 40,15 C 20,40 60,40 40,65 C 20,40 60,40 40,15" strokeWidth="1.2" />
            <circle cx="40" cy="28" r="1.5" fill="#f59e0b" />
            <circle cx="40" cy="52" r="1.5" fill="#f59e0b" />
            <circle cx="28" cy="40" r="1.5" fill="#f59e0b" />
            <circle cx="52" cy="40" r="1.5" fill="#f59e0b" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="research" className="relative py-24 px-6 bg-[#050507] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-3">
              Academic Endeavors & Papers
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white">
              Research Index
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-zinc-400 font-sans text-xs md:text-sm max-w-sm leading-relaxed">
            Exploring cognitive models, computer vision classifications, and computational frameworks for AI safety and culture digitization.
          </p>
        </div>

        {/* Papers List */}
        <div className="flex flex-col gap-6">
          {papers.map((paper: ResearchPaper) => (
            <div
              key={paper.title}
              className="group relative overflow-hidden rounded-xl border border-white/5 bg-[#0b0b0f] p-6 hover:border-white/10 hover:bg-[#0e0e14] transition-all duration-300 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center"
            >
              <div className="flex-1">
                {/* Header info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-zinc-400">
                    <BookOpen className="w-3 h-3 text-emerald-400" />
                    <span>{paper.year}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-400 font-bold">
                    <Award className="w-3.5 h-3.5" />
                    <span>{paper.role}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg md:text-xl font-bold text-white group-hover:text-emerald-400 transition-colors mb-2">
                  {paper.title}
                </h3>

                {/* Abstract */}
                <p className="text-zinc-400 font-sans text-xs md:text-sm leading-relaxed mb-4 max-w-3xl">
                  {paper.abstract}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {paper.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[8px] md:text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-500 border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Graphic motif on right */}
              <div className="w-20 h-20 rounded-lg border border-white/5 bg-black/40 flex items-center justify-center self-stretch md:self-auto min-w-[80px]">
                {renderMotif(paper.motif)}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
