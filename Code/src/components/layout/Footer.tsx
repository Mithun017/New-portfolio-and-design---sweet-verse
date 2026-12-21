"use client";

import { ArrowUp, Github, Linkedin, Code2, Mail } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#FFF0F3] to-[#FFD6E5] px-6 py-16 text-center dark:from-[#251D35] dark:to-[#171324]">
      <div className="mx-auto max-w-4xl">
        <p className="font-fredoka text-3xl font-bold text-[#382C35] sm:text-4xl dark:text-[#FFF7FA]">
          {PORTFOLIO.footer.mainText}
        </p>
        <p className="mt-3 font-dm text-base text-[#705F69] dark:text-[#D3C4DA]">
          {PORTFOLIO.footer.secondaryText}
        </p>
        <p className="mt-4 font-caveat text-2xl font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
          {PORTFOLIO.name}
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <a
            href={PORTFOLIO.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full bg-white/80 p-3 text-[#382C35] shadow-sm transition hover:-translate-y-1 dark:bg-[#30263F] dark:text-[#FFF7FA]"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={PORTFOLIO.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full bg-white/80 p-3 text-[#382C35] shadow-sm transition hover:-translate-y-1 dark:bg-[#30263F] dark:text-[#FFF7FA]"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={PORTFOLIO.contact.leetcode}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            className="rounded-full bg-white/80 p-3 text-[#382C35] shadow-sm transition hover:-translate-y-1 dark:bg-[#30263F] dark:text-[#FFF7FA]"
          >
            <Code2 className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${PORTFOLIO.contact.email}`}
            aria-label="Email"
            className="rounded-full bg-white/80 p-3 text-[#382C35] shadow-sm transition hover:-translate-y-1 dark:bg-[#30263F] dark:text-[#FFF7FA]"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#A83D68] px-5 py-2.5 font-jakarta text-xs font-semibold text-white shadow-pastel transition hover:-translate-y-0.5 dark:bg-[#FF9BC1] dark:text-[#171324]"
        >
          <ArrowUp className="h-4 w-4" /> Back to Top
        </button>

        <div className="mt-8 border-t border-[#694437]/15 pt-6 font-dm text-xs text-[#705F69] dark:border-[#C6A7FF]/20 dark:text-[#D3C4DA]">
          <p>© {year} {PORTFOLIO.name}. All rights reserved.</p>
          <p className="mt-1">{PORTFOLIO.footer.smallText}</p>
        </div>
      </div>
    </footer>
  );
}
