import Link from "next/link";
import Logo from "./Logo";
import Wordmark from "./Wordmark";
import Phone from "./Phone";
import { SocialDots } from "./Socials";
import { church, gathering, nav } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--hair)] bg-[#04060c] px-5 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-[auto_1fr_auto]">
        <div className="flex items-start gap-4">
          <Logo className="h-14 w-14 shrink-0 object-contain" />
          <div>
            <Wordmark className="h-auto w-44 object-contain" />
            <p className="carved mt-2 text-[0.62rem] text-dim">
              {church.city}, {church.stateCode} {church.zip}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-dim">
              A Call to Holiness | A Life Set Apart | Walking the Highway of Holiness
            </p>
          </div>
        </div>

        <div className="sm:px-6">
          <p className="carved text-[0.62rem] text-flame-bright">{gathering.name}</p>
          <p className="time mt-2 text-lg text-bone">
            {gathering.rule} · {fmtTime(gathering.time24)}
          </p>
          <p className="mt-1 text-sm text-dim">{gathering.where}</p>
          <p className="mt-4 text-sm text-dim">
            Dates and locations are on{" "}
            <Link href="/gather#scoop" className="link-u text-flame-bright">
              the 1:16 Scoop
            </Link>
            .
          </p>
        </div>

        <div>
          <p className="carved text-[0.62rem] text-flame-bright">Find us</p>
          <SocialDots className="mt-3" />
          <p className="mt-4 text-sm">
            <Phone className="link-u text-dim hover:text-bone" fallback="Call or text" />
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center gap-4 border-t border-[var(--hair)] pt-6 sm:flex-row sm:justify-between">
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {[{ href: "/", label: "Home" }, ...nav].map((n) => (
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
