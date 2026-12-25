import Image from "next/image";

/**
 * Organisation mark. Uses the logo file when one is set (public/logos/...),
 * otherwise a monogram. Drop a file in and set `logo` on the data entry.
 */
export default function OrgLogo({
  org,
  logo,
  size = 48,
  active = false,
  mono,
}: {
  mono?: string;
  org: string;
  logo?: string;
  size?: number;
  active?: boolean;
}) {
  const letters = mono ?? org
    .replace(/\(.*\)/, "")
    .replace(/^The\s+/i, "")
    .split(/\s+/)
    .filter((w) => w && !/^(inc\.?|corporation|corp\.?)$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const ring = active ? "border-accent shadow-[0_0_0_4px_var(--accent-soft)]" : "border-line-strong";

  if (logo) {
    return (
      <div
        className={`shrink-0 rounded-xl border bg-white overflow-hidden flex items-center justify-center transition-all ${ring}`}
        style={{ width: size, height: size }}
      >
        <Image
          src={logo}
          alt={`${org} logo`}
          width={size * 2}
          height={size * 2}
          className={`w-full h-full ${logo.includes("-tile") ? "object-cover" : "object-contain p-1.5"}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 rounded-xl border flex items-center justify-center font-display font-semibold transition-all ${ring} ${
        active ? "text-accent bg-[var(--accent-soft)]" : "text-fg-body bg-surface-2"
      }`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {letters}
    </div>
  );
}
