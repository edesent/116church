"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const seenKey = "116-welcome-seen";

export default function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen = false;

    try {
      seen = sessionStorage.getItem(seenKey) === "1";
    } catch {
      // The welcome can still work when storage is unavailable.
    }

    if (seen) return;

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(seenKey, "1");
      } catch {
        // Storage is an enhancement, not a requirement.
      }
      setOpen(true);
    }, 1400);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#02040a]/90 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        className="panel relative max-h-[calc(100svh-1.5rem)] w-full max-w-4xl overflow-hidden shadow-[0_0_70px_rgba(31,123,255,0.28)] sm:max-h-[calc(100vh-3rem)]"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButton}
          type="button"
          aria-label="Close welcome"
          className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center border border-white/30 bg-[#05070d]/90 text-2xl leading-none text-bone transition hover:border-flame-bright hover:text-flame-bright"
          onClick={() => setOpen(false)}
        >
          ×
        </button>

        <div className="max-h-[calc(100svh-1.5rem)] overflow-y-auto sm:max-h-[calc(100vh-3rem)]">
          <div className="grid sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
            <div className="px-6 pb-8 pt-20 sm:px-10 sm:py-12">
              <p className="carved text-[0.6rem] text-flame-bright">A word of welcome</p>
              <h2 id="welcome-title" className="display lit mt-4 text-4xl sm:text-5xl">
                You’re invited.
              </h2>
              <p className="mt-5 leading-relaxed text-ink/85">
                Hear a personal invitation from 1:16 Church — then come sit with us at the next
                Bible study.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <Link href="/gather" className="btn btn-flame text-sm" onClick={() => setOpen(false)}>
                  Plan your visit
                </Link>
                <a
                  href="https://www.instagram.com/p/DdRkxtrRxst/"
                  rel="noreferrer"
                  className="btn btn-ghost text-sm"
                >
                  Open on Instagram
                </a>
              </div>
            </div>

            <div className="border-t border-hair bg-black sm:border-l sm:border-t-0">
              <iframe
                src="https://www.instagram.com/p/DdRkxtrRxst/embed/"
                title="A welcome invitation from 1:16 Church"
                className="h-[610px] w-full border-0 sm:h-[720px]"
                allow="autoplay; encrypted-media; picture-in-picture"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
