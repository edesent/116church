import Image from "next/image";
import Embers from "./Embers";
import Link from "next/link";
import type { ReactNode } from "react";

/** The small carved line above a headline. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`carved text-[0.66rem] text-flame-bright ${className}`}>{children}</p>;
}

/** A section's kicker + headline + optional lead paragraph. */
export function Head({
  kicker,
  title,
  lead,
  center,
  size = "lg",
}: {
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  size?: "lg" | "md";
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} data-reveal="0">
      {kicker ? <Kicker>{kicker}</Kicker> : null}
      <h2 className={`display lit mt-4 ${size === "lg" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-5xl"}`}>{title}</h2>
      {lead ? <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">{lead}</div> : null}
    </div>
  );
}

export type Cta = { href: string; label: string };

/** A row of buttons: the first is the lit one, the rest are outlined. */
export function Buttons({ items, center, className = "" }: { items: Cta[]; center?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${center ? "sm:justify-center" : ""} ${className}`}>
      {items.map((b, i) =>
        b.href.startsWith("http") ? (
          <a key={b.label} href={b.href} rel="noreferrer" className={`btn ${i ? "btn-ghost" : "btn-flame"}`}>
            {b.label}
          </a>
        ) : (
          <Link key={b.label} href={b.href} className={`btn ${i ? "btn-ghost" : "btn-flame"}`}>
            {b.label}
          </Link>
        ),
      )}
    </div>
  );
}

/**
 * The top of every inner page: the road and the flame behind the page's name,
 * so each tab opens on the same highway the home page does.
 */
export function PageHero({
  kicker,
  title,
  lines,
  verse,
  children,
  buttons,
  uid,
}: {
  kicker: string;
  title: ReactNode;
  /** The short stacked lines under the title. */
  lines?: string[];
  /** A scripture reference shown as a small plate. */
  verse?: string;
  children?: ReactNode;
  buttons?: Cta[];
  uid: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--hair)]">
      <div className="absolute inset-0 -z-10" data-bg={uid}>
        {/* Blue fire rising from the corners, matching the church's own flame artwork. */}
        <Image src="/photos/bg-flames.webp" alt="" fill priority sizes="100vw" className="object-cover object-bottom" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_70%_at_50%_40%,rgba(3,6,13,0.7),rgba(3,6,13,0.25)_70%,rgba(3,6,13,0))]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#05070d]" />
        <Embers />
      </div>
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-16 text-center sm:pb-24 sm:pt-24">
        <Kicker>{kicker}</Kicker>
        <h1 className="display lit rise mt-5 text-[2.9rem] leading-[0.94] sm:text-8xl">{title}</h1>
        {lines ? (
          <p className="scripture mt-7 text-xl leading-snug text-bone sm:text-3xl">
            {lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
        ) : null}
        {verse ? (
          <p className="time mt-6 inline-block border border-[rgba(111,211,255,0.4)] px-4 py-1.5 text-sm font-semibold tracking-wide text-flame-bright">
            {verse}
          </p>
        ) : null}
        {children ? (
          <div className="mx-auto mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/90">{children}</div>
        ) : null}
        {buttons ? <Buttons items={buttons} center className="mt-9" /> : null}
      </div>
    </section>
  );
}

/** A numbered card grid: the ministry areas, the values, the ways to give. */
export function Cards({
  items,
  cols = 3,
  cta,
}: {
  items: { name: string; text: string; href?: string }[];
  cols?: 2 | 3 | 4;
  /** A link on every card, e.g. "Express interest" → the form. */
  cta?: { label: string; href: string };
}) {
  const lgGap = (cols - (items.length % cols)) % cols;
  const grid = cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <ul className={`grid gap-px overflow-hidden border border-[var(--hair)] bg-[var(--hair)] ${grid}`}>
      {items.map((x, i) => {
        const href = x.href ?? cta?.href;
        const inner = (
          <>
            <span className="display lit-blue text-4xl leading-none">{String(i + 1).padStart(2, "0")}</span>
            <span className="display mt-3 block text-2xl leading-[1.02] text-bone sm:text-[1.7rem]">{x.name}</span>
            <span className="mt-3 block flex-1 leading-relaxed text-dim">{x.text}</span>
            {href ? (
              <span className="carved mt-5 block text-[0.6rem] text-flame-bright transition group-hover:text-bone">
                {cta?.label ?? "Learn more"} →
              </span>
            ) : null}
          </>
        );
        return (
          <li key={x.name} className="bg-[#070b15]" data-reveal={i % 3}>
            {href ? (
              <Link href={href} className="group relative flex h-full flex-col px-6 py-7 transition duration-300 before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:origin-left before:scale-x-0 before:bg-[linear-gradient(90deg,var(--flame),var(--flame-bright))] before:transition-transform before:duration-300 hover:bg-[rgba(31,123,255,0.14)] hover:before:scale-x-100">
                {inner}
              </Link>
            ) : (
              <div className="flex h-full flex-col px-6 py-7">{inner}</div>
            )}
          </li>
        );
      })}
      {/* blank cells, so a short last row is not a lighter block */}
      {items.length % 2 ? <li aria-hidden="true" className="hidden bg-[#070b15] sm:block lg:hidden" /> : null}
      {Array.from({ length: lgGap }, (_, i) => (
        <li key={`gap-${i}`} aria-hidden="true" className="hidden bg-[#070b15] lg:block" />
      ))}
    </ul>
  );
}

/** A ticked list, set large enough to read from across the room. */
export function Ticks({ items, cols = 1 }: { items: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-lg leading-snug text-ink/90">
          <span aria-hidden="true" className="mt-[0.45rem] h-2.5 w-2.5 shrink-0 rotate-45 bg-flame-bright shadow-[0_0_10px_rgba(111,211,255,0.8)]" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Section wrapper with the page gutter and a consistent rhythm. */
export function Section({
  children,
  id,
  wide,
  tint,
}: {
  children: ReactNode;
  id?: string;
  wide?: boolean;
  /** A faint blue band behind the section, to break up a long page. */
  tint?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-5 py-16 sm:py-24 ${tint ? "border-y border-[var(--hair)] bg-[linear-gradient(180deg,rgba(16,32,66,0.5),rgba(6,10,20,0.2))]" : ""}`}
    >
      <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-5xl"}`}>{children}</div>
    </section>
  );
}

/**
 * A photograph set into the page: thin lit edge, soft blue glow behind it.
 * `shape` picks the crop. Photos named community-* are licensed stock, used to
 * picture the kind of community 1:16 is reaching — they are never captioned as
 * members. Swap in the church's own photos as they come.
 */
export function Photo({
  src,
  alt,
  shape = "wide",
  focus = "center",
  sizes = "(min-width: 1024px) 540px, 100vw",
}: {
  src: string;
  alt: string;
  shape?: "wide" | "tall" | "band";
  focus?: string;
  sizes?: string;
}) {
  const ratio = shape === "tall" ? "aspect-[4/5]" : shape === "band" ? "aspect-[4/3] sm:aspect-[21/8]" : "aspect-[3/2]";
  return (
    <figure className="relative" data-reveal="1">
      <div className="absolute -inset-3 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(31,123,255,0.32),rgba(31,123,255,0)_70%)] blur-xl" />
      <div className={`relative ${ratio} overflow-hidden border border-[rgba(111,211,255,0.3)]`}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: focus }} />
      </div>
    </figure>
  );
}
