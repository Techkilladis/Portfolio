"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/data";

const ROLES = [
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "ML Builder",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[roleIdx];

    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, deleting, roleIdx]);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 pt-28 pb-16 overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Glow orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[600px] h-[600px] rounded-full pointer-events-none opacity-5"
        style={{
          background: "radial-gradient(circle, #c8fb45 0%, transparent 70%)",
        }}
      />

      {/* Eyebrow */}
      <div
        className="flex items-center gap-3 font-mono text-xs text-accent-lime tracking-[0.14em] uppercase mb-6
          animate-[fadeUp_0.6s_0.1s_ease_both]"
        style={{ opacity: 0, animation: "fadeUp 0.6s 0.1s ease forwards" }}
      >
        <span className="block w-8 h-px bg-accent-lime" />
        Available for internship · May 2026
      </div>

      {/* Main headline */}
      <h1
        className="font-sans font-extrabold leading-[0.95] tracking-[-0.04em] mb-6"
        style={{
          fontSize: "clamp(3.2rem, 8vw, 7rem)",
          opacity: 0,
          animation: "fadeUp 0.7s 0.25s ease forwards",
        }}
      >
        Suriya<br />
        <span className="text-text-secondary">Narayanan</span>{" "}
        <span className="text-accent-lime">K G</span>
      </h1>

      {/* Typewriter subtitle */}
      <div
        className="font-mono text-sm md:text-base text-text-secondary mb-4 tracking-wide h-6"
        style={{ opacity: 0, animation: "fadeUp 0.7s 0.4s ease forwards" }}
      >
        <span className="text-accent-lime/60">{">"} </span>
        {displayed}
        <span className="inline-block w-0.5 h-4 bg-accent-lime ml-0.5 animate-blink align-middle" />
      </div>

      {/* Description */}
      <p
        className="max-w-lg font-mono font-light text-sm text-text-secondary leading-relaxed mb-10"
        style={{ opacity: 0, animation: "fadeUp 0.7s 0.5s ease forwards" }}
      >
        CS student (VIT Chennai + IIT Madras BS Data Science) building production-ready web apps with React/Next.js + Node/Express, and ML systems with measurable results.
      </p>

      {/* CTA */}
      <div
        className="flex flex-wrap gap-4"
        style={{ opacity: 0, animation: "fadeUp 0.7s 0.6s ease forwards" }}
      >
        <button onClick={() => scrollTo("#projects")} className="btn-primary">
          View My Work
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17l9.2-9.2M17 17V7H7" />
          </svg>
        </button>
        <button onClick={() => scrollTo("#contact")} className="btn-secondary">
          Get In Touch
        </button>
      </div>

      {/* Stats — bottom right */}
      <div
        className="absolute right-8 md:right-16 bottom-12 flex flex-col items-end gap-5"
        style={{ opacity: 0, animation: "fadeIn 1s 0.9s ease forwards" }}
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="text-right">
            <span className="block font-sans font-extrabold text-3xl text-text-primary leading-none">
              {stat.value}
            </span>
            <span className="font-mono text-[0.65rem] text-text-muted tracking-[0.12em] uppercase">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0, animation: "fadeIn 1s 1.2s ease forwards" }}
      >
        <span className="font-mono text-[0.6rem] text-text-muted tracking-[0.15em] uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent" />
      </div>
    </section>
  );
}
