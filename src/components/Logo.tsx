/**
 * Site mark: a shield (security) holding a serif "zk" monogram,
 * with a terminal-style underscore that blinks. Colors follow the theme.
 */
export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 40 44" aria-hidden="true" className="shrink-0 overflow-visible">
      <path
        d="M20 2 L36 8 V21 C36 31.5 29.5 38.6 20 42 C10.5 38.6 4 31.5 4 21 V8 Z"
        style={{ fill: "var(--accent-soft)", stroke: "var(--accent)" }}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <text
        x="19.5"
        y="27.5"
        textAnchor="middle"
        fontStyle="italic"
        fontWeight="600"
        fontSize="19"
        style={{ fontFamily: "var(--font-display)", fill: "var(--fg-strong)" }}
      >
        zk
      </text>
      <rect className="logo-caret" x="13" y="31" width="13" height="2" rx="1" style={{ fill: "var(--accent)" }} />
    </svg>
  );
}
