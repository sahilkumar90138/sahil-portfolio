"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import type { SkillItem } from "@/types/portfolio";
import { Card3D } from "@/components/ui/Card3D";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";

const SkillOrbCanvas = dynamic(
  () => import("@/components/three/SkillOrbCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[270px] sm:h-[320px] w-full rounded-3xl glass-card animate-pulse" />
    ),
  }
);

const CATEGORIES = [
  "All",
  "Frontend",
  "Backend",
  "3D & Motion",
  "Core CS",
  "Tools",
] as const;

const TOOL_KEYWORDS = [
  "git",
  "github",
  "docker",
  "vs code",
  "vscode",
  "postman",
  "figma",
  "vercel",
  "linux",
  "firebase",
  "npm",
  "vite",
  "webpack",
  "bash",
  "terminal",
];

function getDisplayCategory(skill: SkillItem): string {
  if ((skill.category as string) !== "Core CS & Tools") {
    return skill.category;
  }
  const lower = skill.name.toLowerCase();
  return TOOL_KEYWORDS.some((kw) => lower.includes(kw)) ? "Tools" : "Core CS";
}

export function SkillsSection({ skills }: { skills: SkillItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => getDisplayCategory(s) === activeCategory);

  return (
    <section id="skills" className="relative py-14 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#e07a5f]">
            <Layers className="h-3.5 w-3.5" />
            02 // Skills &amp; Technologies
          </span>
          <div className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f6]">
              Technical Stack
            </h2>
            <div className="flex flex-wrap gap-2 rounded-2xl bg-[#1a202e]/80 p-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#f4f4f6] text-[#0b0d12] shadow-sm"
                      : "text-[#9ca3af] hover:text-[#f4f4f6]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <WebGLErrorBoundary
                fallback={
                  <div className="h-[270px] sm:h-[320px] w-full rounded-3xl glass-card flex items-center justify-center text-xs font-mono-tech text-[#9ca3af]">
                    Interactive Skill Matrix
                  </div>
                }
              >
                <SkillOrbCanvas
                  activeCategory={activeCategory}
                  onSelectCategory={(cat) =>
                    setActiveCategory((prev) => (prev === cat ? "All" : cat))
                  }
                />
              </WebGLErrorBoundary>
            </div>

            <div className="lg:col-span-7">
              {filtered.length === 0 ? (
                <Card3D intensity={8} className="rounded-3xl">
                  <div className="glass-panel rounded-3xl p-8 text-center">
                    <p className="font-display text-lg font-semibold text-[#f4f4f6]">
                      {skills.length === 0
                        ? "Skills matrix is being updated"
                        : `No skills listed in "${activeCategory}" yet`}
                    </p>
                    <p className="mt-2 text-sm text-[#9ca3af] max-w-md mx-auto">
                      Only verified skills and technologies are showcased here.
                    </p>
                  </div>
                </Card3D>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filtered.map((skill) => (
                    <Card3D key={skill.id} intensity={12} className="rounded-2xl">
                      <div className="glass-card rounded-2xl p-4 h-full">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#f4f4f6]">
                            {skill.name}
                          </span>
                          <span className="text-xs font-mono-tech text-[#e07a5f]">
                            {skill.level}%
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-mono-tech uppercase tracking-wider text-[#9ca3af]">
                          {getDisplayCategory(skill)}
                        </p>
                        <div className="mt-3 h-1.5 w-full rounded-full bg-[#1a202e] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#e07a5f] to-[#38bdf8]"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </Card3D>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
