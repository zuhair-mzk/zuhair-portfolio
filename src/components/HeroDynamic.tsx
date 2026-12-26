"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    reduced,
    () => false,
  );
}

/* ------------------------------------------------------------------ */
/* Rotating headline: types each line, pauses, deletes, moves on.      */
/* ------------------------------------------------------------------ */
const LINES = ["I secure systems.", "I build software.", "I start companies."];

export function RotatingLine() {
  const [i, setI] = useState(0);
  const [text, setText] = useState(LINES[0]);
  const [deleting, setDeleting] = useState(false);
  const calm = useReducedMotion();

  useEffect(() => {
    if (calm) {
      const t = setInterval(() => setI((n) => (n + 1) % LINES.length), 2600);
      return () => clearInterval(t);
    }
    const full = LINES[i];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 250;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => (n + 1) % LINES.length);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, calm]);

  const shown = calm ? LINES[i] : text;
  const [head, ...rest] = shown.split(" ");
  return (
    <p className="font-display text-3xl sm:text-4xl font-medium tracking-tight min-h-[1.3em]" aria-live="polite">
      <span className="sr-only">{LINES.join(" ")}</span>
      <span aria-hidden="true">
        {head} <span className="text-accent italic">{rest.join(" ")}</span>
        <span className="caret text-accent font-sans font-light">|</span>
      </span>
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Portrait: photos cross-fade inside a circle, with an orbit of tools. */
/* ------------------------------------------------------------------ */
const PHOTOS = [
  { src: "/images/hero/rome.jpg", alt: "Zuhair on the Tiber riverside in Rome at night" },
  { src: "/images/hero/como.jpg", alt: "Zuhair at a café on Lake Como" },
  { src: "/images/hero/basketball.jpg", alt: "Zuhair holding the UTSC Interhouse Cup trophy" },
];
const ORBIT = ["IAM", "SIEM", "Python", "AWS", "Entra ID", "C", "React", "Splunk", "Qiskit", "SQL"];

export function OrbitPortrait() {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setK((n) => (n + 1) % PHOTOS.length), 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* halo */}
      <div className="hero-halo absolute inset-[12%] rounded-full" aria-hidden="true" />
      {/* orbit rings */}
      <div className="absolute inset-[4%] rounded-full border border-line" aria-hidden="true" />
      <div className="absolute inset-[-2%] rounded-full border border-dashed border-line/70" aria-hidden="true" />

      {/* orbiting labels */}
      <div className="orbit absolute inset-[-2%]" aria-hidden="true">
        {ORBIT.map((label, n) => {
          const t = (n / ORBIT.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <span
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + 50 * Math.cos(t)}%`, top: `${50 + 50 * Math.sin(t)}%` }}
            >
              <span className="orbit-counter block whitespace-nowrap rounded-full border border-line bg-surface/90 px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] text-fg-muted backdrop-blur">
                {label}
              </span>
            </span>
          );
        })}
      </div>

      {/* photo stack */}
      <div className="absolute inset-[13%] rounded-full overflow-hidden border border-line-strong shadow-2xl">
        {PHOTOS.map((p, n) => (
          <Image
            key={p.src}
            src={p.src}
            alt={n === k ? p.alt : ""}
            fill
            priority={n === 0}
            sizes="(min-width: 1024px) 20rem, 70vw"
            className={`object-cover transition-all duration-[1200ms] ease-out ${
              n === k ? "opacity-100 scale-100" : "opacity-0 scale-[1.06]"
            }`}
          />
        ))}
      </div>

      {/* dots */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {PHOTOS.map((p, n) => (
          <button
            key={p.src}
            onClick={() => setK(n)}
            aria-label={`Show photo ${n + 1}`}
            className={`h-1.5 rounded-full transition-all ${n === k ? "w-5 bg-accent" : "w-1.5 bg-line-strong"}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Background: a faint network of drifting nodes that link up near     */
/* each other and near the pointer. Paused when off-screen.            */
/* ------------------------------------------------------------------ */
export function NetworkField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    type N = { x: number; y: number; vx: number; vy: number };
    let nodes: N[] = [];

    const color = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#7aa2f7";

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, (w * h) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };

    const draw = () => {
      if (!running) return;
      const c = color();
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      for (let a = 0; a < nodes.length; a++) {
        for (let b = a + 1; b < nodes.length; b++) {
          const dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y;
          const d = Math.hypot(dx, dy);
          if (d < 120) {
            ctx.globalAlpha = (1 - d / 120) * 0.18;
            ctx.strokeStyle = c;
            ctx.beginPath();
            ctx.moveTo(nodes[a].x, nodes[a].y);
            ctx.lineTo(nodes[b].x, nodes[b].y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(nodes[a].x - mouse.x, nodes[a].y - mouse.y);
        if (md < 160) {
          ctx.globalAlpha = (1 - md / 160) * 0.45;
          ctx.strokeStyle = c;
          ctx.beginPath();
          ctx.moveTo(nodes[a].x, nodes[a].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(nodes[a].x, nodes[a].y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    });

    resize();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
