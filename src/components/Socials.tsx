import { church, socials } from "@/lib/site";

const paths: Record<(typeof socials)[number]["id"] | "podcast", string> = {
  podcast:
    "M12 3a4 4 0 0 0-4 4v5a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4zm-7 9h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.900V21h-2v-2.100A7 7 0 0 1 5 12z",
  facebook:
    "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.200-.1-2.300-.1-2.300 0-3.800 1.400-3.800 3.900v2.300H8v3h2.500V21z",
  instagram:
    "M12 7.300a4.700 4.700 0 1 0 0 9.400 4.700 4.700 0 0 0 0-9.400zm0 7.700a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.900a1.100 1.100 0 1 1-2.200 0 1.100 1.100 0 0 1 2.200 0zM16.500 3h-9A4.500 4.500 0 0 0 3 7.500v9A4.500 4.500 0 0 0 7.500 21h9a4.500 4.500 0 0 0 4.500-4.500v-9A4.500 4.500 0 0 0 16.500 3zm2.800 13.500a2.800 2.800 0 0 1-2.800 2.800h-9a2.800 2.800 0 0 1-2.800-2.800v-9a2.800 2.800 0 0 1 2.800-2.800h9a2.800 2.800 0 0 1 2.800 2.800z",
  tiktok:
    "M16.600 3h-3v12.300a2.400 2.400 0 1 1-2.400-2.400c.2 0 .5 0 .7.100V9.900a5.500 5.500 0 1 0 4.700 5.400V9.200a7 7 0 0 0 4 1.300v-3a4 4 0 0 1-4-4.500z",
  youtube:
    "M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z",
};

export function SocialIcon({ id, className = "h-5 w-5" }: { id: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d={paths[id]} />
    </svg>
  );
}

/** Round icon buttons — the footer and the hero use these. */
export function SocialDots({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socials.map((s) => (
        <li key={s.id}>
          <a
            href={s.href}
            rel="noreferrer"
            aria-label={`${s.label} — ${s.handle}`}
            className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(111,211,255,0.3)] text-bone transition hover:-translate-y-0.5 hover:border-flame-bright hover:bg-[rgba(31,123,255,0.16)] hover:text-flame-bright"
          >
            <SocialIcon id={s.id} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The full list: where each account is and what goes up there. */
export default function Socials({ podcast }: { podcast?: boolean }) {
  const list = podcast
    ? [...socials, { id: "podcast" as const, label: "1:16 Podcast", handle: "On YouTube", href: church.podcast, what: "Conversations beyond the gathering" }]
    : socials;
  return (
    <ul className={`grid gap-px overflow-hidden border border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-2 ${podcast ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
      {list.map((s) => (
        <li key={s.id} className="bg-[#070b15]">
          <a
            href={s.href}
            rel="noreferrer"
            className="group flex h-full items-center gap-4 px-5 py-5 transition-colors hover:bg-[rgba(31,123,255,0.12)] lg:flex-col lg:items-start lg:gap-3 lg:py-7"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[rgba(31,123,255,0.16)] text-flame-bright transition group-hover:bg-flame group-hover:text-white">
              <SocialIcon id={s.id} />
            </span>
            <span className="min-w-0">
              <span className="display block text-xl text-bone">{s.label}</span>
              <span className="time block truncate text-sm text-flame-bright">{s.handle}</span>
              <span className="mt-1 block text-sm leading-snug text-dim">{s.what}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
