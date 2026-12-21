export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  kind: "Certification" | "Workshop";
  accentHex: string;
  url?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "oracle-java",
    title: "Oracle Java Certified Course",
    issuer: "Oracle",
    year: "2025",
    kind: "Certification",
    accentHex: "#FFB7CE",
  },
  {
    id: "design-thinking-nptel",
    title: "Design and Thinking",
    issuer: "NPTEL",
    year: "2026",
    kind: "Certification",
    accentHex: "#D8C5FF",
    url: "https://drive.google.com/file/d/1YON0Q2gV5IwwYMLj9RMQFMfbpYg-6jYY/view?usp=drive_link",
  },
  {
    id: "aws-cloud-practitioner",
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    year: "2026",
    kind: "Certification",
    accentHex: "#A9C9FF",
    url: "https://drive.google.com/drive/folders/1C8ua2RAvSzjlbz1DFIViPMfUG0Xs_zn1?usp=sharing",
  },
  {
    id: "responsible-safe-ai-nptel",
    title: "Responsible & Safe AI System",
    issuer: "NPTEL",
    year: "2026",
    kind: "Certification",
    accentHex: "#BCEAD5",
    url: "https://drive.google.com/drive/folders/1M9V0Ymmsq5hXU5QBOUhgyx61L5aRht3L?usp=sharing",
  },
  {
    id: "dsa-udemy",
    title: "Data Structures and Algorithms",
    issuer: "Udemy",
    kind: "Certification",
    accentHex: "#FFD2B8",
  },
  {
    id: "uiux-rathinam",
    title: "Introduction to UI/UX",
    issuer: "Rathinam Group of Institutions",
    kind: "Workshop",
    accentHex: "#FFF1D6",
  },
];
