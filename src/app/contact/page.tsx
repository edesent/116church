import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Mile from "@/components/Mile";
import Phone from "@/components/Phone";
import PrayerForm from "@/components/PrayerForm";
import { church, gathering } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with 1:16 Church in ${church.city}, NC — ask where we meet, ask for the online link, or send us a prayer request.`,
};

const links = [
  { href: church.facebook, label: "Facebook", note: "Where the dates and the online link go up" },
  { href: church.instagram, label: "Instagram", note: "116.holiness" },
  { href: church.tiktok, label: "TikTok", note: "116.holiness" },
  { href: church.youtube, label: "YouTube", note: "The Remnant 116 podcast" },
];

export default function Contact() {
  return (
    <>
      <section className="px-5 pb-10 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="carved text-[0.62rem] text-flame-bright">Contact</p>
          <h1 className="display lit mt-5 text-5xl sm:text-7xl">Talk to us</h1>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink/85">
            Ask where we meet, ask for the online link, or tell us you are coming on Saturday so
            somebody can watch for you.
          </p>
        </div>
      </section>

      <section className="px-5 py-8">
        <div className="mx-auto grid max-w-5xl items-start gap-6 sm:grid-cols-2">
          <ContactForm />
          <PrayerForm />
        </div>
      </section>

      <Mile />

      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-[1fr_1.2fr]">
          <div className="panel px-7 py-9">
            <p className="carved text-[0.6rem] text-flame-bright">Call or text</p>
            <p className="time mt-4 text-2xl text-bone">
              <Phone className="link-u" fallback="Tap to call" />
            </p>
            <p className="mt-4 leading-relaxed text-dim">
              {church.city}, {church.stateCode} {church.zip}
            </p>
            <p className="time mt-4 text-sm text-dim">
              {gathering.name} · {gathering.rule} · {fmtTime(gathering.time24)}
            </p>
          </div>

          <div className="panel px-7 py-9">
            <p className="carved text-[0.6rem] text-flame-bright">Follow 1:16</p>
            <ul className="mt-4 space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="link-u text-lg text-bone" rel="noreferrer">
                    {l.label}
                  </a>
                  <span className="block text-sm text-dim">{l.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
