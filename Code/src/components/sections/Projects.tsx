"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, ChevronDown, ChevronUp, Layers } from "lucide-react";
import {
  FEATURED_PROJECTS,
  ADDITIONAL_PROJECTS,
  ALL_REPOSITORIES_URL,
  type FeaturedProject,
} from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Modal } from "@/components/ui/Modal";

export function Projects() {
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null);
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="projects"
      className="bg-[#FFF0F3]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#251D35]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            label="05 / FEATURED PROJECTS"
            heading="Things I've Made with Love and Logic."
            subheading="A collection of intelligent systems, creative experiments and full-stack applications."
          />
        </ScrollReveal>

        {/* Featured Projects */}
        <div className="mt-12 space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <ScrollReveal key={project.id} delay={idx * 0.06}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="grid items-center gap-6 rounded-3xl border border-[#FFD6E5] bg-[#FFF9F5]/95 p-6 shadow-pastel sm:p-8 lg:grid-cols-12 dark:border-[#C6A7FF]/20 dark:bg-[#30263F]/95"
                >
                {/* Visual Preview Card */}
                <div
                  className={`flex min-h-[220px] flex-col justify-between rounded-2xl p-6 lg:col-span-5 ${
                    isEven ? "lg:order-2" : ""
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${project.accentHex}55, #FFF1D6)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#694437]">
                      PROJECT {project.number}
                    </span>
                    <span className="rounded-full bg-white/80 px-3 py-1 font-dm text-[11px] font-semibold text-[#382C35]">
                      {project.themeColor}
                    </span>
                  </div>
                  <div className="my-6">
                    <Layers className="h-10 w-10 text-[#A83D68]" />
                    <p className="mt-2 font-fredoka text-2xl font-bold text-[#382C35]">
                      {project.name}
                    </p>
                    <p className="font-dm text-xs text-[#705F69]">{project.subtitle}</p>
                  </div>
                </div>

                {/* Details */}
                <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : ""}`}>
                  <div className="flex flex-wrap gap-2">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-[#FFD6E5]/70 px-3 py-1 font-mono text-[11px] font-semibold text-[#A83D68] dark:bg-[#251D35] dark:text-[#FF9BC1]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-3 font-fredoka text-2xl font-bold text-[#382C35] sm:text-3xl dark:text-[#FFF7FA]">
                    {project.name}
                  </h3>
                  <p className="mt-2 font-dm text-sm leading-relaxed text-[#705F69] sm:text-base dark:text-[#D3C4DA]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white px-3 py-1 font-mono text-xs text-[#382C35] shadow-sm dark:bg-[#251D35] dark:text-[#C6A7FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="rounded-full bg-[#A83D68] px-5 py-2 font-jakarta text-xs font-semibold text-white transition hover:opacity-90 dark:bg-[#FF9BC1] dark:text-[#171324]"
                    >
                      View Case Study
                    </button>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E9DAFF] px-5 py-2 font-jakarta text-xs font-semibold text-[#382C35] transition hover:bg-[#D8C5FF] dark:bg-[#251D35] dark:text-[#FFF7FA]"
                      >
                        GitHub <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Additional Projects Expandable Gallery */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#FFB7CE] bg-white px-6 py-3 font-jakarta text-sm font-semibold text-[#382C35] shadow-sm transition hover:bg-[#FFF9F5] dark:border-[#C6A7FF]/30 dark:bg-[#30263F] dark:text-[#FFF7FA]"
          >
            {showMore ? "Hide Additional Projects" : "Explore More Projects (7)"}
            {showMore ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showMore && (
            <div className="mt-6 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_PROJECTS.map((proj) => (
                <a
                  key={proj.name}
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#FFD6E5] bg-[#FFF9F5] p-4 shadow-sm transition hover:-translate-y-0.5 dark:border-[#C6A7FF]/20 dark:bg-[#30263F]"
                >
                  <div>
                    <p className="font-fredoka text-base font-bold text-[#382C35] dark:text-[#FFF7FA]">
                      {proj.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#705F69] dark:text-[#D3C4DA]">
                      {proj.tag}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#A83D68] dark:text-[#FF9BC1]" />
                </a>
              ))}
            </div>
          )}

          <div className="mt-6">
            <a
              href={ALL_REPOSITORIES_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-jakarta text-sm font-semibold text-[#A83D68] hover:underline dark:text-[#FF9BC1]"
            >
              View All Projects on GitHub <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <Modal
        open={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        title={activeProject ? `${activeProject.name} — Case Study` : ""}
      >
        {activeProject && (
          <div className="space-y-4 font-dm text-sm text-[#382C35] dark:text-[#FFF7FA]">
            <p className="font-jakarta font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
              {activeProject.subtitle}
            </p>
            <p className="leading-relaxed text-[#705F69] dark:text-[#D3C4DA]">
              {activeProject.description}
            </p>

            {activeProject.problem && (
              <div className="rounded-2xl bg-[#FFF0F3] p-4 dark:bg-[#30263F]">
                <p className="font-semibold">Problem</p>
                <p className="mt-1 text-xs text-[#705F69] dark:text-[#D3C4DA]">
                  {activeProject.problem}
                </p>
              </div>
            )}

            {activeProject.solution && (
              <div className="rounded-2xl bg-[#BCEAD5]/30 p-4 dark:bg-[#30263F]">
                <p className="font-semibold">Solution</p>
                <p className="mt-1 text-xs text-[#705F69] dark:text-[#D3C4DA]">
                  {activeProject.solution}
                </p>
              </div>
            )}

            <div>
              <p className="font-semibold">Key Features</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#705F69] dark:text-[#D3C4DA]">
                {activeProject.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            {activeProject.github && (
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#A83D68] px-5 py-2 font-jakarta text-xs font-semibold text-white"
              >
                Open Repository <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
