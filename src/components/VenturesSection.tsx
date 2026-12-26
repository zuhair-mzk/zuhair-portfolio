import Image from "next/image";

import SectionHeading from "./SectionHeading";
import { ventures } from "@/data/ventures";
import type { Venture } from "@/data/types";

function VentureCard({ venture, featured }: { venture: Venture; featured?: boolean }) {
  return (
    <article className={`card overflow-hidden flex flex-col ${featured ? "lg:col-span-2 lg:flex-row" : ""}`}>
      {venture.image ? (
        <div className={`relative ${featured ? "lg:w-1/2 aspect-[16/10] lg:aspect-auto" : "aspect-[16/9]"}`}>
          <Image
            src={venture.image.src}
            alt={venture.image.alt}
            fill
            sizes="(min-width: 1024px) 36rem, 100vw"
            className={`object-cover ${featured ? "object-left-top" : ""}`}
          />
          {venture.logo && (
            <span className="absolute left-3 bottom-3 w-11 h-11 rounded-xl bg-white border border-line shadow-md flex items-center justify-center overflow-hidden">
              <Image src={venture.logo} alt="" width={44} height={44} className="object-contain p-1.5 w-full h-full" />
            </span>
          )}
        </div>
      ) : (
        <div
          className={`relative flex items-end p-6 bg-surface-2 overflow-hidden ${
            featured ? "lg:w-1/2 aspect-[16/10] lg:aspect-auto min-h-48" : "aspect-[16/9]"
          }`}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, var(--accent-soft), transparent 55%), repeating-linear-gradient(135deg, transparent 0 18px, color-mix(in srgb, var(--fg) 4%, transparent) 18px 19px)",
            }}
          />
          {venture.logo ? (
            <span className="relative flex items-center gap-4">
              <span className="w-16 h-16 rounded-2xl bg-white border border-line flex items-center justify-center overflow-hidden">
                <Image src={venture.logo} alt="" width={64} height={64} className="object-contain p-2 w-full h-full" />
              </span>
              {featured && <span className="font-display text-5xl font-medium tracking-tight text-fg-strong">{venture.org}</span>}
            </span>
          ) : (
          <span
            className={`relative font-display font-medium tracking-tight ${
              featured ? "text-5xl sm:text-6xl text-fg-strong" : "text-7xl italic text-accent"
            }`}
          >
            {featured ? venture.org : venture.org.replace(/^The\s+/, "")[0]}
          </span>
          )}
        </div>
      )}

      <div className={`p-6 sm:p-7 flex flex-col grow ${featured ? "lg:w-1/2" : ""}`}>
        <div className="flex items-center justify-between gap-3 mb-3">
          <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">{venture.period}</p>
          {venture.status === "current" && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ok">
              <span className="status-dot" aria-hidden="true" /> Active
            </span>
          )}
        </div>
        <h3 className="font-display text-3xl font-medium leading-tight">{venture.org}</h3>
        <p className="text-sm text-fg-muted mb-3">{venture.title}</p>
        <p className="text-[15px] text-fg-body leading-relaxed mb-4">{venture.summary}</p>

        {venture.highlights && (
          <div className="flex flex-wrap gap-2 mb-4">
            {venture.highlights.map((h) => (
              <span key={h} className="stat-chip">
                {h}
              </span>
            ))}
          </div>
        )}

        {featured && (
          <ul className="space-y-2 mb-4">
            {venture.bullets.map((b) => (
              <li key={b} className="text-sm text-fg-muted leading-relaxed pl-4 relative">
                <span className="absolute left-0 top-[0.6em] w-1.5 h-px bg-accent" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
          {venture.links?.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="link-arrow">
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function VenturesSection() {
  const [first, ...rest] = ventures;
  return (
    <section id="ventures" className="section">
      <div className="container-main">
        <SectionHeading
          index="02"
          label="Ventures"
          title="Things I started."
          intro="A B2B AI startup, a clothing brand, a services marketplace, and a social impact organisation that reached five countries."
        />
        <div className="grid gap-5 lg:grid-cols-2 mb-5">
          <VentureCard venture={first} featured />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {rest.map((v) => (
            <VentureCard key={v.org} venture={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
