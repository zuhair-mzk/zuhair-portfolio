import type { ThumbKind } from "@/data/projects";

/**
 * Generated SVG thumbnails, one look per kind of project, so every card has
 * a visual even without a screenshot. Colours come from the theme tokens.
 */

const stroke = "var(--accent)";
const faint = "color-mix(in srgb, var(--fg) 14%, transparent)";
const text = "var(--fg-muted)";

function Network() {
  const nodes = [
    [60, 70], [130, 40], [200, 85], [270, 50], [330, 100], [95, 140], [175, 150], [250, 135], [315, 160],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 2], [6, 7], [7, 3], [7, 8], [8, 4], [1, 6]];
  return (
    <g>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={faint} strokeWidth="1.5" />
      ))}
      <line x1={nodes[6][0]} y1={nodes[6][1]} x2={nodes[2][0]} y2={nodes[2][1]} stroke="#ef6b6b" strokeWidth="2" strokeDasharray="4 4" />
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 6 ? 9 : 6} fill={i === 6 ? "#ef6b6b" : "var(--surface)"} stroke={i === 6 ? "#ef6b6b" : stroke} strokeWidth="2" />
      ))}
      <text x="190" y="178" fontSize="11" fill="#ef6b6b" fontFamily="var(--font-mono)">ALERT: SYN flood</text>
    </g>
  );
}

function Terminal() {
  const lines = [
    ["$ ", "sqlmap -u /login --dbs"],
    ["$ ", "curl -b 'role=admin' /panel"],
    ["", "200 OK  · access granted"],
    ["$ ", "cat flag.txt"],
  ];
  return (
    <g fontFamily="var(--font-mono)" fontSize="12">
      <rect x="40" y="28" width="320" height="150" rx="10" fill="var(--surface)" stroke={faint} />
      <circle cx="58" cy="44" r="4" fill="#ff5f57" />
      <circle cx="72" cy="44" r="4" fill="#febc2e" />
      <circle cx="86" cy="44" r="4" fill="#28c840" />
      {lines.map(([p, l], i) => (
        <text key={i} x="56" y={72 + i * 20} fill={text}>
          <tspan fill="var(--ok)">{p}</tspan>
          {l}
        </text>
      ))}
      <text x="56" y="160" fill={stroke} fontWeight="700">
        flag{"{"}0wasp_t0p_10{"}"}
      </text>
    </g>
  );
}

function Router() {
  return (
    <g fontFamily="var(--font-mono)" fontSize="10" fill={text}>
      {[60, 340].map((x) => (
        <g key={x}>
          <rect x={x - 28} y="82" width="56" height="36" rx="6" fill="var(--surface)" stroke={faint} />
          <text x={x} y="104" textAnchor="middle">{x < 200 ? "host" : "server"}</text>
        </g>
      ))}
      <rect x="160" y="70" width="80" height="60" rx="10" fill="var(--surface)" stroke={stroke} strokeWidth="2" />
      <text x="200" y="98" textAnchor="middle" fill={stroke} fontWeight="700">ROUTER</text>
      <text x="200" y="114" textAnchor="middle">LPM · ARP</text>
      <line x1="88" y1="100" x2="160" y2="100" stroke={faint} strokeWidth="2" />
      <line x1="240" y1="100" x2="312" y2="100" stroke={faint} strokeWidth="2" />
      {[100, 125, 255, 282].map((x, i) => (
        <rect key={i} x={x} y="94" width="14" height="12" rx="2" fill={stroke} opacity={0.9 - i * 0.15} />
      ))}
      <text x="200" y="160" textAnchor="middle">IPv4 · ICMP · TTL · checksum</text>
    </g>
  );
}

function Shield() {
  return (
    <g>
      <path d="M200 30 L260 52 V100 C260 140 232 162 200 174 C168 162 140 140 140 100 V52 Z" fill="var(--accent-soft)" stroke={stroke} strokeWidth="2.5" />
      <rect x="182" y="96" width="36" height="30" rx="4" fill={stroke} />
      <path d="M188 96 V86 a12 12 0 0 1 24 0 V96" fill="none" stroke={stroke} strokeWidth="3.5" />
      <g fontFamily="var(--font-mono)" fontSize="10" fill={text}>
        <text x="40" y="70">auth.log</text>
        <text x="40" y="88" fill="#ef6b6b">Failed password ×42</text>
        <text x="282" y="70">ssh: key-only</text>
        <text x="282" y="88">mfa: enforced</text>
        <text x="282" y="106" fill="var(--ok)">✓ hardened</text>
      </g>
    </g>
  );
}

function Chart() {
  const pts = [[40, 150], [80, 130], [120, 138], [160, 100], [200, 112], [240, 78], [280, 86], [320, 52], [360, 60]];
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <g>
      {[60, 100, 140].map((y) => (
        <line key={y} x1="40" y1={y} x2="360" y2={y} stroke={faint} strokeDasharray="3 5" />
      ))}
      <path d={`${d} L360 170 L40 170 Z`} fill="var(--accent-soft)" />
      <path d={d} fill="none" stroke={stroke} strokeWidth="2.5" />
      <circle cx="320" cy="52" r="5" fill={stroke} />
      <g fontFamily="var(--font-mono)" fontSize="11">
        <text x="40" y="38" fill={text}>PORTFOLIO</text>
        <text x="300" y="38" fill="var(--ok)">▲ 12.4%</text>
      </g>
    </g>
  );
}

function Monitor() {
  const bars = [62, 88, 45, 70, 95, 38, 76];
  return (
    <g fontFamily="var(--font-mono)" fontSize="10" fill={text}>
      <text x="40" y="40">CPU</text>
      {bars.map((h, i) => (
        <g key={i}>
          <rect x={40 + i * 40} y={170 - h * 1.1} width="26" height={h * 1.1} rx="3" fill={h > 85 ? "#ef6b6b" : stroke} opacity={0.85} />
          <text x={53 + i * 40} y="184" textAnchor="middle">{i}</text>
        </g>
      ))}
      <text x="360" y="40" textAnchor="end">mem 61% · procs 214</text>
    </g>
  );
}

function Phone() {
  return (
    <g>
      <rect x="155" y="18" width="90" height="170" rx="14" fill="var(--surface)" stroke={stroke} strokeWidth="2" />
      <rect x="185" y="26" width="30" height="5" rx="2.5" fill={faint} />
      {[44, 80, 116, 152].map((y, i) => (
        <g key={y}>
          <rect x="166" y={y} width="68" height="28" rx="6" fill={i === 0 ? "var(--accent-soft)" : faint} />
          <rect x="172" y={y + 7} width="36" height="4" rx="2" fill={i === 0 ? stroke : text} opacity="0.7" />
          <rect x="172" y={y + 16} width="50" height="3" rx="1.5" fill={text} opacity="0.35" />
        </g>
      ))}
      <g fontFamily="var(--font-mono)" fontSize="10" fill={text}>
        <text x="60" y="70">announcements</text>
        <text x="60" y="88">events</text>
        <text x="270" y="70">POSt checker</text>
        <text x="270" y="88">feedback</text>
      </g>
    </g>
  );
}

function Pixels() {
  const ground = Array.from({ length: 20 }, (_, i) => i);
  return (
    <g>
      {ground.map((i) => (
        <rect key={i} x={i * 20} y="160" width="19" height="19" fill={i % 3 ? "color-mix(in srgb, var(--ok) 55%, transparent)" : "color-mix(in srgb, var(--ok) 75%, transparent)"} />
      ))}
      {[[120, 120], [140, 120], [160, 120], [260, 90], [280, 90]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="19" height="19" fill="#c9884b" />
      ))}
      <rect x="60" y="120" width="20" height="40" fill={stroke} />
      <rect x="64" y="126" width="5" height="5" fill="var(--bg)" />
      <circle cx="270" cy="70" r="7" fill="#febc2e" />
      <circle cx="300" cy="70" r="7" fill="#febc2e" />
      <text x="20" y="34" fontFamily="var(--font-mono)" fontSize="11" fill={text}>SCORE 0420 · MIPS</text>
    </g>
  );
}

function Quantum() {
  const ys = [50, 85, 120, 155];
  return (
    <g fontFamily="var(--font-mono)" fontSize="11">
      {ys.map((y, i) => (
        <g key={y}>
          <text x="30" y={y + 4} fill={text}>q{i}</text>
          <line x1="55" y1={y} x2="370" y2={y} stroke={faint} strokeWidth="1.5" />
          <rect x="70" y={y - 12} width="24" height="24" rx="3" fill="var(--surface)" stroke={stroke} />
          <text x="82" y={y + 4} textAnchor="middle" fill={stroke}>H</text>
        </g>
      ))}
      {[[140, 0, 1], [190, 1, 2], [240, 2, 3]].map(([x, a, b], i) => (
        <g key={i}>
          <line x1={x} y1={ys[a]} x2={x} y2={ys[b]} stroke={stroke} strokeWidth="1.5" />
          <circle cx={x} cy={ys[a]} r="4" fill={stroke} />
          <circle cx={x} cy={ys[b]} r="8" fill="none" stroke={stroke} strokeWidth="1.5" />
          <line x1={x - 8} y1={ys[b]} x2={x + 8} y2={ys[b]} stroke={stroke} strokeWidth="1.5" />
        </g>
      ))}
      {ys.map((y) => (
        <g key={`m${y}`}>
          <rect x="300" y={y - 12} width="28" height="24" rx="3" fill="var(--surface)" stroke={faint} />
          <path d={`M305 ${y + 5} a9 9 0 0 1 18 0`} fill="none" stroke={text} strokeWidth="1.3" />
          <line x1="314" y1={y + 5} x2="321" y2={y - 5} stroke={text} strokeWidth="1.3" />
        </g>
      ))}
    </g>
  );
}

function Community() {
  const people = [[120, 0.6], [160, 0.8], [200, 1], [240, 0.8], [280, 0.6]] as const;
  return (
    <g>
      {people.map(([x, o], i) => (
        <g key={i} opacity={o}>
          <circle cx={x} cy={i === 2 ? 82 : 92} r={i === 2 ? 16 : 13} fill={i === 2 ? stroke : faint} />
          <path
            d={`M${x - (i === 2 ? 26 : 21)} ${i === 2 ? 150 : 150} a${i === 2 ? 26 : 21} ${i === 2 ? 30 : 26} 0 0 1 ${i === 2 ? 52 : 42} 0`}
            fill={i === 2 ? stroke : faint}
          />
        </g>
      ))}
    </g>
  );
}

const art: Record<ThumbKind, () => React.ReactElement> = {
  network: Network,
  terminal: Terminal,
  router: Router,
  shield: Shield,
  chart: Chart,
  monitor: Monitor,
  phone: Phone,
  pixels: Pixels,
  quantum: Quantum,
  community: Community,
};

export function BrandIcon({ name, className = "w-4 h-4" }: { name: string; className?: string }) {
  return (
    <span
      className={`inline-block bg-current ${className}`}
      style={{
        maskImage: `url(/logos/brands/${name}.svg)`,
        WebkitMaskImage: `url(/logos/brands/${name}.svg)`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
      aria-hidden="true"
    />
  );
}

export default function ProjectThumb({
  kind,
  badges = [],
  label,
}: {
  kind: ThumbKind;
  badges?: string[];
  label?: string;
}) {
  const Art = art[kind];
  return (
    <div className="relative w-full h-full bg-surface-2 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 15%, var(--accent-soft), transparent 55%), radial-gradient(color-mix(in srgb, var(--fg) 6%, transparent) 1px, transparent 1px)",
          backgroundSize: "auto, 16px 16px",
        }}
      />
      <svg viewBox="0 0 400 200" className="relative w-full h-full" preserveAspectRatio="xMidYMid meet">
        <Art />
      </svg>
      {label && (
        <span className="absolute left-3 top-3 font-display text-2xl italic font-medium text-fg-strong">{label}</span>
      )}
      {badges.length > 0 && (
        <div className="absolute right-3 bottom-3 flex gap-1.5">
          {badges.map((b) => (
            <span key={b} className="w-7 h-7 rounded-md bg-bg/80 backdrop-blur border border-line flex items-center justify-center text-fg-body">
              <BrandIcon name={b} className="w-3.5 h-3.5" />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
