"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor (a dot that grows over links) and a soft spotlight that
 * follows the pointer across any `.card`. Only runs on devices with a fine
 * pointer and when reduced motion isn't requested, so phones and tablets
 * keep their normal behaviour.
 *
 * The dot is moved straight from the pointer event (no easing, no CSS
 * transition on position) so it never trails the real pointer. Only the
 * inner element animates, for the grow-on-hover effect.
 */
export default function PointerEffects() {
  const dot = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    let lastCard: HTMLElement | null = null;
    const onCardMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.(".card") as HTMLElement | null;
      if (!card) return;
      if (card !== lastCard) lastCard = card;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onCardMove, { passive: true });

    const d = dot.current;
    const n = inner.current;
    if (calm || !d || !n) {
      return () => window.removeEventListener("pointermove", onCardMove);
    }

    document.documentElement.classList.add("has-cursor");
    let hovering = false;

    const onMove = (e: PointerEvent) => {
      d.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      d.style.opacity = "1";
      const t = e.target as HTMLElement | null;
      const interactive = !!t?.closest?.("a, button, summary, [role=tab], input, textarea, select, label, [data-cursor]");
      if (interactive !== hovering) {
        hovering = interactive;
        n.classList.toggle("cursor-dot--hover", hovering);
      }
    };
    const onLeave = () => (d.style.opacity = "0");
    const onDown = () => n.classList.add("cursor-dot--down");
    const onUp = () => n.classList.remove("cursor-dot--down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onCardMove);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div ref={dot} className="cursor-dot" aria-hidden="true">
      <div ref={inner} className="cursor-dot-inner" />
    </div>
  );
}
