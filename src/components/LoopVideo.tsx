"use client";

import { useEffect, useRef } from "react";

/**
 * A silent, looping clip. React leaves the `muted` attribute off the server
 * HTML, so browsers refuse to autoplay it; this sets it and starts playback by
 * hand once the clip is on screen, and stays on the still for people who ask
 * for reduced motion.
 */
export default function LoopVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const el = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = el.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video ref={el} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
  );
}
