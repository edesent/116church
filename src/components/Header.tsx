"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { church, nav } from "@/lib/site";

/**
 * Seven links across on a wide screen. Below that, a Menu button opens a
 * full-screen list. The list is a sibling of the bar, not a child of it, so
 * nothing on the bar can ever trap or clip it.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--hair)] bg-[#05070d]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2.5">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label={`${church.name} home`}>
            <Logo className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11" priority />
            <span className="leading-none">
              <span className="display block text-xl text-bone sm:text-2xl">1:16 Church</span>
              <span className="carved mt-1 block text-[0.5rem] text-dim sm:text-[0.58rem]">
                Henderson, North Carolina
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-6">
              {nav.map((n) => {
                const on = path === n.href;
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={on ? "page" : undefined}
                      className={`display text-[0.82rem] tracking-[0.12em] transition-colors hover:text-flame-bright ${
                        on ? "text-flame-bright" : "text-ink/75"
                      } ${n.href === "/give" ? "border border-[rgba(111,211,255,0.5)] px-3.5 py-2 text-bone" : ""}`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="display flex items-center gap-2.5 border border-[rgba(111,211,255,0.45)] px-3.5 py-2.5 text-sm tracking-[0.14em] text-bone xl:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" className="grid gap-[5px]">
              <span className={`block h-[2px] w-5 bg-flame-bright transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-5 bg-flame-bright transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] w-5 bg-flame-bright transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open ? (
        <div id="site-menu" className="fixed inset-x-0 bottom-0 top-[61px] z-30 overflow-y-auto bg-[#05070d] xl:hidden">
          <nav aria-label="Main menu" className="mx-auto max-w-xl px-5 pb-16 pt-4">
            <ul>
              {[{ href: "/", label: "Home" }, ...nav].map((n) => (
                <li key={n.href} className="border-b border-[var(--hair)]">
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={path === n.href ? "page" : undefined}
                    className={`display flex items-center justify-between py-4 text-3xl ${
                      path === n.href ? "text-flame-bright" : "text-bone"
                    }`}
                  >
                    {n.label}
                    <span aria-hidden="true" className="text-xl text-flame-bright">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="carved mt-8 text-[0.6rem] leading-loose text-dim">
              A Call to Holiness · A Life Set Apart
              <br />
              Walking the Highway of Holiness
            </p>
          </nav>
        </div>
      ) : null}
    </>
  );
}
