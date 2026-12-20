"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type MochiAccessory =
  | "none"
  | "icecream"
  | "glasses"
  | "helmet"
  | "heart"
  | "envelope"
  | "celebrationHat";

interface MochiBearProps {
  position?: [number, number, number];
  scale?: number;
  waving?: boolean;
  sleeping?: boolean;
  accessory?: MochiAccessory;
  mouseX?: number;
  mouseY?: number;
  onMochiClick?: () => void;
}

export function MochiBear({
  position = [0, 0, 0],
  scale = 1,
  waving = true,
  sleeping = false,
  accessory = "icecream",
  mouseX = 0,
  mouseY = 0,
  onMochiClick,
}: MochiBearProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const [jumpTime, setJumpTime] = useState<number | null>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      // Natural idle breathing
      const breathe = Math.sin(t * 2.2) * 0.025;
      let jumpOffset = 0;

      if (jumpTime !== null) {
        const elapsed = t - jumpTime;
        if (elapsed < 0.6) {
          jumpOffset = Math.sin((elapsed / 0.6) * Math.PI) * 0.45;
        } else {
          setJumpTime(null);
        }
      }

      rootRef.current.position.y = position[1] + breathe + jumpOffset;
      rootRef.current.rotation.z = sleeping ? 0.12 : Math.sin(t * 1.1) * 0.02;
    }

    // Head follows cursor gently
    if (headRef.current) {
      const targetY = sleeping ? 0 : mouseX * 0.28;
      const targetX = sleeping ? 0.25 : -mouseY * 0.16;
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        targetY,
        0.08
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetX,
        0.08
      );
    }

    // Waving right arm
    if (rightArmRef.current) {
      if (waving && !sleeping) {
        rightArmRef.current.rotation.z = 2.2 + Math.sin(t * 5) * 0.28;
      } else {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.z,
          0.35,
          0.1
        );
      }
    }

    // Slow natural blinking
    const blinkCycle = t % 4.2;
    const eyeScaleY = sleeping ? 0.12 : blinkCycle > 4.0 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        eyeScaleY,
        0.35
      );
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(
        rightEyeRef.current.scale.y,
        eyeScaleY,
        0.35
      );
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setJumpTime(performance.now() / 1000);
    onMochiClick?.();
  };

  return (
    <group
      ref={rootRef}
      position={position}
      scale={scale}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Cream Oversized Hoodie Torso */}
      <mesh position={[0, -0.35, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.56, 32, 32]} />
        <meshStandardMaterial color="#FFF1D6" roughness={0.85} />
      </mesh>

      {/* Tiny Lavender Backpack */}
      <mesh position={[0, -0.32, -0.45]} castShadow>
        <boxGeometry args={[0.52, 0.56, 0.28]} />
        <meshStandardMaterial color="#D8C5FF" roughness={0.75} />
      </mesh>

      {/* Pastel Pink Bow */}
      <group position={[0, 0.08, 0.48]}>
        <mesh position={[-0.14, 0, 0]} rotation={[0, 0, 0.3]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#FFB7CE" roughness={0.6} />
        </mesh>
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, -0.3]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#FFB7CE" roughness={0.6} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#FF9BC1" roughness={0.5} />
        </mesh>
      </group>

      {/* Left Arm */}
      <group position={[-0.55, -0.22, 0.1]} rotation={[0, 0, -0.45]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.16, 0.32, 12, 16]} />
          <meshStandardMaterial color="#B98460" roughness={0.82} />
        </mesh>
        {accessory === "icecream" && (
          <group position={[0, -0.3, 0.18]} rotation={[0.3, 0, 0]}>
            <mesh position={[0, -0.14, 0]}>
              <coneGeometry args={[0.12, 0.32, 16]} />
              <meshStandardMaterial color="#D89B68" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.06, 0]}>
              <sphereGeometry args={[0.15, 20, 20]} />
              <meshStandardMaterial color="#FFB7CE" roughness={0.5} />
            </mesh>
          </group>
        )}
        {accessory === "heart" && (
          <mesh position={[0, -0.28, 0.18]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#FF9BC1" roughness={0.4} />
          </mesh>
        )}
        {accessory === "envelope" && (
          <mesh position={[0, -0.26, 0.2]} rotation={[0.2, 0.2, 0]}>
            <boxGeometry args={[0.32, 0.22, 0.05]} />
            <meshStandardMaterial color="#FFF9F5" roughness={0.6} />
          </mesh>
        )}
      </group>

      {/* Right Arm (Waving) */}
      <group ref={rightArmRef} position={[0.55, -0.2, 0.1]} rotation={[0, 0, 2.2]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <capsuleGeometry args={[0.16, 0.32, 12, 16]} />
          <meshStandardMaterial color="#B98460" roughness={0.82} />
        </mesh>
      </group>

      {/* Legs / Paws */}
      <mesh position={[-0.28, -0.82, 0.24]} rotation={[1.2, 0, 0]} castShadow>
        <capsuleGeometry args={[0.18, 0.24, 12, 16]} />
        <meshStandardMaterial color="#B98460" roughness={0.82} />
      </mesh>
      <mesh position={[0.28, -0.82, 0.24]} rotation={[1.2, 0, 0]} castShadow>
        <capsuleGeometry args={[0.18, 0.24, 12, 16]} />
        <meshStandardMaterial color="#B98460" roughness={0.82} />
      </mesh>

      {/* Oversized Round Head */}
      <group ref={headRef} position={[0, 0.56, 0]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.64, 32, 32]} />
          <meshStandardMaterial color="#B98460" roughness={0.8} />
        </mesh>

        {/* Ears */}
        <group position={[-0.48, 0.48, -0.05]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshStandardMaterial color="#B98460" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#FFD6E5" roughness={0.8} />
          </mesh>
        </group>
        <group position={[0.48, 0.48, -0.05]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshStandardMaterial color="#B98460" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#FFD6E5" roughness={0.8} />
          </mesh>
        </group>

        {/* Light Cream Muzzle */}
        <mesh position={[0, -0.1, 0.54]} scale={[1.15, 0.9, 0.7]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial color="#FFF1D6" roughness={0.85} />
        </mesh>

        {/* Chocolate Nose */}
        <mesh position={[0, -0.04, 0.7]} scale={[1.2, 0.85, 0.8]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial color="#694437" roughness={0.3} />
        </mesh>

        {/* Glossy Black Eyes */}
        <mesh ref={leftEyeRef} position={[-0.22, 0.08, 0.56]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial color="#1E141A" roughness={0.1} metalness={0.2} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.22, 0.08, 0.56]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial color="#1E141A" roughness={0.1} metalness={0.2} />
        </mesh>

        {/* Soft Pink Blush */}
        <mesh position={[-0.36, -0.06, 0.5]} scale={[1.2, 0.7, 0.3]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#FFB7CE" roughness={0.9} />
        </mesh>
        <mesh position={[0.36, -0.06, 0.5]} scale={[1.2, 0.7, 0.3]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#FFB7CE" roughness={0.9} />
        </mesh>

        {/* Optional Accessories */}
        {accessory === "glasses" && (
          <group position={[0, 0.08, 0.62]}>
            <mesh position={[-0.22, 0, 0]}>
              <torusGeometry args={[0.12, 0.018, 12, 24]} />
              <meshStandardMaterial color="#694437" metalness={0.4} roughness={0.3} />
            </mesh>
            <mesh position={[0.22, 0, 0]}>
              <torusGeometry args={[0.12, 0.018, 12, 24]} />
              <meshStandardMaterial color="#694437" metalness={0.4} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.18, 0.02, 0.02]} />
              <meshStandardMaterial color="#694437" />
            </mesh>
          </group>
        )}

        {accessory === "helmet" && (
          <mesh position={[0, 0.38, 0]} scale={[1.08, 0.7, 1.08]}>
            <sphereGeometry args={[0.62, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#A9C9FF" roughness={0.3} />
          </mesh>
        )}

        {accessory === "celebrationHat" && (
          <mesh position={[0, 0.78, 0]}>
            <coneGeometry args={[0.24, 0.5, 20]} />
            <meshStandardMaterial color="#D8C5FF" roughness={0.5} />
          </mesh>
        )}
      </group>
    </group>
  );
}
