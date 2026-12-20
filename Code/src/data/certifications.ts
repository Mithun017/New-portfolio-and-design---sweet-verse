export interface Certification {
  id: string;
  title: string;
  issuer: string;
  kind: "Certification" | "Workshop";
  accentHex: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "java-udemy",
    title: "Java Programming",
    issuer: "Udemy",
    kind: "Certification",
    accentHex: "#FFB7CE",
  },
  {
    id: "dsa-udemy",
    title: "Data Structures and Algorithms",
    issuer: "Udemy",
    kind: "Certification",
    accentHex: "#A9C9FF",
  },
  {
    id: "design-thinking-nptel",
    title: "Design and Thinking: A Primer",
    issuer: "NPTEL",
    kind: "Certification",
    accentHex: "#D8C5FF",
  },
  {
    id: "uiux-rathinam",
    title: "Introduction to UI/UX",
    issuer: "Rathinam Group of Institutions",
    kind: "Workshop",
    accentHex: "#BCEAD5",
  },
];
