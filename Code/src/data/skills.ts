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
    skills: ["Python", "Java (Basics)", "JavaScript", "SQL"],
  },
  {
    id: "blueberry",
    flavor: "Blueberry",
    category: "Artificial Intelligence",
    colorName: "Blueberry Blue",
    hex: "#A9C9FF",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Large Language Models",
      "Agentic AI",
      "Multi-Agent Systems",
      "LangChain",
      "LangGraph",
      "OpenCV",
      "Sentence Transformers",
      "Predictive Analytics",
      "Predictive Maintenance",
      "Anomaly Detection",
      "Remaining Useful Life Prediction",
    ],
  },
  {
    id: "vanilla",
    flavor: "Vanilla",
    category: "Frontend Development",
    colorName: "Vanilla Cream",
    hex: "#FFF1D6",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Web Development"],
  },
  {
    id: "mint",
    flavor: "Mint",
    category: "Backend Development",
    colorName: "Mint Green",
    hex: "#BCEAD5",
    skills: [
      "Python",
      "Flask",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Authentication and Authorization",
    ],
  },
  {
    id: "chocolate",
    flavor: "Chocolate",
    category: "Databases",
    colorName: "Chocolate Brown",
    hex: "#694437",
    skills: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    id: "lavender",
    flavor: "Lavender",
    category: "Core Computer Science",
    colorName: "Soft Lavender",
    hex: "#D8C5FF",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Database Management Systems",
      "Problem Solving",
      "Cloud Computing",
    ],
  },
  {
    id: "peach",
    flavor: "Peach",
    category: "Tools and Technologies",
    colorName: "Peach",
    hex: "#FFD2B8",
    skills: ["Visual Studio Code", "GitHub", "Google Colab", "Canva", "Figma"],
  },
];
