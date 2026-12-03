import Link from "next/link";
import Logo from "./Logo";
import { church, nav } from "@/lib/site";

/**
 * Four short links, so there is no phone menu to open — and nothing that could
 * get trapped behind a blurred bar. On a phone the links drop onto their own
 * row under the badge.
 */
export default function Header() {
  return (
    <header className="relative z-30 border-b border-[var(--hair)] bg-[#05070d]/95">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-2.5 sm:flex-row sm:justify-between sm:gap-6 sm:py-3">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label={`${church.name} home`}>
          <Logo className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11" priority />
          <span className="leading-none">
            <span className="display block text-lg text-bone sm:text-2xl">1:16 Church</span>
            <span className="carved mt-1 block text-[0.5rem] text-dim sm:text-[0.6rem]">
              Henderson, North Carolina
            </span>
          </span>
        </Link>

        <nav aria-label="Main">
          <ul className="flex items-center gap-4 sm:gap-6">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="display text-[0.72rem] tracking-[0.12em] text-dim transition-colors hover:text-flame-bright sm:text-sm"
                >
                  <span className="sm:hidden">{n.short}</span>
                  <span className="hidden sm:inline">{n.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
