import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Mile from "@/components/Mile";
import NextGathering from "@/components/NextGathering";
import Phone from "@/components/Phone";
import { church, gathering } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Bible Study",
  description: `Bible Study at 1:16 Church, ${church.city} NC — ${gathering.rule.toLowerCase()} at 6:00 pm, in person and online. Come as you are.`,
};

const expect = [
  {
    h: "Open your Bible",
    p: "It is a study, not a performance. We read the text, ask what it says, and talk about what it costs to live it. Bring a Bible if you have one — a phone works too.",
  },
  {
    h: "Come as you are, leave different",
    p: "Nobody is dressed up and nobody is checking. “You can belong before you believe” is something 1:16 actually says out loud.",
  },
  {
    h: "Stay and talk",
    p: "The study is the reason, but the fellowship afterwards is half of why people come back. In our own words: come grow in Christ and fellowship with the 1:16 family.",
  },
];

export default function Visit() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/photos/bible-study-room.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,6,13,0.92),rgba(3,6,13,0.62)_50%,rgba(3,6,13,0.82))]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#05070d]" />
        </div>
        <div className="mx-auto flex min-h-[52vh] max-w-4xl flex-col justify-center px-5 pb-20 pt-16 text-center sm:pt-24">
          <p className="carved text-[0.62rem] text-flame-bright">{church.city}, North Carolina</p>
          <h1 className="display lit mt-5 text-5xl sm:text-7xl">Bible Study</h1>
          <p className="time mt-6 text-xl text-bone sm:text-2xl">
            {gathering.rule} · {fmtTime(gathering.time24)} · {gathering.where}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-sm text-ink/75">
            A real Bible-study gathering shared by 1:16 on Facebook.
          </p>
        </div>
      </section>

      <section className="px-5 py-4">
        <NextGathering />
      </section>

      <Mile />

      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_360px] lg:items-center">
          <div data-reveal="0">
            <p className="carved text-[0.62rem] text-flame-bright">From a recent study</p>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">
              Faith &amp; fire demands a shift
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
              Bible study at 1:16 is more than information. It is a call to let the Word change how
              we live, how we love and how we follow Jesus.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-dim">
              Watch this real moment from a recent Saturday, then come experience the next one in
              person or online.
            </p>
            <div className="mt-7">
              <a
                href="https://www.tiktok.com/@116.holiness/video/7711519012852632863"
                className="btn btn-ghost text-sm"
                rel="noreferrer"
              >
                Open on TikTok
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[360px]" data-reveal="1">
            <div className="overflow-hidden rounded-[1.75rem] border border-[rgba(111,211,255,0.28)] bg-black shadow-[0_0_42px_rgba(31,123,255,0.18)]">
              <iframe
                src="https://www.tiktok.com/player/v1/7711519012852632863?embed_from=oembed&music_info=1&description=1&autoplay=0"
                title="1:16 Church Bible study — Faith and Fire Demands a Shift"
                className="aspect-[9/16] w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <Mile />

      <section className="px-5 py-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="display lit text-center text-4xl sm:text-5xl">What a night looks like</h2>
          <div className="mt-10 space-y-6">
            {expect.map((x, i) => (
              <div key={x.h} className="panel px-7 py-8 sm:px-9" data-reveal={i}>
                <h3 className="display text-2xl text-bone sm:text-3xl">{x.h}</h3>
                <p className="mt-3 leading-relaxed text-dim">{x.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Mile />

      <section className="px-5 py-10">
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          <div className="panel px-7 py-9" data-reveal="0">
            <p className="carved text-[0.6rem] text-flame-bright">Where</p>
            <p className="mt-4 text-lg leading-relaxed text-bone">
              We meet in {church.city}, {church.stateCode}.
            </p>
            <p className="mt-3 leading-relaxed text-dim">
              Message us and we will send you the address and tell you where to park — it is easier
              than a map pin, and somebody will know to look for you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-flame text-sm">
                Ask where to come
              </Link>
              <Phone className="btn btn-ghost text-sm" fallback="Call or text" text />
            </div>
          </div>

          <div className="panel px-7 py-9" data-reveal="1">
            <p className="carved text-[0.6rem] text-flame-bright">Online</p>
            <p className="mt-4 text-lg leading-relaxed text-bone">
              Every study is in person and online.
            </p>
            <p className="mt-3 leading-relaxed text-dim">
              The link goes out on our Facebook page before each one. In our own words: virtual is
              cool and all, but something happens when God’s people come together — get in the room.
            </p>
            <div className="mt-6">
              <a href={church.facebook} className="btn btn-ghost text-sm" rel="noreferrer">
                Watch for the link
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
