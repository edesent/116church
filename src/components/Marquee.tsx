/**
 * A band of their three lines running across the page, like the lower third
 * on their own videos. Pure CSS; it stops for people who ask for less motion.
 */
export default function Marquee({ items, tilt }: { items: string[]; tilt?: boolean }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          {t}
          <span aria-hidden="true" className="marquee-dot" />
        </li>
      ))}
    </ul>
  );
  return (
    // The outer box clips the tilted band so it can never widen the page.
    <div className="overflow-hidden">
      <div className={`marquee ${tilt ? "marquee-tilt" : ""}`}>
        <div className="marquee-track">
          {row(false)}
          {row(true)}
          {row(true)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
