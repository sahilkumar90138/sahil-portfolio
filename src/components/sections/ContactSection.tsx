"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, Send, Sparkles } from "lucide-react";
import type { ProfileData } from "@/types/portfolio";

export function ContactSection({
  profile,
  onOpenAI,
}: {
  profile: ProfileData;
  onOpenAI: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasAnyLink =
    Boolean(profile.email) ||
    Boolean(profile.whatsappUrl) ||
    Boolean(profile.githubUrl) ||
    Boolean(profile.linkedinUrl) ||
    Boolean(profile.instagramUrl) ||
    Boolean(profile.xUrl);

  return (
    <section id="contact" className="relative py-14 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          className="glass-panel rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#e07a5f]">
            <Send className="h-3.5 w-3.5" />
            06 // Connect
          </span>

          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f6]">
            Get in touch.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#9ca3af] max-w-xl mx-auto">
            Always open to interesting software projects, internships, and
            developer collaborations.
          </p>

          {hasAnyLink ? (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {profile.email && (
                <div className="inline-flex items-center rounded-full bg-[#f4f4f6] text-[#0b0d12] overflow-hidden">
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      "Portfolio Inquiry — Sahil Vishwas"
                    )}`}
                    className="inline-flex items-center gap-2.5 pl-5 pr-3 py-3 text-sm font-medium hover:bg-[#e07a5f] hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span className="truncate max-w-[200px] sm:max-w-none">
                      {profile.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email"
                    title="Copy email"
                    className="pr-4 pl-2 py-3 border-l border-black/10 hover:bg-black/10 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 opacity-70 shrink-0" />
                    )}
                  </button>
                </div>
              )}

              {profile.whatsappUrl && (
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#1a202e] px-5 py-3 text-sm font-medium text-[#f4f4f6] hover:border-[#25D366]/60 hover:text-[#25D366] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-[#25D366]"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2a9.93 9.93 0 0 0-8.45 15.16L2 22l4.98-1.56A9.93 9.93 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.66-.62-2.92-1.26-4.82-4.2-4.96-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.66-.15.27.1 1.7.8 1.99.95.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
                  </svg>
                  WhatsApp
                </a>
              )}

              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#1a202e] px-5 py-3 text-sm font-medium text-[#f4f4f6] hover:border-[#e07a5f]/50 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-[#f4f4f6]"
                    aria-hidden="true"
                  >
                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                  </svg>
                  GitHub
                </a>
              )}

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#1a202e] px-5 py-3 text-sm font-medium text-[#f4f4f6] hover:border-[#0A66C2]/60 hover:text-[#38bdf8] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-[#38bdf8]"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  LinkedIn
                </a>
              )}

              {profile.instagramUrl && (
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#1a202e] px-5 py-3 text-sm font-medium text-[#f4f4f6] hover:border-[#E1306C]/60 hover:text-[#f472b6] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[#f472b6]"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  Instagram
                </a>
              )}

              {profile.xUrl && (
                <a
                  href={profile.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#1a202e] px-5 py-3 text-sm font-medium text-[#f4f4f6] hover:border-white/30 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5 text-[#f4f4f6]"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  X / Twitter
                </a>
              )}
            </div>
          ) : (
            <p className="mt-8 text-xs font-mono-tech uppercase tracking-widest text-[#9ca3af]">
              Contact links will be added here soon.
            </p>
          )}

          <div className="mt-8 pt-6 border-t border-white/10">
            <button
              type="button"
              onClick={onOpenAI}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#e07a5f] hover:underline cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Or ask SAHIL AI about my work &amp; courses
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
