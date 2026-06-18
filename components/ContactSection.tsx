"use client";

import React from "react";
import { Mail } from "lucide-react";
import { ProjectCard } from "./ProjectCard";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.48 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const emailAddress = "23etcs002160@msruas.ac.in";

  return (
    <footer id="contact" className="relative py-24 px-6 bg-[#030303] border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center">

        {/* Subtle decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none z-0" />

        <div className="relative z-10 flex flex-col items-center">

          {/* Header pill */}
          <div className="font-mono text-[9px] text-zinc-500 border border-white/10 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest mb-6">
            Get in touch
          </div>

          {/* Heading */}
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Have a system worth building?
          </h2>

          {/* Subtext */}
          <p className="text-zinc-400 font-sans text-xs md:text-sm max-w-lg leading-relaxed mb-10">
            I’m open to internships, research collaborations, AI systems engineering roles, startup projects, and ambitious software systems.
          </p>

          {/* Email Card component */}
          <div className="w-full max-w-md mb-12">
            <ProjectCard
              accentColor="blue"
              className="flex flex-col sm:flex-row items-center justify-center gap-4 py-4 px-6 bg-[#0b0b0f] border-white/5"
            >
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="font-mono text-xs md:text-sm text-zinc-300 select-all">
                  {emailAddress}
                </span>
              </div>
            </ProjectCard>
          </div>

          {/* Social icons grid */}
          <div className="flex gap-4">
            {/* Email mailto */}
            <a
              href={`mailto:${emailAddress}`}
              className="p-3 rounded-lg border border-white/5 bg-[#0b0b0f] text-zinc-400 hover:text-white hover:border-white/10 transition-colors"
              title="Email Me"
            >
              <Mail className="w-5 h-5" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Viz-07"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-white/5 bg-[#0b0b0f] text-zinc-400 hover:text-white hover:border-white/10 transition-colors"
              title="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/viz-ualizer-41944831b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-white/5 bg-[#0b0b0f] text-zinc-400 hover:text-white hover:border-white/10 transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright signature */}
          <div className="mt-16 text-zinc-600 font-mono text-[9px] uppercase tracking-widest">
            © {new Date().getFullYear()} Vishal S. Built with Next.js & Tailwind.
          </div>

        </div>

      </div>
    </footer>
  );
};
