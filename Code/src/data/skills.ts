export interface SkillFlavor {
  id: string;
  flavor: string;
  category: string;
  colorName: string;
  hex: string;
  skills: string[];
}

export const SKILL_FLAVORS: SkillFlavor[] = [
  {
    id: "strawberry",
    flavor: "Strawberry",
    category: "Programming Languages",
    colorName: "Pastel Pink",
    hex: "#FFB7CE",
    skills: ["Java", "JavaScript", "SQL"],
  },
  {
    id: "blueberry",
    flavor: "Blueberry",
    category: "Artificial Intelligence",
    colorName: "Blueberry Blue",
    hex: "#A9C9FF",
    skills: [
      "Generative AI",
      "Large Language Models",
      "Agentic AI",
      "Multi-Agent Systems",
      "LangGraph",
      "Predictive Analytics",
      "Anomaly Detection",
      "Predictive Maintenance",
      "Remaining Useful Life Prediction",
    ],
  },
  {
    id: "vanilla",
    flavor: "Vanilla",
    category: "Frontend Development",
    colorName: "Vanilla Cream",
    hex: "#FFF1D6",
    skills: ["React.js", "HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
  },
  {
    id: "mint",
    flavor: "Mint",
    category: "Backend Development",
    colorName: "Mint Green",
    hex: "#BCEAD5",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Authentication", "Authorization"],
  },
  {
    id: "chocolate",
    flavor: "Chocolate",
    category: "Databases",
    colorName: "Chocolate Brown",
    hex: "#694437",
    skills: ["MongoDB", "MySQL", "SQL", "Database Design"],
  },
  {
    id: "lavender",
    flavor: "Lavender",
    category: "Computer Science Fundamentals",
    colorName: "Soft Lavender",
    hex: "#D8C5FF",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Problem Solving",
    ],
  },
  {
    id: "peach",
    flavor: "Peach",
    category: "Development and Design Tools",
    colorName: "Peach",
    hex: "#FFD2B8",
    skills: ["GitHub", "Figma", "Canva", "Design Thinking", "UI/UX Design"],
  },
];
