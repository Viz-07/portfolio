"use client";

import React, { useRef, useState } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProjectCardProps extends HTMLMotionProps<"div"> {
  children?: React.ReactNode;
  accentColor?: "blue" | "violet" | "emerald" | "amber" | "arcade" | string;
  isHighlighted?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  children,
  className,
  accentColor = "blue",
  isHighlighted = false,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  const accentColorClasses: Record<string, string> = {
    blue: "border-blue-500/20 group-hover:border-blue-500/40 shadow-blue-500/5",
    violet: "border-violet-500/20 group-hover:border-violet-500/40 shadow-violet-500/5",
    emerald: "border-emerald-500/20 group-hover:border-emerald-500/40 shadow-emerald-500/5",
    amber: "border-amber-500/20 group-hover:border-amber-500/40 shadow-amber-500/5",
    arcade: "border-yellow-500/20 group-hover:border-yellow-500/40 shadow-yellow-500/5",
  };

  const highlightedClasses: Record<string, string> = {
    blue: "border-blue-500/60 ring-1 ring-blue-500/30 shadow-lg shadow-blue-500/10",
    violet: "border-violet-500/60 ring-1 ring-violet-500/30 shadow-lg shadow-violet-500/10",
    emerald: "border-emerald-500/60 ring-1 ring-emerald-500/30 shadow-lg shadow-emerald-500/10",
    amber: "border-amber-500/60 ring-1 ring-amber-500/30 shadow-lg shadow-amber-500/10",
    arcade: "border-yellow-500/60 ring-1 ring-yellow-500/30 shadow-lg shadow-yellow-500/10",
  };

  const borderClass = isHighlighted
    ? highlightedClasses[accentColor] || "border-white/50"
    : accentColorClasses[accentColor] || "border-white/5";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-[#0b0b0f] p-6 transition-all duration-300 shadow-md",
        borderClass,
        className
      )}
      style={
        {
          "--mouse-x": `${coords.x}px`,
          "--mouse-y": `${coords.y}px`,
        } as React.CSSProperties
      }
      {...props}
    >
      {/* Spotlight Radial Background Overlay */}
      {isHovered && (
        <div className="glow-overlay absolute inset-0 pointer-events-none transition-opacity duration-300" />
      )}

      {/* Subtle border beam highlight on hover */}
      <div
        className={cn(
          "absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none",
          "bg-[radial-gradient(150px_circle_at_var(--mouse-x)_var(--mouse-y),rgba(255,255,255,0.06),transparent)]"
        )}
      />

      {/* Card Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
