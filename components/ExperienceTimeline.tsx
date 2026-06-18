"use client";

import React from "react";
import { Terminal, Calendar } from "lucide-react";

interface InternExperience {
  company: string;
  role: string;
  duration: string;
  badge: string;
  metrics: string;
  details: string[];
  stack: string[];
}

const experiences: InternExperience[] = [
  {
    company: "Myna Seva Foundation",
    role: "SEO Intern",
    duration: "Aug 2025 – Sep 2025",
    badge: "Analytics",
    metrics: "Optimised site performance & search visibility mappings",
    details: [
      "Analyzed website performance and user engagement metrics using analytics toolchains",
      "Documented SEO workflows and organic search update procedures"
    ],
    stack: ["Google Search Console", "Web Analytics", "SEO Audits"]
  },
  {
    company: "Edunet Foundation",
    role: "MERN Stack Intern",
    duration: "Feb 2025 – Mar 2025",
    badge: "Full Stack",
    metrics: "Engineered platform supporting 1,000+ simultaneous requests",
    details: [
      "Built crowdfunding platform with secure payment integrations",
      "Created user-centered interfaces using React & Tailwind",
      "Improved database schemas, transaction integrity, and index query performance"
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"]
  },
  {
    company: "Innovate",
    role: "AI Intern",
    duration: "Jul 2024 – Aug 2024",
    badge: "AI / Vision",
    metrics: "Achieved 94% object detection accuracy using PyTorch",
    details: [
      "Developed pedestrian detection system utilizing HOG (Histogram of Oriented Gradients)",
      "Implemented dataset cleanup and pipeline improvements using PyTorch models"
    ],
    stack: ["Python", "PyTorch", "HOG Descriptor", "Computer Vision"]
  }
];

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 px-6 bg-[#070709] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="font-mono text-[10px] text-blue-500 uppercase tracking-widest mb-3">
              Work History Log
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white">
              Experience Trace
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-zinc-400 font-sans text-xs md:text-sm max-w-sm leading-relaxed">
            Internships focused on core full-stack platforms, computer vision, and search metrics.
          </p>
        </div>

        {/* Timeline Trace */}
        <div className="relative border-l border-white/10 pl-6 ml-4 md:ml-6 flex flex-col gap-12">
          {experiences.map((exp: InternExperience) => (
            <div key={exp.company} className="relative group">
              {/* Pulsing point node */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-blue-500 bg-[#030303] group-hover:bg-blue-500 transition-colors duration-300" />

              {/* Card body */}
              <div className="rounded-xl border border-white/5 bg-[#0b0b0f] p-6 hover:border-white/10 transition-colors duration-300">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 font-mono text-[9px] text-zinc-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.duration}</span>
                  </div>
                  <span className="font-mono text-[9px] px-2 py-0.5 rounded border border-blue-500/20 bg-blue-500/5 text-blue-400 font-semibold tracking-wider uppercase">
                    {exp.badge}
                  </span>
                </div>

                {/* Company & Role */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="font-heading text-xl font-bold text-white">
                    {exp.role} @ <span className="text-zinc-300">{exp.company}</span>
                  </h3>
                  {/* Console Metric Output badge */}
                  <div className="mt-2 md:mt-0 inline-flex items-center gap-1.5 font-mono text-[9px] md:text-[10px] px-2.5 py-1 rounded bg-[#050507] border border-emerald-500/25 text-emerald-400">
                    <Terminal className="w-3 h-3 text-emerald-500" />
                    <span>METRIC: {exp.metrics}</span>
                  </div>
                </div>

                {/* Detailed checklist */}
                <ul className="list-none flex flex-col gap-2.5 mb-6 text-zinc-400 font-sans text-xs md:text-sm leading-relaxed">
                  {exp.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-500 select-none mt-0.5">↳</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech badge lists */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {exp.stack.map((s) => (
                    <span key={s} className="font-mono text-[8px] md:text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-500">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
