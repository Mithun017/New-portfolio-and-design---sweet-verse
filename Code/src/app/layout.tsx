import type { Metadata } from "next";
import {
  Fredoka,
  Plus_Jakarta_Sans,
  DM_Sans,
  Caveat,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dhivyadharshini R | AI & Full Stack Developer",
  description:
    "Explore Dhivyadharshini R's interactive portfolio featuring Generative AI, multi-agent systems, MERN stack applications, predictive analytics, competitive programming and software engineering projects.",
  keywords: [
    "Dhivyadharshini R",
    "AI Developer",
    "Generative AI Developer",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Java Developer",
    "Artificial Intelligence",
    "Data Science",
    "Multi-Agent Systems",
    "LangGraph",
    "Sri Eshwar College of Engineering",
  ],
  openGraph: {
    title: "Dhivyadharshini R | AI & Full Stack Developer",
    description:
      "Dhivya's SweetVerse — A Little Sweetness. A Lot of Intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fredoka.variable} ${jakarta.variable} ${dmSans.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-dm antialiased selection:bg-[#FFB7CE]/50 selection:text-[#382C35]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#A83D68] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
