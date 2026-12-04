import Image from "next/image";
import Link from "next/link";
import { events, gathering, initiatives } from "@/lib/site";
import { fmtDay, fmtTime, nowInChurch } from "@/lib/schedule";

/**
 * The 1:16 Scoop: what is coming up, as cards. It reads `events` and
 * `initiatives` in site.ts; anything past its `endsOn` date drops off by itself.
 * `limit` trims the list for the home page.
 */
export default function Scoop({ limit }: { limit?: number }) {
  const today = nowInChurch().date;

  const cards = [
    ...events
      .filter((e) => e.endsOn >= today)
      .sort((a, b) => a.start.localeCompare(b.start))
      .map((e) => ({
        id: e.id,
        tag: e.tag ?? "Event",
        title: e.title,
        month: fmtDay(e.start, { month: "short" }),
        day: fmtDay(e.start, { day: "numeric" }),
        when: `${fmtDay(e.start, { weekday: "long", month: "long", day: "numeric" })}${e.time24 ? ` · ${fmtTime(e.time24)}` : e.when ? ` · ${e.when}` : ""}`,
        where: e.where ?? "",
        text: e.summary,
        flyer: e.flyer ?? "",
        href: e.href ?? "/gather",
        link: "Gathering details",
      })),
    ...initiatives
      .filter((i) => !i.done)
      .map((i) => ({
        id: i.id,
        tag: "1:16 Impact",
        title: i.name,
        month: "",
        day: "",
        when: i.date ? `${fmtDay(i.date, { weekday: "long", month: "long", day: "numeric" })}${i.time ? ` · ${i.time}` : ""}` : "Dates to be announced",
        where: i.where || "Henderson, NC",
        text: i.description,
        flyer: i.flyer,
        href: "/impact#impact-in-motion",
        link: "Outreach details",
      })),
  ].slice(0, limit);

  return (
    <div>
      <ul className="grid gap-5 md:grid-cols-2">
        {cards.map((c, i) => (
          <li key={c.id} data-reveal={i % 2}>
            <Link
              href={c.href}
              className="panel group flex h-full flex-col overflow-hidden transition-colors hover:border-[rgba(111,211,255,0.55)]"
            >
              {c.flyer ? (
                <Image src={c.flyer} alt={`${c.title} flyer`} width={900} height={900} className="aspect-[4/3] w-full bg-black object-contain" />
              ) : null}
              <div className="flex flex-1 gap-5 px-6 py-7">
                <div className="grid h-[4.6rem] w-[4.6rem] shrink-0 place-items-center bg-[linear-gradient(180deg,var(--flame-bright),var(--flame))] text-center text-[#03101f]">
                  {c.day ? (
                    <span className="time leading-none">
                      <span className="block text-[0.7rem] font-bold uppercase tracking-widest">{c.month}</span>
                      <span className="display block text-4xl">{c.day}</span>
                    </span>
                  ) : (
                    <span className="display text-lg leading-none">
                      Coming
                      <br />
                      soon
                    </span>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="time text-xs font-bold uppercase tracking-[0.14em] text-flame-bright">{c.tag}</p>
                  <p className="display mt-1.5 text-3xl leading-none text-bone">{c.title}</p>
                  <p className="time mt-3 font-semibold text-ink">{c.when}</p>
                  {c.where ? <p className="time text-sm text-dim">{c.where}</p> : null}
                  <p className="mt-3 flex-1 leading-relaxed text-dim">{c.text}</p>
                  <p className="carved mt-5 text-[0.6rem] text-flame-bright group-hover:text-bone">{c.link} →</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="time mt-6 text-sm text-dim">
        {gathering.name} is {gathering.rule.toLowerCase().replace("saturday", "Saturday")} at {fmtTime(gathering.time24)}. New dates,
        locations and announcements are posted here as they are confirmed.
      </p>
    </div>
  );
}
