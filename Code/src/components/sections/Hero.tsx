"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, Code2, Mail, Sparkles } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { HeroScene } from "@/components/three/HeroScene";
import { MeltingTransition } from "@/components/animations/MeltingTransition";
import { scrollToSection } from "@/lib/utils";

interface HeroProps {
  isDark: boolean;
  onEasterEggConfetti: () => void;
}

export function Hero({ isDark, onEasterEggConfetti }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO.roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-8"
    >
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 py-10 lg:grid-cols-12">
        {/* LEFT SIDE — 52% (7 cols on 12-col grid) */}
        <div className="lg:col-span-6">
          <p className="font-caveat text-2xl font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
            Hey there, I&apos;m
          </p>

          <h1 className="mt-2 font-fredoka text-4xl font-bold leading-tight tracking-tight text-[#382C35] sm:text-6xl lg:text-[68px] dark:text-[#FFF7FA]">
            {PORTFOLIO.name}
          </h1>

          <p className="mt-3 font-jakarta text-xl font-bold text-[#694437] sm:text-2xl dark:text-[#C6A7FF]">
            {PORTFOLIO.title}
          </p>

          <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#FFF1D6] px-4 py-1.5 font-mono text-xs font-semibold text-[#694437] dark:bg-[#30263F] dark:text-[#A8E8D1]">
            <Sparkles className="h-3.5 w-3.5 text-[#A83D68] dark:text-[#FF9BC1]" />
            <span>{PORTFOLIO.roles[roleIndex]}</span>
          </div>

          <p className="mt-5 font-fredoka text-xl font-semibold text-[#A83D68] dark:text-[#FF9BC1]">
            {PORTFOLIO.tagline}
          </p>

          <p className="mt-3 max-w-xl font-dm text-base leading-relaxed text-[#705F69] dark:text-[#D3C4DA]">
            {PORTFOLIO.heroDescription}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#BCEAD5] bg-[#BCEAD5]/40 px-4 py-1.5 font-jakarta text-xs font-semibold text-[#382C35] dark:border-[#A8E8D1]/40 dark:bg-[#30263F] dark:text-[#A8E8D1]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            {PORTFOLIO.availabilityBadge}
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="rounded-full bg-[#A83D68] px-6 py-3 font-jakarta text-sm font-semibold text-white shadow-pastel transition hover:-translate-y-0.5 hover:opacity-95 dark:bg-[#FF9BC1] dark:text-[#171324]"
            >
              Explore My Work
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="rounded-full bg-[#E9DAFF] px-6 py-3 font-jakarta text-sm font-semibold text-[#382C35] transition hover:-translate-y-0.5 hover:bg-[#D8C5FF] dark:bg-[#30263F] dark:text-[#FFF7FA]"
            >
              Let&apos;s Connect
            </button>
          </div>

          {/* Social Icons */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href={PORTFOLIO.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-[#FFD6E5] bg-white p-2.5 text-[#382C35] shadow-sm transition hover:-translate-y-0.5 dark:border-[#30263F] dark:bg-[#251D35] dark:text-[#FFF7FA]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-[#FFD6E5] bg-white p-2.5 text-[#382C35] shadow-sm transition hover:-translate-y-0.5 dark:border-[#30263F] dark:bg-[#251D35] dark:text-[#FFF7FA]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO.contact.leetcode}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="rounded-full border border-[#FFD6E5] bg-white p-2.5 text-[#382C35] shadow-sm transition hover:-translate-y-0.5 dark:border-[#30263F] dark:bg-[#251D35] dark:text-[#FFF7FA]"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO.contact.email}`}
              aria-label="Email"
              className="rounded-full border border-[#FFD6E5] bg-white p-2.5 text-[#382C35] shadow-sm transition hover:-translate-y-0.5 dark:border-[#30263F] dark:bg-[#251D35] dark:text-[#FFF7FA]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE — 48% (6 cols) */}
        <div className="relative lg:col-span-6">
          <HeroScene isDark={isDark} onMochiFiveClicks={onEasterEggConfetti} />

          {/* Floating Glass Stat Cards (away from Mochi's face) */}
          <div className="pointer-events-none mt-2 grid grid-cols-3 gap-3 sm:mt-0">
            <div className="rounded-2xl border border-white/60 bg-white/75 p-3 text-center shadow-pastel backdrop-blur-md dark:border-[#C6A7FF]/20 dark:bg-[#30263F]/80">
              <p className="font-fredoka text-xl font-bold text-[#A83D68] dark:text-[#FF9BC1]">
                1,660+
              </p>
              <p className="font-dm text-[11px] text-[#705F69] dark:text-[#D3C4DA]">
                Problems Solved
              </p>
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/75 p-3 text-center shadow-pastel backdrop-blur-md dark:border-[#C6A7FF]/20 dark:bg-[#30263F]/80">
              <p className="font-fredoka text-xl font-bold text-[#694437] dark:text-[#C6A7FF]">
                1689
              </p>
              <p className="font-dm text-[11px] text-[#705F69] dark:text-[#D3C4DA]">
                LeetCode Rating
              </p>
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/75 p-3 text-center shadow-pastel backdrop-blur-md dark:border-[#C6A7FF]/20 dark:bg-[#30263F]/80">
              <p className="font-fredoka text-xl font-bold text-[#382C35] dark:text-[#A8E8D1]">
                8.1 / 10
              </p>
              <p className="font-dm text-[11px] text-[#705F69] dark:text-[#D3C4DA]">CGPA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="pb-4 text-center">
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          className="inline-flex flex-col items-center gap-1 font-caveat text-lg text-[#705F69] transition hover:text-[#A83D68] dark:text-[#D3C4DA]"
        >
          <span>Scroll to explore my little world</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </button>
      </div>

      <MeltingTransition />
    </section>
  );
}
