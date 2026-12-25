import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/certifications";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section">
      <div className="container-main">
        <SectionHeading index="05" label="Credentials" title="Certifications." />

        <ul className="border-t border-line">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="grid grid-cols-[1fr_auto] sm:grid-cols-[9rem_1fr_auto] items-center gap-x-6 gap-y-1 py-5 border-b border-line"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-fg-subtle sm:order-none order-2 col-span-2 sm:col-span-1">
                {cert.issuer}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug">{cert.name}</h3>
              <div className="flex items-center gap-4 justify-end">
                <span
                  className={`font-mono text-xs ${cert.inProgress ? "text-accent" : "text-fg-muted"}`}
                >
                  {cert.date}
                </span>
                {cert.links?.map((link) => (
                  <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="link-arrow hidden sm:inline-flex">
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
