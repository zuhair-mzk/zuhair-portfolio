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
              className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[9rem_minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 border-b border-line"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-fg-subtle sm:order-none order-2 col-span-2 sm:col-span-1">
                {cert.issuer}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug">{cert.name}</h3>
              <div className="flex items-center gap-4 justify-end">
                <span
                  className={`font-mono text-xs text-right max-w-[8.5rem] sm:max-w-none ${cert.inProgress ? "text-accent" : "text-fg-muted"}`}
                >
                  {cert.date}
                </span>
                {cert.links?.length ? (
                  <span className="hidden sm:flex items-center gap-4">
                    {cert.links.map((link) => (
                      <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="link-arrow">
                        {link.label} ↗
                      </a>
                    ))}
                  </span>
                ) : null}
              </div>
              {cert.links?.length ? (
                <div className="flex sm:hidden flex-wrap gap-x-4 gap-y-1 order-3 col-span-2 mt-1">
                  {cert.links.map((link) => (
                    <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="link-arrow">
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
