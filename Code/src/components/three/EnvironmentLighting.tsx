"use client";

import { Stars } from "@react-three/drei";

interface EnvironmentLightingProps {
  isDark?: boolean;
}

export function EnvironmentLighting({ isDark = false }: EnvironmentLightingProps) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.85} color={isDark ? "#D8C5FF" : "#FFF9F5"} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={isDark ? 0.9 : 1.25}
        color={isDark ? "#C6A7FF" : "#FFF1D6"}
        castShadow
      />
      <pointLight
        position={[-4, 3, 4]}
        intensity={isDark ? 0.8 : 0.5}
        color={isDark ? "#FF9BC1" : "#FFB7CE"}
      />
      {isDark && <Stars radius={40} depth={20} count={800} factor={3} fade speed={0.8} />}
    </>
  );
}
