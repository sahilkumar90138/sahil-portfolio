"use client";

import React, { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import type { ProfileData } from "@/types/portfolio";

const QUICK_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Courses", href: "#courses" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export function Footer({ profile }: { profile: ProfileData }) {
  const [linkNotice, setLinkNotice] = useState("");

  const handleMissingLink = (label: string) => {
    setLinkNotice(`${label} link is not configured yet.`);
    setTimeout(() => setLinkNotice(""), 2500);
  };

  const socialItems = [
    {
      label: "Email",
      href: profile.email
        ? `mailto:${profile.email}?subject=${encodeURIComponent(
            "Portfolio Inquiry — Sahil Vishwas"
          )}`
        : "",
      external: false,
      colorClass: "text-[#f4f4f6] hover:border-[#e07a5f]/60 hover:text-[#e07a5f]",
      icon: <Mail className="h-4 w-4 shrink-0" />,
    },
    {
      label: "WhatsApp",
      href: profile.whatsappUrl || "",
      external: true,
      colorClass: "text-[#25D366] hover:border-[#25D366]/60",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0">
          <path d="M12.04 2a9.93 9.93 0 0 0-8.45 15.16L2 22l4.98-1.56A9.93 9.93 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.66-.62-2.92-1.26-4.82-4.2-4.96-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.66-.15.27.1 1.7.8 1.99.95.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      href: profile.githubUrl || "",
      external: true,
      colorClass: "text-[#f4f4f6] hover:border-[#e07a5f]/60 hover:text-[#e07a5f]",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: profile.linkedinUrl || "",
      external: true,
      colorClass: "text-[#38bdf8] hover:border-[#38bdf8]/60",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: profile.instagramUrl || "",
      external: true,
      colorClass: "text-[#f472b6] hover:border-[#f472b6]/60",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      label: "X",
      href: profile.xUrl || "",
      external: true,
      colorClass: "text-[#f4f4f6] hover:border-white/40",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 shrink-0">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-[#0d1017] pt-16 pb-10 overflow-hidden">
      {/* Top gradient accent hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#e07a5f]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-[36rem] rounded-full bg-[#e07a5f]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e07a5f]/40 bg-[#131722] font-display text-sm font-bold text-[#f4f4f6]">
                S<span className="text-[#e07a5f]">V</span>
              </div>
              <div>
                <p className="font-display text-base font-bold tracking-[0.16em] text-[#f4f4f6]">
                  {profile.name}
                </p>
                <p className="text-xs text-[#9ca3af]">
                  {profile.identity} · {profile.field}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#9ca3af] leading-relaxed max-w-sm">
              {profile.tagline}
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#131722] px-3.5 py-1.5 text-xs font-mono-tech text-[#cbd5e1]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to collaborations &amp; internships
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#e07a5f] mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#9ca3af]">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1 hover:text-[#f4f4f6] hover:translate-x-0.5 transition-all"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Rectangular Social Links Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#e07a5f] mb-4">
              Connect
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {socialItems.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`group flex items-center justify-between rounded-lg border border-white/10 bg-[#131722]/90 px-3.5 py-2.5 text-xs font-medium transition-all hover:translate-x-0.5 ${item.colorClass}`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span className="text-[#f4f4f6]">{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleMissingLink(item.label)}
                    className={`group flex items-center justify-between rounded-lg border border-white/10 bg-[#131722]/90 px-3.5 py-2.5 text-xs font-medium transition-all cursor-pointer text-left hover:translate-x-0.5 ${item.colorClass}`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span className="text-[#9ca3af]">{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-30 group-hover:opacity-70 transition-opacity" />
                  </button>
                )
              )}
            </div>
            {linkNotice && (
              <p className="text-[11px] font-mono-tech text-rose-300 mt-2.5">
                {linkNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex items-center justify-center text-xs text-[#9ca3af] font-mono-tech">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
