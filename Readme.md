# Dhivya's SweetVerse — Interactive 3D Personal Portfolio

> **A Little Sweetness. A Lot of Intelligence.**  
> **Live Portfolio:** [https://dhivyadharshini-verse.vercel.app/](https://dhivyadharshini-verse.vercel.app/)  
> An interactive 3D personal portfolio for **Dhivyadharshini R** (AI & Data Science Undergraduate, Generative AI Enthusiast, and Full Stack Developer), built with React, Vite, TypeScript, Tailwind CSS, and Three.js / React Three Fiber.

---

## Table of Contents

1. [Overview & Theme](#overview--theme)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Key Features](#key-features)
5. [Setup & Local Development](#setup--local-development)
6. [Environment Variables](#environment-variables)
7. [Deployment](#deployment)

---

## Overview & Theme

**Dhivya's SweetVerse** blends a pastel ice cream & teddy bear aesthetic with modern software engineering:

- **Light Theme (Vanilla Dream):** Soft vanilla cream (`#FFF9F5`), strawberry pink (`#FFB7CE`), lavender (`#D8C5FF`), blueberry (`#A9C9FF`), mint (`#BCEAD5`), and chocolate brown (`#694437`).
- **Dark Theme (Midnight Berry):** Deep berry (`#171324`), card plum (`#30263F`), strawberry accent (`#FF9BC1`), lavender accent (`#C6A7FF`), and glowing stars.
- **Mochi the Teddy Bear:** A procedural 3D mascot built with Three.js / React Three Fiber that breathes, blinks, waves, follows the cursor, and reacts to clicks.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS, Google Fonts (`Fredoka`, `Plus Jakarta Sans`, `DM Sans`, `Caveat`, `JetBrains Mono`)
- **3D & Animation:** Three.js, `@react-three/fiber`, `@react-three/drei`, `motion`, `lenis`
- **Forms & Validation:** `react-hook-form`, `zod`, `resend`
- **Icons:** `lucide-react`

---

## Project Structure

```text
Code/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── assistant/route.ts   # Portfolio-grounded Ask Mochi endpoint
│   │   │   └── contact/route.ts     # Zod-validated Resend email endpoint
│   │   ├── globals.css              # Theme styles, confetti, print styles
│   │   ├── layout.tsx               # Fonts, SEO metadata, Open Graph
│   │   ├── not-found.tsx            # Custom 404 ("Oops! My Ice Cream Fell.")
│   │   ├── page.tsx                 # Main portfolio page
│   │   ├── robots.ts                # Robots.txt generator
│   │   └── sitemap.ts               # Sitemap.xml generator
│   ├── components/
│   │   ├── animations/              # LoadingScreen, Confetti, MeltingTransition
│   │   ├── layout/                  # Navbar, Footer
│   │   ├── sections/                # Hero, About, Education, Experience, Skills,
│   │   │                            # Projects, CodingStats, Achievements,
│   │   │                            # Certifications, Research, Contact
│   │   ├── three/                   # MochiBear, IceCreamCone, HeroScene, EnvironmentLighting
│   │   └── ui/                      # AskMochi, RecruiterMode, Modal, SectionHeading
│   ├── data/                        # Centralized portfolio, projects, skills, FAQ data
│   ├── hooks/                       # useDevicePerformance, useMousePosition, useReducedMotion
│   └── lib/                         # validation.ts, utils.ts
├── .env.example
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Key Features

- **Interactive 3D Hero Scene:** Mochi sitting on a giant strawberry scoop with a floating waffle cone, miniature pastel laptop, mouse parallax, and WebGL fallback.
- **Easter Eggs:**
  - Click Mochi 5 times for a pastel confetti shower.
  - Click the cherry on the 3D ice cream cone to cycle through flavors.
  - Click the `DR.` logo 3 times for a hidden message.
- **Quick Profile (Recruiter Mode):** Clean, print-friendly 30-second overview modal with education, skills, internship, featured projects, and coding stats.
- **Ask Mochi Assistant:** Floating bottom-right FAQ assistant grounded in Dhivya's portfolio data with quick section-jump links.
- **Interactive Ice Cream Skills Lab:** 7 flavor scoops (Strawberry, Blueberry, Vanilla, Mint, Chocolate, Lavender, Peach) representing technical domains.
- **Projects & Case Studies:** Featured projects (FactoryOS AI, LifeLink, AI Competitive Intelligence Agent, Smart Air Quality and Health Companion) with detailed modals plus 7 additional repositories.
- **Contact Form:** Validated with Zod + React Hook Form, backed by `/api/contact` (Resend) with a `mailto:` fallback.

---

## Setup & Local Development

```bash
cd Code
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

See `Code/.env.example`:

- `RESEND_API_KEY` — API key from [Resend](https://resend.com) for contact form delivery.
- `CONTACT_TO_EMAIL` — Destination email address for contact form submissions.
- `NEXT_PUBLIC_SHOW_PHONE` — Set to `"true"` to display the phone number publicly (default `"false"`).
- `NEXT_PUBLIC_SITE_URL` — Deployed site URL for `sitemap.xml` and `robots.txt`.

---

## Deployment

Live at: [https://dhivyadharshini-verse.vercel.app/](https://dhivyadharshini-verse.vercel.app/)

Deploy the `Code/` directory to **Vercel** (set the Root Directory to `Code` and Framework Preset to `Vite` in Vercel project settings).
