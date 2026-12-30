"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CATEGORY_NODES: {
  label: string;
  color: string;
  position: [number, number, number];
}[] = [
  { label: "Frontend", color: "#b8502e", position: [-1.4, 0.7, 0.3] },
  { label: "Backend", color: "#2c5e4f", position: [1.4, 0.6, -0.2] },
  { label: "3D & Motion", color: "#c98a4b", position: [-1.1, -0.8, 0.4] },
  { label: "Core CS", color: "#3d3a4b", position: [1.2, -0.75, 0.2] },
  { label: "Tools", color: "#6b5b95", position: [0.0, 1.35, -0.2] },
];

function SkillNode({
  label,
  color,
  position,
  active,
  onSelect,
}: {
  label: string;
  color: string;
  position: [number, number, number];
  active: boolean;
  onSelect: (label: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.35;
    meshRef.current.rotation.y += delta * 0.45;
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 1.3 + position[0]) * 0.1;
    const targetScale = active ? 1.28 : hovered ? 1.15 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(label);
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <dodecahedronGeometry args={[0.46, 0]} />
      <meshStandardMaterial
        color={color}
        roughness={0.28}
        metalness={0.25}
        wireframe={!active && !hovered}
      />
    </mesh>
  );
}

export default function SkillOrbCanvas({
  activeCategory,
  onSelectCategory,
}: {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
}) {
  return (
    <div className="h-[270px] sm:h-[320px] w-full rounded-3xl glass-card overflow-hidden relative">
      <div className="absolute top-3.5 left-4 z-10 pointer-events-none">
        <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#5c5966]">
          Interactive 3D Matrix · Click a node
        </span>
      </div>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.6], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#fff7ed" />
        <directionalLight position={[-3, -3, 2]} intensity={0.9} color="#d1e7dd" />
        {CATEGORY_NODES.map((node) => (
          <SkillNode
            key={node.label}
            {...node}
            active={activeCategory === node.label}
            onSelect={onSelectCategory}
          />
        ))}
      </Canvas>
    </div>
  );
}
