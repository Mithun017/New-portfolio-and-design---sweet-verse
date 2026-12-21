export interface ResearchIsland {
  id: string;
  title: string;
  description: string;
  topics: string[];
  accentHex: string;
}

export const RESEARCH_ISLANDS: ResearchIsland[] = [
  {
    id: "currently-learning",
    title: "Currently Learning",
    description:
      "Deepening my knowledge across artificial intelligence, cloud architectures, and scalable backend engineering.",
    topics: [
      "Machine Learning",
      "Generative AI",
      "Large Language Models",
      "Agentic AI",
      "Multi-Agent Systems",
      "Cloud Computing",
      "Computer Vision",
      "Advanced Data Structures and Algorithms",
      "Backend Engineering",
    ],
    accentHex: "#D8C5FF",
  },
  {
    id: "currently-building",
    title: "Currently Building",
    description:
      "Designing and shipping intelligent full-stack software solutions powered by LLMs and multi-agent workflows.",
    topics: [
      "AI-powered web applications",
      "Multi-agent intelligent systems",
      "LLM-based applications",
      "Full-stack software solutions",
      "Predictive analytics applications",
    ],
    accentHex: "#A9C9FF",
  },
  {
    id: "currently-exploring",
    title: "Currently Exploring",
    description:
      "Investigating responsible AI practices, industrial predictive maintenance, and semantic text processing.",
    topics: [
      "Responsible and Safe AI",
      "Intelligent Automation",
      "Cloud-based AI applications",
      "Industrial Artificial Intelligence",
      "Predictive Maintenance",
      "Semantic Text Processing",
      "Technology for Social Impact",
    ],
    accentHex: "#FFB7CE",
  },
  {
    id: "interested-in",
    title: "Interested In",
    description:
      "Actively seeking impactful internships, research collaborations, hackathons, and open-source opportunities.",
    topics: [
      "Artificial Intelligence Internships",
      "Machine Learning Internships",
      "Generative AI Development",
      "Cloud Computing Opportunities",
      "Full Stack Development",
      "Software Engineering",
      "Research Collaborations",
      "Hackathons",
      "Open Source Contributions",
    ],
    accentHex: "#BCEAD5",
  },
];
