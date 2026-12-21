import { GraduationCap, MapPin, BookOpen } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function Education() {
  const { education } = PORTFOLIO;

  return (
    <section id="education" className="bg-[#FFF9F5]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#171324]/80">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading label={education.label} heading={education.heading} />
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#FFD6E5] bg-white p-6 shadow-pastel sm:p-8 lg:col-span-7 dark:border-[#C6A7FF]/20 dark:bg-[#251D35]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD6E5] text-[#A83D68] dark:bg-[#30263F] dark:text-[#FF9BC1]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-fredoka text-2xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                    {education.institution}
                  </h3>
                  <p className="font-jakarta text-sm font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
                    {education.degree} — {education.department}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#FFF1D6] px-4 py-1.5 font-mono text-xs font-bold text-[#694437] dark:bg-[#30263F] dark:text-[#A8E8D1]">
                {education.duration}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 font-dm text-sm text-[#705F69] dark:text-[#D3C4DA]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#A83D68]" /> {education.location}
              </span>
              <span className="rounded-full bg-[#BCEAD5]/50 px-3 py-0.5 font-semibold text-[#382C35] dark:bg-[#30263F] dark:text-[#A8E8D1]">
                CGPA: {education.cgpa}
              </span>
              <span className="rounded-full bg-[#FFF1D6]/80 px-3 py-0.5 font-semibold text-[#694437] dark:bg-[#30263F] dark:text-[#D3C4DA]">
                {education.progress}
              </span>
            </div>

            <div className="mt-6 border-t border-[#FFD6E5] pt-5 dark:border-[#30263F]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-fredoka text-lg font-bold text-[#382C35] dark:text-[#FFF7FA]">
                    {education.school.institution}
                  </p>
                  <p className="font-jakarta text-xs font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
                    {education.school.qualification} • {education.school.percentage}
                  </p>
                </div>
                <span className="rounded-full bg-[#FFF1D6] px-3 py-1 font-mono text-xs font-bold text-[#694437] dark:bg-[#30263F] dark:text-[#A8E8D1]">
                  {education.school.duration}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#D8C5FF] bg-[#FFF0F3] p-6 shadow-pastel sm:p-8 lg:col-span-5 dark:border-[#C6A7FF]/20 dark:bg-[#251D35]">
            <h4 className="flex items-center gap-2 font-fredoka text-xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
              <BookOpen className="h-5 w-5 text-[#A83D68] dark:text-[#FF9BC1]" />
              Academic Interests
            </h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {education.interests.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white px-3 py-1.5 font-dm text-xs font-medium text-[#382C35] shadow-sm dark:bg-[#30263F] dark:text-[#FFF7FA]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
