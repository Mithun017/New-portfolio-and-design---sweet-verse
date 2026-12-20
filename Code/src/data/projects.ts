export interface FeaturedProject {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  categories: string[];
  description: string;
  problem?: string;
  solution?: string;
  features: string[];
  role?: string;
  technologies: string[];
  github?: string;
  themeColor: string;
  accentHex: string;
  sceneType: "factory" | "lifelink" | "intelligence" | "airquality";
}

export interface AdditionalProject {
  name: string;
  github: string;
  tag: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "factoryos-ai",
    number: "01",
    name: "FactoryOS AI",
    subtitle: "Multi-Agent Smart Manufacturing Platform",
    categories: ["Artificial Intelligence", "Industrial AI", "Multi-Agent Systems"],
    description:
      "FactoryOS AI is an intelligent manufacturing platform designed to support industrial monitoring, predictive maintenance and equipment health analysis. The platform brings together five specialized AI agents using LangGraph to coordinate equipment monitoring, identify anomalies and support maintenance decisions.",
    problem:
      "Unexpected equipment failures can disrupt manufacturing operations and increase maintenance requirements.",
    solution:
      "A coordinated multi-agent system that analyzes equipment health information and supports predictive maintenance planning.",
    features: [
      "Five specialized AI agents",
      "LangGraph-based orchestration",
      "Equipment health monitoring",
      "Predictive maintenance",
      "Anomaly detection",
      "Remaining Useful Life prediction",
      "Manufacturing decision support",
    ],
    role: "AI & Full Stack Developer",
    technologies: ["Python", "LangGraph", "Multi-Agent Systems", "Predictive Analytics"],
    github: "https://github.com/DhivyaDharshini-05/FactoryOS-AI",
    themeColor: "Blueberry & Lavender",
    accentHex: "#A9C9FF",
    sceneType: "factory",
  },
  {
    id: "lifelink",
    number: "02",
    name: "LifeLink",
    subtitle: "Blood Donation Management System",
    categories: ["Healthcare", "Full Stack Development", "Social Impact"],
    description:
      "LifeLink is a full-stack healthcare application designed to simplify blood donation management by connecting donors, recipients, hospitals and administrators. Developed during my MERN Stack internship at AlgoTutor, the platform brings blood requests, donor matching, emergency notifications and inventory management into a centralized application.",
    problem:
      "Coordinating blood requests and identifying available donors can be challenging during urgent situations.",
    solution:
      "A centralized platform for managing donor information, blood requests, hospital coordination and blood inventory.",
    features: [
      "Role-based authentication",
      "Donor matching",
      "Emergency blood requests",
      "Emergency notifications",
      "Blood inventory management",
      "Hospital management",
      "Blood drive management",
    ],
    role: "Full Stack Developer",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript", "REST APIs"],
    github: "https://github.com/DhivyaDharshini-05/Blood_Donation-main",
    themeColor: "Strawberry Pink & Vanilla",
    accentHex: "#FFB7CE",
    sceneType: "lifelink",
  },
  {
    id: "ai-competitive-intelligence",
    number: "03",
    name: "AI Competitive Intelligence Agent",
    subtitle: "AI-Powered Market and Competitor Analysis",
    categories: ["Generative AI", "Business Intelligence", "LLM Applications"],
    description:
      "An AI-powered web application that uses Large Language Models to analyze competitor information, identify market insights and support strategic business decisions. The project explores how Generative AI can simplify competitive research and organize complex business information into useful insights.",
    features: [
      "LLM-powered competitor analysis",
      "Market intelligence generation",
      "Competitor data analysis",
      "Strategic decision support",
      "Interactive web interface",
    ],
    role: "LLM & Full Stack Developer",
    technologies: ["JavaScript", "Generative AI", "Large Language Models", "Web Development"],
    github: "https://github.com/DhivyaDharshini-05/AI_Competitive_Intelligence_Agent",
    themeColor: "Mint Green & Blueberry",
    accentHex: "#BCEAD5",
    sceneType: "intelligence",
  },
  {
    id: "smart-air-quality",
    number: "04",
    name: "Smart Air Quality and Health Companion",
    subtitle: "Environmental and Health Monitoring",
    categories: ["Environmental Technology", "Healthcare", "Hackathon"],
    description:
      "A project developed for the Sakthi Hackathon to explore how environmental awareness and air quality information can support healthier everyday decisions. The project qualified for the second round at Dr. Mahalingam College of Engineering and Technology.",
    features: [
      "Air quality monitoring",
      "Environmental awareness",
      "Health and safety",
      "Technology for social impact",
    ],
    technologies: ["Environmental Tech", "Health Monitoring", "Hackathon"],
    themeColor: "Mint Green & Sky Blue",
    accentHex: "#A9C9FF",
    sceneType: "airquality",
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    name: "Pocket Buddy",
    github: "https://github.com/DhivyaDharshini-05/Pocket_Buddy",
    tag: "Personal Assistant",
  },
  {
    name: "AI Finance Management System",
    github: "https://github.com/DhivyaDharshini-05/AI-Finance-Management-System",
    tag: "AI & Finance",
  },
  {
    name: "Dynamic Safe Navigation",
    github: "https://github.com/DhivyaDharshini-05/Dynamic_Safe_Navigation",
    tag: "Safety & Navigation",
  },
  {
    name: "Edge AI Vehicle Health",
    github: "https://github.com/DhivyaDharshini-05/EdgeAI_vehicle_health",
    tag: "Edge AI",
  },
  {
    name: "Education Chatbot",
    github: "https://github.com/DhivyaDharshini-05/Education_chatbot",
    tag: "EdTech AI",
  },
  {
    name: "Office Management System",
    github: "https://github.com/DhivyaDharshini-05/Office-Management-System",
    tag: "Full Stack",
  },
  {
    name: "FURNISTORM",
    github: "https://github.com/DhivyaDharshini-05/FURNISTORM",
    tag: "Web Application",
  },
];

export const ALL_REPOSITORIES_URL = "https://github.com/DhivyaDharshini-05?tab=repositories";
