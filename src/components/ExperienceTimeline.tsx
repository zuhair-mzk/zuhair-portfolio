"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "@/data/experience";
import Image from "next/image";
import OrgLogo from "./OrgLogo";

/** Short labels for the timeline track. */
const shortName: Record<string, string> = {
  "telMAX Inc.": "telMAX",
  "LUCA Theory": "LUCA Theory",
  "Mohawk Medbuy Corporation": "Mohawk Medbuy",
  "University of Toronto Schools": "UTS",
  "Offline Social Network Inc.": "Offline",
};

const monogram: Record<string, string> = {
  "telMAX Inc.": "tM",
  "University of Toronto Schools": "UTS",
  "Offline Social Network Inc.": "OSN",
};

/** Oldest on the left so the track reads like a timeline; upcoming role last. */
const roles = [...experience].sort((a, b) => a.start.localeCompare(b.start));
const firstUpcoming = roles.findIndex((r) => !!r.badge);

export default function ExperienceTimeline() {
  // Default to the most recent role that has started, so the panel opens on
  // real work rather than a future one.
  const defaultIndex = firstUpcoming > 0 ? firstUpcoming - 1 : roles.length - 1;
  const [active, setActive] = useState(defaultIndex);
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const role = roles[active];
  const upcoming = !!role.badge;

  // Keep the selected node visible inside the scrollable track (mobile).
  useEffect(() => {
    const node = nodeRefs.current[active];
    const track = trackRef.current;
    if (!node || !track) return;
    const left = node.offsetLeft - track.clientWidth / 2 + node.clientWidth / 2;
    track.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  const go = (i: number) => setActive(Math.max(0, Math.min(roles.length - 1, i)));

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
      nodeRefs.current[Math.min(roles.length - 1, active + 1)]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
      nodeRefs.current[Math.max(0, active - 1)]?.focus();
    }
  };

  const progress = roles.length > 1 ? (active / (roles.length - 1)) * 100 : 100;

  return (
    <div>
      {/* Track */}
      <div ref={trackRef} className="no-scrollbar overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <div
          role="tablist"
          aria-label="Experience timeline"
          onKeyDown={onKey}
          className="relative grid min-w-[560px] pt-3 pb-2"
          style={{ gridTemplateColumns: `repeat(${roles.length}, minmax(0, 1fr))` }}
        >
          {/* rail */}
          <div className="absolute left-[10%] right-[10%] top-[35px] h-px bg-line-strong" aria-hidden="true" />
          <div
            className="absolute left-[10%] top-[35px] h-[2px] -translate-y-[0.5px] bg-accent transition-all duration-500"
            style={{ width: `${progress * 0.8}%` }}
            aria-hidden="true"
          />

          {roles.map((r, i) => {
            const selected = i === active;
            const future = !!r.badge;
            return (
              <button
                key={`${r.org}-${r.start}`}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                role="tab"
                id={`exp-tab-${i}`}
                aria-selected={selected}
                aria-controls="exp-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className="group relative flex flex-col items-center text-center px-1 focus-visible:outline-none"
              >
                <span
                  className={`relative z-10 rounded-xl bg-bg transition-transform duration-300 ${
                    selected ? "scale-110" : "group-hover:scale-105"
                  } ${future ? "border-dashed" : ""}`}
                >
                  <OrgLogo org={r.org} logo={r.logo} mono={monogram[r.org]} size={46} active={selected} />
                  {future && (
                    <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-accent ring-2 ring-bg status-dot" aria-hidden="true" />
                  )}
                </span>
                <span
                  className={`mt-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                    selected ? "text-fg-strong" : "text-fg-muted group-hover:text-fg"
                  }`}
                >
                  {shortName[r.org] ?? r.org}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle mt-0.5">
                  {future ? "Up next" : r.period.split("–")[0].trim()}
                </span>
                <span
                  className={`mt-2 h-0.5 rounded-full bg-accent transition-all duration-300 ${selected ? "w-8" : "w-0"}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail panel */}
      <div
        id="exp-panel"
        role="tabpanel"
        aria-labelledby={`exp-tab-${active}`}
        className="card spotlight mt-6 p-5 sm:p-8"
      >
        <div key={active} className="rise">
          <div className="flex flex-wrap items-start gap-4 sm:gap-5">
            <OrgLogo org={role.org} logo={role.logo} mono={monogram[role.org]} size={56} />
            <div className="min-w-0 grow">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <p className="font-mono text-xs text-fg-muted uppercase tracking-wider">{role.period}</p>
                {role.badge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {role.badge}
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium leading-tight">{role.title}</h3>
              <p className="text-sm text-fg-muted mt-1">
                <span className="text-fg-body font-medium">{role.org}</span> · {role.location}
              </p>
            </div>
          </div>

          {role.summary && (
            <p className="text-[15px] sm:text-base text-fg-body leading-relaxed mt-5 max-w-3xl">{role.summary}</p>
          )}

          {role.highlights && role.highlights.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {role.highlights.map((h) => (
                <span key={h} className="stat-chip">
                  {h}
                </span>
              ))}
            </div>
          )}

          {role.image && (
            <div className="relative mt-6 aspect-[2/1] max-w-3xl rounded-xl overflow-hidden border border-line">
              <Image src={role.image.src} alt={role.image.alt} fill sizes="(min-width: 1024px) 48rem, 92vw" className="object-cover" />
            </div>
          )}

          <p className="eyebrow mt-6 mb-3">{upcoming ? "What I'll be doing" : "What I did"}</p>
          <ul className="space-y-2.5 max-w-3xl">
            {role.bullets.map((bullet, i) => (
              <li
                key={bullet}
                className="rise text-sm sm:text-[15px] text-fg-muted leading-relaxed pl-4 relative"
                style={{ animationDelay: `${80 + i * 60}ms` }}
              >
                <span className="absolute left-0 top-[0.6em] w-1.5 h-px bg-accent" aria-hidden="true" />
                {bullet}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2 mt-6">
            {role.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
            {role.links?.map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="link-arrow ml-1">
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Prev / next */}
        <div className="flex items-center justify-between gap-3 mt-8 pt-5 border-t border-line">
          <button
            onClick={() => go(active - 1)}
            disabled={active === 0}
            className="py-2 -my-2 text-sm font-semibold text-fg-muted hover:text-accent disabled:opacity-30 disabled:hover:text-fg-muted transition-colors"
          >
            ← {active > 0 ? shortName[roles[active - 1].org] ?? roles[active - 1].org : "Earlier"}
          </button>
          <span className="font-mono text-[11px] text-fg-subtle">
            {active + 1} / {roles.length}
          </span>
          <button
            onClick={() => go(active + 1)}
            disabled={active === roles.length - 1}
            className="py-2 -my-2 text-sm font-semibold text-fg-muted hover:text-accent disabled:opacity-30 disabled:hover:text-fg-muted transition-colors"
          >
            {active < roles.length - 1 ? shortName[roles[active + 1].org] ?? roles[active + 1].org : "Later"} →
          </button>
        </div>
      </div>
    </div>
  );
}
