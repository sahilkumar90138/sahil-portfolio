"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, GraduationCap, MapPin, User } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { Card3D } from "@/components/ui/Card3D";

export function AboutSection({ data }: { data: PortfolioData }) {
  const { profile, projects, courses, skills } = data;

  return (
    <section id="about" className="relative py-14 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#e07a5f]">
              <User className="h-3.5 w-3.5" />
              01 // About
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f6]">
              Code, design &amp; problem solving.
            </h2>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <Card3D intensity={14} className="rounded-2xl">
                <div className="glass-card rounded-2xl p-4 h-full">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#e07a5f]">
                    {projects.length}
                  </p>
                  <p className="mt-1 text-xs font-mono-tech text-[#9ca3af]">
                    Projects
                  </p>
                </div>
              </Card3D>
              <Card3D intensity={14} className="rounded-2xl">
                <div className="glass-card rounded-2xl p-4 h-full">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#38bdf8]">
                    {courses.length}
                  </p>
                  <p className="mt-1 text-xs font-mono-tech text-[#9ca3af]">
                    Courses
                  </p>
                </div>
              </Card3D>
              <Card3D intensity={14} className="rounded-2xl">
                <div className="glass-card rounded-2xl p-4 h-full">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#f4f4f6]">
                    {new Set(skills.map((s) => s.name.trim().toLowerCase())).size}
                  </p>
                  <p className="mt-1 text-xs font-mono-tech text-[#9ca3af]">
                    Skills
                  </p>
                </div>
              </Card3D>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card3D intensity={7} className="rounded-3xl">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <p className="text-base sm:text-lg text-[#e2e8f0] leading-relaxed">
              {profile.about}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#e07a5f]/10 p-2.5 text-[#e07a5f]">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-mono-tech uppercase tracking-wider text-[#9ca3af]">
                    Discipline
                  </p>
                  <p className="text-sm font-medium text-[#f4f4f6] mt-0.5">
                    {profile.field}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#38bdf8]/10 p-2.5 text-[#38bdf8]">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-mono-tech uppercase tracking-wider text-[#9ca3af]">
                    Education
                  </p>
                  <p className="text-sm font-medium text-[#f4f4f6] mt-0.5">
                    {profile.institution
                      ? `${profile.degree} · ${profile.institution}`
                      : profile.degree}
                  </p>
                </div>
              </div>

              {profile.location && (
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-black/5 p-2.5 text-[#f4f4f6]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono-tech uppercase tracking-wider text-[#9ca3af]">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[#f4f4f6] mt-0.5">
                      {profile.location}
                    </p>
                  </div>
                </div>
              )}
              </div>
            </div>
            </Card3D>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
