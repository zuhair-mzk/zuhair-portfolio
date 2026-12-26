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
/* Postcard stack: tilted photo cards; the front card slides to the     */
/* back every few seconds, like flipping through postcards.            */
/* ------------------------------------------------------------------ */
const CARDS = [
  { src: "/images/hero/rome.jpg", alt: "Zuhair on the Tiber riverside in Rome at night", caption: "Rome" },
  { src: "/images/hero/como.jpg", alt: "Zuhair at a café on Lake Como", caption: "Lake Como" },
  { src: "/images/research-presentation.jpg", alt: "Zuhair presenting research at a chalkboard", caption: "CMS Research Symposium" },
  { src: "/images/hero/basketball.jpg", alt: "Zuhair holding the UTSC Interhouse Cup trophy", caption: "Interhouse Cup" },
  { src: "/images/xanadu-hq.jpg", alt: "Zuhair with other students at Xanadu's quantum computing headquarters", caption: "Xanadu HQ" },
];
// Resting pose for each depth in the stack: [rotate deg, x %, y %, scale]
const POSE: [number, number, number, number][] = [
  [-3, 0, 0, 1],
  [7, 13, -3, 0.94],
  [-9, -13, -5, 0.9],
  [12, 7, -9, 0.86],
  [-6, -6, -11, 0.82],
];

export function PostcardStack() {
  const [front, setFront] = useState(0);
  const calm = useReducedMotion();
  const paused = useRef(false);

  useEffect(() => {
    if (calm) return;
    const t = setInterval(() => {
      if (!paused.current && !document.hidden) setFront((f) => (f + 1) % CARDS.length);
    }, 3600);
    return () => clearInterval(t);
  }, [calm]);

  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-[22rem]"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="hero-halo absolute inset-[8%] rounded-full" aria-hidden="true" />
      {CARDS.map((c, n) => {
        const depth = (n - front + CARDS.length) % CARDS.length;
        const [r, x, y, sc] = POSE[depth];
        return (
          <button
            key={c.src}
            type="button"
            onClick={() => setFront((f) => (f + 1) % CARDS.length)}
            aria-label={depth === 0 ? `Next photo (showing ${c.caption})` : undefined}
            tabIndex={depth === 0 ? 0 : -1}
            className="postcard absolute inset-0 rounded-[1.25rem] bg-[#fbfaf7] p-3 pb-12 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.45)] text-left"
            style={{
              transform: `translate(${x}%, ${y}%) rotate(${r}deg) scale(${sc})`,
              zIndex: CARDS.length - depth,
            }}
          >
            <span className="relative block w-full h-full rounded-[0.8rem] overflow-hidden">
              <Image
                src={c.src}
                alt={depth === 0 ? c.alt : ""}
                fill
                priority={n === 0}
                sizes="(min-width: 1024px) 22rem, 80vw"
                className="object-cover"
              />
            </span>
            <span className="absolute left-4 bottom-3.5 font-display italic text-[17px] text-[#2b2a27]">{c.caption}</span>
            <span className="absolute right-4 bottom-4 font-mono text-[10px] text-[#8a877f]">
              {String(n + 1).padStart(2, "0")} / {String(CARDS.length).padStart(2, "0")}
            </span>
          </button>
        );
      })}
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
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const mouse = { x: -9999, y: -9999 };
    type N = { x: number; y: number; vx: number; vy: number };
    let nodes: N[] = [];

    let c = "#7aa2f7";
    const readColor = () => {
      c = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || c;
    };
    readColor();
    const themeWatch = new MutationObserver(readColor);
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(45, (w * h) / 22000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };

    const draw = () => {
      if (!running) return;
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
      themeWatch.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
