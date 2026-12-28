"use client";

import React from "react";

export function SahilSignature({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <svg
        viewBox="0 0 340 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 sm:h-10 md:h-11 lg:h-12 w-auto overflow-visible"
        aria-label="Sahil Vishwas Signature"
      >
        {/* 'Sahil' in warm copper */}
        <path
          className="sign-draw-1"
          d="M36 22 C20 14, 10 24, 24 35 C38 45, 40 57, 20 62 C11 64, 8 56, 15 51 M46 44 C50 36, 62 36, 60 46 C58 53, 47 53, 46 46 M60 44 C61 50, 65 52, 70 46 L78 20 L73 51 C76 42, 86 38, 88 46 C89 51, 93 52, 97 46 L100 39 L98 51 M112 18 L106 51 C110 53, 118 49, 124 44"
          stroke="#e07a5f"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 'Vishwas' in crisp white + sweeping underline */}
        <path
          className="sign-draw-2"
          d="M140 20 L152 54 L170 18 M178 40 L176 53 M179 31 L179 33 M196 40 C189 37, 184 42, 190 46 C196 49, 194 55, 185 53 M206 20 L203 53 C206 42, 215 40, 217 53 M225 40 L229 53 L235 42 L241 53 L247 40 M265 43 C261 38, 253 40, 253 47 C253 53, 261 54, 265 48 L266 53 M284 40 C277 37, 272 42, 278 46 C284 49, 282 55, 273 53 M24 72 C115 62, 225 60, 312 67"
          stroke="#f4f4f6"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
