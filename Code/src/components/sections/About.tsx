import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function About() {
  const { about } = PORTFOLIO;

  return (
    <section
      id="about"
      className="bg-[#FFF0F3]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#251D35]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            label={about.label}
            heading={about.heading}
            subheading={about.caption}
          />
        </ScrollReveal>

        {/* Scrapbook Bento Grid */}
        <ScrollReveal delay={0.1} className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12">
          {/* Polaroid Frame */}
          <div className="lg:col-span-4">
            <div className="relative rounded-3xl border-2 border-[#FFB7CE] bg-white p-5 shadow-pastel transition hover:-rotate-1 dark:border-[#C6A7FF]/40 dark:bg-[#30263F]">
              {/* Decorative pastel tape */}
              <div className="mx-auto -mt-8 mb-4 h-6 w-24 rotate-[-2deg] rounded-sm bg-[#FFF1D6]/90 shadow-sm dark:bg-[#C6A7FF]/40" />
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFD6E5] via-[#FFF1D6] to-[#D8C5FF] dark:from-[#251D35] dark:to-[#30263F]">
                <img
                  src="/images/profile/dhivya.jpg"
                  alt="Dhivyadharshini R"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-4 text-center font-caveat text-2xl font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
                Dhivyadharshini R
              </p>
              <p className="text-center font-caveat text-lg text-[#705F69] dark:text-[#D3C4DA]">
                AI &amp; Full Stack Developer
              </p>
            </div>
          </div>

          {/* Story Card */}
          <div className="rounded-3xl border border-[#FFD6E5] bg-[#FFF9F5] p-6 shadow-pastel sm:p-8 lg:col-span-8 dark:border-[#C6A7FF]/20 dark:bg-[#30263F]">
            <div className="space-y-4 font-dm text-base leading-relaxed text-[#382C35] dark:text-[#FFF7FA]">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Personal Details Grid */}
            <div className="mt-8 grid gap-3 border-t border-[#FFD6E5] pt-6 sm:grid-cols-2 md:grid-cols-3 dark:border-[#251D35]">
              {Object.entries(about.details).map(([key, value]) => (
                <div key={key} className="rounded-2xl bg-[#FFF0F3] p-3 dark:bg-[#251D35]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#705F69] dark:text-[#D3C4DA]">
                    {key}
                  </p>
                  <p className="mt-0.5 font-jakarta text-xs font-semibold text-[#382C35] dark:text-[#FFF7FA]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
