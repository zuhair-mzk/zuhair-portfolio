"use client";

import { useEffect, useState } from "react";

import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/data/site";

/** Nav order mirrors the section order on the page. */
const navItems = [
  { href: "#experience", label: "Experience" },
  { href: "#ventures", label: "Ventures" },
  { href: "#projects", label: "Projects" },
  { href: "#off-the-clock", label: "Off the clock" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape or when the page jumps to a section.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", close);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled || open
          ? "bg-bg/85 backdrop-blur-md border-b border-line"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-main flex items-center justify-between h-16">
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Zuhair Khan, back to top">
          <Logo />
          <span className="hidden sm:block font-display text-lg font-medium tracking-tight text-fg-strong">
            Zuhair Khan
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-fg-muted">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-fg transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center rounded-full border border-line-strong px-4 py-1.5 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
          >
            Resume
          </a>
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="md:hidden p-2 rounded-full border border-line-strong text-fg-body"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              {open ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-line">
          <div className="container-main flex flex-col py-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base text-fg-body hover:text-accent border-b border-line last:border-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className="py-3 text-base text-accent font-medium"
            >
              Resume ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
