"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SkillsConstellation } from "@/components/SkillsConstellation";
import { ResearchSection } from "@/components/ResearchSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { PlaygroundGames } from "@/components/PlaygroundGames";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  // Shared hover state to coordinate connections between project cards and skills
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#030303]">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Flagship & Bento Projects */}
      <ProjectShowcase
        hoveredProjectId={hoveredProjectId}
        setHoveredProjectId={setHoveredProjectId}
      />

      {/* Skills Constellation (Depth Map) */}
      <SkillsConstellation
        hoveredProjectId={hoveredProjectId}
        setHoveredProjectId={setHoveredProjectId}
      />

      {/* Research Papers index */}
      <ResearchSection />

      {/* Professional Timeline */}
      <ExperienceTimeline />

      {/* Interactive Arcade Playgrounds */}
      <PlaygroundGames />

      {/* Cinematic Footer & Call-to-action */}
      <ContactSection />
    </div>
  );
}
