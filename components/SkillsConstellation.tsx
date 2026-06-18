"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { skillsData, SkillGroup, Skill } from "@/lib/skills";
import { cn } from "@/lib/utils";
import { Network, HelpCircle, HardDrive, BrainCircuit, LayoutTemplate } from "lucide-react";

interface SkillsConstellationProps {
  hoveredProjectId: string | null;
  setHoveredProjectId: (id: string | null) => void;
}

export const SkillsConstellation: React.FC<SkillsConstellationProps> = ({
  hoveredProjectId,
  setHoveredProjectId,
}) => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI / ML":
        return <BrainCircuit className="w-4 h-4 text-violet-400" />;
      case "Systems / Core CS":
        return <HardDrive className="w-4 h-4 text-blue-400" />;
      case "Backend":
        return <Network className="w-4 h-4 text-emerald-400" />;
      case "Frontend":
        return <LayoutTemplate className="w-4 h-4 text-cyan-400" />;
      default:
        return <HelpCircle className="w-4 h-4 text-zinc-400" />;
    }
  };

  const getProjectAccentGlow = (projectId: string): string => {
    if (projectId === "pylite-compiler") return "bg-blue-500/10 border-blue-500/40 text-blue-300 ring-1 ring-blue-500/30";
    if (projectId === "inferen-geo") return "bg-violet-500/10 border-violet-500/40 text-violet-300 ring-1 ring-violet-500/30";
    if (projectId === "kolam-recreation") return "bg-amber-500/10 border-amber-500/40 text-amber-300 ring-1 ring-amber-500/30";
    if (projectId === "healthbridge-ai") return "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 ring-1 ring-emerald-500/30";
    if (projectId === "agentic-loan-system") return "bg-violet-500/10 border-violet-500/40 text-violet-300 ring-1 ring-violet-500/30";
    if (projectId === "picman-arcade" || projectId === "dots-boxes") return "bg-yellow-500/10 border-yellow-500/40 text-yellow-300 ring-1 ring-yellow-500/30";
    return "bg-white/10 border-white/30 text-white";
  };

  return (
    <section id="depth" className="relative py-24 px-6 bg-[#070709] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="font-mono text-[10px] text-violet-500 uppercase tracking-widest mb-3">
              Technical Stack Overview
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white">
              Systems Constellation
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-zinc-400 font-sans text-xs md:text-sm max-w-sm leading-relaxed">
            Hover over skill nodes to highlight the projects where they are implemented, or hover projects above to light up the stack.
          </p>
        </div>

        {/* Constellation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((group: SkillGroup) => (
            <div
              key={group.category}
              className="relative overflow-hidden rounded-xl border border-white/5 bg-[#0b0b0f] p-6 hover:border-white/10 transition-colors duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-6 pb-3 border-b border-white/5">
                {getCategoryIcon(group.category)}
                <h3 className="font-heading text-sm font-bold text-[#f5f5f7] uppercase tracking-wider">
                  {group.category}
                </h3>
              </div>

              {/* Skill Nodes */}
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill: Skill) => {
                  // Determine if this skill should glow based on hovered project
                  const isHighlightedByProject =
                    hoveredProjectId !== null && skill.projectIds.includes(hoveredProjectId);

                  // Primary active project linked to this skill
                  const linkedProjectId = skill.projectIds[0];

                  return (
                    <motion.div
                      key={skill.name}
                      onMouseEnter={() => {
                        setHoveredSkill(skill.name);
                        if (linkedProjectId) {
                          setHoveredProjectId(linkedProjectId);
                        }
                      }}
                      onMouseLeave={() => {
                        setHoveredSkill(null);
                        setHoveredProjectId(null);
                      }}
                      whileHover={{ scale: 1.03 }}
                      className={cn(
                        "font-mono text-[10px] md:text-[11px] px-3 py-1.5 rounded-lg border bg-[#050507] text-zinc-400 border-white/5 transition-all duration-300 cursor-pointer select-none",
                        isHighlightedByProject
                          ? getProjectAccentGlow(hoveredProjectId)
                          : hoveredSkill === skill.name
                          ? "bg-white/5 border-white/20 text-white"
                          : "hover:bg-white/5 hover:border-white/10 hover:text-white"
                      )}
                    >
                      {skill.name}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-10 border border-white/5 rounded-xl bg-white/5 p-4 flex flex-wrap gap-4 items-center justify-center text-[10px] font-mono text-zinc-500">
          <span className="uppercase tracking-wider">Accent Map:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>Systems (C)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-violet-500" />
            <span>AI & GEO (FastAPI)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Vision (PyTorch)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>RAG (Flask/Chroma)</span>
          </div>
        </div>

      </div>
    </section>
  );
};
