"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Courses", href: "#courses" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenAI }: { onOpenAI?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${
            scrolled
              ? "glass-panel"
              : "bg-[#131722]/65 backdrop-blur-md border border-white/10"
          }`}
        >
          <Link
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#e07a5f] ring-4 ring-[#e07a5f]/20" />
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.14em] text-[#f4f4f6] group-hover:text-[#e07a5f] transition-colors">
              SAHIL VISHWAS
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1 rounded-full bg-white/5 px-2 py-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#9ca3af] hover:text-white hover:bg-white/10 transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            {onOpenAI && (
              <button
                type="button"
                onClick={onOpenAI}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e07a5f] px-4 py-2 text-xs font-medium text-white hover:bg-[#e88c74] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                SAHIL AI
              </button>
            )}
            <Link
              href="/sahil-console-26"
              title="Console Login"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#f4f4f6] hover:border-[#e07a5f]/50 hover:text-[#e07a5f] transition-all"
            >
              <Lock className="h-3.5 w-3.5" />
              Admin
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden rounded-full border border-white/15 bg-white/5 p-2 text-[#f4f4f6]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>

        {mobileOpen && (
          <div className="mt-2 rounded-3xl bg-[#0f131c]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-4 md:hidden flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#f4f4f6] bg-white/[0.03] hover:bg-[#1a202e] hover:text-[#e07a5f] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2.5 pt-3 mt-1.5 border-t border-white/10">
              {onOpenAI && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAI();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#e07a5f] px-3 py-2.5 text-xs font-semibold text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  SAHIL AI
                </button>
              )}
              <Link
                href="/sahil-console-26"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-[#1a202e] px-3 py-2.5 text-xs font-semibold text-[#f4f4f6]"
              >
                <Lock className="h-3.5 w-3.5" />
                Admin
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
