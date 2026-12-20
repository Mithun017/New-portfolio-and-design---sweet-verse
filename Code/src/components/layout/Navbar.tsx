"use client";

import { useState } from "react";
import { Menu, X, Sun, Moon, Briefcase } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenRecruiter: () => void;
}

export function Navbar({ isDark, onToggleTheme, onOpenRecruiter }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const handleLogoClick = () => {
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next >= 3) {
      setLogoClicks(0);
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 3200);
    }
    scrollToSection("home");
  };

  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 print:hidden">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between rounded-full border border-[#FFB7CE]/60 bg-[#FFF9F5]/85 px-4 py-2.5 shadow-pastel backdrop-blur-md dark:border-[#C6A7FF]/30 dark:bg-[#251D35]/85"
      >
        {/* Left: DR. Logo */}
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={handleLogoClick}
            className="flex items-center gap-1.5 rounded-full px-2 py-1 font-fredoka text-xl font-bold text-[#382C35] transition hover:scale-105 dark:text-[#FFF7FA]"
          >
            <span>{PORTFOLIO.logo}</span>
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FFB7CE]" />
          </button>
          {showEasterEgg && (
            <span className="absolute left-0 top-12 whitespace-nowrap rounded-full bg-[#FFD6E5] px-3 py-1 font-caveat text-sm font-semibold text-[#694437] shadow-md dark:bg-[#30263F] dark:text-[#FF9BC1]">
              Powered by curiosity and ice cream.
            </span>
          )}
        </div>

        {/* Center: Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-3.5 py-1.5 font-dm text-sm font-medium text-[#705F69] transition hover:bg-[#FFD6E5]/60 hover:text-[#382C35] dark:text-[#D3C4DA] dark:hover:bg-[#30263F] dark:hover:text-[#FFF7FA]"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenRecruiter}
            className="hidden items-center gap-1.5 rounded-full bg-[#E9DAFF] px-3.5 py-1.5 font-jakarta text-xs font-semibold text-[#382C35] transition hover:bg-[#D8C5FF] sm:inline-flex dark:bg-[#30263F] dark:text-[#C6A7FF]"
          >
            <Briefcase className="h-3.5 w-3.5" />
            Quick Profile
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="rounded-full bg-[#FFF0F3] p-2 text-[#694437] transition hover:bg-[#FFD6E5] dark:bg-[#30263F] dark:text-[#FF9BC1]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="rounded-full bg-[#FFF0F3] p-2 text-[#694437] md:hidden dark:bg-[#30263F] dark:text-[#FFF7FA]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mt-2 rounded-3xl border border-[#FFB7CE]/60 bg-[#FFF9F5]/95 p-4 shadow-pastel-lg backdrop-blur-md md:hidden dark:border-[#C6A7FF]/30 dark:bg-[#251D35]/95">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileOpen(false);
                  }}
                  className="w-full rounded-2xl px-4 py-2.5 text-left font-dm text-sm font-medium text-[#382C35] hover:bg-[#FFD6E5]/50 dark:text-[#FFF7FA] dark:hover:bg-[#30263F]"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  onOpenRecruiter();
                  setMobileOpen(false);
                }}
                className="mt-1 w-full rounded-2xl bg-[#E9DAFF] px-4 py-2.5 text-left font-jakarta text-sm font-semibold text-[#382C35] dark:bg-[#30263F] dark:text-[#C6A7FF]"
              >
                Quick Profile (Recruiter Mode)
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
