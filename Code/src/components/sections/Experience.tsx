import { Briefcase, CheckCircle2, ExternalLink } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function Experience() {
  const { experience } = PORTFOLIO;

  return (
    <section
      id="experience"
      className="bg-[#FFF0F3]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#251D35]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            label={experience.label}
            heading={experience.heading}
            subheading={experience.subheading}
          />
        </ScrollReveal>

        {/* Winding Chocolate Sauce Timeline */}
        <ScrollReveal delay={0.1} className="relative mt-10 border-l-4 border-[#694437]/40 pl-6 sm:mt-12 sm:pl-10 dark:border-[#C6A7FF]/40">
          {experience.items.map((exp) => (
            <div key={exp.id} className="relative pb-6">
              {/* Strawberry Milestone Dot */}
              <span className="absolute -left-[34px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#FFF0F3] bg-[#FFB7CE] shadow-sm sm:-left-[50px] dark:border-[#251D35] dark:bg-[#FF9BC1]" />

              <div className="rounded-3xl border border-[#FFD6E5] bg-[#FFF9F5] p-6 shadow-pastel sm:p-8 dark:border-[#C6A7FF]/20 dark:bg-[#30263F]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFD6E5] text-[#A83D68] dark:bg-[#251D35] dark:text-[#FF9BC1]">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-fredoka text-2xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                        {exp.role}
                      </h3>
                      <p className="font-jakarta text-sm font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
                        {exp.company} • {exp.type} • {exp.year}
                      </p>
                      <p className="font-dm text-xs text-[#705F69] dark:text-[#D3C4DA]">
                        {exp.domain}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FFF1D6] px-4 py-1 font-mono text-xs font-semibold text-[#694437] dark:bg-[#251D35] dark:text-[#A8E8D1]">
                      {exp.project}
                    </span>
                    <a
                      href={exp.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#A83D68] px-3.5 py-1 font-jakarta text-xs font-semibold text-white transition hover:opacity-90 dark:bg-[#FF9BC1] dark:text-[#171324]"
                    >
                      View Project <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <p className="mt-4 font-dm text-base leading-relaxed text-[#705F69] dark:text-[#D3C4DA]">
                  {exp.description}
                </p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {exp.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-dm text-sm text-[#382C35] dark:text-[#FFF7FA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A83D68] dark:text-[#FF9BC1]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#E9DAFF]/70 px-3 py-1 font-mono text-xs font-medium text-[#382C35] dark:bg-[#251D35] dark:text-[#C6A7FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
