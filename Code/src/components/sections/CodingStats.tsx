import { ExternalLink, Flame, Code2 } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function CodingStats() {
  const { codingStats } = PORTFOLIO;

  const stats = [
    { label: "Total Problems Solved", value: codingStats.totalSolved, bg: "bg-[#FFD6E5]/60" },
    { label: "LeetCode Problems", value: codingStats.leetcodeProblems, bg: "bg-[#A9C9FF]/40" },
    { label: "SkillRack Problems", value: codingStats.skillrackProblems, bg: "bg-[#BCEAD5]/50" },
    { label: "LeetCode Contest Rating", value: codingStats.leetcodeRating, bg: "bg-[#D8C5FF]/50" },
    { label: "Longest Coding Streak", value: codingStats.longestStreak, bg: "bg-[#FFD2B8]/60" },
  ];

  return (
    <section id="coding" className="bg-[#FFF9F5]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#171324]/80">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              label={codingStats.label}
              heading={codingStats.heading}
              subheading={codingStats.description}
            />
            <p className="font-caveat text-xl text-[#A83D68] dark:text-[#FF9BC1]">
              {codingStats.decorativeText}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((s) => (
            <div
              key={s.label}
              className={`rounded-3xl border border-[#FFD6E5] p-6 text-center shadow-pastel dark:border-[#C6A7FF]/20 dark:bg-[#251D35] ${s.bg}`}
            >
              <p className="font-fredoka text-3xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                {s.value}
              </p>
              <p className="mt-1 font-dm text-xs font-medium text-[#705F69] dark:text-[#D3C4DA]">
                {s.label}
              </p>
            </div>
          ))}
        </ScrollReveal>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#FFD6E5] bg-[#FFF0F3] p-6 dark:border-[#C6A7FF]/20 dark:bg-[#251D35]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#A83D68] shadow-sm dark:bg-[#30263F] dark:text-[#FF9BC1]">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <p className="font-fredoka text-lg font-bold text-[#382C35] dark:text-[#FFF7FA]">
                Consistent Algorithmic Practice
              </p>
              <p className="font-dm text-xs text-[#705F69] dark:text-[#D3C4DA]">
                Java • Data Structures &amp; Algorithms • Competitive Programming
              </p>
            </div>
          </div>

          <a
            href={codingStats.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#A83D68] px-5 py-2.5 font-jakarta text-xs font-semibold text-white transition hover:opacity-90 dark:bg-[#FF9BC1] dark:text-[#171324]"
          >
            <Code2 className="h-4 w-4" />
            View LeetCode Profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
