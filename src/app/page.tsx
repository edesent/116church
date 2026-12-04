import Link from "next/link";
import { Founders, Partnership, StayConnected } from "@/components/Blocks";
import Highway from "@/components/Highway";
import LoopVideo from "@/components/LoopVideo";
import Mile from "@/components/Mile";
import NextGathering from "@/components/NextGathering";
import { SocialDots } from "@/components/Socials";
import { Buttons, Cards, Head, Kicker, Section, Ticks } from "@/components/ui";
import { gatherings, highwayFeatures, involved, lines } from "@/lib/content";
import { manna } from "@/lib/site";
import { fmtDay } from "@/lib/schedule";

export default function Home() {
  return (
    <>
      {/* ——— 1 · Welcome: the road out of their own badge ——— */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Highway uid="hero" className="h-full w-full" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_58%,rgba(3,6,13,0.7),rgba(3,6,13,0.32)_58%,rgba(3,6,13,0)_84%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070d]" />
        </div>

        <div className="mx-auto flex min-h-[88vh] max-w-5xl flex-col items-center justify-center px-5 pb-16 pt-10 text-center sm:pb-24 sm:pt-20">
          <h1 className="display lit text-[2.7rem] leading-[0.93] sm:text-8xl">
            Called to holiness.
            <br />
            <span className="lit-blue">Set apart for purpose.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/95 sm:text-2xl">
            Welcome to 1:16 Church, a Christ-centered ministry being established in Henderson, NC.
          </p>

          <p className="carved mt-7 text-[0.62rem] leading-loose text-flame-bright sm:text-sm">
            {lines.three.map((l, i) => (
              <span key={l} className="block sm:inline">
                {i ? <span className="hidden px-3 text-[#44597a] sm:inline">|</span> : null}
                {l}
              </span>
            ))}
            <span className="mt-1 block text-[0.58rem] text-[#a8c2de] sm:text-xs">{lines.refs}</span>
          </p>

          <Buttons
            center
            className="mt-9 w-full max-w-sm sm:max-w-none"
            items={[
              { href: "/who-we-are", label: "Discover 1:16" },
              { href: "/gather", label: "Gather With Us" },
            ]}
          />
          <SocialDots className="mt-8 justify-center" />
        </div>
      </section>

      {/* ——— 2 · Who We Are ——— */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div data-reveal="0">
            <Kicker>Who We Are</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">
              More than a gathering.
              <br />A life set apart.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              1:16 Church is rooted in the Word of God and committed to cultivating a lifestyle of
              holiness, developing disciples and advancing the Kingdom of God. We believe holiness is
              more than an outward appearance or a Sunday experience. It is a daily commitment to
              living a life surrendered to Christ.
            </p>
            <Buttons className="mt-8" items={[{ href: "/who-we-are", label: "Learn More About Us" }]} />
          </div>
          <div className="panel px-7 py-9 sm:px-10 sm:py-11" data-reveal="1">
            <Kicker>1 Peter 1:16 KJV</Kicker>
            <blockquote className="scripture mt-5 text-2xl leading-snug text-bone sm:text-4xl">
              “Because it is written, Be ye holy; for I am holy.”
            </blockquote>
            <div className="hairline my-7" />
            <p className="leading-relaxed text-dim">
              Our name represents God’s call for His people to live a life set apart for Him.
            </p>
          </div>
        </div>
      </Section>

      {/* ——— 3 · 1:16 Foundation ——— */}
      <Section tint>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div data-reveal="0">
            <p className="display lit text-[5.5rem] leading-[0.8] sm:text-[10rem]">
              1:16
              <span className="lit-blue block text-5xl sm:text-7xl">Foundation</span>
            </p>
          </div>
          <div data-reveal="1">
            <p className="scripture text-2xl leading-snug text-bone sm:text-3xl">{lines.foundation}</p>
            <p className="time mt-4 inline-block border border-[rgba(111,211,255,0.4)] px-4 py-1.5 text-sm font-semibold text-flame-bright">
              1 Corinthians 3:11
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              As we establish 1:16 Church, we invite others to be a part of the foundation and help
              bring the vision to life.
            </p>
            <Buttons className="mt-8" items={[{ href: "/foundation#join", label: "Join the Foundational Team" }]} />
          </div>
        </div>
      </Section>

      {/* ——— 4 · Vision Partners ——— */}
      <Section wide>
        <Head kicker="Vision Partners" title="Be a part of the vision." lead={<p>Ways to get involved.</p>} />
        <div className="mt-10">
          <Cards items={involved} cta={{ label: "Get involved", href: "/foundation#vision-partners" }} />
        </div>
      </Section>

      {/* ——— 5 · Gather With Us ——— */}
      <Section tint wide>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-[24rem]" data-reveal="0">
            <div className="absolute -inset-3 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(31,123,255,0.4),rgba(31,123,255,0)_70%)] blur-xl" />
            <LoopVideo
              className="aspect-[15/22] w-full border border-[rgba(111,211,255,0.3)] object-cover"
              src="/video/study-loop.mp4"
              poster="/photos/study-teaching.jpg"
              label="Teaching at a 1:16 Saturday night Bible study"
            />
            <p className="time absolute left-0 top-4 bg-flame px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              Saturday Bible study
            </p>
          </div>
          <div data-reveal="1">
            <Kicker>Gather With Us</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">
              Grow in the Word.
              <br />
              Gather in His presence.
            </h2>
            <div className="mt-8">
              <Ticks items={gatherings} />
            </div>
            <Buttons className="mt-9" items={[{ href: "/gather", label: "Explore Our Gatherings" }]} />
          </div>
        </div>
        <div className="mt-14">
          <NextGathering />
        </div>
      </Section>

      {/* ——— 6 · 1:16 Impact ——— */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div data-reveal="0">
            <Kicker>1:16 Impact</Kicker>
            <h2 className="display lit mt-4 text-5xl sm:text-7xl">
              Holiness
              <br />
              <span className="lit-blue">beyond the walls.</span>
            </h2>
          </div>
          <div data-reveal="1">
            <p className="text-lg leading-relaxed text-ink/85">
              1:16 Impact is our community outreach initiative dedicated to serving our community,
              meeting real needs and demonstrating the love of Christ beyond the walls of the church.
            </p>
            <Link
              href="/impact#impact-in-motion"
              className="mt-6 block border-l-2 border-flame pl-5 transition hover:border-flame-bright"
            >
              <span className="time block text-xs font-bold uppercase tracking-[0.14em] text-flame-bright">
                Featured initiative
              </span>
              <span className="display mt-1 block text-2xl text-bone">Cover the Community Coat Drive</span>
            </Link>
            <Buttons className="mt-8" items={[{ href: "/impact", label: "Make an Impact" }]} />
          </div>
        </div>
      </Section>

      <Mile />

      {/* ——— 7 · Meet Our Founders ——— */}
      <Section>
        <Founders />
      </Section>

      {/* ——— 8 · The Highway ——— */}
      <Section tint wide>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal="0">
            <Kicker>The Highway · Media &amp; Resources</Kicker>
            <h2 className="display lit mt-4 text-5xl sm:text-7xl">The Highway</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              A digital space dedicated to spiritual growth, discipleship, biblical teaching and
              encouragement.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {highwayFeatures.map((f) => (
                <li
                  key={f.name}
                  className={`time border px-3.5 py-2 text-sm font-semibold ${
                    f.live ? "border-flame-bright bg-[rgba(31,123,255,0.2)] text-bone" : "border-[var(--hair)] text-dim"
                  }`}
                >
                  {f.name}
                </li>
              ))}
            </ul>
            <Buttons className="mt-9" items={[{ href: "/highway", label: "Get on The Highway" }]} />
          </div>
          <div className="panel flex flex-col justify-between px-7 py-9 sm:px-10" data-reveal="1">
            <div>
              <Kicker>Monday Manna · {fmtDay(manna.date, { month: "long", day: "numeric" })}</Kicker>
              <p className="display mt-4 text-3xl text-bone sm:text-4xl">{manna.title}</p>
              <p className="scripture mt-5 text-xl leading-relaxed text-ink/90">{manna.text}</p>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-dim">
              A little spiritual nourishment to start your week, every Monday.
            </p>
          </div>
        </div>
      </Section>

      {/* ——— 9 · Kingdom Partnership ——— */}
      <Section>
        <Partnership />
      </Section>

      {/* ——— 10 · Stay Connected ——— */}
      <StayConnected />
    </>
  );
}
