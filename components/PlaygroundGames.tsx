"use client";

import React, { useState } from "react";
import { Gamepad2, ArrowUpRight, Globe } from "lucide-react";
import { ProjectCard } from "./ProjectCard";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.48 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export const PlaygroundGames: React.FC = () => {
  const [dotsBoxesHovered, setDotsBoxesHovered] = useState(false);
  const [picmanHovered, setPicmanHovered] = useState(false);

  return (
    <section id="playground" className="relative py-24 px-6 bg-[#050507] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="font-mono text-[10px] text-yellow-500 uppercase tracking-widest mb-3">
              Playground & Creative Computing
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white">
              Interactive Systems
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-zinc-400 font-sans text-xs md:text-sm max-w-sm leading-relaxed">
            Retro arcade loops and canvas grid solvers built to explore web game loops and state transitions.
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Game 1: Picman */}
          <div
            onMouseEnter={() => setPicmanHovered(true)}
            onMouseLeave={() => setPicmanHovered(false)}
          >
            <ProjectCard
              accentColor="arcade"
              className="h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[8px] px-2 py-0.5 rounded border border-yellow-500/25 bg-yellow-500/5 text-[#facc15] tracking-wider uppercase font-semibold">
                      ARCADE GAME
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">2024</span>
                  </div>
                  <Gamepad2 className="w-4 h-4 text-[#facc15]" />
                </div>

                <h3 className="font-heading text-2xl font-bold text-white mb-2">Picman</h3>
                <p className="text-zinc-400 text-xs md:text-sm font-sans leading-relaxed mb-6">
                  A Pac-Man-inspired browser arcade game with tile maps, custom ghost pathing (Inky, Pinky, Clyde), wormholes, blinking READY screens, coin insert flow, and lives tracking.
                </p>

                {/* Arcade Maze Mockup Screen */}
                <div className="rounded-lg border-2 border-yellow-500/20 bg-black overflow-hidden p-4 font-mono mb-6 relative select-none shadow-lg">
                  {/* CRT Screen Scanline effect */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,6px_100%] pointer-events-none z-10" />

                  {/* Header info */}
                  <div className="flex justify-between text-[9px] text-zinc-500 mb-4 pb-1 border-b border-white/5">
                    <span>1UP SCORE: 004850</span>
                    <span className="text-red-500 font-bold">HIGH SCORE: 999990</span>
                  </div>

                  {/* Screen Content */}
                  <div className="h-28 flex flex-col items-center justify-center gap-2 relative">
                    {/* Ghost elements */}
                    <div className="flex gap-4 items-center">
                      <span className="text-lg animate-bounce duration-1000">👻</span>
                      <span className="text-[#facc15] text-xl font-bold animate-pulse">●</span>
                      <span className="text-lg animate-bounce duration-500">👻</span>
                    </div>

                    <div className="text-center">
                      <span className="text-[#facc15] font-bold text-xs tracking-wider animate-pulse block">
                        {picmanHovered ? "COIN ACCEPTED" : "INSERT COIN"}
                      </span>
                      <span className="text-[8px] text-zinc-600 block mt-1">PRESS ENTER TO START</span>
                    </div>
                  </div>

                  {/* Footer Stats */}
                  <div className="flex justify-between items-center text-[9px] text-zinc-500 pt-2 border-t border-white/5">
                    <span>LIVES: ❤️ ❤️ ❤️</span>
                    <span className="text-yellow-400 font-bold">READY?</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['JavaScript', 'HTML Canvas', 'Game Loops', 'Collision Detection', 'Sound Design'].map((s) => (
                    <span key={s} className="font-mono text-[8px] md:text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-500">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/5 justify-between">
                  <a
                    href="https://viz-07.github.io/picman_game/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-4 py-2 rounded bg-[#facc15] text-black font-bold hover:bg-yellow-400 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Play Live Game</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href="https://github.com/Viz-07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-4 py-2 rounded bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Source</span>
                  </a>
                </div>
              </div>
            </ProjectCard>
          </div>

          {/* Game 2: Dots & Boxes */}
          <div
            onMouseEnter={() => setDotsBoxesHovered(true)}
            onMouseLeave={() => setDotsBoxesHovered(false)}
          >
            <ProjectCard
              accentColor="blue"
              className="h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[8px] px-2 py-0.5 rounded border border-blue-500/25 bg-blue-500/5 text-blue-400 tracking-wider uppercase font-semibold">
                      CANVAS BOARD
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">2024</span>
                  </div>
                  <Gamepad2 className="w-4 h-4 text-blue-400" />
                </div>

                <h3 className="font-heading text-2xl font-bold text-white mb-2">Dots & Boxes</h3>
                <p className="text-zinc-400 text-xs md:text-sm font-sans leading-relaxed mb-6">
                  An interactive browser strategist game based on the dots and boxes board. Built using state mapping grid logic, turn indicators, and closing-loop validations.
                </p>

                {/* Dots & Boxes Mockup Screen */}
                <div className="rounded-lg border border-white/5 bg-[#030303] overflow-hidden p-6 font-mono mb-6 relative select-none shadow-inner">
                  {/* Grid board mockup */}
                  <div className="grid grid-cols-4 gap-4 justify-items-center items-center py-2 h-28 relative">
                    {/* Draw connecting lines and dots */}
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className="relative w-2 h-2 bg-blue-400/80 rounded-full shadow-[0_0_8px_#3b82f6] transition-all duration-300">
                        {/* Connecting lines drawn on hover */}
                        {dotsBoxesHovered && i === 5 && (
                          <div className="absolute top-1 left-2 w-12 h-[2px] bg-blue-500/80 shadow-[0_0_4px_#3b82f6] transition-all duration-300" />
                        )}
                        {dotsBoxesHovered && i === 6 && (
                          <div className="absolute top-1 left-2 w-[2px] h-12 bg-blue-500/80 shadow-[0_0_4px_#3b82f6] transition-all duration-300" />
                        )}
                      </div>
                    ))}
                    {dotsBoxesHovered && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-[9px] px-3 py-1 rounded backdrop-blur-sm shadow-md">
                          BOX CLAIMED!
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Score indicators */}
                  <div className="flex justify-between text-[9px] text-zinc-500 pt-3 border-t border-white/5 mt-2">
                    <span className="text-blue-400">PLAYER 1 (YOU): 12</span>
                    <span className="text-zinc-500">PLAYER 2 (AI): 08</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['JavaScript', 'HTML Canvas', 'CSS Grids', 'Closed Loop Logic'].map((s) => (
                    <span key={s} className="font-mono text-[8px] md:text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-500">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/5 justify-between">
                  <a
                    href="https://gametable.org/games/dots-and-boxes/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-4 py-2 rounded bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Inspiration Ref</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href="https://github.com/Viz-07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-4 py-2 rounded bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Source</span>
                  </a>
                </div>
              </div>
            </ProjectCard>
          </div>

        </div>

      </div>
    </section>
  );
};
