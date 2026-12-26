import type { Role } from "./types";

/** Employment history, most recent first. Sourced from resume + offer letter (Dec 2026). */
export const experience: Role[] = [
  {
    org: "telMAX Inc.",
    logo: "/logos/telmax-tile.png",
    title: "Cyber & IT Security Associate",
    location: "Markham, ON (On-site)",
    period: "Jan 2027 – Apr 2027",
    start: "2027-01",
    badge: "Starting Jan 2027",
    summary:
      "Joining the Network & Security team at an all-fibre internet provider to test and strengthen the security of its cloud and on-prem systems.",
    bullets: [
      "Will work with third-party firms on penetration test reports and follow the findings through remediation with the team.",
      "Will map telMAX's current security posture and recommend improvements, reporting to the Director of Network and Security.",
      "Will run company training on phishing, networking, and IT help desk topics, and evaluate cloud productivity platforms.",
    ],
    tags: ["Penetration Testing", "Network Security", "Security Awareness", "Cloud"],
    links: [{ label: "telMAX", url: "https://www.telmax.com" }],
  },
  {
    org: "LUCA Theory",
    logo: "/logos/luca.png",
    title: "Security Engineering Intern (Part-Time Contract)",
    location: "Remote",
    period: "Oct 2026 – Dec 2026",
    start: "2026-10",
    summary:
      "Started as a short security review for an early-stage startup and grew into designing, building, and deploying its internal security operations console.",
    highlights: ["7 hosts assessed", "42 CVEs triaged", "14 security tests", "Scope expanded 3 times"],
    bullets: [
      "Ran a passive security assessment of 7 internet-facing hosts (Certificate Transparency, DNS, TLS, CORS, cookie flags, HTTP headers, and JS bundle secret scanning) and delivered a findings report with 7 severity-ranked issues, a triage of 42 dependency CVEs, and a staged remediation plan with code-level fixes.",
      "Wrote an executive security checklist mapped to NIST CSF, then designed and built a security operations console with four monitoring lenses (tech stack, people, business platforms, and capital), a weekly intel digest, an alerts feed, and a remediation tracker.",
      "Hardened the Node.js and Express backend with helmet and CSP, rate limiting, parameterized SQL, input sanitization, and token-gated admin endpoints, backed by 14 security tests and zero known dependency vulnerabilities, then deployed it with PostgreSQL and scheduled digests and handed it off to the founder with documentation and a walkthrough.",
    ],
    tags: ["AppSec", "Security Assessment", "Security Tooling", "Node.js", "PostgreSQL", "NIST CSF"],
    links: [{ label: "LUCA Theory", url: "https://lucatheory.com" }],
  },
  {
    org: "Mohawk Medbuy Corporation",
    logo: "/logos/mmc.png",
    title: "Network & Cloud Security Co-op",
    location: "Toronto, ON (Hybrid)",
    period: "May 2026 – Aug 2026",
    start: "2026-05",
    summary:
      "Security operations and identity work for the shared-services organisation behind 75+ GTA hospitals.",
    highlights: ["75+ hospitals", "ISO/IEC 27001 access reviews"],
    bullets: [
      "Investigated phishing and social engineering incidents using KnowBe4 PhishER, Proofpoint, and Cisco Umbrella; shadowed a third-party penetration testing engagement; resolved ServiceNow VPN, MFA, and access-control incidents through Entra ID and Exchange root-cause analysis.",
      "Administered IAM and RBAC in the SAP Ariba backend across 75+ GTA hospitals, provisioning roles, managing MFA lifecycle operations, and reviewing user access for segregation-of-duties conflicts against ISO/IEC 27001 controls during a Deloitte co-delivered SAP S/4HANA transformation.",
      "Led an Intune/MDM compliance initiative retiring stale device records and enforcing endpoint controls via LAPS-PAM; analysed Entra ID exports to flag mailboxes forwarding to external recipients, producing a risk-prioritised remediation plan for Plexus decommissioning.",
    ],
    tags: [
      "IAM",
      "Incident Response",
      "ISO 27001",
      "SAP Ariba",
      "Entra ID",
      "Security Operations",
    ],
    links: [{ label: "Mohawk Medbuy", url: "https://www.mohawkmedbuy.ca" }],
  },
  {
    org: "University of Toronto Schools",
    logo: "/logos/uts.png",
    image: {
      src: "/images/experience/uts-soc-mock.jpg",
      alt: "Illustrative mock-up of the SOC dashboard, using sample data only",
    },
    title: "IT Systems & Software Engineering Co-op",
    location: "Toronto, ON (On-site)",
    period: "Jan 2026 – Apr 2026",
    start: "2026-01",
    summary:
      "IT, identity, and in-house software for a University of Toronto school, plus a SOC-style dashboard on its intrusion alerts.",
    highlights: ["750+ users", "3 log sources correlated"],
    bullets: [
      "Built a SOC-style monitoring dashboard correlating Suricata IPS alerts with NetFlow, RADIUS, and NAT logs across 3 SQL databases to attribute suspicious network sessions to source IPs and individual users; troubleshot VLAN segmentation and DHCP addressing across academic networks.",
      "Supported identity and access management for 750+ students and staff through Active Directory account and group changes, MFA enrollment, and Windows/macOS endpoint posture under least privilege; helped coordinate a third-party penetration test of school systems.",
      "Contributed to in-house C#/.NET web applications using Entity Framework, SQL Server, GraphQL, and Blazor, including a barcode-based asset tracker, and supported Azure DevOps release workflows through improved logging and PowerShell automation.",
    ],
    tags: ["SIEM", "Suricata", "Active Directory", "C#/.NET", "Blazor", "IT Support"],
    links: [{ label: "UTS", url: "https://www.utschools.ca" }],
  },
  {
    org: "Offline Social Network Inc.",
    logo: "/logos/offline.png",
    image: {
      src: "/images/experience/offline-appstore.jpg",
      alt: "Offline - UofT Social Network App Store screenshots",
    },
    title: "Software & Systems Infrastructure Intern",
    location: "Toronto, ON (Hybrid)",
    period: "Aug 2025 – Dec 2025",
    start: "2025-08",
    summary:
      "Application security, AWS infrastructure, and early growth for an AI-driven social app built for UofT students.",
    highlights: ["1,000+ users", "30% more reliable requests"],
    bullets: [
      "Led internal application security risk assessments for an AI-driven mobile app, mapping controls to OWASP and NIST 800-53, reviewing authentication flows (OAuth 2.0, JWT, bcrypt password hashing), and documenting risk findings while tracking remediation to closure.",
      "Investigated network-layer issues across AWS (Route 53, Transit Gateway, Direct Connect), correlating journald/syslog output with tcpdump/Wireshark traces; traced API failures to a misconfigured Nginx proxy, improving request reliability by 30% for 1,000+ users.",
      "Maintained the app's AWS EC2 backend on Linux, running systemd services, renewing TLS certificates, and shipping zero-downtime deployments as the user base grew past 1,000.",
      "Helped grow the app across UofT through campus marketing and seeding it with student groups, and worked with third-party partners such as the Scarborough Campus Students' Union (SCSU) on their requirements.",
    ],
    tags: ["AppSec", "AWS", "OWASP", "NIST 800-53", "Linux", "Growth"],
    // No App Store link: Offline is no longer listed there.
    links: [{ label: "Website", url: "https://offlinesocialnetwork.com" }],
  },
];
