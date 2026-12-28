"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import type { AchievementItem } from "@/types/portfolio";
import { Card3D } from "@/components/ui/Card3D";

export function AchievementsSection({
  achievements,
}: {
  achievements: AchievementItem[];
}) {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#e07a5f]">
            <Award className="h-3.5 w-3.5" />
            05 // Milestones &amp; Recognition
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f6]">
            Achievements
          </h2>
        </div>

        {achievements.length === 0 ? (
          <div className="mt-10">
            <Card3D intensity={7} className="rounded-3xl">
              <div className="glass-panel rounded-3xl p-8 sm:p-10 text-center">
                <Award className="h-8 w-8 text-[#e07a5f]/75 mx-auto" />
                <p className="mt-3 font-display text-lg font-semibold text-[#f4f4f6]">
                  Milestones updating soon
                </p>
                <p className="mt-1.5 text-sm text-[#9ca3af] max-w-md mx-auto">
                  Hackathons, awards, and key milestones will be listed here.
                </p>
              </div>
            </Card3D>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="h-full"
              >
                <Card3D intensity={10} className="rounded-3xl h-full">
                  <div className="glass-card rounded-3xl p-6 flex flex-col h-full">
                <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[#e07a5f]">
                  <span>{item.issuer}</span>
                  {item.date && (
                    <span className="text-[#9ca3af]">{item.date}</span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#f4f4f6]">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2.5 text-sm text-[#cbd5e1] leading-relaxed flex-1">
                    {item.description}
                  </p>
                )}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#e07a5f] hover:underline"
                  >
                    View Verification
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
