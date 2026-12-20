import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ["var(--font-fredoka)", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "sans-serif"],
        dm: ["var(--font-dm)", "sans-serif"],
        caveat: ["var(--font-caveat)", "cursive"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        vanilla: {
          bg: "#FFF9F5",
          secondary: "#FFF0F3",
          cream: "#FFF1D6",
        },
        strawberry: "#FFB7CE",
        cottonCandy: "#FFD6E5",
        lavender: "#D8C5FF",
        blueberry: "#A9C9FF",
        mint: "#BCEAD5",
        peach: "#FFD2B8",
        caramel: "#D89B68",
        teddy: "#B98460",
        chocolate: "#694437",
        berry: {
          bg: "#171324",
          secondary: "#251D35",
          card: "#30263F",
          strawberry: "#FF9BC1",
          lavender: "#C6A7FF",
          mint: "#A8E8D1",
        },
      },
      boxShadow: {
        pastel: "0 12px 32px -8px rgba(105, 68, 55, 0.12)",
        "pastel-lg": "0 20px 48px -12px rgba(168, 61, 104, 0.18)",
        "berry-glow": "0 12px 32px -8px rgba(198, 167, 255, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
