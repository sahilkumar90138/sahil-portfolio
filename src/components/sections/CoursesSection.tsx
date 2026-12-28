"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, ExternalLink, GraduationCap } from "lucide-react";
import type { CourseItem, ProfileData } from "@/types/portfolio";
import { Card3D } from "@/components/ui/Card3D";

const STATUS_STYLES: Record<CourseItem["status"], string> = {
  Completed: "bg-[#38bdf8]/12 text-[#38bdf8] border-[#38bdf8]/25",
  "In Progress": "bg-[#e07a5f]/12 text-[#e07a5f] border-[#e07a5f]/25",
  Planned: "bg-black/5 text-[#9ca3af] border-white/10",
};

export function CoursesSection({
  profile,
  courses,
}: {
  profile: ProfileData;
  courses: CourseItem[];
}) {
  return (
    <section id="courses" className="relative py-14 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#e07a5f]">
            <GraduationCap className="h-3.5 w-3.5" />
            04 // Education &amp; Learning Journey
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f6]">
            Academic Path &amp; Courses
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <Card3D intensity={7} className="rounded-3xl">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border-l-4 border-l-[#e07a5f]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-[#e07a5f]">
                    Primary Discipline
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#f4f4f6]">
                    {profile.degree || profile.field}
                  </h3>
                  {profile.institution && (
                    <p className="mt-1 text-sm text-[#cbd5e1]">
                      {profile.institution}
                    </p>
                  )}
                </div>
                <span className="self-start rounded-full bg-[#1a202e] px-4 py-1.5 text-xs font-medium text-[#f4f4f6]">
                  {profile.identity}
                </span>
              </div>
            </div>
          </Card3D>
        </motion.div>

        {courses.length === 0 ? (
          <div className="mt-6">
            <Card3D intensity={7} className="rounded-3xl">
              <div className="glass-card rounded-3xl p-8 sm:p-10 text-center">
                <BookOpen className="h-8 w-8 text-[#38bdf8]/80 mx-auto" />
                <h3 className="mt-3 font-display text-lg font-semibold text-[#f4f4f6]">
                  Coursework log updating soon
                </h3>
                <p className="mt-1.5 text-sm text-[#9ca3af] max-w-md mx-auto">
                  Courses, certifications, and technical tracks I&apos;m taking will
                  appear here.
                </p>
              </div>
            </Card3D>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="h-full"
              >
                <Card3D intensity={10} className="rounded-3xl h-full">
                  <div className="glass-card rounded-3xl p-6 flex flex-col h-full">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono-tech uppercase tracking-wider text-[#9ca3af]">
                      {course.provider}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#f4f4f6]">
                      {course.title}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium ${
                      STATUS_STYLES[course.status]
                    }`}
                  >
                    {course.status}
                  </span>
                </div>

                {course.description && (
                  <p className="mt-3 text-sm text-[#cbd5e1] leading-relaxed">
                    {course.description}
                  </p>
                )}

                {course.skills.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {course.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#1a202e] px-2.5 py-1 text-[11px] font-mono-tech text-[#f4f4f6]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-mono-tech text-[#9ca3af]">
                  <span>{course.completionDate || "Ongoing"}</span>
                  {course.certificateUrl && (
                    <a
                      href={course.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#e07a5f] hover:underline font-medium"
                    >
                      Certificate / Link
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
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
