"use client";

import React, { useState } from "react";

export function Card3D({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={
        hovered
          ? {
              transform:
                "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(-4px) scale(1.015)",
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={`relative transition-all duration-300 ease-out will-change-transform ${
        hovered ? "" : "card-3d-idle"
      } ${className}`}
    >
      {children}
    </div>
  );
}
