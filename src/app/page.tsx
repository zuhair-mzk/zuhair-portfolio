import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import VenturesSection from "@/components/VenturesSection";
import ProjectsTabs from "@/components/ProjectsTabs";
import AwardsSection from "@/components/AwardsSection";
import CertificationsSection from "@/components/CertificationsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { site, education, LAST_UPDATED } from "@/data/site";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />

      <section id="experience" className="section">
        <div className="container-main">
          <SectionHeading
            index="01"
            label="Experience"
            title="Where I've worked."
            intro="Security and software roles across a fibre ISP, healthcare supply chain, education IT, and early-stage startups."
          />
          <ExperienceTimeline />

          <div className="mt-12 card p-6 sm:p-7 grid sm:grid-cols-[11rem_1fr] gap-3 sm:gap-8">
            <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">{education.period}</p>
            <div>
              <p className="eyebrow mb-2">Education</p>
              <h3 className="font-display text-2xl font-medium leading-tight">{education.school}</h3>
              <p className="text-sm text-fg-muted mt-1">{education.degree}</p>
              <span className="stat-chip mt-3">{education.award}</span>
            </div>
          </div>
        </div>
      </section>

      <VenturesSection />

      <section id="projects" className="section">
        <div className="container-main">
          <SectionHeading
            index="03"
            label="Projects"
            title="Projects & research."
            intro="Security tooling, systems and full-stack software, quantum research, and the community work alongside it."
          />
          <ProjectsTabs />
        </div>
      </section>

      <AwardsSection />
      <CertificationsSection />
      <AboutSection />
      <ContactSection />

      <footer className="border-t border-line py-8 text-xs text-fg-muted">
        <div className="container-main flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {site.name} · Built with Next.js
          </p>
          <p className="font-mono">Last updated {LAST_UPDATED}</p>
        </div>
      </footer>
    </main>
  );
}
