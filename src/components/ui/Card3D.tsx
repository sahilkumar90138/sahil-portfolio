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
              transform: "translateY(-4px)",
            }
          : undefined
      }
      className={`relative transition-all duration-300 ease-out ${
        hovered ? "" : "card-3d-idle"
      } ${className}`}
    >
      {children}
    </div>
  );
}
