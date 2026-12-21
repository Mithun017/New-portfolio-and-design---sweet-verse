import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[#FFF9F5]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#171324]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            label="08 / CERTIFICATIONS"
            heading="Always Learning Something New."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="group relative overflow-hidden rounded-3xl border border-[#FFD6E5] bg-white p-6 shadow-pastel transition hover:-translate-y-1.5 dark:border-[#C6A7FF]/20 dark:bg-[#251D35]"
            >
              {/* Envelope flap accent */}
              <div
                className="absolute inset-x-0 top-0 h-2 transition-all group-hover:h-3"
                style={{ backgroundColor: cert.accentHex }}
              />
              <div className="mt-2 flex items-center justify-between">
                <span className="rounded-full bg-[#FFF0F3] px-3 py-1 font-mono text-[11px] font-semibold text-[#694437] dark:bg-[#30263F] dark:text-[#D3C4DA]">
                  {cert.kind}{cert.year ? ` • ${cert.year}` : ""}
                </span>
                <Award className="h-5 w-5 text-[#A83D68] dark:text-[#FF9BC1]" />
              </div>
              <h3 className="mt-4 font-fredoka text-xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                {cert.title}
              </h3>
              <p className="mt-2 font-dm text-sm text-[#705F69] dark:text-[#D3C4DA]">
                Issued by {cert.issuer}
              </p>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#E9DAFF] px-3.5 py-1.5 font-jakarta text-xs font-semibold text-[#382C35] transition hover:bg-[#D8C5FF] dark:bg-[#30263F] dark:text-[#C6A7FF]"
                >
                  View Certificate <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
