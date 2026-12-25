import Image from "next/image";

import SocialLinks from "./SocialLinks";
import { site } from "@/data/site";

/** Headline numbers. Every figure here is on the resume. */
const stats = [
  { value: "4", label: "security & software roles" },
  { value: "750+", label: "users' access managed at UTS" },
  { value: "75+", label: "hospitals' ERP access reviewed" },
  { value: "30+", label: "CTF challenges solved" },
];

export default function Hero() {
  return (
    <section id="top" className="pt-10 sm:pt-16 pb-16 sm:pb-20">
      <div className="container-main grid gap-12 lg:gap-10 lg:grid-cols-[1.25fr_1fr] items-center">
        {/* Copy */}
        <div className="rise">
          <p className="eyebrow mb-5">{site.pillars.join(" · ")}</p>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-medium tracking-tight leading-[0.95] mb-6">
            Zuhair Khan<span className="text-accent">.</span>
          </h1>

          <p className="text-lg sm:text-xl text-fg-body leading-relaxed max-w-xl mb-6">
            {site.tagline}
          </p>

          <div className="inline-flex items-center gap-3 rounded-full border border-line-strong bg-surface px-4 py-2 text-sm text-fg-body mb-8">
            <span className="status-dot shrink-0" aria-hidden="true" />
            <span>{site.seekingLine}</span>
          </div>

          {/* Terminal */}
          <div className="card font-mono text-[13px] leading-6 p-4 sm:p-5 max-w-xl mb-8 overflow-hidden">
            <div className="flex gap-1.5 mb-3" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <p>
              <span className="text-ok">zuhair@zuhairkhan.ca</span>
              <span className="text-fg-subtle"> ~ $ </span>whoami
            </p>
            <p className="text-fg-muted">final-year CS @ UofT · security engineer in training</p>
            <p>
              <span className="text-ok">zuhair@zuhairkhan.ca</span>
              <span className="text-fg-subtle"> ~ $ </span>cat focus.txt
            </p>
            <p className="text-fg-muted">
              offensive security · cloud identity · post-quantum crypto
              <span className="caret text-accent">▍</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <a href="#experience" className="btn-primary">
              See my work ↓
            </a>
            <a href={site.resume} target="_blank" rel="noreferrer" className="btn-ghost">
              Resume ↗
            </a>
          </div>

          <SocialLinks />
        </div>

        {/* Photo collage */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none rise" style={{ animationDelay: "120ms" }}>
          <div className="relative aspect-[4/5] w-[82%] ml-auto rounded-[1.75rem] overflow-hidden border border-line shadow-2xl">
            <Image
              src="/images/portrait.jpg"
              alt="Zuhair Khan sitting on a lakeside dock"
              fill
              priority
              sizes="(min-width: 1024px) 26rem, 80vw"
              className="object-cover"
            />
          </div>
          <figure className="absolute -left-1 bottom-10 w-[46%] rotate-[-5deg] rounded-xl overflow-hidden border-4 border-surface shadow-xl">
            <Image
              src="/images/research-presentation.jpg"
              alt="Zuhair presenting research at a chalkboard"
              width={600}
              height={450}
              sizes="14rem"
              className="w-full h-auto"
            />
          </figure>
          <figure className="absolute -left-4 top-6 w-[40%] rotate-[4deg] rounded-xl overflow-hidden border-4 border-surface shadow-xl">
            <Image
              src="/images/xanadu-hq.jpg"
              alt="Zuhair with other students at Xanadu's quantum computing headquarters"
              width={600}
              height={450}
              sizes="12rem"
              className="w-full h-auto"
            />
          </figure>
        </div>
      </div>

      {/* Stats */}
      <div className="container-main mt-16">
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-y border-line">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-6 px-2 sm:px-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                i >= 2 ? "border-t lg:border-t-0 border-line" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="font-display text-4xl sm:text-5xl font-medium tracking-tight">
                {stat.value}
              </dt>
              <dd className="text-sm text-fg-muted mt-1">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
