import Image from "next/image";
import Link from "next/link";
import Highway from "@/components/Highway";
import Mile from "@/components/Mile";
import NextGathering from "@/components/NextGathering";
import { church, gathering, giving, verses } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

export default function Home() {
  return (
    <>
      {/* ——— the road out of their own badge ——— */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Highway uid="hero" className="h-full w-full" />
          {/* a wash so the words hold up over the brightest part of the road */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_40%_at_50%_64%,rgba(3,6,13,0.66),rgba(3,6,13,0.3)_58%,rgba(3,6,13,0)_82%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070d]" />
        </div>

        <div className="mx-auto flex min-h-[86vh] max-w-5xl flex-col items-center justify-center px-5 pb-14 pt-8 text-center sm:pb-20 sm:pt-20">
          <h1 className="display lit text-[2.45rem] leading-[0.95] sm:text-7xl">
            A call to holiness.
            <br />A life set apart.
          </h1>

          <p className="carved mt-5 text-[0.6rem] text-flame-bright sm:mt-6 sm:text-xs">
            Walking the Highway of Holiness
            <span className="mt-1 block text-[0.56rem] text-[#a8c2de] sm:text-[0.66rem]">
              1 Peter 1:16 · Isaiah 35:8
            </span>
          </p>

          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink/90 sm:mt-7 sm:text-xl">
            {church.welcome}
          </p>

          <p className="time mt-6 text-sm text-bone sm:mt-9 sm:text-base">
            <span className="text-flame-bright">{gathering.name}</span>
            <span className="px-2 text-[#44597a]">/</span>
            {gathering.rule} at {fmtTime(gathering.time24)}
            <span className="px-2 text-[#44597a]">/</span>
            {gathering.where}
          </p>

          <div className="mt-6 flex w-full max-w-sm flex-col gap-3 sm:mt-7 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
            <Link href="/visit" className="btn btn-flame">
              Come to Bible Study
            </Link>
            <Link href="/about" className="btn btn-ghost">
              What 1:16 is
            </Link>
          </div>
        </div>
      </section>

      {/* ——— the verse the road comes from ——— */}
      <section className="px-5 pb-4 pt-16">
        <div className="mx-auto max-w-3xl text-center" data-reveal="0">
          <p className="carved text-[0.62rem] text-flame-bright">{verses.highway.ref}</p>
          <blockquote className="scripture mt-6 text-2xl leading-[1.45] text-bone sm:text-[2rem]">
            “And a highway shall be there, and it shall be called the Way of Holiness… It shall
            belong to those who walk on the way.”
          </blockquote>
          <p className="mx-auto mt-7 max-w-xl leading-relaxed text-dim">
            That highway is the road running up through the middle of our badge — out of the open
            Book, past the flame, to the cross. It is a road, so it is walked. 1:16 exists to walk it
            together.
          </p>
        </div>
      </section>

      <Mile />

      {/* ——— what they came here to find out ——— */}
      <section className="px-5 py-4">
        <NextGathering />
      </section>

      <Mile />

      {/* ——— who 116 is, in their words ——— */}
      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-[1.1fr_1fr] sm:items-center">
          <div data-reveal="0">
            <p className="carved text-[0.62rem] text-flame-bright">{verses.name.ref}</p>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">Be holy, for I am holy</h2>
            <p className="mt-6 leading-relaxed text-ink/85">
              That verse is where the name comes from. Not 1:16 the hour, or the chapter of a story —
              the sentence God says about himself, and then says to us.
            </p>
            <p className="mt-4 leading-relaxed text-dim">
              1:16 is new. It was started by a husband and wife here in {church.city}, and it is
              still small enough to learn your name the first night you come.
            </p>
            <Link href="/about" className="link-u mt-6 inline-block text-flame-bright">
              More about 1:16
            </Link>
          </div>

          <div className="panel px-7 py-9" data-reveal="1">
            <p className="carved text-[0.6rem] text-flame-bright">Our words for it</p>
            <p className="scripture mt-5 text-xl leading-relaxed text-bone">
              “{church.tagline}”
            </p>
            <div className="hairline my-7" />
            <p className="leading-relaxed text-dim">
              Affiliates of {church.affiliate.name} in {church.affiliate.place}. One kingdom, two
              states, one mission — from Texas to North Carolina.
            </p>
          </div>
        </div>
      </section>

      <Mile />

      {/* ——— a real story from the life of the church ——— */}
      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-[0.82fr_1.18fr] sm:items-center">
          <div data-reveal="0">
            <p className="carved text-[0.62rem] text-flame-bright">Baptism · October 2026</p>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">
              Buried with Christ.
              <br />Raised to new life.
            </h2>
            <p className="mt-6 leading-relaxed text-ink/85">
              Baptism is a public yes to Jesus — the old life buried, the new life beginning, and a
              church family there to celebrate every step.
            </p>
            <a
              href="https://www.instagram.com/p/DgKaTRoRo3F/"
              rel="noreferrer"
              className="link-u mt-6 inline-block text-flame-bright"
            >
              Watch the baptism reel on Instagram →
            </a>
          </div>

          <div className="mx-auto w-full max-w-[31rem]" data-reveal="1">
            <div className="panel h-[700px] overflow-hidden bg-black sm:h-[780px]">
              <iframe
                src="https://www.instagram.com/p/DgKaTRoRo3F/embed/"
                title="1:16 Church baptism in October 2026"
                className="h-full w-full border-0"
                allow="autoplay; encrypted-media; picture-in-picture"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <Mile />

      {/* ——— the two things they put out every week ——— */}
      <section className="px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="text-center" data-reveal="0">
            <p className="carved text-[0.62rem] text-flame-bright">Between Saturdays</p>
            <h2 className="display lit mt-4 text-4xl sm:text-5xl">Stay in the Word all week</h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <a
              href={church.facebook}
              rel="noreferrer"
              className="panel group block px-7 py-9 transition-colors hover:border-[rgba(111,211,255,0.45)]"
              data-reveal="0"
            >
              <p className="display text-3xl text-bone">Monday Manna</p>
              <p className="mt-4 leading-relaxed text-dim">
                A little spiritual nourishment to start your week — posted every Monday on our
                Facebook page.
              </p>
              <p className="carved mt-6 text-[0.6rem] text-flame-bright group-hover:text-bone">
                Read this week’s →
              </p>
            </a>

            <a
              href={church.youtube}
              rel="noreferrer"
              className="panel group block overflow-hidden transition-colors hover:border-[rgba(111,211,255,0.45)]"
              data-reveal="1"
            >
              <Image
                src="/photos/remnant-podcast.jpg"
                alt="The Remnant 116 podcast hosts in conversation"
                width={1280}
                height={430}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="aspect-[16/7] w-full object-cover object-top grayscale transition duration-500 group-hover:grayscale-0"
              />
              <div className="px-7 py-7">
                <p className="display text-3xl text-bone">Remnant 116</p>
                <p className="mt-4 leading-relaxed text-dim">
                  Our podcast, on YouTube. Longer conversation about holiness, the Word and the life
                  set apart.
                </p>
                <p className="carved mt-6 text-[0.6rem] text-flame-bright group-hover:text-bone">
                  Listen on YouTube →
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Mile />

      {/* ——— giving, and the way in ——— */}
      <section className="relative isolate overflow-hidden px-5 py-16">
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2">
          <div data-reveal="0">
            <p className="carved text-[0.62rem] text-flame-bright">Give</p>
            <h2 className="display lit mt-4 text-4xl">Send the fire on</h2>
            <p className="mt-5 leading-relaxed text-dim">
              What is given here goes into a church that is only getting started. Cash App or card,
              whichever is easier for you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={giving.url} className="btn btn-flame text-sm" rel="noreferrer">
                {giving.tag}
              </a>
              <Link href="/give" className="btn btn-ghost text-sm">
                Other ways to give
              </Link>
            </div>
          </div>

          <div data-reveal="1">
            <p className="carved text-[0.62rem] text-flame-bright">Come</p>
            <h2 className="display lit mt-4 text-4xl">Bring somebody with you</h2>
            <p className="mt-5 leading-relaxed text-dim">
              You do not need to know anybody, own a study Bible, or have anything figured out. Tell
              us you are coming and somebody will be watching for you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-flame text-sm">
                Say you’re coming
              </Link>
              <Link href="/visit" className="btn btn-ghost text-sm">
                What a night looks like
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
