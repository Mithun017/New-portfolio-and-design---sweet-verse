"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Trophy } from "lucide-react";
import { ACHIEVEMENTS, type Achievement } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Modal } from "@/components/ui/Modal";

export function Achievements({ onCelebrate }: { onCelebrate?: () => void }) {
  const [selected, setSelected] = useState<Achievement | null>(null);

  return (
    <section
      id="achievements"
      className="bg-[#FFF0F3]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#251D35]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            label="07 / ACHIEVEMENTS"
            heading="Little Wins. Big Smiles."
            subheading="Celebrating the milestones that shaped my journey."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setSelected(item);
                onCelebrate?.();
              }}
              className="group flex flex-col items-start rounded-3xl border border-[#FFD6E5] bg-[#FFF9F5]/95 p-6 text-left shadow-pastel dark:border-[#C6A7FF]/20 dark:bg-[#30263F]/95"
            >
              <div className="flex w-full items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl text-[#382C35] shadow-inner transition group-hover:rotate-6"
                  style={{ backgroundColor: item.accentHex }}
                >
                  <Trophy className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#FFF0F3] px-3 py-1 font-mono text-[11px] font-semibold text-[#A83D68] dark:bg-[#251D35] dark:text-[#FF9BC1]">
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-4 font-fredoka text-xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                {item.title}
              </h3>
              {item.organizer && (
                <p className="mt-1 font-jakarta text-xs font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
                  {item.organizer}
                </p>
              )}
              <p className="mt-2 font-dm text-sm text-[#705F69] dark:text-[#D3C4DA]">
                {item.description}
              </p>
            </motion.button>
          ))}
        </ScrollReveal>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
      >
        {selected && (
          <div className="space-y-3 font-dm text-sm text-[#382C35] dark:text-[#FFF7FA]">
            {selected.subtitle && (
              <p className="font-jakarta font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
                {selected.subtitle}
              </p>
            )}
            {selected.organizer && (
              <p className="text-xs text-[#705F69] dark:text-[#D3C4DA]">
                Organizer / Institution: {selected.organizer}
              </p>
            )}
            <p className="leading-relaxed text-[#705F69] dark:text-[#D3C4DA]">
              {selected.description}
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
