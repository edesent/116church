import Link from "next/link";
import { Founders, Partnership, StayConnected } from "@/components/Blocks";
import Image from "next/image";
import Embers from "@/components/Embers";
import Marquee from "@/components/Marquee";
import Mile from "@/components/Mile";
import NextGathering from "@/components/NextGathering";
import { SocialDots } from "@/components/Socials";
import { Buttons, Cards, Head, Kicker, Photo, Section, Ticks } from "@/components/ui";
import { gatherings, involved, lines } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* ——— 1 · Welcome: the road out of their own badge ——— */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {/* The Highway of Holiness: a flame-lined road, made to match the church's own blue-fire artwork. */}
          <Image
            src="/photos/bg-road.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_62%]"
          />
          {/* On a phone the road's own flames fall outside the crop, so bring the fire in along the bottom. */}
          <Image
            src="/photos/bg-flames.webp"
            alt=""
            width={1881}
            height={836}
            sizes="140vw"
            className="absolute bottom-0 left-[-25%] z-10 h-auto w-[150%] max-w-none mix-blend-screen sm:hidden"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_48%_at_50%_44%,rgba(3,6,13,0.62),rgba(3,6,13,0.22)_62%,rgba(3,6,13,0)_86%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070d]" />
          <Embers />
        </div>

        <div className="mx-auto flex min-h-[88vh] max-w-5xl flex-col items-center justify-center px-5 pb-16 pt-10 text-center sm:pb-24 sm:pt-20">
          <h1 className="display lit text-[3rem] leading-[0.92] sm:text-[7.5rem]">
            <span className="rise block">Called to holiness.</span>
            <span className="rise rise-2 lit-blue flicker block">Set apart for purpose.</span>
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

      <Marquee tilt items={[...lines.three, "1 Peter 1:16", "Be ye holy; for I am holy", "Isaiah 35:8"]} />

      {/* ——— 2 · Who We Are ——— */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div data-reveal="0">
            <Kicker>Who We Are</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">
              More than a gathering.
              <br />A life <span className="stroke lit-blue">set apart.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              1:16 Church is rooted in the Word of God and committed to cultivating a lifestyle of
              holiness, developing disciples and advancing the Kingdom of God. We believe holiness is
              more than an outward appearance or a Sunday experience. It is a daily commitment to
              living a life surrendered to Christ.
            </p>
            <Buttons className="mt-8" items={[{ href: "/who-we-are", label: "Learn More About Us" }]} />
          </div>
          <Photo
            src="/photos/community-talking.jpg"
            alt="A small group of men and women in conversation outdoors"
            focus="50% 40%"
          />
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
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal="0">
            <Kicker>Gather With Us</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">
              Grow in <span className="stroke">the Word.</span>
              <br />
              Gather in His presence.
            </h2>
            <div className="mt-8">
              <Ticks items={gatherings} />
            </div>
            <Buttons className="mt-9" items={[{ href: "/gather", label: "Explore Our Gatherings" }]} />
          </div>
          <NextGathering />
        </div>
      </Section>

      {/* ——— 6 · 1:16 Impact ——— */}
      <Section wide>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Photo
            src="/photos/community-serving.jpg"
            alt="Volunteers unloading boxes of food from a truck together"
            focus="50% 35%"
          />
          <div data-reveal="0">
            <Kicker>1:16 Impact</Kicker>
            <h2 className="display lit mt-4 text-5xl sm:text-7xl">
              Holiness
              <br />
              <span className="lit-blue">beyond the walls.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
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

      {/* ——— 9 · Kingdom Partnership ——— */}
      <Section>
        <Partnership />
      </Section>

      {/* ——— 10 · Stay Connected ——— */}
      <StayConnected />
    </>
  );
}
