"use client";

import { useEffect, useState } from "react";

export function useDevicePerformance() {
  const [isMobile, setIsMobile] = useState(false);
  const [supportsWebGL, setSupportsWebGL] = useState(true);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setSupportsWebGL(Boolean(gl));
    } catch {
      setSupportsWebGL(false);
    }

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return {
    isMobile,
    supportsWebGL,
    dpr: (isMobile ? [1, 1.5] : [1, 2]) as [number, number],
    particleCount: isMobile ? 16 : 40,
  };
}
