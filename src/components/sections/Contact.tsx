"use client";

import { useState } from "react";
import { CONTACT_LINKS } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

export default function Contact() {
  const ref = useReveal();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("kobulasuriya@gmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" className="py-32 px-8 md:px-16 bg-bg-tertiary">
      <div ref={ref} className="reveal max-w-2xl mx-auto text-center">
        <p className="section-tag justify-center">04 — Contact</p>

        <h2
          className="font-sans font-extrabold tracking-[-0.04em] leading-[1.0] mb-6"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          Let&apos;s build something{" "}
          <span className="text-accent-lime">useful.</span>
        </h2>

        <p className="font-mono font-light text-sm text-text-secondary leading-relaxed mb-12 max-w-md mx-auto">
          If you&apos;re hiring interns for frontend, full-stack, or backend roles, I&apos;d love
          to contribute. Share the problem — I&apos;ll ship a clean, reliable solution.
        </p>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {CONTACT_LINKS.map((link) =>
            link.primary ? (
              <button
                key={link.label}
                onClick={copyEmail}
                className={cn(
                  "btn-primary relative overflow-hidden",
                  "min-w-[220px] justify-center"
                )}
              >
                {copied ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    {link.label}
                  </>
                )}
              </button>
            ) : (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {link.label}
              </a>
            )
          )}
        </div>

        {/* Availability status */}
        <div className="inline-flex items-center gap-3 px-5 py-3 border border-border rounded-full">
          <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse" />
          <span className="font-mono text-xs text-text-secondary tracking-[0.08em]">
            Open to remote / relocation · Internship from May 2026
          </span>
        </div>
      </div>
    </section>
  );
}
