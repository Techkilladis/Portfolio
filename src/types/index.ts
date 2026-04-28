export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Skill {
  name: string;
  category: "language" | "frontend" | "backend" | "infra";
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
}

export interface Project {
  num: string;
  title: string;
  description: string;
  stack: string[];
  href?: string;
  featured?: boolean;
}

export interface ContactLink {
  label: string;
  href: string;
  primary?: boolean;
}
