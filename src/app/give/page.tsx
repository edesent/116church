import type { Metadata } from "next";
import QRCode from "qrcode";
import { Buttons, Cards, Head, Kicker, PageHero, Section } from "@/components/ui";
import { givingFunds } from "@/lib/content";
import { church, giving } from "@/lib/site";

export const metadata: Metadata = {
  title: "Give",
  description: `Give with purpose and sow into the vision of 1:16 Church in ${church.city}, NC. Give online or through Cash App (${giving.tag}).`,
};

export default async function Give() {
  // Drawn from the Cash App link in site.ts, so it always matches the $Cashtag.
  const qr = await QRCode.toString(giving.url, {
    type: "svg",
    margin: 1,
    color: { dark: "#05070d", light: "#ffffff" },
  });

  // Tithe.ly is the primary platform once its link is in site.ts; the card page stands in until then.
  const online = giving.tithely
    ? {
        name: "Tithe.ly",
        text: "Our primary online giving platform, providing a convenient and secure way to give.",
        options: ["One-time giving", "Recurring giving", "Designated giving funds"],
        href: giving.tithely,
        button: "Give Through Tithe.ly",
      }
    : {
        name: "Give Online",
        text: `A convenient and secure way to give by debit or credit card, through ${giving.card.provider}.`,
        options: ["One-time giving", "Any amount", "No account needed"],
        href: giving.card.url,
        button: "Give Online",
      };

  return (
    <>
      {/* 1 · Generosity With Purpose */}
      <PageHero
        uid="give"
        kicker="Generosity With Purpose"
        title={<>Give with purpose. <span className="lit-blue">Sow into the vision.</span></>}
        buttons={[{ href: "#ways", label: "Give Now" }]}
      >
        <p>Every act of generosity helps support the vision and mission of 1:16 Church.</p>
        <p>
          Through your giving, you help us establish the ministry, create opportunities for spiritual
          growth, serve our community and advance the Kingdom of God.
        </p>
        <p className="scripture pt-2 text-2xl text-bone">
          “God loveth a cheerful giver.”
          <span className="carved mt-2 block text-[0.62rem] text-flame-bright">2 Corinthians 9:7 KJV</span>
        </p>
      </PageHero>

      {/* 2 · Where Your Giving Goes */}
      <Section wide>
        <Head kicker="Where Your Giving Goes" title="Your generosity. Kingdom impact." />
        <div className="mt-10">
          <Cards items={givingFunds} cols={4} />
        </div>
      </Section>

      {/* 3 · Ways to Give */}
      <Section tint wide id="ways">
        <Head kicker="Ways to Give" title="Give wherever you are" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="panel flex flex-col px-7 py-9 sm:px-10" data-reveal="0">
            <p className="time text-xs font-bold uppercase tracking-[0.16em] text-flame-bright">Online</p>
            <h3 className="display lit mt-3 text-5xl">{online.name}</h3>
            <p className="mt-5 text-lg leading-relaxed text-ink/85">{online.text}</p>
            <ul className="mt-6 space-y-2 text-ink/90">
              {online.options.map((o) => (
                <li key={o} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-flame-bright" />
                  {o}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-9">
              <a href={online.href} rel="noreferrer" className="btn btn-flame">
                {online.button}
              </a>
            </div>
          </article>

          <article className="panel grid gap-7 px-7 py-9 sm:grid-cols-[1fr_auto] sm:items-center sm:px-10" data-reveal="1">
            <div className="flex h-full flex-col">
              <p className="time text-xs font-bold uppercase tracking-[0.16em] text-flame-bright">Cash App</p>
              <h3 className="display lit time mt-3 text-4xl sm:text-5xl">{giving.tag}</h3>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">
                Give directly through our official ministry Cash App. Scan the code with your phone’s
                camera, or tap the button.
              </p>
              <div className="mt-auto pt-9">
                <a href={giving.url} rel="noreferrer" className="btn btn-flame">
                  Give Through Cash App
                </a>
              </div>
            </div>
            <div className="mx-auto w-44 shrink-0 bg-white p-2.5 shadow-[0_0_40px_rgba(31,123,255,0.45)] sm:w-48">
              <div role="img" aria-label={`QR code for Cash App ${giving.tag}`} dangerouslySetInnerHTML={{ __html: qr }} />
              <p className="time mt-1.5 text-center text-xs font-bold text-[#05070d]">{giving.tag}</p>
            </div>
          </article>
        </div>
      </Section>

      {/* 4 · More Than Financial Giving */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal="0">
            <Kicker>More Than Financial Giving</Kicker>
            <h2 className="display lit mt-4 text-4xl sm:text-6xl">Generosity goes beyond finances.</h2>
          </div>
          <div data-reveal="1">
            <p className="text-lg leading-relaxed text-ink/90">
              Giving is not limited to financial contributions. Your time, gifts, resources and
              willingness to serve can also help bring the vision to life.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/90">
              Whether you desire to volunteer, partner with us, donate items or spread the word, there
              are meaningful ways to support the ministry.
            </p>
            <Buttons
              className="mt-8"
              items={[
                { href: "/foundation#vision-partners", label: "Become a Vision Partner" },
                { href: "/impact#be-the-impact", label: "Support 1:16 Impact" },
              ]}
            />
          </div>
        </div>
      </Section>

      {/* 5 · Stewardship & Accountability */}
      <Section tint>
        <div className="mx-auto max-w-3xl text-center" data-reveal="0">
          <Kicker>Stewardship &amp; Accountability</Kicker>
          <h2 className="display lit mt-4 text-4xl sm:text-5xl">Faithful with what God entrusts to us.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/90">
            We are committed to honoring God through responsible stewardship, integrity and
            accountability in how ministry resources are managed and utilized.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/90">
            Our desire is to ensure that every contribution supports the mission, vision and purpose of
            1:16 Church.
          </p>
          <p className="mt-6 text-dim">
            For questions regarding giving, designated contributions or giving records, please contact
            us.
          </p>
          <Buttons center className="mt-8" items={[{ href: "/connect#connect-form", label: "Giving Questions" }]} />
        </div>
      </Section>

      {/* 6 · Thank You */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-3xl text-center" data-reveal="0">
          <h2 className="display lit text-4xl sm:text-6xl">Thank you for sowing into the vision.</h2>
          <p className="mt-7 text-lg leading-relaxed text-ink/90">
            We are grateful for every prayer, contribution and act of generosity that supports what God
            is establishing through 1:16 Church.
          </p>
          <p className="scripture mt-6 text-xl leading-relaxed text-bone sm:text-2xl">
            Together, we are laying a foundation rooted in Christ, built on <span className="lit-blue">holiness</span> and united in
            purpose.
          </p>
        </div>
      </section>
    </>
  );
}
