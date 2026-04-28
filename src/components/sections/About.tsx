"use client";

import { useState } from "react";
import { SKILLS } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types";

const CATEGORIES: { key: Skill["category"] | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "language", label: "Languages" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "infra", label: "Infra" },
];

export default function About() {
  const ref = useReveal();
  const [activeCategory, setActiveCategory] = useState<Skill["category"] | "all">("all");

  const filtered =
    activeCategory === "all"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="about" className="py-24 px-8 md:px-16 bg-bg-secondary">
      <div ref={ref} className="reveal">
        <p className="section-tag">01 — About</p>
        <h2 className="font-sans font-extrabold tracking-[-0.03em] leading-tight mb-12"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
          Who I am
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Bio */}
          <div className="space-y-5 font-mono font-light text-sm text-text-secondary leading-relaxed">
            <p>
              I&apos;m Suriya Narayanan K G, a Computer Science student at VIT Chennai
              and an IIT Madras BS Data Science student, with experience building
              production web features and ML systems with measurable accuracy.
            </p>
            <p>
              I work across the stack — React/Next.js on the frontend and
              Node.js/Express + REST APIs on the backend — with a focus on clean UI,
              reliable integration, and scalable components.
            </p>
            <p>
              I&apos;m currently looking for software engineering internships from
              May 2026 (2–6 months) where I can contribute fast, learn from strong
              teams, and ship work that makes it to users.
            </p>

            {/* Signature detail */}
            <div className="pt-4 flex items-center gap-4 border-t border-border">
              <div>
                <p className="font-mono text-[0.65rem] text-text-muted tracking-[0.12em] uppercase mb-1">Currently</p>
                <p className="font-mono text-xs text-accent-lime">Senior Software Developer @ Turfingo</p>
              </div>
              <div className="w-px h-8 bg-border" />
              <div>
                <p className="font-mono text-[0.65rem] text-text-muted tracking-[0.12em] uppercase mb-1">Based in</p>
                <p className="font-mono text-xs text-text-primary">Chennai, India</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <p className="font-mono text-[0.65rem] text-text-muted tracking-[0.12em] uppercase mb-4">
              // Tech Stack
            </p>

            {/* Category filter */}
            <div className="flex flex-wrap gap-2 mb-5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={cn(
                    "font-mono text-[0.62rem] tracking-[0.08em] uppercase px-3 py-1.5 border transition-all duration-200",
                    activeCategory === cat.key
                      ? "border-accent-lime text-accent-lime bg-accent-lime/10"
                      : "border-border text-text-muted hover:border-border-hover hover:text-text-secondary"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Skill grid */}
            <div className="grid grid-cols-2 gap-1.5">
              {filtered.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2.5 px-3 py-2.5 border border-border
                    font-mono text-xs text-text-secondary
                    hover:border-accent-lime/40 hover:text-accent-lime hover:bg-accent-lime/5
                    transition-all duration-200 cursor-default group"
                >
                  <span className="text-accent-lime text-[0.6rem] group-hover:translate-x-0.5 transition-transform">▸</span>
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
