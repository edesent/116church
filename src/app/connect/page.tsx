import type { Metadata } from "next";
import Link from "next/link";
import InterestForm from "@/components/InterestForm";
import Phone from "@/components/Phone";
import Socials, { SocialDots } from "@/components/Socials";
import { Buttons, Head, Kicker, PageHero, Section, Ticks } from "@/components/ui";
import { scoopUpdates } from "@/lib/content";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Stay Connected",
  description:
    "Connect with 1:16 Church in Henderson, NC — send us a message, get the 1:16 Scoop by email or text, follow along on social media, or ask us to pray.",
};

export default function Connect() {
  return (
    <>
      {/* 1 · Welcome */}
      <PageHero
        uid="connect"
        kicker="Connect"
        title="Stay Connected"
        lines={["Stay Connected. Stay Rooted. Stay on the Highway."]}
      >
        <p>
          We would love to connect with you! Whether you’re interested in learning more about 1:16
          Church, attending a gathering, growing in your relationship with Christ or being a part of
          the vision, we invite you to stay connected with us.
        </p>
      </PageHero>

      {/* 2 · Get Connected */}
      <Section id="connect-form">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="0">
            <Kicker>Get Connected</Kicker>
            <h2 className="display lit mt-4 text-5xl sm:text-7xl">Let’s connect!</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              Interested in learning more about 1:16 Church? Have a question or want to know how to
              get involved? We would love to hear from you.
            </p>
          </div>
          <InterestForm form="connect" />
        </div>
      </Section>

      {/* 3 · Get the Scoop */}
      <Section tint id="scoop-signup">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div data-reveal="0">
            <span className="scoop-mark text-4xl sm:text-5xl">Get the Scoop</span>
            <h2 className="display lit mt-8 text-4xl sm:text-5xl">Stay in the loop with 1:16</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/85">
              Sign up to receive updates about what’s happening at 1:16 Church.
            </p>
            <div className="mt-6">
              <Ticks items={scoopUpdates} />
            </div>
            <Buttons className="mt-8" items={[{ href: "/gather#scoop", label: "Get the Scoop" }]} />
          </div>
          <InterestForm form="scoop" />
        </div>
      </Section>

      {/* 4 · Follow the Journey */}
      <Section wide id="follow">
        <Head
          kicker="Follow the Journey"
          title="Connect with us beyond the gathering"
          lead={
            <p>
              Follow 1:16 Church on our social media platforms for biblical encouragement, ministry
              updates, teachings and moments from our journey.
            </p>
          }
        />
        <div className="mt-10" data-reveal="1">
          <Socials podcast />
        </div>
      </Section>

      {/* 5 · Join Our Community */}
      <Section tint>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div data-reveal="0">
            <Kicker>Join Our Community</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">Let’s stay connected throughout the week.</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              Connect with our 1:16 community beyond our scheduled gatherings through our ministry
              GroupMe.
            </p>
            <p className="mt-3 text-lg leading-relaxed text-ink/85">
              Stay informed, receive encouragement and connect with others as we grow together in
              Christ.
            </p>
          </div>
          <div className="lg:text-right" data-reveal="1">
            {church.groupme ? (
              <a href={church.groupme} rel="noreferrer" className="btn btn-flame">
                Join Our GroupMe
              </a>
            ) : (
              <>
                <Link href="#connect-form" className="btn btn-flame">
                  Join Our GroupMe
                </Link>
                <p className="mt-3 text-sm text-dim">Send us your name and we’ll send the invitation.</p>
              </>
            )}
          </div>
        </div>
      </Section>

      {/* 6 · How Can We Pray for You? */}
      <Section>
        <div className="panel px-7 py-12 text-center sm:px-12" data-reveal="0">
          <Kicker>How Can We Pray for You?</Kicker>
          <h2 className="display lit mt-4 text-4xl sm:text-6xl">You don’t have to walk alone.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
            We believe in the power of prayer and would love to stand with you in faith.
          </p>
          <Buttons center className="mt-8" items={[{ href: "/highway#prayer", label: "Submit a Prayer Request" }]} />
        </div>
      </Section>

      {/* 7 · Contact Us */}
      <section className="border-t border-[var(--hair)] px-5 py-20">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div data-reveal="0">
            <Kicker>Contact Us</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">We’re here to connect with you.</h2>
            <p className="display mt-8 text-3xl text-bone">1:16 Church</p>
            <p className="carved mt-2 text-xs text-dim">Henderson, North Carolina</p>
          </div>
          <div data-reveal="1">
            <dl className="space-y-4 text-lg">
              <div className="flex flex-wrap items-baseline gap-x-4">
                <dt className="carved w-20 text-[0.6rem] text-flame-bright">Phone</dt>
                <dd>
                  <Phone className="time link-u font-semibold text-bone" fallback="Call or text" />
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-4">
                <dt className="carved w-20 text-[0.6rem] text-flame-bright">Email</dt>
                <dd>
                  <Link href="#connect-form" className="link-u font-semibold text-bone">
                    Send us a message
                  </Link>
                </dd>
              </div>
            </dl>
            <SocialDots className="mt-7" />
            <p className="mt-7 leading-relaxed text-dim">
              For current gathering locations, dates and times, please visit our Gather With Us page.
            </p>
            <Buttons className="mt-6" items={[{ href: "/gather", label: "Gather With Us" }]} />
          </div>
        </div>
      </section>
    </>
  );
}
