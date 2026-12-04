"use client";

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

  if (f.type === "checks") {
    return (
      <label className="block" htmlFor={`${form}-${f.name}`}>
        <span className="mb-1.5 block text-sm text-ink/80">
          {f.label}
          {f.required ? <span className="text-flame-bright"> *</span> : null}
        </span>
        {f.hint ? <p className="-mt-1 mb-2 text-xs text-dim">{f.hint}</p> : null}
        <select
          id={`${form}-${f.name}`}
          name={f.name}
          multiple
          required={f.required}
          size={Math.min(5, (f.options ?? []).length || 1)}
          className="field h-auto py-2"
        >
          {(f.options ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className="mt-1.5 block text-xs text-dim">Hold Ctrl (⌘ on Mac) to choose more than one.</span>
      </label>
    );
  }

  if (f.type === "choice" || f.type === "yesno") {
    const options = f.type === "yesno" ? ["Yes", "No"] : (f.options ?? []);
    return (
      <fieldset>
        <legend className="mb-2 block text-sm text-ink/80">{f.label}</legend>
        {f.hint ? <p className="-mt-1 mb-2 text-xs text-dim">{f.hint}</p> : null}
        <div className={f.type === "yesno" ? "flex gap-2.5" : "flex flex-wrap gap-2.5"}>
          {options.map((o) => (
            <label key={o} className="chip">
              <input type="radio" name={f.name} value={o} className="peer sr-only" />
              <span>{o}</span>
            </label>
          ))}
        </div>
      </fieldset>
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
