import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";
import Socials from "./Socials";
import { Buttons, Kicker, type Cta } from "./ui";
import { lines } from "@/lib/content";
import { church, founders } from "@/lib/site";

/** Open Arms on the left, 1:16 on the right, both in their own colours. */
export function Partnership({ title = "United in Kingdom Purpose", kicker = "Kingdom Partnership" }: { title?: string; kicker?: string }) {
  return (
    <div className="panel px-6 py-12 text-center sm:px-12 sm:py-16" data-reveal="0">
      <Kicker>{kicker}</Kicker>
      <h2 className="display lit mt-4 text-4xl sm:text-5xl">{title}</h2>
      <div className="mt-10 flex items-center justify-center gap-5 sm:gap-12">
        <Image
          src="/photos/open-arms-logo.png"
          alt="Open Arms — Reaching the Lost. Restoring Hope. Walking in Destiny."
          width={532}
          height={532}
          className="h-28 w-28 sm:h-44 sm:w-44"
        />
        <span aria-hidden="true" className="h-px w-8 bg-flame-bright shadow-[0_0_14px_rgba(111,211,255,0.9)] sm:w-20" />
        <Logo className="h-28 w-28 rounded-full object-cover sm:h-44 sm:w-44" />
      </div>
      <p className="mx-auto mt-10 max-w-xl text-lg leading-relaxed text-ink/90">
        1:16 Church is affiliated with {church.affiliate.name}.
      </p>
      <p className="scripture mx-auto mt-4 max-w-2xl text-xl leading-relaxed text-bone sm:text-2xl">
        A kingdom partnership to reach the lost, restore hope, live <span className="lit-blue">holy</span> and walk in destiny together.
      </p>
    </div>
  );
}

function Frame({ label, tall }: { label: string; tall?: boolean }) {
  return (
    <div
      className={`grid place-items-center border border-dashed border-[rgba(111,211,255,0.4)] bg-[radial-gradient(ellipse_at_50%_0%,rgba(31,123,255,0.22),rgba(6,10,20,0)_70%)] ${
        tall ? "aspect-[4/5]" : "aspect-[16/10]"
      }`}
    >
      <p className="carved px-4 text-center text-[0.62rem] leading-loose text-dim">{label}</p>
    </div>
  );
}

/**
 * Meet Our Founders / Meet the Leaders. Shows real photos, names and bios as
 * soon as they are in `founders` (site.ts); until then each slot is a marked
 * frame so the layout is settled and nothing is invented.
 */
export function Founders({ full }: { full?: boolean }) {
  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div data-reveal="0">
          {founders.togetherPhoto ? (
            <Image src={founders.togetherPhoto} alt="The founders of 1:16 Church" width={1400} height={875} className="aspect-[16/10] w-full object-cover" />
          ) : (
            <Frame label="Photo of our founders together — coming soon" />
          )}
        </div>
        <div data-reveal="1">
          <Kicker>{full ? "Meet the Leaders" : "Meet Our Founders"}</Kicker>
          <h2 className="display lit mt-4 text-4xl sm:text-5xl">The Heart Behind 1:16 Church</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/85">
            {founders.intro ||
              "1:16 Church is led by a husband and wife with a heart for God, a calling to ministry and a vision for Henderson. Their story, in their own words, is on its way."}
          </p>
          {!full ? (
            <Link href="/who-we-are#leadership" className="link-u mt-6 inline-block text-flame-bright">
              Meet the leaders →
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** The "follow us" block that closes most pages. */
export function StayConnected({
  kicker = "Stay Connected",
  title = "Follow the Journey",
  text = "Follow the journey as we establish 1:16 Church in Henderson, NC.",
  buttons = [{ href: "/connect", label: "Connect With Us" }],
}: {
  kicker?: string;
  title?: string;
  text?: string;
  buttons?: Cta[];
}) {
  return (
    <section className="px-5 pb-24 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="0">
          <Kicker>{kicker}</Kicker>
          <h2 className="display lit mt-4 text-4xl sm:text-6xl">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/85">{text}</p>
        </div>
        <div className="mt-10" data-reveal="1">
          <Socials />
        </div>
        <Buttons items={buttons} center className="mt-10" />
      </div>
    </section>
  );
}
