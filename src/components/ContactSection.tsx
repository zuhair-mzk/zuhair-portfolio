import EmailButton from "./EmailButton";
import SocialLinks from "./SocialLinks";
import { site } from "@/data/site";

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container-main">
        <div className="card p-8 sm:p-14 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(circle at 50% 0%, var(--accent-soft), transparent 60%)" }}
            aria-hidden="true"
          />
          <p className="eyebrow mb-4 relative">07 · Contact</p>
          <h2 className="font-display text-5xl sm:text-7xl font-medium tracking-tight leading-none mb-5 relative">
            Let&apos;s talk<span className="text-accent">.</span>
          </h2>
          <p className="text-fg-muted text-base sm:text-lg max-w-xl mx-auto mb-8 relative">
            Security, startups, quantum, or whatever you&apos;re building. My inbox is open.
          </p>
          <EmailButton
            email={site.email}
            label={`Email ${site.email}`}
            className="relative inline-block font-display text-xl sm:text-3xl italic border-b border-line-strong hover:text-accent hover:border-accent transition-colors break-all"
          >
            {site.email}
          </EmailButton>
          <div className="flex justify-center mt-8 relative">
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
