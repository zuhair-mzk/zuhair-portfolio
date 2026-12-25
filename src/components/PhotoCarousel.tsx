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

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const step = first ? first.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={track}
        className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
        aria-label="Photo carousel"
        tabIndex={0}
      >
        {gallery.map((photo, i) => (
          <figure
            key={photo.src}
            className={`relative shrink-0 snap-start rounded-2xl overflow-hidden border border-line group h-[22rem] sm:h-[24rem] ${
              photo.wide ? "w-[88%] sm:w-[32rem]" : "w-[70%] sm:w-[18rem]"
            }`}
          >
            {photo.video ? (
              <video
                src={photo.video}
                poster={photo.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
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
            {photo.caption && (
              <figcaption className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/70 to-transparent text-sm font-medium text-white">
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
