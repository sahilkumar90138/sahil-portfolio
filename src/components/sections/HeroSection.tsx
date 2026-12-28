"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { ProfileData } from "@/types/portfolio";
import { SahilSignature } from "@/components/ui/SahilSignature";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(184,80,46,0.12),transparent_45%)]"
    />
  ),
});

export function HeroSection({
  profile,
  onOpenAI,
}: {
  profile: ProfileData;
  onOpenAI: () => void;
}) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[82vh] sm:min-h-screen flex items-center pt-24 pb-10 sm:pt-28 sm:pb-16 overflow-hidden"
    >
      <WebGLErrorBoundary>
        <HeroCanvas />
      </WebGLErrorBoundary>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl sm:rounded-full border border-white/10 bg-[#131722]/85 backdrop-blur-md px-3.5 py-2 text-[11px] sm:text-xs font-mono-tech uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#cbd5e1] mb-5 sm:mb-6 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#38bdf8] shrink-0" />
            <span>{profile.identity}</span>
            <span className="text-white/25 hidden sm:inline">·</span>
            <span className="text-[#e07a5f] font-medium">{profile.field}</span>
          </div>

          <h1 className="font-display text-[clamp(2.65rem,6.5vw,5.5rem)] font-bold tracking-tight leading-[0.94] text-[#f4f4f6]">
            <span className="block font-hero-name font-extrabold tracking-tight drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
              {(profile.name.split(" ")[0] || "SAHIL")
                .split("")
                .map((char, idx) => (
                  <span
                    key={`fn-${idx}`}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    className="hero-letter inline-block cursor-default transition-transform duration-200 hover:-translate-y-1.5 hover:text-[#e07a5f]"
                  >
                    {char}
                  </span>
                ))}
            </span>
            <span className="mt-1 inline-flex flex-wrap items-end gap-4 sm:gap-6">
              <span className="font-editorial italic font-bold tracking-normal pr-3 inline-block">
                {(profile.name.split(" ").slice(1).join(" ") || "VISHWAS")
                  .split("")
                  .map((char, idx) => (
                    <span
                      key={`ln-${idx}`}
                      style={{ animationDelay: `${280 + idx * 55}ms` }}
                      className="hero-letter-gradient inline-block px-[0.04em] cursor-default transition-transform duration-200 hover:-translate-y-1.5"
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
              </span>
              <span className="inline-flex flex-col items-start pb-1">
                <SahilSignature />
              </span>
            </span>
          </h1>

          <p className="hero-stagger mt-6 text-base sm:text-xl text-[#cbd5e1] leading-relaxed max-w-xl">
            {profile.tagline}
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#f4f4f6] px-7 py-3.5 text-sm font-medium text-[#0b0d12] hover:bg-[#e07a5f] transition-colors shadow-lg shadow-black/10"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenAI}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#1a202e]/85 backdrop-blur-md px-6 py-3.5 text-sm font-medium text-[#f4f4f6] hover:border-[#e07a5f]/45 hover:text-[#e07a5f] transition-all cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#e07a5f]" />
              Ask SAHIL AI
            </button>

            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-[#9ca3af] hover:text-[#f4f4f6] transition-colors"
            >
              Courses &amp; Journey →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
