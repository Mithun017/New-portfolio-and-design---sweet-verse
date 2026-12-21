import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { EnvironmentLighting } from "./EnvironmentLighting";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function InteractiveScoop({ color }: { color: string }) {
  const scoopRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (scoopRef.current) {
      scoopRef.current.rotation.y = t * 0.45;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.35}>
      <group ref={scoopRef}>
        {/* Waffle Bowl */}
        <mesh position={[0, -0.55, 0]} castShadow>
          <cylinderGeometry args={[0.72, 0.42, 0.55, 24]} />
          <meshStandardMaterial color="#D89B68" roughness={0.72} />
        </mesh>
        {/* Main Flavor Scoop */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <sphereGeometry args={[0.68, 32, 32]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
        {/* Whipped Cream Swirl */}
        <mesh position={[0, 0.82, 0]}>
          <coneGeometry args={[0.25, 0.35, 20]} />
          <meshStandardMaterial color="#FFF9F5" roughness={0.5} />
        </mesh>
        {/* Cherry */}
        <mesh position={[0, 1.05, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#E11D48" roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

export function SkillsScene({
  flavorHex,
  isDark = false,
}: {
  flavorHex: string;
  isDark?: boolean;
}) {
  const { supportsWebGL, dpr } = useDevicePerformance();
  const reducedMotion = useReducedMotion();

  if (!supportsWebGL) return null;

  return (
    <div className="h-52 w-full cursor-grab active:cursor-grabbing sm:h-60">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.4, 3.3], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <EnvironmentLighting isDark={isDark} />
          <InteractiveScoop color={flavorHex} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={1.5} />
          <Sparkles count={18} scale={3} size={2.2} speed={0.4} color={flavorHex} />
        </Suspense>
      </Canvas>
    </div>
  );
}
