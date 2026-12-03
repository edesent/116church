"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  kind: "youtube" | "tiktok" | "instagram";
  /** YouTube video id, TikTok video id, or Instagram post code. */
  id: string;
  title: string;
  /** A real still. Without one the face is the title on the dark panel. */
  poster?: string;
  /** Small line above the title on a poster-less face. */
  kicker?: string;
  /** "wide" for 16:9 episodes, "tall" for 9:16 clips and reels. */
  shape?: "wide" | "tall";
  sizes?: string;
};

const src = (kind: Props["kind"], id: string) =>
  kind === "youtube"
    ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`
    : kind === "tiktok"
      ? `https://www.tiktok.com/player/v1/${id}?autoplay=1&music_info=0&description=0&rel=0`
      : `https://www.instagram.com/p/${id}/embed/`;

/**
 * A video that costs nothing until somebody presses play: a still (or the
 * title) with a play button, swapped for the real player on click. Keeps a
 * page of ten videos as light as a page of ten pictures.
 */
export default function LiteEmbed({ kind, id, title, poster, kicker, shape = "wide", sizes }: Props) {
  const [on, setOn] = useState(false);
  const ratio = shape === "wide" ? "aspect-video" : kind === "instagram" ? "aspect-[9/14]" : "aspect-[9/16]";

  return (
    <div className={`relative ${ratio} w-full overflow-hidden bg-black`}>
      {on ? (
        <iframe
          src={src(kind, id)}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          aria-label={`Play: ${title}`}
          className="group absolute inset-0 block h-full w-full cursor-pointer text-left"
        >
          {poster ? (
            <>
              <Image
                src={poster}
                alt=""
                fill
                sizes={sizes || "(min-width: 640px) 50vw, 100vw"}
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,6,13,0)_45%,rgba(3,6,13,0.72))]" />
            </>
          ) : (
            <span className="absolute inset-0 flex flex-col justify-end bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(31,123,255,0.34),rgba(6,10,20,0)_70%),linear-gradient(180deg,#0b1730,#05070d)] p-4">
              {kicker ? <span className="carved text-[0.55rem] text-flame-bright">{kicker}</span> : null}
              <span className="display lit mt-2 text-xl leading-[1.04] sm:text-2xl">{title}</span>
            </span>
          )}
          <span
            className={`absolute grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(180deg,var(--flame-bright),var(--flame))] shadow-[0_0_0_1px_rgba(207,240,255,0.6),0_8px_30px_rgba(31,123,255,0.6)] transition group-hover:scale-110 ${
              poster ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" : "left-4 top-4"
            }`}
          >
            <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-[#03101f]" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
