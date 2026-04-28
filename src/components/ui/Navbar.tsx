"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        "flex items-center justify-between px-8 md:px-16 py-5",
        scrolled
          ? "bg-bg-primary/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      )}
    >
      {/* Logo */}
      <span className="font-mono text-sm text-accent-lime tracking-[0.1em] uppercase font-bold">
        Suriya
      </span>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-10">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <button
              onClick={() => handleNav(item.href)}
              className="font-mono text-[0.72rem] text-text-secondary tracking-[0.1em] uppercase
                hover:text-accent-lime transition-colors duration-200"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Hire me pill */}
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          handleNav("#contact");
        }}
        className="hidden md:inline-flex items-center gap-2 px-4 py-2
          border border-accent-lime/40 text-accent-lime font-mono text-[0.68rem]
          tracking-[0.1em] uppercase transition-all duration-200
          hover:bg-accent-lime/10 hover:border-accent-lime"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-pulse" />
        May 2026
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span
          className={cn(
            "block w-5 h-px bg-text-primary transition-all duration-300",
            menuOpen && "rotate-45 translate-y-2"
          )}
        />
        <span
          className={cn(
            "block w-5 h-px bg-text-primary transition-all duration-300",
            menuOpen && "opacity-0"
          )}
        />
        <span
          className={cn(
            "block w-5 h-px bg-text-primary transition-all duration-300",
            menuOpen && "-rotate-45 -translate-y-2"
          )}
        />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg-primary border-b border-border md:hidden">
          <ul className="flex flex-col py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => handleNav(item.href)}
                  className="w-full text-left px-8 py-3 font-mono text-xs
                    text-text-secondary tracking-[0.1em] uppercase
                    hover:text-accent-lime hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
