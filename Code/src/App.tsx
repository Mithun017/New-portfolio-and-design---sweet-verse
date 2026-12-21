import { useEffect, useState } from "react";
import Lenis from "lenis";
import { LoadingScreen } from "@/components/animations/LoadingScreen";
import { Confetti } from "@/components/animations/Confetti";
import { BackgroundScene } from "@/components/three/BackgroundScene";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { CodingStats } from "@/components/sections/CodingStats";
import { Achievements } from "@/components/sections/Achievements";
import { Certifications } from "@/components/sections/Certifications";
import { Research } from "@/components/sections/Research";
import { Contact } from "@/components/sections/Contact";
import { RecruiterMode } from "@/components/ui/RecruiterMode";
import { AskMochi } from "@/components/ui/AskMochi";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [skipFocused, setSkipFocused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <>
      <a
        href="#main-content"
        onFocus={() => setSkipFocused(true)}
        onBlur={() => setSkipFocused(false)}
        style={{
          opacity: skipFocused ? 1 : 0,
          pointerEvents: skipFocused ? "auto" : "none",
        }}
        className="fixed left-4 top-4 z-50 rounded-full bg-[#A83D68] px-4 py-2 text-xs font-semibold text-white"
      >
        Skip to content
      </a>
      <BackgroundScene isDark={isDark} />
      <LoadingScreen />
      <Confetti active={confettiActive} onDone={() => setConfettiActive(false)} />

      <div className="relative z-10">
        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenRecruiter={() => setRecruiterOpen(true)}
        />

        <main id="main-content">
          <Hero
            isDark={isDark}
            onEasterEggConfetti={() => setConfettiActive(true)}
          />
          <About />
          <Education />
          <Experience />
          <Skills isDark={isDark} />
          <Projects />
          <CodingStats />
          <Achievements onCelebrate={() => setConfettiActive(true)} />
          <Certifications />
          <Research />
          <Contact />
        </main>

        <Footer />
      </div>

      <RecruiterMode open={recruiterOpen} onClose={() => setRecruiterOpen(false)} />
      <AskMochi />
    </>
  );
}
