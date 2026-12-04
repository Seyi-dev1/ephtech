"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/icons";

export type MediaCarouselItem = {
  image: string;
  video?: string;
  alt: string;
  label: string;
  kind?: "Video" | "Photo";
};

type Props = {
  items: MediaCarouselItem[];
  ariaLabel: string;
  countLabel: string;
  aspect?: "9/16" | "4/5";
  showKind?: boolean;
  loopVideos?: boolean;
  /**
   * Card width classes. Override when a page needs larger media on small
   * screens; the default keeps the existing gallery proportions.
   */
  cardWidth?: string;
};

export default function MediaCarousel({
  items,
  ariaLabel,
  countLabel,
  aspect = "9/16",
  showKind = false,
  loopVideos = false,
  cardWidth = "w-[74%] sm:w-[42%] lg:w-[30%]",
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("figure");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
    const amount = (card?.getBoundingClientRect().width ?? track.clientWidth * 0.8) + gap;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
        <span className="mono text-[9px] tracking-[0.14em] uppercase text-muted">
          {countLabel} · 0{items.length}
        </span>
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous media"
            className="flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-forest hover:bg-forest hover:text-paper disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight className="h-3.5 w-3.5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next media"
            className="flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-forest hover:bg-forest hover:text-paper disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        aria-label={ariaLabel}
        className="mt-4 -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:gap-4 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <figure
            key={`${item.label}-${item.image}`}
            className={`shrink-0 snap-start ${cardWidth}`}
          >
            <div
              className={`relative overflow-hidden border border-line bg-forest ${
                aspect === "9/16" ? "aspect-[9/16]" : "aspect-[4/5]"
              }`}
            >
              {item.video ? (
                <video controlsList="nodownload"
                  controls
                  playsInline
                  preload="none"
                  poster={item.image}
                  loop={loopVideos}
                  className="h-full w-full object-cover"
                  aria-label={item.alt}
                >
                  <source src={item.video} type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 74vw, (max-width: 1024px) 42vw, 30vw"
                  className="photo-grade object-cover"
                />
              )}
            </div>
            <figcaption className="mono mt-2 flex items-center justify-between gap-3 text-[9px] tracking-[0.12em] uppercase text-muted">
              <span>{item.label}</span>
              {showKind && item.kind ? (
                <span className="hidden text-muted/70 sm:inline">{item.kind}</span>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
