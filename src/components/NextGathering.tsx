import Link from "next/link";
import { church, gathering } from "@/lib/site";
import Countdown from "./Countdown";
import { fmtDay, fmtTime, momentOf, relativeDay, upcoming } from "@/lib/schedule";

/**
 * The next Bible Study, when the church has announced a date (they go in
 * `events` in site.ts and expire on their own). When there is no announced
 * date left, this falls back to the standing pattern and sends people to
 * Facebook, which is where they post it — rather than guessing at a date.
 */
export default function NextGathering() {
  const next = upcoming(1).find((e) => e.title === gathering.name);

  return (
    <div className="panel mx-auto max-w-3xl px-6 py-9 text-center shadow-[0_0_60px_rgba(31,123,255,0.22)] sm:px-10 sm:py-11">
      <p className="carved text-[0.62rem] text-flame-bright">
        {next ? "The next one" : "When we gather"}
      </p>

      {next ? (
        <>
          <p className="display mt-3 text-4xl text-bone sm:text-5xl">{gathering.name}</p>
          <p className="time mt-4 text-xl text-flame-bright sm:text-2xl">
            {relativeDay(next.date)} · {fmtTime(next.time24)}
          </p>
          <p className="time mt-1 text-sm text-dim">{fmtDay(next.date)}</p>
          <Countdown target={momentOf(next.date, next.time24)} />
        </>
      ) : (
        <>
          <p className="display mt-3 text-4xl text-bone sm:text-5xl">{gathering.name}</p>
          <p className="time mt-4 text-xl text-flame-bright sm:text-2xl">
            {gathering.rule} · {fmtTime(gathering.time24)}
          </p>
        </>
      )}

      <p className="mt-2 text-sm text-dim">{gathering.where}</p>

      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink">
        “{gathering.invitation}”
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/connect" className="btn btn-flame text-sm">
          Join us for Bible study
        </Link>
        <a href={church.facebook} className="btn btn-ghost text-sm" rel="noreferrer">
          Dates on Facebook
        </a>
      </div>
    </div>
  );
}
