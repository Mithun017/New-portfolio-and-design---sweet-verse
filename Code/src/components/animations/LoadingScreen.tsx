"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const LOADING_MESSAGES = [
  "Scooping up something special...",
  "Adding a little creativity...",
  "Sprinkling some intelligence...",
  "Almost ready!",
  "Welcome to Dhivya's world!",
];

export function LoadingScreen({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            onComplete?.();
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  const msgIndex =
    progress < 25 ? 0 : progress < 50 ? 1 : progress < 75 ? 2 : progress < 100 ? 3 : 4;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF9F5] px-6 text-center dark:bg-[#171324]"
        >
          {/* Ice cream assembly visual */}
          <div className="relative mb-6 flex h-36 w-36 flex-col items-center justify-end">
            {progress >= 90 && (
              <motion.div
                initial={{ scale: 0, y: -12 }}
                animate={{ scale: 1, y: 0 }}
                className="z-30 -mb-2 h-5 w-5 rounded-full bg-[#E11D48] shadow-sm"
              />
            )}
            {progress >= 75 && (
              <motion.div
                initial={{ scale: 0, y: -16 }}
                animate={{ scale: 1, y: 0 }}
                className="z-20 -mb-3 h-10 w-10 rounded-full bg-[#A9C9FF] shadow-inner"
              />
            )}
            <div className="flex -space-x-2">
              {progress >= 25 && (
                <motion.div
                  initial={{ scale: 0, y: -14 }}
                  animate={{ scale: 1, y: 0 }}
                  className="z-10 h-11 w-11 rounded-full bg-[#FFF1D6] shadow-inner"
                />
              )}
              {progress >= 50 && (
                <motion.div
                  initial={{ scale: 0, y: -14 }}
                  animate={{ scale: 1, y: 0 }}
                  className="z-10 h-11 w-11 rounded-full bg-[#FFB7CE] shadow-inner"
                />
              )}
            </div>
            {/* Waffle cone */}
            <div
              className="mt-[-6px] h-16 w-14 bg-[#D89B68]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
          </div>

          <p className="font-fredoka text-2xl font-semibold text-[#382C35] dark:text-[#FFF7FA]">
            Dhivya&apos;s SweetVerse
          </p>
          <p className="mt-2 font-caveat text-xl text-[#A83D68] dark:text-[#FF9BC1]">
            {LOADING_MESSAGES[msgIndex]}
          </p>

          <div className="mt-5 h-2 w-56 overflow-hidden rounded-full bg-[#FFD6E5] dark:bg-[#30263F]">
            <div
              className="h-full rounded-full bg-[#A83D68] transition-all duration-150 dark:bg-[#FF9BC1]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setVisible(false);
              onComplete?.();
            }}
            className="mt-6 rounded-full border border-[#FFB7CE] px-4 py-1.5 font-dm text-xs font-medium text-[#705F69] transition hover:bg-[#FFF0F3] dark:border-[#C6A7FF]/40 dark:text-[#D3C4DA] dark:hover:bg-[#251D35]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
