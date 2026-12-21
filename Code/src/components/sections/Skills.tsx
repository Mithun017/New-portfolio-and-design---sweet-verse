"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SKILL_FLAVORS } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SkillsScene } from "@/components/three/SkillsScene";

export function Skills({ isDark = false }: { isDark?: boolean }) {
  const [selectedId, setSelectedId] = useState(SKILL_FLAVORS[0].id);
  const selected = SKILL_FLAVORS.find((f) => f.id === selectedId) ?? SKILL_FLAVORS[0];

  return (
    <section
      id="skills"
      className="bg-[#FFF9F5]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#171324]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              label="04 / TECHNICAL SKILLS"
              heading="My Scoop of Skills."
              subheading="Different technologies, endless possibilities."
            />
            <p className="font-caveat text-2xl font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
              Pick a flavor to explore my skills!
            </p>
          </div>
        </ScrollReveal>

        {/* 7 Interactive Ice Cream Scoops */}
        <ScrollReveal delay={0.08} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {SKILL_FLAVORS.map((flavor) => {
            const isSelected = flavor.id === selectedId;
            return (
              <motion.button
                key={flavor.id}
                type="button"
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedId(flavor.id)}
                className={`group flex flex-col items-center rounded-3xl border p-4 text-center transition-colors ${
                  isSelected
                    ? "border-[#A83D68] bg-white shadow-pastel-lg dark:border-[#FF9BC1] dark:bg-[#30263F]"
                    : "border-[#FFD6E5] bg-[#FFF0F3]/70 dark:border-[#30263F] dark:bg-[#251D35]"
                }`}
              >
                <span
                  className={`h-12 w-12 rounded-full shadow-inner transition-transform ${
                    isSelected ? "scale-110" : "group-hover:scale-105"
                  }`}
                  style={{ backgroundColor: flavor.hex }}
                />
                <span className="mt-3 font-fredoka text-sm font-bold text-[#382C35] dark:text-[#FFF7FA]">
                  {flavor.flavor}
                </span>
                <span className="mt-0.5 font-dm text-[11px] text-[#705F69] dark:text-[#D3C4DA]">
                  {flavor.category}
                </span>
              </motion.button>
            );
          })}
        </ScrollReveal>

        {/* Selected Flavor Panel + Interactive 3D Ice Cream Bowl */}
        <ScrollReveal delay={0.14}>
          <div
            className="mt-8 grid items-center gap-6 rounded-3xl border-2 bg-white/95 p-6 shadow-pastel transition-colors sm:p-8 lg:grid-cols-12 dark:bg-[#251D35]/95"
            style={{ borderColor: selected.hex }}
          >
            <div className="lg:col-span-4">
              <SkillsScene flavorHex={selected.hex} isDark={isDark} />
              <p className="text-center font-mono text-[11px] text-[#705F69] dark:text-[#D3C4DA]">
                Drag to spin {selected.flavor} 3D scoop
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="h-6 w-6 rounded-full shadow-inner"
                    style={{ backgroundColor: selected.hex }}
                  />
                  <h3 className="font-fredoka text-2xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                    {selected.flavor} Scoop — {selected.category}
                  </h3>
                </div>
                <span className="rounded-full bg-[#FFF0F3] px-3 py-1 font-mono text-xs text-[#694437] dark:bg-[#30263F] dark:text-[#D3C4DA]">
                  {selected.skills.length} Skills
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {selected.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-full border border-[#FFD6E5] bg-[#FFF9F5] px-4 py-2 font-dm text-sm font-medium text-[#382C35] shadow-sm dark:border-[#30263F] dark:bg-[#30263F] dark:text-[#FFF7FA]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
