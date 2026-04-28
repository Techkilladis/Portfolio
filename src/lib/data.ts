import type { NavItem, Stat, Skill, Experience, Project, ContactLink } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const STATS: Stat[] = [
  { value: "9.58", label: "CGPA · VIT Chennai (CSE)" },
  { value: "2+", label: "Production roles" },
  { value: "99%", label: "ML model accuracy" },
];

export const SKILLS: Skill[] = [
  { name: "Python", category: "language" },
  { name: "Java", category: "language" },
  { name: "C / C++", category: "language" },
  { name: "JavaScript", category: "language" },
  { name: "TypeScript", category: "language" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML / CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "SQL", category: "backend" },
  { name: "NumPy / Pandas", category: "backend" },
  { name: "Scikit-learn", category: "backend" },
  { name: "Git / GitHub", category: "infra" },
  { name: "Linux", category: "infra" },
];

export const EXPERIENCES: Experience[] = [
  {
    period: "2025 — Present",
    role: "Senior Software Developer",
    company: "Turfingo",
    description:
      "Built reusable UI components with React/TypeScript/Next.js and integrated REST APIs via Node.js/Express to ship features to production. Improved UI modularity and scalability for the platform.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "REST APIs"],
  },
  {
    period: "2024 — Present",
    role: "Web Developer",
    company: "AVR Club, VIT",
    description:
      "Developed frontend pages for a club platform and implemented event listing + registration used by 200+ students. Supported coordination for 10+ annual events through a clean web interface.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

export const PROJECTS: Project[] = [
  {
    num: "001",
    title: "AI OCR Reader",
    description:
      "Teacher-focused tool that converts scanned answer scripts into structured text and runs plagiarism checks to flag high-similarity submissions. Built a 4-stage OCR pipeline (preprocess → extract → clean → structure) and processed 200+ scanned pages.",
    stack: ["Python", "OpenCV", "Tesseract OCR", "Text Similarity"],
    featured: true,
    href: "https://github.com/Techkilladis/OCR",
  },
  {
    num: "002",
    title: "LADA IDS — Intrusion Detection System",
    description:
      "ML-based cybersecurity system to detect attacks in smart vehicle networks. Reached 99% classification accuracy after evaluating multiple models with feature engineering and metrics.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    href: "#",
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  { label: "kobulasuriya@gmail.com", href: "mailto:kobulasuriya@gmail.com", primary: true },
  { label: "Resume ↗", href: "/Suriya%20Narayanan%27s%20Resume.pdf" },
  { label: "GitHub ↗", href: "https://github.com/Techkilladis" },
  { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/suriya-narayanan-087835311" },
  { label: "Phone ↗", href: "tel:+917010408800" },
];
