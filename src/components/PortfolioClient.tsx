"use client";

import React, { useState } from "react";
import type { PortfolioData } from "@/types/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SahilAI } from "@/components/SahilAI";

export function PortfolioClient({ data }: { data: PortfolioData }) {
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar onOpenAI={() => setAiOpen(true)} />

      <main className="flex-1">
        <HeroSection profile={data.profile} onOpenAI={() => setAiOpen(true)} />
        <AboutSection data={data} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <CoursesSection profile={data.profile} courses={data.courses} />
        <AchievementsSection achievements={data.achievements} />
        <ContactSection
          profile={data.profile}
          onOpenAI={() => setAiOpen(true)}
        />
      </main>

      <Footer profile={data.profile} />
      <SahilAI open={aiOpen} onToggle={setAiOpen} />
    </div>
  );
}
