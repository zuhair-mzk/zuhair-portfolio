"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { gallery } from "@/data/gallery";

export default function PhotoCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // Track which photo is closest to the left edge for the counter.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const items = Array.from(el.children) as HTMLElement[];
      const left = el.scrollLeft;
      let best = 0;
      items.forEach((item, i) => {
        if (Math.abs(item.offsetLeft - el.offsetLeft - left) < Math.abs(items[best].offsetLeft - el.offsetLeft - left)) best = i;
      });
      setIndex(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const paused = useRef(false);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const target = items[Math.max(0, Math.min(items.length - 1, index + dir))];
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (target) el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  // Drift forward on its own every few seconds while on screen; pauses on
  // hover, touch or focus, and never runs with reduced motion.
  const goRef = useRef(go);
  const indexRef = useRef(index);
  useEffect(() => {
    goRef.current = go;
    indexRef.current = index;
  });

  // Only play clips while they are on screen, so they don't all download
  // and run at page load.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const vids = Array.from(el.querySelectorAll("video"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.5 },
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    // Video tiles hold for a few extra beats so the clip can actually play.
    let held = 0;
    const t = setInterval(() => {
      if (!visible || paused.current || document.hidden) return;
      const current = el.children[indexRef.current] as HTMLElement | undefined;
      if (current?.dataset.video && held < 2) {
        held++;
        return;
      }
      held = 0;
      goRef.current(1);
    }, 3800);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);

  return (
    <div>
      <div
        ref={track}
        className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth px-1 pb-2"
        aria-label="Photo carousel"
        tabIndex={0}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
      >
        {gallery.map((photo, i) => (
          <figure
            key={photo.src}
            data-video={photo.video ? "1" : undefined}
            className={`polaroid relative shrink-0 snap-start rounded-xl bg-[#fbfaf7] p-2.5 pb-11 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.5)] group my-4 h-[24rem] sm:h-[26rem] ${
              photo.wide ? "w-[88%] sm:w-[32rem]" : "w-[72%] sm:w-[18.5rem]"
            }`}
            style={{ ["--tilt" as string]: `${i % 2 ? 1.6 : -1.4}deg` }}
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden">
            {photo.video ? (
              <video
                src={photo.video}
                poster={photo.src}
                muted
                loop
                playsInline
                preload="none"
                aria-label={photo.alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading={i < 4 ? "eager" : "lazy"}
                sizes={photo.wide ? "(min-width: 640px) 32rem, 88vw" : "(min-width: 640px) 18rem, 70vw"}
                style={photo.position ? { objectPosition: photo.position } : undefined}
                className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
              />
            )}
            </div>
            {photo.caption && (
              <figcaption className="absolute left-4 right-4 bottom-3 truncate font-display italic text-[16px] text-[#2b2a27]">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <div className="flex items-center justify-between mt-5">
        <p className="font-mono text-xs text-fg-muted">
          {String(index + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous photo" className="w-10 h-10 rounded-full border border-line-strong hover:border-accent hover:text-accent transition-colors">
            ←
          </button>
          <button onClick={() => go(1)} aria-label="Next photo" className="w-10 h-10 rounded-full border border-line-strong hover:border-accent hover:text-accent transition-colors">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
