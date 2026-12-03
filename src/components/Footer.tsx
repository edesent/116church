import Link from "next/link";
import Emblem from "./Emblem";
import Phone from "./Phone";
import { church, gathering, nav } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

const socials = [
  { href: church.facebook, label: "Facebook" },
  { href: church.instagram, label: "Instagram" },
  { href: church.tiktok, label: "TikTok" },
  { href: church.youtube, label: "YouTube" },
  { href: church.linktree, label: "Linktree" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--hair)] bg-[#04060c] px-5 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-[auto_1fr_auto]">
        <div className="flex items-start gap-4">
          <Emblem uid="ftr" compact className="h-14 w-14 shrink-0" />
          <div>
            <p className="display text-2xl text-bone">1:16 Church</p>
            <p className="carved mt-2 text-[0.62rem] text-dim">
              {church.city}, {church.stateCode} {church.zip}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-dim">{church.tagline}</p>
          </div>
        </div>

        <div className="sm:px-6">
          <p className="carved text-[0.62rem] text-flame-bright">{gathering.name}</p>
          <p className="time mt-2 text-lg text-bone">
            {gathering.rule} · {fmtTime(gathering.time24)}
          </p>
          <p className="mt-1 text-sm text-dim">{gathering.where}</p>
          <p className="mt-4 text-sm text-dim">
            Dates go up on{" "}
            <a href={church.facebook} className="link-u text-flame-bright" rel="noreferrer">
              our Facebook page
            </a>
            .
          </p>
        </div>

        <div>
          <p className="carved text-[0.62rem] text-flame-bright">Find us</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-u text-dim hover:text-bone" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <Phone className="link-u text-dim hover:text-bone" fallback="Call or text" />
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center gap-4 border-t border-[var(--hair)] pt-6 sm:flex-row sm:justify-between">
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="carved text-[0.6rem] text-dim hover:text-flame-bright">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="carved text-[0.58rem] text-[#50637d]">
          Affiliates of {church.affiliate.name} — {church.affiliate.place}
        </p>
      </div>
    </footer>
  );
}
