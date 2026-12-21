"use client";

import { Printer, ExternalLink, Mail, MapPin, Award, Code2, Briefcase } from "lucide-react";
import { Modal } from "./Modal";
import { PORTFOLIO } from "@/data/portfolio";
import { FEATURED_PROJECTS } from "@/data/projects";
import { SKILL_FLAVORS } from "@/data/skills";

export function RecruiterMode({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title="Quick Profile — Recruiter Overview" maxWidth="max-w-3xl">
      <div className="space-y-6 font-dm text-sm text-[#382C35] dark:text-[#FFF7FA]">
        {/* Header Summary */}
        <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl bg-[#FFF0F3] p-5 dark:bg-[#30263F]">
          <div>
            <h4 className="font-fredoka text-2xl font-bold">{PORTFOLIO.name}</h4>
            <p className="font-jakarta font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
              {PORTFOLIO.title}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#705F69] dark:text-[#D3C4DA]">
              <MapPin className="h-3.5 w-3.5" /> {PORTFOLIO.contact.location} •{" "}
              {PORTFOLIO.education.institution} ({PORTFOLIO.education.duration}) • CGPA:{" "}
              {PORTFOLIO.education.cgpa} • HSC: {PORTFOLIO.education.school.percentage}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#382C35] shadow-sm transition hover:bg-[#FFF1D6] dark:bg-[#251D35] dark:text-[#FFF7FA]"
            >
              <Printer className="h-3.5 w-3.5" /> Print
            </button>
            <a
              href={`mailto:${PORTFOLIO.contact.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#A83D68] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
            >
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
          </div>
        </div>

        {/* Core Skills */}
        <div>
          <h5 className="mb-2 flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#705F69] dark:text-[#D3C4DA]">
            <Code2 className="h-4 w-4 text-[#A83D68]" /> Core Technical Skills
          </h5>
          <div className="grid gap-2 sm:grid-cols-2">
            {SKILL_FLAVORS.slice(0, 6).map((f) => (
              <div key={f.id} className="rounded-xl border border-[#FFD6E5] p-3 dark:border-[#30263F]">
                <p className="font-semibold text-[#694437] dark:text-[#FF9BC1]">{f.category}</p>
                <p className="mt-1 text-xs text-[#705F69] dark:text-[#D3C4DA]">
                  {f.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <h5 className="mb-2 flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#705F69] dark:text-[#D3C4DA]">
            <Briefcase className="h-4 w-4 text-[#A83D68]" /> Internship Experience (2)
          </h5>
          <div className="space-y-3">
            {PORTFOLIO.experience.items.map((exp) => (
              <div key={exp.id} className="rounded-xl border border-[#FFD6E5] p-4 dark:border-[#30263F]">
                <p className="font-semibold">
                  {exp.year} — {exp.role}, {exp.company}
                </p>
                <p className="text-xs text-[#A83D68] dark:text-[#FF9BC1]">{exp.project}</p>
                <p className="mt-1.5 text-xs text-[#705F69] dark:text-[#D3C4DA]">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div>
          <h5 className="mb-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#705F69] dark:text-[#D3C4DA]">
            Featured Projects
          </h5>
          <div className="grid gap-3 sm:grid-cols-3">
            {FEATURED_PROJECTS.slice(0, 3).map((proj) => (
              <div key={proj.id} className="rounded-xl border border-[#FFD6E5] p-3 dark:border-[#30263F]">
                <p className="font-semibold">{proj.name}</p>
                <p className="mt-1 text-xs text-[#705F69] dark:text-[#D3C4DA]">{proj.subtitle}</p>
                {proj.github && (
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#A83D68] hover:underline dark:text-[#FF9BC1]"
                  >
                    GitHub <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Stats & Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FFF1D6]/70 p-4 dark:bg-[#30263F]">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Award className="h-4 w-4 text-[#A83D68]" />
            <span>
              {PORTFOLIO.codingStats.totalSolved} Problems Solved • LeetCode Rating{" "}
              {PORTFOLIO.codingStats.leetcodeRating} • GenAI Hackathon Finalist • Women Who Master 2nd Round
            </span>
          </div>
          <div className="flex gap-3 text-xs font-semibold">
            <a
              href={PORTFOLIO.contact.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#A83D68] hover:underline dark:text-[#FF9BC1]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[#A83D68] hover:underline dark:text-[#FF9BC1]"
            >
              LinkedIn
            </a>
            <a
              href={PORTFOLIO.contact.leetcode}
              target="_blank"
              rel="noreferrer"
              className="text-[#A83D68] hover:underline dark:text-[#FF9BC1]"
            >
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
