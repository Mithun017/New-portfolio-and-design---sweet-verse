import { Compass } from "lucide-react";
import { RESEARCH_ISLANDS } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Research() {
  return (
    <section id="research" className="bg-[#FFF0F3] px-6 py-20 dark:bg-[#251D35]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="09 / CURRENT FOCUS"
          heading="What's Cooking in My Mind?"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {RESEARCH_ISLANDS.map((island) => (
            <div
              key={island.id}
              className="rounded-3xl border border-[#FFD6E5] bg-[#FFF9F5] p-6 shadow-pastel transition hover:-translate-y-1 sm:p-8 dark:border-[#C6A7FF]/20 dark:bg-[#30263F]"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl text-[#382C35]"
                  style={{ backgroundColor: island.accentHex }}
                >
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-fredoka text-2xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                  {island.title}
                </h3>
              </div>

              <p className="mt-3 font-dm text-sm leading-relaxed text-[#705F69] dark:text-[#D3C4DA]">
                {island.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {island.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-white px-3 py-1 font-mono text-xs text-[#382C35] shadow-sm dark:bg-[#251D35] dark:text-[#C6A7FF]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
