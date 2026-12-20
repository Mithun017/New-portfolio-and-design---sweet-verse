"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface IceCreamConeProps {
  position?: [number, number, number];
  scale?: number;
  flavorColor?: string;
  onCherryClick?: () => void;
}

export function IceCreamCone({
  position = [0, 0, 0],
  scale = 1,
  flavorColor = "#FFB7CE",
  onCherryClick,
}: IceCreamConeProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 1.5) * 0.08;
      groupRef.current.rotation.y = Math.sin(t * 0.6) * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Waffle Cone */}
      <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.55, 1.45, 24]} />
        <meshStandardMaterial color="#D89B68" roughness={0.75} />
      </mesh>

      {/* Scoop 1: Vanilla */}
      <mesh position={[-0.22, 0.12, 0.1]} castShadow>
        <sphereGeometry args={[0.42, 28, 28]} />
        <meshStandardMaterial color="#FFF1D6" roughness={0.55} />
      </mesh>

      {/* Scoop 2: Strawberry / Dynamic Flavor */}
      <mesh position={[0.24, 0.15, -0.05]} castShadow>
        <sphereGeometry args={[0.44, 28, 28]} />
        <meshStandardMaterial color={flavorColor} roughness={0.5} />
      </mesh>

      {/* Scoop 3: Blueberry */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <sphereGeometry args={[0.42, 28, 28]} />
        <meshStandardMaterial color="#A9C9FF" roughness={0.5} />
      </mesh>

      {/* Cherry on Top (Easter Egg 02) */}
      <mesh
        position={[0, 1.04, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onCherryClick?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.14, 20, 20]} />
        <meshStandardMaterial color="#E11D48" roughness={0.2} metalness={0.1} />
      </mesh>
    </group>
  );
}
