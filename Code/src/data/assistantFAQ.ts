export interface FAQEntry {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  sectionId?: string;
}

export const ASSISTANT_SUGGESTED_QUESTIONS = [
  "Tell me about Dhivya.",
  "What internships has she completed?",
  "What are her technical skills?",
  "Explain FactoryOS AI.",
  "What are her coding achievements?",
  "Show me her certifications.",
  "Show me her projects.",
  "How can I contact her?",
];

export const ASSISTANT_FALLBACK =
  "I don't have that detail yet. You can reach out to Dhivya directly!";

export const ASSISTANT_FAQ: FAQEntry[] = [
  {
    id: "about",
    question: "Tell me about Dhivya.",
    keywords: ["about", "who", "dhivya", "dhivyadharshini", "background", "college", "education", "hsc"],
    answer:
      "Dhivyadharshini R is a B.Tech Artificial Intelligence and Data Science undergraduate (2024–2028) at Sri Eshwar College of Engineering with a CGPA of 8.1/10 (up to 5th semester) and 90.6% in HSC from Karur Saraswathi Vidyalaya Higher Secondary School.",
    sectionId: "about",
  },
  {
    id: "internship",
    question: "What internships has she completed?",
    keywords: ["intern", "internship", "internships", "algotutor", "experience", "work"],
    answer:
      "She has completed two internships at AlgoTutor: (1) Agentic AI Intern (2026) building the AI Competitive Intelligence Agent with Python, LLMs, Flask, PostgreSQL, Sentence Transformers, and React.js; and (2) MERN Stack Developer Intern (2025) building LifeLink — Blood Donation Management System.",
    sectionId: "experience",
  },
  {
    id: "skills",
    question: "What are her technical skills?",
    keywords: ["skill", "tech", "stack", "language", "python", "java", "react", "flask", "ai", "langgraph", "cloud"],
    answer:
      "Her skills span Python, Java (Basics), JavaScript, SQL; AI/ML (Generative AI, LLMs, Agentic AI, Multi-Agent Systems, LangChain, LangGraph, OpenCV, Sentence Transformers); Frontend (React.js, HTML5, CSS3); Backend (Python, Flask, Node.js, Express.js, REST APIs, JWT); Databases (PostgreSQL, MongoDB); and Cloud Computing.",
    sectionId: "skills",
  },
  {
    id: "factoryos",
    question: "Explain FactoryOS AI.",
    keywords: ["factoryos", "factory", "manufacturing", "multi-agent", "langgraph", "langchain", "rul"],
    answer:
      "FactoryOS AI (2025) is a Multi-Agent Smart Manufacturing Platform built with Python, LangGraph, LangChain, Machine Learning, PostgreSQL, and REST APIs. It coordinates five specialized AI agents for equipment health monitoring, anomaly detection, predictive maintenance, and Remaining Useful Life prediction.",
    sectionId: "projects",
  },
  {
    id: "coding",
    question: "What are her coding achievements?",
    keywords: ["coding", "leetcode", "skillrack", "problems", "rating", "streak", "achievement", "hackathon", "logitech"],
    answer:
      "She has solved 1,660+ problems (360+ on LeetCode, 1,300+ on SkillRack), holds a LeetCode contest rating of 1689 with a 35-day streak, and is an iamneo GenAI Hackathon Finalist, Logitech Women Who Master Second Round Qualifier, and Sakthi Hackathon Second Round Qualifier.",
    sectionId: "coding",
  },
  {
    id: "certifications",
    question: "Show me her certifications.",
    keywords: ["cert", "certificate", "certification", "certifications", "aws", "nptel", "oracle"],
    answer:
      "Her certifications include Oracle Java Certified Course (2025), NPTEL Design and Thinking (2026), AWS Cloud Practitioner (2026), NPTEL Responsible & Safe AI System (2026), and Udemy Data Structures and Algorithms. You can open the Google Drive certificate links in the Certifications section!",
    sectionId: "certifications",
  },
  {
    id: "projects",
    question: "Show me her projects.",
    keywords: ["project", "projects", "build", "built", "portfolio", "lifelink", "intelligence", "github"],
    answer:
      "Her featured projects are AI Competitive Intelligence Agent (2026), FactoryOS AI (2025), LifeLink (2025), and Smart Air Quality and Health Companion, plus 7 more repositories on GitHub (github.com/DhivyaDharshini-05).",
    sectionId: "projects",
  },
  {
    id: "contact",
    question: "How can I contact her?",
    keywords: ["contact", "email", "linkedin", "github", "reach", "connect", "phone", "message", "opportunities"],
    answer:
      "You can email Dhivya at dhivyadharshini051020064@gmail.com, connect on LinkedIn (dhivyadharshini-r-5206a2333) or GitHub (DhivyaDharshini-05), or send a message in the Contact section. She is open to AI, ML, Cloud, and Full Stack internships!",
    sectionId: "contact",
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
