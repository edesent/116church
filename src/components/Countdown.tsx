"use client";

import { useEffect, useState } from "react";

/** Days, hours, minutes and seconds until `target` (epoch ms). Shows nothing once it has passed. */
export default function Countdown({ target }: { target: number }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  if (now === null) return <div className="h-[5.4rem]" aria-hidden="true" />;
  const left = target - now;
  if (left <= 0) {
    return <p className="display lit-blue mt-6 text-3xl">Happening now</p>;
  }
  const s = Math.floor(left / 1000);
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "Days"],
    [Math.floor((s % 86400) / 3600), "Hours"],
    [Math.floor((s % 3600) / 60), "Min"],
    [s % 60, "Sec"],
  ];
  return (
    <div className="mt-6 flex justify-center gap-2.5 sm:gap-3" role="timer" aria-label="Time until the next Bible study">
      {parts.map(([n, label]) => (
        <div key={label} className="count-cell">
          <span className="display time block text-4xl leading-none text-bone sm:text-5xl">{String(n).padStart(2, "0")}</span>
          <span className="carved mt-1.5 block text-[0.55rem] text-flame-bright">{label}</span>
        </div>
      ))}
    </div>
  );
}
