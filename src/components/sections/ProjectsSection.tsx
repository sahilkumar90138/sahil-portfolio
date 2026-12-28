"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  ExternalLink,
  FolderGit2,
  ImageOff,
} from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { Card3D } from "@/components/ui/Card3D";

function PerspectiveProjectCard({ project }: { project: ProjectItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card3D intensity={10} className="rounded-3xl h-full">
        <article className="glass-card rounded-3xl overflow-hidden flex flex-col h-full">
      <div className="relative h-52 w-full bg-[#1a202e] border-b border-white/10 overflow-hidden">
        {project.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.imageUrl}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center text-[#9ca3af]">
            <ImageOff className="h-7 w-7 mb-2 opacity-60" />
            <span className="text-xs font-mono-tech">No preview photo</span>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 rounded-full bg-[#f4f4f6] px-3 py-1 text-[10px] font-mono-tech uppercase tracking-widest text-[#0b0d12]">
            Featured
          </span>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display text-xl font-bold text-[#f4f4f6]">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm text-[#cbd5e1] leading-relaxed flex-1">
          {project.description}
        </p>

        {project.techStack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#1a202e] px-2.5 py-1 text-[11px] font-mono-tech text-[#f4f4f6]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f6] px-4 py-2 text-xs font-medium text-[#0b0d12] hover:bg-[#e07a5f] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#1a202e] px-4 py-2 text-xs font-medium text-[#f4f4f6] hover:border-[#e07a5f]/40 transition-colors"
              >
                <Code2 className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
        </article>
      </Card3D>
    </motion.div>
  );
}

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  return (
    <section id="projects" className="relative py-14 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#e07a5f]">
            <FolderGit2 className="h-3.5 w-3.5" />
            03 // Selected Work
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f6]">
            Project Showcase
          </h2>
        </div>

        {projects.length === 0 ? (
          <div className="mt-10">
            <Card3D intensity={7} className="rounded-3xl">
              <div className="glass-panel rounded-3xl p-10 sm:p-14 text-center">
                <FolderGit2 className="h-10 w-10 text-[#e07a5f]/70 mx-auto" />
                <h3 className="mt-4 font-display text-xl font-semibold text-[#f4f4f6]">
                  Projects on the way
                </h3>
                <p className="mt-2 text-sm text-[#9ca3af] max-w-lg mx-auto">
                  Currently wrapping up a few builds. Live demos and source code
                  links will be posted here soon.
                </p>
              </div>
            </Card3D>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <PerspectiveProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
