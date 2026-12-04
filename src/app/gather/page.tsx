import type { Metadata } from "next";
import Image from "next/image";
import LiteEmbed from "@/components/LiteEmbed";
import LoopVideo from "@/components/LoopVideo";
import NextGathering from "@/components/NextGathering";
import Scoop from "@/components/Scoop";
import { Buttons, Head, Kicker, PageHero, Section, Ticks } from "@/components/ui";
import { expect } from "@/lib/content";
import { church, gathering, media } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Gather With Us",
  description:
    "Bible studies every other Saturday at 6:00 PM in Henderson, NC, with children’s Bible studies, worship and prayer gatherings, and the 1:16 Scoop of what is coming up.",
};

export default function Gather() {
  return (
    <>
      {/* 1 · Welcome */}
      <PageHero uid="gather" kicker="Gather With Us" title={<>Gather in His presence. <span className="lit-blue">Grow in His Word.</span></>}>
        <p>
          At 1:16 Church, we believe gathering together is an essential part of spiritual growth,
          fellowship and discipleship. Our gatherings create opportunities to grow in our relationship
          with Christ, build meaningful connections and encourage one another in our walk with God.
        </p>
        <p className="text-bone">
          Whether you’re new to the faith or looking to grow deeper, there is a place for you to
          gather with us.
        </p>
      </PageHero>

      {/* 2 · Bible Studies — the main thing on this page */}
      <Section wide id="bible-study">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div data-reveal="0">
            <Kicker>Bible Studies</Kicker>
            <h2 className="display lit mt-4 text-5xl sm:text-7xl">Let’s grow together</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              Join us as we dive into the Word of God, engage in meaningful conversations and learn
              how to apply biblical truth to our everyday lives.
            </p>

            <dl className="mt-8 grid gap-px overflow-hidden border border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-3">
              {[
                ["When", gathering.rule],
                ["Time", fmtTime(gathering.time24).toUpperCase()],
                ["Location", `${church.city}, ${church.stateCode}`],
              ].map(([k, v]) => (
                <div key={k} className="bg-[#070b15] px-5 py-5">
                  <dt className="carved text-[0.6rem] text-flame-bright">{k}</dt>
                  <dd className="time mt-2 text-xl font-semibold text-bone">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-lg text-ink/90">
              Children’s Bible studies are also available.{" "}
              <strong className="text-bone">Everyone is welcome!</strong>
            </p>
            <Buttons
              className="mt-8"
              items={[
                { href: "/connect", label: "Join Us for Bible Study" },
                { href: "#scoop", label: "Get Gathering Details" },
              ]}
            />
          </div>

          <div className="relative mx-auto w-full max-w-[24rem]" data-reveal="1">
            <div className="absolute -inset-3 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(31,123,255,0.4),rgba(31,123,255,0)_70%)] blur-xl" />
            <LoopVideo
              className="aspect-[15/22] w-full border border-[rgba(111,211,255,0.3)] object-cover"
              src="/video/study-loop.mp4"
              poster="/photos/study-teaching.jpg"
              label="Teaching at a 1:16 Saturday night Bible study"
            />
          </div>
        </div>

        <div className="mt-14">
          <NextGathering />
        </div>
      </Section>

      {/* 3 · 1:16 Kids */}
      <Section tint>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div data-reveal="0">
            <Kicker>1:16 Kids</Kicker>
            <h2 className="display lit mt-4 text-5xl sm:text-7xl">
              Little hearts.
              <br />
              <span className="lit-blue">Growing faith.</span>
            </h2>
          </div>
          <div data-reveal="1">
            <p className="text-lg leading-relaxed text-ink/85">
              We believe spiritual growth starts early. Our children’s Bible studies provide an
              engaging, age-appropriate environment where children can learn about Jesus, explore
              scripture and build a strong biblical foundation.
            </p>
            <p className="mt-5 border-l-2 border-flame pl-5 text-lg leading-relaxed text-bone">
              Children’s Bible studies are available during our regular Bible study gatherings.
            </p>
          </div>
        </div>
      </Section>

      {/* 4 · Worship & Prayer Gatherings */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div data-reveal="0">
            <Kicker>Worship &amp; Prayer Gatherings</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">A place to seek His presence</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              Throughout the year, we host intentional gatherings centered around worship, prayer and
              seeking the presence of God.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">
              These gatherings create space for spiritual renewal, corporate prayer, authentic worship
              and fellowship.
            </p>
            <p className="mt-6 text-dim">
              Upcoming gathering dates and details will be posted as they become available.
            </p>
          </div>
          <figure className="panel overflow-hidden" data-reveal="1">
            <Image
              src="/photos/bible-study-room.webp"
              alt="The room at a 1:16 Church gathering, with the teaching on the screen"
              width={1200}
              height={800}
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-5 py-3 text-sm text-dim">From a 1:16 gathering in Henderson.</figcaption>
          </figure>
        </div>
      </Section>

      {/* 5 · 1:16 Scoop */}
      <Section tint wide id="scoop">
        <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-14">
          <h2 data-reveal="0">
            <span className="carved block text-[0.66rem] text-flame-bright">Let’s get the scoop!</span>
            <span className="scoop-mark mt-5 text-6xl sm:text-8xl">
              1:16 <span className="block">Scoop</span>
            </span>
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-ink/85" data-reveal="1">
            Stay in the loop with everything happening at 1:16 Church. From upcoming gatherings and
            special events to ministry announcements and community outreach, this is your go-to place
            for all things 1:16.
          </p>
        </div>
        <div className="mt-12">
          <Scoop />
        </div>
        <Buttons className="mt-8" items={[{ href: "/connect#scoop-signup", label: "Get the Scoop" }]} />
      </Section>

      {/* 6 · What to Expect */}
      <Section wide>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div data-reveal="0">
            <Kicker>What to Expect</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">Come ready to grow</h2>
            <div className="mt-8">
              <Ticks items={expect} />
            </div>
            <p className="scripture mt-9 text-xl leading-relaxed text-bone sm:text-2xl">
              Come as you are and be open to what God desires to do in your life.
            </p>
          </div>
          <div data-reveal="1">
            <p className="carved text-[0.62rem] text-flame-bright">From our Bible studies</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {media.clips.slice(0, 2).map((c, i) => (
                <figure key={c.id} className="panel overflow-hidden">
                  <LiteEmbed
                    kind="tiktok"
                    id={c.id}
                    title={c.title}
                    kicker="Watch"
                    poster={i === 0 ? "/photos/study-teaching.jpg" : undefined}
                    shape="tall"
                    sizes="(min-width: 1024px) 260px, 50vw"
                  />
                  <figcaption className="px-4 py-3 text-sm font-semibold leading-snug text-bone">{c.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 7 · Stay Connected */}
      <section className="border-t border-[var(--hair)] px-5 py-20">
        <div className="mx-auto max-w-3xl text-center" data-reveal="0">
          <Kicker>Stay Connected</Kicker>
          <h2 className="display lit mt-4 text-4xl sm:text-6xl">Don’t miss a gathering</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/85">
            Stay connected with us for upcoming gatherings, location announcements, ministry updates
            and special events.
          </p>
          <Buttons
            center
            className="mt-9"
            items={[
              { href: "/connect", label: "Connect With Us" },
              { href: "/connect#follow", label: "Follow Us on Social Media" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
