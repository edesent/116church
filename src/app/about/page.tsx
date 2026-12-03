import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";
import Mile from "@/components/Mile";
import { church, pastor, story, verses } from "@/lib/site";

export const metadata: Metadata = {
  title: "About 1:16",
  description:
    "Where the name 1:16 comes from, what the Highway of Holiness means, and who we are affiliated with. A new church in Henderson, North Carolina.",
};

export default function About() {
  return (
    <>
      <section className="px-5 pb-10 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="carved text-[0.62rem] text-flame-bright">About</p>
          <h1 className="display lit mt-5 text-5xl sm:text-7xl">Why 1:16</h1>
          <p className="mt-8 text-xl leading-relaxed text-ink/90">{church.welcome}</p>
        </div>
      </section>

      <Mile height={60} />

      {/* the name */}
      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl items-center gap-10 sm:grid-cols-[1fr_1.15fr]">
          <div className="flex justify-center" data-reveal="0">
            <Logo className="h-52 w-52 object-contain drop-shadow-[0_0_28px_rgba(31,123,255,0.42)] sm:h-64 sm:w-64" />
          </div>
          <div data-reveal="1">
            <p className="carved text-[0.62rem] text-flame-bright">{verses.name.ref}</p>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">Be holy, for I am holy</h2>
            <p className="mt-6 leading-relaxed text-ink/85">
              One verse, one command, and the whole reason this church has a number for a name. It
              is not a slogan we chose because it sounded good. It is the sentence we are trying to
              obey.
            </p>
            <p className="mt-4 leading-relaxed text-dim">
              Everything in the badge says the same thing twice: the flame, the open Book, and the
              road that climbs out of it to the cross.
            </p>
          </div>
        </div>
      </section>

      <Mile />

      {/* the highway */}
      <section className="px-5 py-12">
        <div className="mx-auto max-w-3xl">
          <div className="panel px-7 py-10 sm:px-12 sm:py-14" data-reveal="0">
            <p className="carved text-[0.62rem] text-flame-bright">{verses.highway.ref}</p>
            <blockquote className="scripture mt-6 text-xl leading-[1.55] text-bone sm:text-2xl">
              “{verses.highway.text}”
            </blockquote>
          </div>
          <p className="mx-auto mt-9 max-w-2xl text-center leading-relaxed text-dim">
            A highway is not a destination and it is not a feeling. It is something you are either
            on or not on, and it goes somewhere. That is what we mean when we say we are walking the
            Highway of Holiness — a call to holiness, a life set apart, one Saturday at a time.
          </p>
        </div>
      </section>

      <Mile />

      {/* how it began — their own announcement, word for word */}
      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="0">
            <p className="carved text-[0.62rem] text-flame-bright">How 1:16 began</p>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">{story.heading}</h2>
            <p className="scripture mt-8 border-l-2 border-flame pl-5 text-lg leading-relaxed text-bone">
              “{story.verse.text}”
              <span className="carved mt-3 block text-[0.6rem] text-flame-bright">{story.verse.ref}</span>
            </p>
          </div>
          <div data-reveal="1">
            {story.paragraphs.map((t, i) => (
              <p key={i} className={`leading-relaxed ${i ? "mt-5 text-dim" : "text-lg text-ink/90"}`}>
                {t}
              </p>
            ))}
            <p className="mt-7 text-lg font-semibold leading-relaxed text-bone">{story.close}</p>
            <p className="mt-6 text-sm text-dim">
              From our announcement on November 27, 2026.{" "}
              <Link href="/watch" className="link-u text-flame-bright">
                Watch it
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Mile />

      {/* who we are with */}
      <section className="px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <figure className="panel mb-5 overflow-hidden" data-reveal="0">
            <Image
              src="/photos/remnant-podcast.jpg"
              alt="The Remnant 116 podcast hosts in conversation"
              width={1280}
              height={430}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="aspect-[16/6] w-full object-cover object-top grayscale"
            />
            <figcaption className="px-5 py-3 text-sm text-dim">
              Remnant 116 — real conversations from the church’s official YouTube channel.
            </figcaption>
          </figure>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="panel px-7 py-9" data-reveal="0">
              <p className="carved text-[0.6rem] text-flame-bright">Our people</p>
              <h2 className="display mt-4 text-3xl text-bone">A new church</h2>
              <p className="mt-4 leading-relaxed text-dim">
                1:16 was started by a husband and wife in {church.city}, {church.stateCode}. We are
                new, we meet for Bible study, and we are not pretending to be bigger than we are.
              </p>
              {pastor.name ? (
                <p className="mt-4 leading-relaxed text-bone">
                  {pastor.styled || pastor.title} {pastor.name}
                </p>
              ) : null}
            </div>

            <div className="panel px-7 py-9" data-reveal="1">
              <p className="carved text-[0.6rem] text-flame-bright">Our covering</p>
              <h2 className="display mt-4 text-3xl text-bone">{church.affiliate.name}</h2>
              <p className="mt-4 leading-relaxed text-dim">
                We are affiliates of {church.affiliate.name} in {church.affiliate.place}. One kingdom,
                two states, one mission — from Texas to North Carolina. We are not building an empire;
                we are advancing the Kingdom.
              </p>
              <p className="mt-4 leading-relaxed text-bone">{church.affiliate.mission}</p>
              <a href={church.affiliate.tiktok} rel="noreferrer" className="link-u mt-4 inline-block text-flame-bright">
                Open Arms on TikTok →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 pt-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="scripture text-2xl leading-relaxed text-bone sm:text-3xl">
            “{church.tagline}”
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/visit" className="btn btn-flame">
              Come to Bible Study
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
