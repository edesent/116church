"use client";

import { useForm } from "./useForm";

export default function PrayerForm() {
  const { submit, status, error } = useForm("prayer");

  if (status === "sent") {
    return (
      <div className="panel px-7 py-10 text-center">
        <p className="display text-3xl text-bone">We’re praying</p>
        <p className="mt-3 leading-relaxed text-dim">
          Your request has reached us and 1:16 will be praying over it.
        </p>
      </div>
    );
  }

  return (
    <form
      className="panel space-y-4 px-6 py-8 sm:px-8"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit(Object.fromEntries(f.entries()));
      }}
    >
      <p className="carved text-[0.6rem] text-flame-bright">Ask us to pray</p>

      <label className="block">
        <span className="mb-1.5 block text-sm text-dim">What can we pray about?</span>
        <textarea name="request" required rows={5} className="field" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm text-dim">Your name (optional)</span>
          <input name="name" autoComplete="name" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-dim">Phone or email (optional)</span>
          <input name="contact" className="field" />
        </label>
      </div>

      <label className="flex items-start gap-3 text-sm text-dim">
        <input type="checkbox" name="confidential" className="mt-1 accent-[var(--flame)]" />
        <span>Keep this between me and the pastors</span>
      </label>

      <label className="flex items-start gap-3 text-sm text-dim">
        <input type="checkbox" name="wantsCall" className="mt-1 accent-[var(--flame)]" />
        <span>I’d like somebody to reach out to me</span>
      </label>

      {/* honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      {error ? <p className="text-sm text-flame-pale">{error}</p> : null}

      <button type="submit" disabled={status === "sending"} className="btn btn-flame w-full text-sm">
        {status === "sending" ? "Sending…" : "Send this to 1:16"}
      </button>
    </form>
  );
}
