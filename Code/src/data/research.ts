export interface ResearchIsland {
  id: string;
  title: string;
  description: string;
  topics: string[];
  accentHex: string;
}

export const RESEARCH_ISLANDS: ResearchIsland[] = [
  {
    id: "genai-agents",
    title: "Generative AI and Agentic Systems",
    description:
      "Exploring how Large Language Models and coordinated AI agents can collaborate to solve complex problems and automate intelligent workflows.",
    topics: [
      "AI-powered assistants",
      "Multi-agent collaboration",
      "LLM applications",
      "Intelligent workflow automation",
    ],
    accentHex: "#D8C5FF",
  },
  {
    id: "industrial-ai",
    title: "Industrial Artificial Intelligence",
    description:
      "Exploring predictive maintenance, anomaly detection and equipment health monitoring for intelligent manufacturing environments.",
    topics: [
      "Predictive analytics",
      "Equipment monitoring",
      "Industrial AI",
      "Remaining Useful Life prediction",
    ],
    accentHex: "#A9C9FF",
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    description:
      "Strengthening my understanding of backend development, application architecture, APIs and database management.",
    topics: [
      "Backend Engineering",
      "Software Architecture",
      "REST APIs",
      "Database Design",
    ],
    accentHex: "#FFB7CE",
  },
  {
    id: "social-impact",
    title: "Technology for Social Impact",
    description:
      "Exploring how technology can contribute to healthcare, environmental monitoring and safer everyday experiences.",
    topics: [
      "Healthcare applications",
      "Environmental monitoring",
      "Air quality awareness",
      "Health and safety",
    ],
    accentHex: "#BCEAD5",
  },
];
