export interface FAQEntry {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  sectionId?: string;
}

export const ASSISTANT_SUGGESTED_QUESTIONS = [
  "Tell me about Dhivya.",
  "What are her technical skills?",
  "Explain FactoryOS AI.",
  "Tell me about her internship.",
  "What are her coding achievements?",
  "What opportunities is she looking for?",
  "How can I contact her?",
  "Show me her projects.",
];

export const ASSISTANT_FALLBACK =
  "I don't have that detail yet. You can reach out to Dhivya directly!";

export const ASSISTANT_FAQ: FAQEntry[] = [
  {
    id: "about",
    question: "Tell me about Dhivya.",
    keywords: ["about", "who", "dhivya", "dhivyadharshini", "background", "college", "education"],
    answer:
      "Dhivyadharshini R is an Artificial Intelligence and Data Science undergraduate (2024–2028) at Sri Eshwar College of Engineering with a CGPA of 8.16/10. She is passionate about Generative AI, multi-agent systems, predictive analytics, and full-stack development.",
    sectionId: "about",
  },
  {
    id: "skills",
    question: "What are her technical skills?",
    keywords: ["skill", "tech", "stack", "language", "java", "react", "node", "ai", "langgraph"],
    answer:
      "Her skills span Programming Languages (Java, JavaScript, SQL), Artificial Intelligence (Generative AI, LLMs, Agentic AI, Multi-Agent Systems, LangGraph, Predictive Analytics), Frontend (React.js, HTML5, CSS3), Backend (Node.js, Express.js, FastAPI, REST APIs), Databases (MongoDB, MySQL), CS Fundamentals, and Tools (GitHub, Figma, Canva).",
    sectionId: "skills",
  },
  {
    id: "factoryos",
    question: "Explain FactoryOS AI.",
    keywords: ["factoryos", "factory", "manufacturing", "multi-agent", "langgraph", "rul"],
    answer:
      "FactoryOS AI is a Multi-Agent Smart Manufacturing Platform built with Python and LangGraph. It coordinates five specialized AI agents for equipment health monitoring, anomaly detection, predictive maintenance, and Remaining Useful Life (RUL) prediction.",
    sectionId: "projects",
  },
  {
    id: "internship",
    question: "Tell me about her internship.",
    keywords: ["intern", "internship", "algotutor", "experience", "lifelink", "work"],
    answer:
      "She worked as a MERN Stack Developer Intern at AlgoTutor, where she built LifeLink — a full-stack Blood Donation Management System connecting donors, recipients, hospitals, and administrators with role-based auth, donor matching, emergency notifications, and inventory management.",
    sectionId: "experience",
  },
  {
    id: "coding",
    question: "What are her coding achievements?",
    keywords: ["coding", "leetcode", "skillrack", "problems", "rating", "streak", "achievement", "hackathon"],
    answer:
      "She has solved 1,650+ coding problems (350+ on LeetCode and 1,300+ on SkillRack), holds a LeetCode contest rating of 1689, and achieved a 35-day coding streak. She is also a GenAI Hackathon Finalist (iamneo) and Sakthi Hackathon Second Round Qualifier.",
    sectionId: "coding",
  },
  {
    id: "opportunities",
    question: "What opportunities is she looking for?",
    keywords: ["opportunity", "opportunities", "hire", "looking", "role", "job", "internship"],
    answer:
      "Dhivya is open to Artificial Intelligence Internships, Machine Learning Internships, Generative AI Development, Full Stack Development, Software Engineering, Research Collaborations, Hackathons, and Open Source Contributions.",
    sectionId: "contact",
  },
  {
    id: "contact",
    question: "How can I contact her?",
    keywords: ["contact", "email", "reach", "connect", "github", "leetcode", "message"],
    answer:
      "You can reach Dhivya via email at dhivyadharshini051020064@gmail.com, use the contact form in the Contact section, or connect on GitHub (DhivyaDharshini-05) and LeetCode (Dhivyadharshini_123).",
    sectionId: "contact",
  },
  {
    id: "projects",
    question: "Show me her projects.",
    keywords: ["project", "projects", "build", "built", "portfolio", "lifelink", "air quality"],
    answer:
      "Her featured projects include FactoryOS AI (Multi-Agent Smart Manufacturing), LifeLink (Blood Donation Management System), AI Competitive Intelligence Agent, and Smart Air Quality and Health Companion, plus 7 more repositories on GitHub!",
    sectionId: "projects",
  },
];

export function findFAQAnswer(query: string): FAQEntry | null {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return null;

  let bestMatch: FAQEntry | null = null;
  let bestScore = 0;

  for (const entry of ASSISTANT_FAQ) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  return bestScore > 0 ? bestMatch : null;
}
