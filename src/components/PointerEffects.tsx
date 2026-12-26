"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor (a dot that grows over links) and a soft
 * spotlight that follows the pointer across any `.card`. Only runs on
 * devices with a fine pointer and when reduced motion isn't requested,
 * so phones and tablets keep their normal behaviour.
 */
export default function PointerEffects() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    // Card spotlight works even with reduced motion: it doesn't animate.
    const onCardMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.(".card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onCardMove, { passive: true });

    if (calm || !dot.current) {
      return () => window.removeEventListener("pointermove", onCardMove);
    }

    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, raf = 0;
    let hovering = false, pressed = false, visible = false;

    const render = () => {
      dot.current!.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
        hovering ? 2.2 : 1
      }) scale(${pressed ? 0.8 : 1})`;
      raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        dot.current!.style.opacity = "1";
      }
      const t = e.target as HTMLElement | null;
      const interactive = !!t?.closest?.("a, button, summary, [role=tab], input, textarea, select, label, [data-cursor]");
      if (interactive !== hovering) {
        hovering = interactive;
        dot.current!.classList.toggle("cursor-dot--hover", hovering);
      }
    };
    const onLeave = () => {
      visible = false;
      dot.current!.style.opacity = "0";
    };
    const onDown = () => (pressed = true);
    const onUp = () => (pressed = false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onCardMove);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
