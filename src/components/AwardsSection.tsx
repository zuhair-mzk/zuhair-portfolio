import Image from "next/image";

import SectionHeading from "./SectionHeading";
import { awards } from "@/data/awards";

export default function AwardsSection() {
  return (
    <section id="wins" className="section">
      <div className="container-main">
        <SectionHeading index="04" label="Wins" title="Hackathons, research & awards." />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {awards.map((award) => (
            <article key={award.event} className="card overflow-hidden flex flex-col">
              {award.image && (
                <div className="relative aspect-[16/10]">
                  <Image src={award.image.src} alt={award.image.alt} fill sizes="(min-width: 1024px) 24rem, 90vw" className="object-cover" />
                </div>
              )}
              <div className="p-6 flex flex-col grow">
                <p className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle mb-3">
                  {award.event}
                  {award.year && ` · ${award.year}`}
                </p>
                <h3 className="font-display text-3xl font-medium leading-tight mb-2">
                  <span className="text-accent">★</span> {award.title}
                </h3>
                <p className="text-[15px] text-fg-muted leading-relaxed">{award.body}</p>
                {award.link && (
                  <a href={award.link.url} target="_blank" rel="noreferrer" className="link-arrow mt-4 self-start">
                    {award.link.label} ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
