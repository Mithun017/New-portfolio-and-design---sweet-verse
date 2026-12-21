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
      "Selected as a finalist in the GenAI Hackathon organized by iamneo, exploring innovative applications of Generative Artificial Intelligence.",
    accentHex: "#D8C5FF",
    badge: "Finalist",
  },
  {
    id: "women-who-master",
    title: "Women Who Master Hackathon",
    subtitle: "Second Round Qualifier",
    organizer: "Logitech",
    description:
      "Shortlisted for the second round of the Women Who Master Hackathon, an initiative by Logitech.",
    accentHex: "#FFB7CE",
    badge: "Second Round",
  },
  {
    id: "sakthi-hackathon",
    title: "Sakthi Hackathon",
    subtitle: "Second Round Qualifier",
    organizer: "Dr. Mahalingam College of Engineering and Technology",
    description:
      "Shortlisted for the second round of the Sakthi Hackathon with the Smart Air Quality and Health Companion project.",
    accentHex: "#BCEAD5",
    badge: "Qualifier",
  },
  {
    id: "coding-problems",
    title: "1,660+ Programming Problems Solved",
    description:
      "Solved over 1,660 programming problems across LeetCode (360+) and SkillRack (1,300+) through consistent algorithmic practice.",
    accentHex: "#FFB7CE",
    badge: "1,660+ Solved",
  },
  {
    id: "leetcode-rating",
    title: "LeetCode Contest Rating — 1689",
    description:
      "Achieved a LeetCode contest rating of 1689 through competitive programming and algorithmic problem-solving.",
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
