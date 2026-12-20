export interface Achievement {
  id: string;
  title: string;
  subtitle?: string;
  organizer?: string;
  description: string;
  accentHex: string;
  badge: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "genai-hackathon",
    title: "GenAI Hackathon Finalist",
    organizer: "iamneo",
    description:
      "Reached the finalist stage of the GenAI Hackathon, exploring practical applications of Generative AI.",
    accentHex: "#D8C5FF",
    badge: "Finalist",
  },
  {
    id: "sakthi-hackathon",
    title: "Sakthi Hackathon",
    subtitle: "Second Round Qualifier",
    organizer: "Dr. Mahalingam College of Engineering and Technology",
    description:
      "Qualified for the second round with the project Smart Air Quality and Health Companion.",
    accentHex: "#BCEAD5",
    badge: "Qualifier",
  },
  {
    id: "coding-problems",
    title: "1,650+ Coding Problems Solved",
    description:
      "Consistent algorithmic problem-solving practice across LeetCode and SkillRack.",
    accentHex: "#FFB7CE",
    badge: "1,650+ Solved",
  },
  {
    id: "leetcode-rating",
    title: "LeetCode Contest Rating — 1689",
    description:
      "Developed competitive programming skills through algorithmic challenges and coding contests.",
    accentHex: "#A9C9FF",
    badge: "1689 Rating",
  },
  {
    id: "coding-streak",
    title: "35-Day Coding Streak",
    description:
      "Maintained consistent coding practice on LeetCode for 35 consecutive days.",
    accentHex: "#FFD2B8",
    badge: "35 Days",
  },
  {
    id: "uiux-workshop",
    title: "Introduction to UI/UX Workshop",
    organizer: "Rathinam Group of Institutions",
    description:
      "Completed an introductory workshop focused on UI/UX design principles and user-centered thinking.",
    accentHex: "#FFF1D6",
    badge: "Workshop",
  },
];
