"use client";

import { useState } from "react";
import { useForm } from "./useForm";

const topics = [
  "I’d like to come to Bible study",
  "Where do you meet?",
  "The online link",
  "Giving",
  "Something else",
];

export default function ContactForm() {
  const { submit, status, error } = useForm("contact");
  const [topic, setTopic] = useState(topics[0]);

  if (status === "sent") {
    return (
      <div className="panel px-7 py-10 text-center">
        <p className="display text-3xl text-bone">Thank you</p>
        <p className="mt-3 leading-relaxed text-dim">
          We have your message and somebody from 1:16 will get back to you.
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
      <p className="carved text-[0.6rem] text-flame-bright">Send us a message</p>

      <label className="block">
        <span className="mb-1.5 block text-sm text-dim">Your name</span>
        <input name="name" required autoComplete="name" className="field" placeholder="First and last" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm text-dim">Email</span>
          <input name="email" type="email" autoComplete="email" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-dim">Or phone</span>
          <input name="phone" type="tel" autoComplete="tel" className="field" />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm text-dim">What about?</span>
        <select
          name="topic"
          className="field"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          {topics.map((t) => (
            <option key={t} value={t} className="bg-[#0a0f1b]">
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm text-dim">Message</span>
        <textarea name="message" required rows={5} className="field" />
      </label>

      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      {error ? <p className="text-sm text-flame-pale">{error}</p> : null}

      <button type="submit" disabled={status === "sending"} className="btn btn-flame w-full text-sm">
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
