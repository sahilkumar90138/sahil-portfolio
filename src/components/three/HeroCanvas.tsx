"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SculpturalForm({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scrollProgress =
      typeof window !== "undefined"
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4)
        : 0;

    const baseX = isMobile ? 0.55 : 1.45;
    const baseY = isMobile ? 0.75 : 0;

    if (!reducedMotion && groupRef.current && knotRef.current) {
      knotRef.current.rotation.y += delta * 0.22;
      knotRef.current.rotation.x += delta * 0.11;

      // Magnetic attraction toward the mouse pointer + gentle float
      const attractX = baseX + state.pointer.x * (isMobile ? 0.35 : 0.85);
      const attractY =
        baseY +
        Math.sin(t * 1.1) * 0.12 +
        state.pointer.y * (isMobile ? 0.25 : 0.65);

      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        attractX,
        0.07
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        attractY,
        0.07
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.45,
        0.07
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.35,
        0.07
      );
    }

    const targetX = state.pointer.x * (isMobile ? 0.2 : 0.45);
    const targetY = state.pointer.y * (isMobile ? 0.15 : 0.3) - scrollProgress * 0.6;
    const targetZ = (isMobile ? 6.2 : 5.1) + scrollProgress * 1.5;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
    state.camera.lookAt(0, -scrollProgress * 0.25, 0);
  });

  return (
    <group
      ref={groupRef}
      position={[isMobile ? 0.55 : 1.45, isMobile ? 0.75 : 0, isMobile ? -0.5 : 0]}
      scale={isMobile ? 0.58 : 1}
    >
      {/* Warm Ceramic / Brushed Bronze Sculpture */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.05, 0.34, 128, 24]} />
        <meshStandardMaterial
          color="#e07a5f"
          roughness={0.25}
          metalness={0.4}
        />
      </mesh>

      {/* Minimalist floating accent sphere */}
      <mesh position={[-1.55, 1.1, -0.4]}>
        <sphereGeometry args={[0.24, 32, 32]} />
        <meshStandardMaterial
          color="#2c5e4f"
          roughness={0.3}
          metalness={0.25}
        />
      </mesh>

      <mesh position={[1.45, -1.15, 0.3]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial
          color="#17161b"
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
    </group>
  );
}

export default function HeroCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateSize = () => setIsMobile(window.innerWidth < 768);

    updateMotion();
    updateSize();

    motionQuery.addEventListener("change", updateMotion);
    window.addEventListener("resize", updateSize);
    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-65 sm:opacity-85"
      aria-hidden="true"
    >
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 5.1], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.15} color="#fff7ed" />
        <directionalLight position={[5, 6, 5]} intensity={2.1} color="#fff1e6" />
        <directionalLight position={[-4, -3, 3]} intensity={1.1} color="#cce3dc" />
        <SculpturalForm reducedMotion={reducedMotion} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
