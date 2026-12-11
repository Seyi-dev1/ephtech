"use client";

import { useState } from "react";

export type WalkthroughItem = {
  image: string;
  video: string;
  alt: string;
  label: string;
  duration?: string;
  kind?: string;
};

type Props = {
  items: WalkthroughItem[];
  ariaLabel: string;
};

export default function WalkthroughPlayer({ items, ariaLabel }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={ariaLabel}
        >
          {items.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`mono border px-2.5 py-1.5 text-[8px] tracking-[0.12em] uppercase transition-colors sm:text-[9px] ${
                index === activeIndex
                  ? "border-forest bg-forest text-paper"
                  : "border-line text-muted hover:border-forest hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="mono text-[8px] tracking-[0.12em] uppercase text-muted sm:text-[9px]">
          {String(items.length).padStart(2, "0")} walkthroughs
        </span>
      </div>

      <figure className="mt-4">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden border border-line bg-forest sm:max-w-[320px]">
          <video
            key={active.video}
            controlsList="nodownload"
            controls
            playsInline
            preload="metadata"
            poster={active.image}
            className="h-full w-full object-contain"
            aria-label={active.alt}
          >
            <source src={active.video} type="video/mp4" />
          </video>
        </div>
        <figcaption className="mono mx-auto mt-2 flex max-w-[360px] items-center justify-between gap-3 text-[8px] tracking-[0.12em] uppercase text-muted sm:max-w-[320px] sm:text-[9px]">
          <span>
            {active.label}
            {active.duration ? ` · ${active.duration}` : ""}
          </span>
          <span className="text-muted/70">{active.kind ?? "Video"}</span>
        </figcaption>
      </figure>
    </div>
  );
}
