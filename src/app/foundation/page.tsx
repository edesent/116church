import type { Metadata } from "next";
import { StayConnected } from "@/components/Blocks";
import InterestForm from "@/components/InterestForm";
import { Cards, Head, Kicker, PageHero, Photo, Section } from "@/components/ui";
import { buildingToward, lines, ministryAreas, visionPartners } from "@/lib/content";

export const metadata: Metadata = {
  title: "1:16 Foundation",
  description:
    "Be a part of what God is building. Join the Foundational Team of 1:16 Church in Henderson, NC, or become a Vision Partner.",
};

export default function Foundation() {
  return (
    <>
      {/* 1 · The Foundation */}
      <PageHero
        uid="foundation"
        kicker="The Foundation"
        title={<>1:16 <span className="lit-blue">Foundation</span></>}
        lines={[lines.foundation]}
        verse="1 Corinthians 3:11"
        buttons={[
          { href: "#join", label: "Join the Foundational Team" },
          { href: "#vision-partners", label: "Become a Vision Partner" },
        ]}
      >
        <p>
          Every great work begins with a foundation. As we establish 1:16 Church in Henderson, NC, we
          are committed to building on the foundation of Jesus Christ, remaining rooted in His Word
          and following His direction.
        </p>
        <p className="display text-2xl text-bone">Be a part of what God is building.</p>
      </PageHero>

      {/* 2 · Building With Purpose */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div data-reveal="0">
            <Kicker>Building With Purpose</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">The beginning of something greater</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/90">
              We are currently in the foundational stages of establishing 1:16 Church. This season is
              about laying spiritual and practical foundations, developing ministry teams, building
              relationships and preparing for what God has called us to do.
            </p>
            <p className="mt-5 border-l-2 border-flame pl-5 text-lg leading-relaxed text-bone">
              We are looking for individuals who have a heart for God, a willingness to serve and a
              desire to grow alongside us as we establish the ministry.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <Photo
              shape="tall"
              src="/photos/community-prayer.jpg"
              alt="Members of 1:16 Church joining hands to pray together"
              focus="50% 30%"
              sizes="(min-width: 1024px) 384px, 100vw"
            />
          </div>
        </div>
      </Section>

      {/* 3 · Join the Foundational Team */}
      <Section tint wide id="join">
        <Head
          kicker="Join the Foundational Team · Romans 12:4-6"
          title="One body. Many gifts. One purpose."
          lead={
            <p>
              God has given each of us different gifts, abilities and areas of service. As we lay the
              foundation of 1:16 Church, we invite individuals to explore opportunities to use their
              gifts for the advancement of the Kingdom.
            </p>
          }
        />
        <p className="carved mt-12 text-[0.66rem] text-flame-bright">Foundational ministry areas</p>
        <div className="mt-5">
          <Cards items={ministryAreas} cta={{ label: "Express interest", href: "#interest" }} />
        </div>
      </Section>

      {/* 4 · Foundational Team Interest Form */}
      <Section id="interest">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div data-reveal="0">
            <Kicker>Foundational Team Interest Form</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">Find your place in the foundation</h2>
            <p className="mt-6 leading-relaxed text-dim">
              Tell us a little about yourself and where you would like to serve. You can choose more
              than one ministry area.
            </p>
          </div>
          <InterestForm form="foundation" />
        </div>
      </Section>

      {/* 5 · Vision Partners */}
      <Section tint wide id="vision-partners">
        <Head
          kicker="Vision Partners"
          title="Be a part of the vision"
          lead={
            <>
              <p>
                You don’t have to be a member of 1:16 Church to support what God is establishing
                through this ministry.
              </p>
              <p className="text-dim">There are several ways to help move the vision forward.</p>
            </>
          }
        />
        <div className="mt-10">
          <Cards items={visionPartners} cols={4} cta={{ label: "Become a partner", href: "#partner-form" }} />
        </div>
      </Section>

      {/* 6 · Become a Vision Partner */}
      <Section id="partner-form">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div data-reveal="0">
            <Kicker>Vision Partner Interest</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">Become a Vision Partner</h2>
            <p className="mt-6 leading-relaxed text-dim">
              Individuals, businesses, churches, ministries and community organizations are all
              welcome.
            </p>
          </div>
          <InterestForm form="partner" />
        </div>
      </Section>

      {/* 7 · What We're Building Toward */}
      <Section tint>
        <Head kicker="What We’re Building Toward" title="From foundation to fruition" />
        <ol className="mt-10 border-l border-[rgba(111,211,255,0.35)]">
          {buildingToward.map((b, i) => (
            <li key={b.goal} className="relative pb-7 pl-8 last:pb-0" data-reveal={i % 2}>
              <span
                aria-hidden="true"
                className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rotate-45 border border-flame-bright ${
                  b.done ? "bg-flame-bright shadow-[0_0_12px_rgba(111,211,255,0.9)]" : "bg-[#05070d]"
                }`}
              />
              <p className="display text-2xl text-bone sm:text-3xl">{b.goal}</p>
              {b.done ? <p className="time mt-1 text-sm font-semibold text-flame-bright">Reached</p> : null}
              {b.note ? <p className="mt-2 leading-relaxed text-dim">{b.note}</p> : null}
            </li>
          ))}
        </ol>
        <p className="mt-10 text-dim">
          Milestones, progress and current ministry needs will be shared here as the foundation is
          laid.
        </p>
      </Section>

      {/* 8 · Follow the Journey */}
      <StayConnected
        kicker="Follow the Journey"
        title="Watch the vision unfold"
        text="Stay connected as we share foundational milestones, ministry updates, testimonies and the journey of establishing 1:16 Church."
      />
    </>
  );
}
