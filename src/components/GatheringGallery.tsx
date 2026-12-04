"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  {
    src: "/photos/gathering-teaching.webp",
    alt: "A 1:16 Church Bible study teaching in progress",
  },
  {
    src: "/photos/gathering-prayer-circle.webp",
    alt: "People praying together at a 1:16 Church gathering",
  },
  {
    src: "/photos/gathering-prayer.webp",
    alt: "A moment of prayer at a 1:16 Church gathering",
  },
  {
    src: "/photos/gathering-community.webp",
    alt: "The 1:16 Church community gathered for Bible study",
  },
];

export default function GatheringGallery() {
  const [active, setActive] = useState(0);
  const move = (step: number) => setActive((active + step + photos.length) % photos.length);

  return (
    <div className="relative overflow-hidden border border-[rgba(111,211,255,0.3)] bg-[#03060d]" data-reveal="1">
      <div className="relative aspect-[4/5] sm:aspect-[16/10]">
        {photos.map((photo, index) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className={`object-contain transition duration-700 ${index === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            priority={index === 0}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => move(-1)}
        className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/30 bg-[#03060d]/85 text-2xl text-bone transition hover:border-flame-bright hover:text-flame-bright"
        aria-label="Previous gathering photo"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => move(1)}
        className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/30 bg-[#03060d]/85 text-2xl text-bone transition hover:border-flame-bright hover:text-flame-bright"
        aria-label="Next gathering photo"
      >
        ›
      </button>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-[#03060d] via-[#03060d]/80 to-transparent px-4 pb-4 pt-10">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(index)}
            className={`h-2.5 transition-all ${index === active ? "w-8 bg-flame-bright" : "w-2.5 bg-white/50 hover:bg-white"}`}
            aria-label={`Show gathering photo ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
