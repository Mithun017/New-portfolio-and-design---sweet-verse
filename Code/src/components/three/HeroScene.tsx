"use client";

import { Suspense, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { MochiBear } from "./MochiBear";
import { IceCreamCone } from "./IceCreamCone";
import { EnvironmentLighting } from "./EnvironmentLighting";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const FLAVOR_CYCLE = ["#FFB7CE", "#BCEAD5", "#D8C5FF", "#FFD2B8"];

function CameraParallax({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouseX * 0.45,
      0.05
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.4 + mouseY * 0.25,
      0.05
    );
    state.camera.lookAt(0, 0.1, 0);
  });
  return null;
}

interface HeroSceneProps {
  isDark?: boolean;
  onMochiFiveClicks?: () => void;
}

export function HeroScene({ isDark = false, onMochiFiveClicks }: HeroSceneProps) {
  const reducedMotion = useReducedMotion();
  const { isMobile, supportsWebGL, dpr, particleCount } = useDevicePerformance();
  const mouse = useMousePosition(reducedMotion || isMobile);
  const [clickCount, setClickCount] = useState(0);
  const [flavorIndex, setFlavorIndex] = useState(0);

  const handleMochiClick = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 5) {
      setClickCount(0);
      onMochiFiveClicks?.();
    }
  };

  if (!supportsWebGL) {
    return (
      <div className="flex h-full min-h-[360px] w-full items-center justify-center rounded-3xl bg-gradient-to-br from-[#FFF1D6] via-[#FFD6E5] to-[#D8C5FF] p-8 text-center shadow-pastel">
        <div>
          <p className="font-fredoka text-3xl font-bold text-[#694437]">Mochi &amp; SweetVerse</p>
          <p className="mt-2 font-dm text-sm text-[#705F69]">
            Interactive 3D fallback active for this device.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[400px] w-full cursor-grab active:cursor-grabbing sm:h-[480px] md:h-[560px]">
      <Canvas
        shadows
        dpr={dpr}
        camera={{ position: [0, 0.25, 6.8], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <EnvironmentLighting isDark={isDark} />
          {!reducedMotion && !isMobile && (
            <CameraParallax mouseX={mouse.normalizedX} mouseY={mouse.normalizedY} />
          )}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.65}
          />

          {/* Soft Strawberry Ice Cream Cushion Base (unclipped, Mochi sits cleanly on top) */}
          <mesh position={[0, -1.28, 0]} scale={[1.15, 0.65, 1.15]} receiveShadow>
            <sphereGeometry args={[1.05, 32, 32]} />
            <meshStandardMaterial color="#FFB7CE" roughness={0.55} />
          </mesh>

          {/* Mochi Bear sitting clearly on top of the scoop */}
          <MochiBear
            position={[0, 0.12, 0.1]}
            scale={0.88}
            waving={!reducedMotion}
            accessory="icecream"
            mouseX={mouse.normalizedX}
            mouseY={mouse.normalizedY}
            onMochiClick={handleMochiClick}
          />

          {/* Floating Ice Cream Cone */}
          <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.2} floatIntensity={0.4}>
            <IceCreamCone
              position={[1.38, 0.2, -0.2]}
              scale={0.58}
              flavorColor={FLAVOR_CYCLE[flavorIndex]}
              onCherryClick={() => setFlavorIndex((prev) => (prev + 1) % FLAVOR_CYCLE.length)}
            />
          </Float>

          {/* Miniature Pastel Laptop (kept well inside the canvas with glowing screen) */}
          <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.3}>
            <group position={[-1.35, -0.2, 0.3]} rotation={[0.25, 0.5, -0.08]} scale={0.85}>
              <mesh>
                <boxGeometry args={[0.7, 0.05, 0.48]} />
                <meshStandardMaterial color="#D8C5FF" roughness={0.4} />
              </mesh>
              <mesh position={[0, 0.24, -0.22]} rotation={[-0.25, 0, 0]}>
                <boxGeometry args={[0.7, 0.46, 0.04]} />
                <meshStandardMaterial color="#A9C9FF" emissive="#A9C9FF" emissiveIntensity={0.2} roughness={0.3} />
              </mesh>
            </group>
          </Float>

          {/* Ambient Pastel Sparkles */}
          <Sparkles
            count={particleCount}
            scale={6}
            size={3}
            speed={reducedMotion ? 0 : 0.4}
            color={isDark ? "#FF9BC1" : "#D89B68"}
          />
        </Suspense>
      </Canvas>
      <p className="pointer-events-none mt-1 text-center font-mono text-[11px] text-[#705F69]/80 dark:text-[#D3C4DA]/70">
        Drag to rotate 3D • Click Mochi or Cherry
      </p>
    </div>
  );
}
