"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

export default function Projects() {
  const ref = useReveal();
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="projects" className="py-24 px-8 md:px-16 bg-bg-secondary">
      <div ref={ref} className="reveal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="section-tag">03 — Projects</p>
            <h2
              className="font-sans font-extrabold tracking-[-0.03em] leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              What I&apos;ve built
            </h2>
          </div>
          <p className="font-mono text-xs text-text-muted max-w-xs leading-relaxed">
            A selection of projects spanning OCR, security, and full-stack engineering.
          </p>
        </div>

        {/* Card stack */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {PROJECTS.map((project, i) => {
              const isActive = active === i;
              const top = 96 + i * 22; // creates the stacked "deck" feel while scrolling

              return (
                <article
                  key={project.num}
                  className={cn(
                    "relative group border border-border bg-bg-secondary overflow-hidden",
                    "transition-colors duration-300",
                    "p-7 md:p-8",
                    "mb-6 md:mb-10",
                    "md:sticky",
                    isActive && "bg-bg-surface border-border-hover"
                  )}
                  style={{ top, zIndex: i + 1 }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  {/* Top accent line */}
                  <div
                    className={cn(
                      "absolute top-0 left-0 right-0 h-0.5 bg-accent-lime",
                      "origin-left transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />

                  <div className="flex items-start justify-between gap-6 mb-6">
                    <div>
                      <span className="font-mono text-[0.62rem] text-text-muted tracking-[0.1em]">
                        {project.num}
                      </span>
                      <h3 className="mt-2 font-sans font-bold text-[1.1rem] md:text-[1.25rem] text-text-primary leading-tight">
                        {project.title}
                      </h3>
                    </div>

                    <a
                      href={project.href ?? "#"}
                      target={project.href ? "_blank" : undefined}
                      rel={project.href ? "noopener noreferrer" : undefined}
                      className={cn(
                        "shrink-0 font-mono text-[0.65rem] text-accent-lime tracking-[0.1em]",
                        "transition-all duration-200",
                        isActive ? "opacity-100 translate-x-0" : "opacity-60 translate-x-0",
                        project.href ? "hover:opacity-100" : "pointer-events-none opacity-30"
                      )}
                    >
                      ↗ View
                    </a>
                  </div>

                  <p className="font-mono font-light text-xs text-text-secondary leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <span key={s} className="stack-pill">
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* subtle glow */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -inset-24 opacity-0 transition-opacity duration-300",
                      isActive && "opacity-100"
                    )}
                    style={{
                      background: "radial-gradient(circle, rgba(200,251,69,0.10) 0%, transparent 60%)",
                    }}
                  />
                </article>
              );
            })}
          </div>
        </div>

        {/* Footer link */}
        <div className="mt-8 text-center">
          <a
            href="https://github.com/Techkilladis"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted
              hover:text-accent-lime transition-colors duration-200 tracking-[0.08em]"
          >
            View all on GitHub
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
