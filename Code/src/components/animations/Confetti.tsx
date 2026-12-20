"use client";

import { useEffect, useState } from "react";

const COLORS = ["#FFB7CE", "#A9C9FF", "#BCEAD5", "#D8C5FF", "#FFD2B8", "#FFF1D6"];

export function Confetti({ active, onDone }: { active: boolean; onDone?: () => void }) {
  const [pieces, setPieces] = useState<
    Array<{ id: number; left: number; delay: number; color: string }>
  >([]);

  useEffect(() => {
    if (!active) return;
    const generated = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.4,
      color: COLORS[i % COLORS.length],
    }));
    setPieces(generated);
    const timer = setTimeout(() => {
      setPieces([]);
      onDone?.();
    }, 2200);
    return () => clearTimeout(timer);
  }, [active, onDone]);

  if (!active || pieces.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 h-3 w-2 rounded-sm animate-confetti"
          style={{
            left: `${p.left}%`,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
