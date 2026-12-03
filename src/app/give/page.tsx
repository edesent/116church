import type { Metadata } from "next";
import Link from "next/link";
import Mile from "@/components/Mile";
import { church, giving, verses } from "@/lib/site";

export const metadata: Metadata = {
  title: "Give",
  description: `Give to 1:16 Church in ${church.city}, NC with Cash App (${giving.tag}) or by card.`,
};

export default function Give() {
  return (
    <>
      <section className="px-5 pb-10 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="carved text-[0.62rem] text-flame-bright">Give</p>
          <h1 className="display lit mt-5 text-5xl sm:text-7xl">Send the fire on</h1>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink/85">
            1:16 is a new church with no building and no budget to speak of. Giving here pays for
            the room we study in and the work that goes out from it.
          </p>
        </div>
      </section>

      <section className="px-5 py-8">
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          <a
            href={giving.url}
            rel="noreferrer"
            className="panel group flex flex-col px-7 py-10 transition-colors hover:border-[rgba(111,211,255,0.45)]"
            data-reveal="0"
          >
            <p className="carved text-[0.6rem] text-flame-bright">{giving.provider}</p>
            <p className="display time mt-4 text-4xl text-bone sm:text-5xl">{giving.tag}</p>
            <p className="mt-4 flex-1 leading-relaxed text-dim">
              The quickest way. Open Cash App, search the tag, send. Or tap here and it opens for
              you.
            </p>
            <p className="carved mt-7 text-[0.6rem] text-flame-bright group-hover:text-bone">
              Open Cash App →
            </p>
          </a>

          <a
            href={giving.card.url}
            rel="noreferrer"
            className="panel group flex flex-col px-7 py-10 transition-colors hover:border-[rgba(111,211,255,0.45)]"
            data-reveal="1"
          >
            <p className="carved text-[0.6rem] text-flame-bright">By card</p>
            <p className="display mt-4 text-4xl text-bone sm:text-5xl">Debit or credit</p>
            <p className="mt-4 flex-1 leading-relaxed text-dim">
              A secure {giving.card.provider} checkout page. Give once, any amount, no account
              needed.
            </p>
            <p className="carved mt-7 text-[0.6rem] text-flame-bright group-hover:text-bone">
              Give by card →
            </p>
          </a>
        </div>
      </section>

      <Mile />

      <section className="px-5 py-12">
        <div className="mx-auto max-w-3xl text-center" data-reveal="0">
          <p className="carved text-[0.62rem] text-flame-bright">{verses.name.ref}</p>
          <p className="scripture mt-6 text-2xl leading-relaxed text-bone sm:text-3xl">
            “Be holy, for I am holy.”
          </p>
          <p className="mx-auto mt-8 max-w-xl leading-relaxed text-dim">
            You can also give in person at Bible study, and you never have to give anything to be
            welcome in the room.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/visit" className="btn btn-ghost">
              Come to Bible Study
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
