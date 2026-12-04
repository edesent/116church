import type { Metadata } from "next";
import Image from "next/image";
import InterestForm from "@/components/InterestForm";
import { Buttons, Cards, Head, Kicker, PageHero, Section } from "@/components/ui";
import { beTheImpact, impactAreas, impactNumbers } from "@/lib/content";
import { initiatives } from "@/lib/site";
import { fmtDay } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "1:16 Impact",
  description:
    "1:16 Impact is the community outreach and evangelism initiative of 1:16 Church in Henderson, NC. Serve with us, share a community need, or support the Cover the Community Coat Drive.",
};

export default function Impact() {
  const current = initiatives.filter((i) => !i.done);
  const finished = initiatives.filter((i) => i.done);
  const numbers = impactNumbers.filter((n) => n.value);

  return (
    <>
      {/* 1 · Welcome to 1:16 Impact */}
      <PageHero
        uid="impact"
        kicker="Community Outreach & Evangelism"
        title={<>1:16 <span className="lit-blue">Impact</span></>}
        lines={["Holiness Beyond the Walls.", "Faith in Action. Love in Motion."]}
        verse="Matthew 5:16"
        buttons={[
          { href: "#serve", label: "Serve With Us" },
          { href: "/give", label: "Support the Impact" },
        ]}
      >
        <p>
          1:16 Impact is the community outreach and evangelism initiative of 1:16 Church, dedicated to
          reaching the lost, serving our community, meeting real needs and demonstrating the love of
          Jesus Christ beyond the walls of the church.
        </p>
        <p>
          We believe ministry extends beyond where we gather. It is also about how we serve, love and
          impact the lives of those around us.
        </p>
      </PageHero>

      {/* 2 · Our Heart for the Community */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal="0">
            <Kicker>Our Heart for the Community</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">
              Reaching people.
              <br />
              Meeting needs.
              <br />
              <span className="lit-blue">Impacting lives.</span>
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/90" data-reveal="1">
            <p>
              Our heart is to build meaningful relationships within Henderson, NC, and surrounding
              communities while learning and understanding the physical, spiritual and practical needs
              of the people we are called to serve.
            </p>
            <p>
              Through intentional outreach, evangelism and community partnerships, we desire to bring
              hope, encouragement and the love of Christ to individuals and families.
            </p>
          </div>
        </div>
      </Section>

      {/* 3 · Our Areas of Impact */}
      <Section tint wide>
        <Head kicker="Our Areas of Impact" title="Making a difference beyond the walls" />
        <div className="mt-10">
          <Cards items={impactAreas} />
        </div>
      </Section>

      {/* 4 · Impact in Motion */}
      <Section wide id="impact-in-motion">
        <Head kicker="Impact in Motion" title="See what we’re doing in the community" />
        <div className="mt-10 space-y-6">
          {current.map((i) => (
            <article key={i.id} className="panel grid overflow-hidden lg:grid-cols-[0.85fr_1.15fr]" data-reveal="0">
              {i.flyer ? (
                <Image src={i.flyer} alt={`${i.name} flyer`} width={1000} height={1000} className="h-full w-full object-cover" />
              ) : (
                <div className="flex flex-col justify-between bg-[radial-gradient(ellipse_100%_80%_at_0%_0%,rgba(31,123,255,0.55),rgba(6,10,20,0)_70%),linear-gradient(180deg,#0b1730,#05070d)] px-7 py-9 sm:px-10">
                  <p className="time text-xs font-bold uppercase tracking-[0.16em] text-flame-pale">Featured initiative</p>
                  <p className="display lit mt-10 text-5xl leading-[0.92] sm:text-6xl">{i.name}</p>
                  <p className="scripture mt-6 text-xl text-bone">{i.line}</p>
                </div>
              )}
              <div className="px-7 py-9 sm:px-10">
                {i.flyer ? <p className="display text-4xl text-bone">{i.name}</p> : null}
                <p className="text-lg leading-relaxed text-ink/90">{i.description}</p>
                <dl className="mt-7 grid gap-px overflow-hidden border border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-2">
                  {[
                    ["Date and time", i.date ? `${fmtDay(i.date)}${i.time ? ` · ${i.time}` : ""}` : "To be announced"],
                    ["Location", i.where || "To be announced"],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-[#070b15] px-5 py-4">
                      <dt className="carved text-[0.58rem] text-flame-bright">{k}</dt>
                      <dd className="time mt-1.5 font-semibold text-bone">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 grid gap-7 sm:grid-cols-2">
                  <div>
                    <p className="carved text-[0.58rem] text-flame-bright">Items needed</p>
                    <ul className="mt-2 space-y-1.5 text-ink/90">
                      {i.needs.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="carved text-[0.58rem] text-flame-bright">Ways to participate</p>
                    <ul className="mt-2 space-y-1.5 text-ink/90">
                      {i.ways.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Buttons className="mt-8" items={[{ href: "#serve", label: "Get Involved" }]} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 5 · Be the Impact */}
      <Section tint wide id="be-the-impact">
        <Head
          kicker="Be the Impact"
          title="Your time. Your resources. Your impact."
          lead={
            <p>
              You do not have to be a member of 1:16 Church to serve alongside us and make a difference
              in the community.
            </p>
          }
        />
        <div className="mt-10">
          <Cards items={beTheImpact} cols={4} cta={{ label: "Get involved", href: "#serve" }} />
        </div>
      </Section>

      {/* 6 · Community Needs */}
      <Section id="community-needs">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="0">
            <Kicker>Community Needs</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">Help us understand the needs of our community</h2>
            <p className="mt-6 text-lg leading-relaxed text-bone">We believe effective outreach begins with listening.</p>
            <p className="mt-4 leading-relaxed text-dim">
              We welcome community members, organizations and local leaders to share information about
              needs within our community, underserved populations and opportunities where 1:16 Impact
              may be able to serve.
            </p>
          </div>
          <InterestForm form="need" />
        </div>
      </Section>

      {/* 7 · See the Impact */}
      <Section tint>
        <Head
          kicker="See the Impact"
          title="Every life matters. Every act of love counts."
          lead={
            <p>
              See how faith is being put into action through 1:16 Impact. This section will showcase
              our journey of serving the community, reaching people and demonstrating the love of
              Christ.
            </p>
          }
        />
        {numbers.length ? (
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-[var(--hair)] bg-[var(--hair)] lg:grid-cols-4">
            {numbers.map((n) => (
              <div key={n.label} className="bg-[#070b15] px-5 py-7">
                <dd className="display lit text-5xl">{n.value}</dd>
                <dt className="mt-2 text-dim">{n.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
        {finished.length ? (
          <ul className="mt-8 space-y-3">
            {finished.map((f) => (
              <li key={f.id} className="panel px-6 py-5">
                <p className="display text-2xl text-bone">{f.name}</p>
                <p className="mt-1 text-dim">{f.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-9 border-l-2 border-flame pl-5 leading-relaxed text-dim">
            Photos, recaps, testimonies and the numbers behind each outreach will be added here as
            the work is done, beginning with the coat drive.
          </p>
        )}
      </Section>

      {/* 8 · Serve With Us */}
      <Section id="serve">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="0">
            <Kicker>Serve With Us</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">Let’s make an impact together.</h2>
          </div>
          <InterestForm form="serve" />
        </div>
      </Section>
    </>
  );
}
