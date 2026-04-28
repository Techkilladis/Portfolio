"use client";

import { useState } from "react";
import { EXPERIENCES } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

export default function Experience() {
  const ref = useReveal();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="experience" className="py-24 px-8 md:px-16 bg-bg-primary">
      <div ref={ref} className="reveal">
        <p className="section-tag">02 — Work</p>
        <h2
          className="font-sans font-extrabold tracking-[-0.03em] leading-tight mb-12"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Where I&apos;ve been
        </h2>

        <div className="border-t border-border">
          {EXPERIENCES.map((exp, i) => (
            <div
              key={exp.company}
              className={cn(
                "group grid md:grid-cols-[180px_1fr] gap-6 md:gap-12 py-8 border-b border-border",
                "cursor-default transition-colors duration-300",
                hovered === i && "bg-white/[0.015]"
              )}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Period */}
              <div className="pt-0.5">
                <span className="font-mono text-[0.7rem] text-text-muted tracking-[0.08em]">
                  {exp.period}
                </span>
              </div>

              {/* Content */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="font-sans font-bold text-lg text-text-primary">{exp.role}</h3>
                  {/* Arrow appears on hover */}
                  <span
                    className={cn(
                      "font-mono text-xs text-accent-lime mt-1 transition-all duration-200",
                      hovered === i ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                    )}
                  >
                    ↗
                  </span>
                </div>

                <p className="font-mono text-xs text-accent-blue tracking-[0.06em] mb-3">
                  {exp.company}
                </p>

                <p className="font-mono font-light text-sm text-text-secondary leading-relaxed mb-4">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className={cn("tag-pill", hovered === i && "border-border-hover text-text-secondary")}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Download CV */}
        <div className="mt-8 flex justify-end">
          <a
            href="/Suriya%20Narayanan%27s%20Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted
              hover:text-accent-lime transition-colors duration-200 tracking-[0.08em]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download full résumé
          </a>
        </div>
      </div>
    </section>
  );
}
