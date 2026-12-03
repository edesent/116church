import type { Metadata } from "next";
import Link from "next/link";
import LiteEmbed from "@/components/LiteEmbed";
import Mile from "@/components/Mile";
import Socials from "@/components/Socials";
import { church, manna, media } from "@/lib/site";
import { fmtDay } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Watch",
  description:
    "The Remnant 116 podcast, clips from Saturday night Bible Study, Monday Manna and every place 1:16 Church posts — Facebook, Instagram, TikTok and YouTube.",
};

const short = (iso: string) => fmtDay(iso, { month: "short", day: "numeric" });

export default function Watch() {
  return (
    <>
      <section className="px-5 pb-6 pt-16 sm:pt-24">
        <div className="mx-auto max-w-5xl">
          <p className="carved text-[0.62rem] text-flame-bright">Watch and listen</p>
          <h1 className="display lit mt-4 text-5xl sm:text-7xl">
            The Word,
            <br />
            all week long
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/85">
            Bible Study is one night. The rest of the week we are still in it — on the podcast, in the
            clips from the room, and every Monday morning.
          </p>
        </div>
      </section>

      {/* ——— the podcast ——— */}
      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="carved text-[0.62rem] text-flame-bright">The podcast</p>
              <h2 className="display lit mt-3 text-4xl sm:text-5xl">Remnant 116</h2>
            </div>
            <a href={church.youtube} rel="noreferrer" className="btn btn-ghost text-sm">
              Subscribe on YouTube
            </a>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {media.episodes.map((e, i) => (
              <article key={e.id} className="panel overflow-hidden" data-reveal={i}>
                <LiteEmbed
                  kind="youtube"
                  id={e.id}
                  title={`${e.title} ${e.sub}`}
                  poster={e.poster}
                  sizes="(min-width: 640px) 500px, 100vw"
                />
                <div className="px-6 py-6">
                  <p className="carved text-[0.58rem] text-flame-bright">
                    {i === 0 ? "Latest episode" : "Where it started"}
                  </p>
                  <h3 className="display mt-2 text-3xl text-bone">{e.title}</h3>
                  <p className="mt-2 text-lg text-dim">{e.sub}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Mile />

      {/* ——— from the room ——— */}
      <section className="px-5 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="carved text-[0.62rem] text-flame-bright">From the room</p>
          <h2 className="display lit mt-3 text-4xl sm:text-5xl">Clips from Saturday night</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-dim">
            Short pieces of the teaching and the announcements, posted on TikTok and YouTube the week
            they happen.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {media.clips.map((c, i) => (
              <figure key={c.id} className="panel overflow-hidden" data-reveal={i % 2}>
                <LiteEmbed
                  kind="tiktok"
                  id={c.id}
                  title={c.title}
                  kicker={short(c.date)}
                  poster={i === 0 ? "/photos/study-teaching.jpg" : undefined}
                  shape="tall"
                  sizes="(min-width: 1024px) 190px, 50vw"
                />
                <figcaption className="px-4 py-4">
                  <p className="time text-xs text-flame-bright">TikTok · {short(c.date)}</p>
                  <p className="mt-1 font-semibold leading-snug text-bone">{c.title}</p>
                  <p className="mt-1.5 text-sm leading-snug text-dim">{c.note}</p>
                </figcaption>
              </figure>
            ))}
            {media.shorts.map((s, i) => (
              <figure key={s.id} className="panel overflow-hidden" data-reveal={i % 2}>
                <LiteEmbed
                  kind="youtube"
                  id={s.id}
                  title={s.title}
                  poster={s.poster}
                  shape="tall"
                  sizes="(min-width: 1024px) 190px, 50vw"
                />
                <figcaption className="px-4 py-4">
                  <p className="time text-xs text-flame-bright">YouTube Short</p>
                  <p className="mt-1 font-semibold leading-snug text-bone">{s.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-7">
            <a href={church.tiktok} rel="noreferrer" className="link-u text-flame-bright">
              More on TikTok →
            </a>
            <a href={`${church.youtube}/shorts`} rel="noreferrer" className="link-u ml-6 text-flame-bright">
              More Shorts →
            </a>
          </div>
        </div>
      </section>

      <Mile />

      {/* ——— Monday Manna + Instagram ——— */}
      <section className="px-5 py-10">
        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="panel flex flex-col justify-between px-7 py-9 sm:px-10 sm:py-11" data-reveal="0">
            <div>
              <p className="carved text-[0.62rem] text-flame-bright">
                Monday Manna · {fmtDay(manna.date, { month: "long", day: "numeric" })}
              </p>
              <h2 className="display lit mt-4 text-4xl sm:text-5xl">{manna.title}</h2>
              <p className="scripture mt-6 text-xl leading-relaxed text-bone sm:text-2xl">{manna.text}</p>
            </div>
            <p className="mt-8 leading-relaxed text-dim">
              A little spiritual nourishment to start your week, every Monday on{" "}
              <a href={church.facebook} rel="noreferrer" className="link-u text-flame-bright">
                Facebook
              </a>{" "}
              and{" "}
              <a href={church.tiktok} rel="noreferrer" className="link-u text-flame-bright">
                TikTok
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {media.reels.map((r) => (
              <figure key={r.code} className="panel overflow-hidden" data-reveal="1">
                <LiteEmbed kind="instagram" id={r.code} title={r.title} kicker="Instagram" shape="tall" />
                <figcaption className="px-4 py-4">
                  <p className="font-semibold text-bone">{r.title}</p>
                  <p className="mt-1 text-sm leading-snug text-dim">{r.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Mile />

      {/* ——— everywhere they post ——— */}
      <section className="px-5 pb-20 pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="carved text-[0.62rem] text-flame-bright">Stay connected. Stay expectant.</p>
            <h2 className="display lit mt-3 text-4xl sm:text-5xl">Follow 1:16</h2>
          </div>
          <div className="mt-9" data-reveal="0">
            <Socials />
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/visit" className="btn btn-flame">
              Get in the room
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Ask us anything
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
