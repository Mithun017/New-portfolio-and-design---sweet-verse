"use client";

import { useState } from "react";
import { SKILL_FLAVORS } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  const [selectedId, setSelectedId] = useState(SKILL_FLAVORS[0].id);
  const selected = SKILL_FLAVORS.find((f) => f.id === selectedId) ?? SKILL_FLAVORS[0];

  return (
    <section id="skills" className="bg-[#FFF9F5] px-6 py-20 dark:bg-[#171324]">
      <div className="mx-auto max-w-6xl">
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

        {/* 7 Interactive Ice Cream Scoops */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {SKILL_FLAVORS.map((flavor) => {
            const isSelected = flavor.id === selectedId;
            return (
              <button
                key={flavor.id}
                type="button"
                onClick={() => setSelectedId(flavor.id)}
                className={`group flex flex-col items-center rounded-3xl border p-4 text-center transition-all ${
                  isSelected
                    ? "-translate-y-2 border-[#A83D68] bg-white shadow-pastel-lg dark:border-[#FF9BC1] dark:bg-[#30263F]"
                    : "border-[#FFD6E5] bg-[#FFF0F3]/60 hover:-translate-y-1 dark:border-[#30263F] dark:bg-[#251D35]"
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
              </button>
            );
          })}
        </div>

        {/* Selected Flavor Panel */}
        <div
          className="mt-8 rounded-3xl border-2 bg-white p-6 shadow-pastel transition-colors sm:p-8 dark:bg-[#251D35]"
          style={{ borderColor: selected.hex }}
        >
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
              <span
                key={skill}
                className="rounded-full border border-[#FFD6E5] bg-[#FFF9F5] px-4 py-2 font-dm text-sm font-medium text-[#382C35] shadow-sm dark:border-[#30263F] dark:bg-[#30263F] dark:text-[#FFF7FA]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
