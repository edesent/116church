import type { Metadata } from "next";
import Image from "next/image";
import { StayConnected } from "@/components/Blocks";
import InterestForm from "@/components/InterestForm";
import { Head, Kicker, PageHero, Section, Ticks } from "@/components/ui";
import { resourceKinds } from "@/lib/content";
import { church, manna, media, resources } from "@/lib/site";
import { fmtDay } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "The Highway",
  description:
    "The Highway is 1:16 Church’s space for spiritual growth: the YouTube channel, the podcast, resources for a life set apart, and prayer along the way.",
};

const youtubeList = [
  "Recorded Bible studies",
  "Sermons and messages",
  "Teaching series",
  "Short ministry clips",
  "Worship and prayer moments",
  "Livestreams",
];

export default function TheHighway() {
  const cards = [
    {
      kicker: "1:16 YouTube Channel",
      title: "Watch on YouTube",
      art: media.episodes[0].poster,
      alt: "1:16 on YouTube",
      body: <Ticks items={youtubeList} cols={2} />,
      intro: "Connect with us on YouTube to access:",
      href: church.youtube,
      button: "Watch on YouTube",
    },
    {
      kicker: "1:16 Podcast",
      title: "Conversations beyond the gathering.",
      art: media.episodes[0].poster,
      alt: "The 1:16 podcast",
      body: null,
      intro:
        "Tune in for meaningful conversations surrounding faith, holiness, spiritual growth, biblical truth and navigating everyday life as a believer.",
      href: church.podcast,
      button: "Listen to the Podcast",
    },
  ];

  return (
    <>
      {/* 1 · Welcome to The Highway */}
      <PageHero
        uid="thehighway"
        kicker="Media & Resources"
        title="The Highway"
        lines={["The Journey of a Life Set Apart."]}
        verse="Isaiah 35:8"
      >
        <p>
          The Highway is a digital space dedicated to spiritual growth, biblical teaching,
          discipleship and encouragement as we journey together in living a life of holiness.
        </p>
        <p>
          Our desire is to provide resources that encourage, challenge and equip individuals to grow
          in their relationship with Christ and apply the Word of God to their everyday lives.
        </p>
        <p className="display text-2xl text-bone">The journey doesn’t end when the gathering does.</p>
      </PageHero>

      {/* 2 · The Word on the Highway */}
      <Section wide>
        <Head
          kicker="The Word on the Highway"
          title="Watch. Listen. Grow."
          lead={
            <p>
              Your destination for biblical teachings, meaningful conversations and spiritual
              encouragement from 1:16 Church.
            </p>
          }
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {cards.map((c, i) => (
            <article key={c.kicker} className="panel flex flex-col overflow-hidden" data-reveal={i}>
              <a href={c.href} rel="noreferrer" className="group relative block overflow-hidden" aria-label={c.button}>
                <Image
                  src={c.art}
                  alt={c.alt}
                  width={1280}
                  height={720}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="aspect-video w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </a>
              <div className="flex flex-1 flex-col px-7 py-8 sm:px-9">
                <Kicker>{c.kicker}</Kicker>
                <h3 className="display mt-3 text-3xl text-bone sm:text-4xl">{c.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink/85">{c.intro}</p>
                {c.body ? <div className="mt-5">{c.body}</div> : null}
                <div className="mt-auto pt-8">
                  <a href={c.href} rel="noreferrer" className="btn btn-flame">
                    {c.button}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="panel mt-6 grid gap-6 px-7 py-9 sm:px-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12" data-reveal="0">
          <div>
            <Kicker>Monday Manna · {fmtDay(manna.date, { month: "long", day: "numeric" })}</Kicker>
            <p className="display lit mt-3 max-w-sm text-4xl">{manna.title}</p>
          </div>
          <p className="scripture text-xl leading-relaxed text-bone sm:text-2xl">{manna.text}</p>
        </div>
      </Section>

      {/* 3 · Equipped for the Journey */}
      <Section tint id="resources">
        <Head
          kicker="Equipped for the Journey"
          title="Resources for a life set apart"
          lead={<p>A collection of biblical resources designed to encourage spiritual growth and discipleship.</p>}
        />
        {resources.length ? (
          <ul className="mt-10 grid gap-px overflow-hidden border border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-2">
            {resources.map((r) => (
              <li key={r.file} className="bg-[#070b15]">
                <a href={r.file} className="group flex items-center justify-between gap-5 px-6 py-5 hover:bg-[rgba(31,123,255,0.12)]">
                  <span>
                    <span className="time block text-xs font-bold uppercase tracking-[0.14em] text-flame-bright">{r.kind}</span>
                    <span className="display mt-1 block text-2xl text-bone">{r.title}</span>
                  </span>
                  <span className="carved text-[0.6rem] text-flame-bright group-hover:text-bone">View / download →</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10" data-reveal="1">
            <Ticks items={resourceKinds} cols={2} />
            <p className="mt-8 border-l-2 border-flame pl-5 leading-relaxed text-dim">
              Resources will be available to view and download here as they are released.
            </p>
          </div>
        )}
      </Section>

      {/* 4 · Prayer Along the Way */}
      <Section id="prayer">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="0">
            <Kicker>Prayer Along the Way</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">You don’t have to walk alone.</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              We believe in the power of prayer and standing together in faith. Whether you are facing
              a difficult season, seeking direction or believing God for something, we would love to
              pray with you.
            </p>
          </div>
          <InterestForm form="prayer" />
        </div>
      </Section>

      {/* 5 · Stay on the Highway */}
      <StayConnected
        kicker="Stay on the Highway"
        title="Keep walking. Keep growing. Keep seeking."
        text="Stay connected with 1:16 Church for biblical teachings, encouragement, new resources and ministry content."
        buttons={[{ href: "/connect", label: "Stay Connected" }]}
      />
    </>
  );
}
