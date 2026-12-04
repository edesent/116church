import type { Metadata } from "next";
import { Founders, Partnership } from "@/components/Blocks";
import Mile from "@/components/Mile";
import { Buttons, Cards, Head, Kicker, PageHero, Section } from "@/components/ui";
import { lines, values } from "@/lib/content";
import { story, verses } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "1:16 Church is a Christ-centered ministry being established in Henderson, NC — our identity, biblical foundation, mission, vision, core values and leadership.",
};

export default function WhoWeAre() {
  return (
    <>
      {/* 1 · Our Identity */}
      <PageHero uid="who" kicker="Who We Are" title="1:16 Church" lines={lines.three.map((l) => `${l}.`)}>
        <p>
          1:16 Church is a Christ-centered ministry being established in Henderson, NC, rooted in the
          Word of God and committed to cultivating a lifestyle of holiness, developing disciples and
          advancing the Kingdom of God.
        </p>
        <p>
          We believe holiness is more than an outward appearance or a Sunday experience. It is a
          daily commitment to living a life surrendered to Christ.
        </p>
      </PageHero>

      {/* 2 · Our Biblical Foundation */}
      <Section>
        <Head kicker="Our Biblical Foundation" title="The meaning behind 1:16" center />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="panel px-7 py-10 sm:px-10" data-reveal="0">
            <Kicker>1 Peter 1:16 KJV</Kicker>
            <blockquote className="scripture mt-5 text-2xl leading-snug text-bone sm:text-[2rem]">
              “Because it is written, Be ye holy; for I am holy.”
            </blockquote>
            <div className="hairline my-7" />
            <p className="text-lg leading-relaxed text-ink/85">
              Our name represents God’s call for His people to live a life set apart for Him.
            </p>
          </div>
          <div className="panel px-7 py-10 sm:px-10" data-reveal="1">
            <Kicker>The Highway of Holiness · Isaiah 35:8</Kicker>
            <blockquote className="scripture mt-5 text-xl leading-snug text-bone sm:text-2xl">
              “{verses.highway.text}”
            </blockquote>
            <div className="hairline my-7" />
            <p className="text-lg leading-relaxed text-ink/85">
              The Highway of Holiness represents our journey of walking with Christ, growing
              spiritually and living according to His Word.
            </p>
          </div>
        </div>
      </Section>

      {/* 3 + 4 · Mission and Vision */}
      <Section tint>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          <div data-reveal="0">
            <Kicker>Our Mission</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">Why we exist</h2>
            <p className="mt-6 text-xl leading-relaxed text-bone">{lines.mission}</p>
            <p className="mt-5 leading-relaxed text-dim">
              We desire to see lives transformed through the power of Jesus Christ and encourage
              believers to walk boldly in their God-given purpose.
            </p>
          </div>
          <div data-reveal="1">
            <Kicker>Our Vision</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">What we desire to see</h2>
            <p className="mt-6 text-xl leading-relaxed text-bone">{lines.vision}</p>
            <p className="mt-5 leading-relaxed text-dim">
              We envision a ministry that extends beyond the four walls of the church, strengthens
              families, develops disciples, impacts communities and advances the Kingdom of God.
            </p>
          </div>
        </div>
      </Section>

      {/* 5 · Core Values */}
      <Section wide>
        <Head kicker="Our Core Values" title="What we stand on" />
        <div className="mt-10">
          <Cards items={values} cols={4} />
        </div>
      </Section>

      {/* how it began — their own announcement */}
      <Section tint>
        <div className="grid gap-10 sm:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="0">
            <Kicker>How 1:16 began</Kicker>
            <h2 className="display lit mt-4 text-3xl sm:text-5xl">{story.heading}</h2>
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
          </div>
        </div>
      </Section>

      {/* 6 · Our Leadership */}
      <Section id="leadership">
        <Founders full />
      </Section>

      {/* 7 · Spiritual Covering & Kingdom Partnership */}
      <Section>
        <Partnership kicker="Our Spiritual Covering & Kingdom Partnership" />
      </Section>

      <Mile />

      {/* 8 · Walk With Us */}
      <section className="px-5 pb-24 pt-10">
        <div className="mx-auto max-w-3xl text-center" data-reveal="0">
          <Kicker>Walk With Us</Kicker>
          <h2 className="display lit mt-4 text-4xl sm:text-6xl">There is purpose in the journey.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/85">
            Whether you are seeking a deeper relationship with Christ, looking to grow spiritually or
            desire to be a part of what God is establishing through 1:16 Church, we invite you to walk
            with us.
          </p>
          <Buttons
            center
            className="mt-9"
            items={[
              { href: "/gather", label: "Gather With Us" },
              { href: "/foundation#vision-partners", label: "Become a Vision Partner" },
              { href: "/connect", label: "Connect With Us" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
