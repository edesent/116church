"use client";

import { useEffect, useRef, useState } from "react";
import { forms, type Field, type FormKind } from "@/lib/forms";
import { useForm } from "./useForm";

/**
 * Draws any form described in lib/forms.ts. `preset` ticks boxes ahead of time
 * (the ministry-area cards use it to pre-select their own area).
 */
export default function InterestForm({ form, title, id }: { form: FormKind; title?: string; id?: string }) {
  const def = forms[form];
  const { submit, status, error } = useForm(form);

  if (status === "sent") {
    return (
      <div id={id} className="panel scroll-mt-24 px-7 py-12 text-center">
        <p className="display lit text-4xl">{def.sentTitle}</p>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-dim">{def.sentText}</p>
      </div>
    );
  }

  const rows: Field[][] = [];
  for (const f of def.fields as Field[]) {
    const last = rows[rows.length - 1];
    if (f.half && last && last.length === 1 && last[0].half) last.push(f);
    else rows.push([f]);
  }

  return (
    <form
      id={id}
      className="panel scroll-mt-24 space-y-5 px-6 py-8 sm:px-9 sm:py-10"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const out: Record<string, unknown> = {};
        for (const f of def.fields as Field[]) {
          out[f.name] = f.type === "checks" ? data.getAll(f.name) : (data.get(f.name) ?? "");
        }
        out.website = data.get("website") ?? "";
        submit(out);
      }}
    >
      {title ? <p className="display text-3xl text-bone">{title}</p> : null}

      {rows.map((row) => (
        <div key={row[0].name} className={row.length > 1 ? "grid gap-5 sm:grid-cols-2" : undefined}>
          {row.map((f) => (
            <FieldInput key={f.name} f={f} form={form} />
          ))}
        </div>
      ))}

      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      {error ? (
        <p role="alert" className="border-l-2 border-flame-bright pl-3 text-sm text-flame-pale">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={status === "sending"} className="btn btn-flame w-full text-sm sm:w-auto">
        {status === "sending" ? "Sending…" : def.button}
      </button>

      {"note" in def && def.note ? <p className="text-sm leading-relaxed text-dim">{def.note}</p> : null}
    </form>
  );
}

const auto: Record<string, string> = { name: "name", email: "email", phone: "tel", organization: "organization" };

function FieldInput({ f, form }: { f: Field; form: string }) {
  const label = (
    <span className="mb-1.5 block text-sm text-ink/80">
      {f.label}
      {f.required ? <span className="text-flame-bright"> *</span> : null}
    </span>
  );

  if (f.type === "checks") return <MultiSelect f={f} form={form} />;

  if (f.type === "choice" || f.type === "yesno") {
    const options = f.type === "yesno" ? ["Yes", "No"] : (f.options ?? []);
    return (
      <label className="block" htmlFor={`${form}-${f.name}`}>
        {label}
        <select id={`${form}-${f.name}`} name={f.name} required={f.required} defaultValue="" className="field select">
          <option value="">Choose…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (f.type === "consent") {
    return (
      <label className="flex items-start gap-3 text-sm leading-relaxed text-dim">
        <input type="checkbox" name={f.name} className="mt-1 h-4 w-4 shrink-0 accent-[var(--flame)]" />
        <span>{f.label}</span>
      </label>
    );
  }

  return (
    <label className="block" htmlFor={`${form}-${f.name}`}>
      {label}
      {f.type === "long" ? (
        <textarea id={`${form}-${f.name}`} name={f.name} required={f.required} rows={3} className="field" />
      ) : (
        <input
          id={`${form}-${f.name}`}
          name={f.name}
          type={f.type}
          required={f.required}
          autoComplete={auto[f.name]}
          className="field"
        />
      )}
    </label>
  );
}

/**
 * "Pick several" as one closed line that opens into a tick list, so a form with
 * ten options is no taller than a form with one text box. The ticks are real
 * checkboxes, so they submit like any others.
 */
function MultiSelect({ f, form }: { f: Field; form: string }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const id = `${form}-${f.name}`;

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent | TouchEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", away);
    document.addEventListener("touchstart", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("touchstart", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const summary =
    picked.length === 0 ? "Select all that apply" : picked.length <= 2 ? picked.join(", ") : `${picked.length} selected`;

  return (
    <div ref={box} className="relative">
      <span id={`${id}-label`} className="mb-1.5 block text-sm text-ink/80">
        {f.label}
      </span>
      <button
        type="button"
        id={id}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}`}
        onClick={() => setOpen((v) => !v)}
        className={`field select flex w-full items-center text-left ${picked.length ? "text-ink" : "text-[#5f738c]"}`}
      >
        <span className="truncate">{summary}</span>
      </button>
      <div
        id={`${id}-list`}
        role="group"
        aria-labelledby={`${id}-label`}
        className={`absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto border border-[rgba(111,211,255,0.45)] bg-[#0a1120] py-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.7)] ${
          open ? "" : "hidden"
        }`}
      >
        {(f.options ?? []).map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-3 px-4 py-2.5 text-[0.95rem] text-ink hover:bg-[rgba(31,123,255,0.18)]">
            <input
              type="checkbox"
              name={f.name}
              value={o}
              checked={picked.includes(o)}
              onChange={(e) => setPicked((p) => (e.target.checked ? [...p, o] : p.filter((x) => x !== o)))}
              className="h-4 w-4 shrink-0 accent-[var(--flame)]"
            />
            {o}
          </label>
        ))}
        <div className="border-t border-[var(--hair)] px-4 pb-1 pt-2 text-right">
          <button type="button" onClick={() => setOpen(false)} className="carved text-[0.62rem] text-flame-bright">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
