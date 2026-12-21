import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { MochiBear } from "./MochiBear";
import { IceCreamCone } from "./IceCreamCone";
import { EnvironmentLighting } from "./EnvironmentLighting";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMousePosition } from "@/hooks/useMousePosition";

function FloatingBackgroundGroup({
  isDark,
  mouseX,
  mouseY,
}: {
  isDark: boolean;
  mouseX: number;
  mouseY: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scrollRatio =
      typeof window !== "undefined"
        ? window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)
        : 0;

    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        (scrollRatio - 0.5) * -1.4,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseX * 0.12 + Math.sin(t * 0.25) * 0.08,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Background Mochi Teddy Bear gently floating on the left */}
      <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.45}>
        <MochiBear
          position={[-3.4, -0.5, -2.2]}
          scale={0.72}
          waving={true}
          accessory="heart"
          mouseX={mouseX}
          mouseY={mouseY}
        />
      </Float>

      {/* Floating Pastel Ice Cream Cones & Scoops */}
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
        <IceCreamCone
          position={[4.2, 1.3, -3.0]}
          scale={0.48}
          flavorColor={isDark ? "#FF9BC1" : "#A9C9FF"}
        />
      </Float>

      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh position={[-2.8, 1.5, -2.8]}>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#D8C5FF" roughness={0.55} />
        </mesh>
      </Float>

      <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[2.2, -1.4, -2.0]}>
          <sphereGeometry args={[0.34, 24, 24]} />
          <meshStandardMaterial color="#BCEAD5" roughness={0.55} />
        </mesh>
      </Float>
    </group>
  );
}

export function BackgroundScene({ isDark = false }: { isDark?: boolean }) {
  const { isMobile, supportsWebGL, dpr, particleCount } = useDevicePerformance();
  const reducedMotion = useReducedMotion();
  const mouse = useMousePosition(reducedMotion || isMobile);

  if (!supportsWebGL || reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-55 dark:opacity-65"
      aria-hidden="true"
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <EnvironmentLighting isDark={isDark} />
          <FloatingBackgroundGroup
            isDark={isDark}
            mouseX={mouse.normalizedX}
            mouseY={mouse.normalizedY}
          />
          <Sparkles
            count={isMobile ? 14 : particleCount}
            scale={10}
            size={2.6}
            speed={0.35}
            color={isDark ? "#C6A7FF" : "#FFB7CE"}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
