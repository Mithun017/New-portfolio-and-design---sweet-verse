export interface FeaturedProject {
  id: string;
  number: string;
  year?: string;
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
    id: "ai-competitive-intelligence",
    number: "01",
    year: "2026",
    name: "AI Competitive Intelligence Agent",
    subtitle: "LLM-Powered Market Intelligence and Competitor Analysis",
    categories: ["Generative AI", "Agentic AI", "Business Intelligence"],
    description:
      "The AI Competitive Intelligence Agent is designed to simplify competitive research through intelligent data analysis and natural language processing. The application combines Large Language Models, Sentence Transformers and web technologies to interpret competitor information and generate meaningful business insights.",
    problem:
      "Traditional competitor research can involve significant manual effort in gathering, organizing and interpreting business information.",
    solution:
      "An AI-powered application that analyzes competitor data and organizes relevant findings into structured market insights for strategic decision-making.",
    features: [
      "LLM-powered competitor analysis",
      "Market intelligence generation",
      "Semantic text processing",
      "Competitor data interpretation",
      "AI-assisted business research",
      "Strategic decision support",
      "Interactive web interface",
      "REST API integration",
    ],
    role: "AI & Full Stack Developer",
    technologies: [
      "Python",
      "Large Language Models",
      "React.js",
      "Flask",
      "PostgreSQL",
      "Sentence Transformers",
      "REST APIs",
    ],
    github: "https://github.com/DhivyaDharshini-05/AI_Competitive_Intelligence_Agent",
    themeColor: "Mint Green & Blueberry",
    accentHex: "#BCEAD5",
    sceneType: "intelligence",
  },
  {
    id: "factoryos-ai",
    number: "02",
    year: "2025",
    name: "FactoryOS AI",
    subtitle: "Multi-Agent Smart Manufacturing Platform",
    categories: [
      "Artificial Intelligence",
      "Industrial AI",
      "Machine Learning",
      "Multi-Agent Systems",
    ],
    description:
      "FactoryOS AI is an intelligent manufacturing platform designed to support industrial equipment monitoring and predictive maintenance through coordinated multi-agent artificial intelligence. The platform uses LangGraph and LangChain to coordinate five specialized AI agents, enabling equipment health analysis, anomaly detection and maintenance planning.",
    problem:
      "Unexpected equipment failures and reactive maintenance can disrupt manufacturing operations and reduce operational efficiency.",
    solution:
      "A multi-agent AI architecture that analyzes equipment conditions, identifies anomalies and supports predictive maintenance decisions.",
    features: [
      "Five specialized AI agents",
      "LangGraph-based agent orchestration",
      "LangChain integration",
      "Predictive maintenance",
      "Equipment health monitoring",
      "Machine Learning integration",
      "Anomaly detection",
      "Remaining Useful Life prediction",
      "Manufacturing decision support",
      "REST API integration",
    ],
    role: "AI & Full Stack Developer",
    technologies: [
      "Python",
      "LangGraph",
      "LangChain",
      "Machine Learning",
      "PostgreSQL",
      "REST APIs",
    ],
    github: "https://github.com/DhivyaDharshini-05/FactoryOS-AI",
    themeColor: "Blueberry & Lavender",
    accentHex: "#A9C9FF",
    sceneType: "factory",
  },
  {
    id: "lifelink",
    number: "03",
    year: "2025",
    name: "LifeLink",
    subtitle: "Blood Donation Management System",
    categories: ["Healthcare", "Full Stack Development", "Social Impact"],
    description:
      "LifeLink is a MERN stack healthcare application developed to streamline blood donation workflows, improve donor coordination and simplify blood inventory management. The platform provides role-based access, donor matching, blood request management and emergency notification functionality.",
    problem:
      "Finding suitable donors and coordinating blood availability during emergency situations can be challenging.",
    solution:
      "A centralized healthcare application that connects relevant participants and facilitates blood donation, request management and inventory tracking.",
    features: [
      "Role-based authentication",
      "JWT-based authorization",
      "Donor matching",
      "Blood request management",
      "Donor availability management",
      "Emergency notifications",
      "Blood inventory tracking",
      "Hospital management",
      "RESTful API integration",
    ],
    role: "Full Stack Developer",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
      "JWT Authentication",
    ],
    github: "https://github.com/DhivyaDharshini-05/Blood_Donation-main",
    themeColor: "Strawberry Pink & Vanilla",
    accentHex: "#FFB7CE",
    sceneType: "lifelink",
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
