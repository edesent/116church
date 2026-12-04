import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { forms, type FormDef } from "@/lib/forms";
import { church } from "@/lib/site";

/**
 * One endpoint for every form on the site. The forms themselves (fields,
 * labels, options) are described in src/lib/forms.ts; add one there and it
 * works here with no change.
 *
 * Messages are emailed to FORM_TO through Resend (RESEND_API_KEY, the shared
 * DFD key; the From must stay @dfd.llc) and/or posted to FORM_WEBHOOK_URL, a
 * Slack or Teams incoming webhook. With neither set the endpoint answers 503
 * and the form honestly says it is not connected yet.
 *
 * Spam defences: a signed load-time token (GET) that must be at least 3
 * seconds old, a honeypot field, a per-IP rate limit, an allowlist of fields,
 * and a rule that free-text answers may not contain links. Anything that
 * trips a defence gets a fake success and is dropped.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECRET = process.env.FORM_SECRET || process.env.FORM_WEBHOOK_URL || process.env.RESEND_API_KEY || "";
const MIN_FILL_MS = 3000;
const MAX_AGE_MS = 1000 * 60 * 60 * 6;

function sign(ts: string) {
  return createHmac("sha256", SECRET).update(ts).digest("hex");
}

function tokenOk(token: unknown) {
  if (!SECRET) return true; // nothing to sign with yet; the webhook is unset too
  if (typeof token !== "string") return false;
  const [ts, sig] = token.split(".");
  if (!ts || !sig) return false;
  const expected = Buffer.from(sign(ts));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given))
    return false;
  const age = Date.now() - Number(ts);
  return age >= MIN_FILL_MS && age <= MAX_AGE_MS;
}

export async function GET() {
  const ts = String(Date.now());
  return NextResponse.json(
    { token: SECRET ? `${ts}.${sign(ts)}` : `${ts}.${randomBytes(8).toString("hex")}` },
    { headers: { "Cache-Control": "no-store" } },
  );
}

// Best-effort, per serverless instance.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max = 2000) =>
  typeof v === "string"
    ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max)
    : "";

const hasLink = (s: string) => /(https?:\/\/|www\.|\.(com|net|ru|xyz|top)\b)/i.test(s);
// A "phone or email" answer: an email address is fine, a URL is not.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const badContact = (s: string) => /(https?:\/\/|www\.)/i.test(s) || (/\.(com|net|ru|xyz|top)\b/i.test(s) && !s.includes("@"));
const okEmail = (s: string) => !s || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);
const fake = () => NextResponse.json({ ok: true });

type Body = Record<string, unknown>;

/**
 * Builds the message from the form's own field list in lib/forms.ts. Only
 * listed fields are read (so nothing extra can be smuggled in), and for
 * "checks"/"choice" only the listed options are accepted.
 */
function buildMessage(def: FormDef, b: Body) {
  const out: string[] = [`*${def.subject} — ${church.short} website*`];
  const values: Record<string, string> = {};

  for (const f of def.fields) {
    const raw = b[f.name];
    let v = "";
    if (f.type === "checks") {
      const picked = (Array.isArray(raw) ? raw : [raw]).filter((x): x is string => typeof x === "string");
      v = picked.filter((x) => f.options?.includes(x)).join(", ");
    } else if (f.type === "choice") {
      v = typeof raw === "string" && f.options?.includes(raw) ? raw : "";
    } else if (f.type === "yesno") {
      v = raw === "Yes" || raw === "No" ? raw : "";
    } else if (f.type === "consent") {
      v = raw === "on" || raw === true ? "Yes" : "";
    } else {
      v = clean(raw, f.type === "long" ? 3000 : 140);
    }
    if (f.required && !v) return { error: `Please fill in “${f.label.replace(/ \(.*\)$/, "")}”.` };
    if (f.type === "email" && !okEmail(v)) return { error: "That email address does not look right." };
    if ((f.type === "text" || f.type === "long") && hasLink(v)) return { spam: true };
    if (f.type === "tel" && v && v.replace(/\D/g, "").length < 10) return { error: "That phone number looks too short." };
    values[f.name] = v;
    if (!v) continue;
    out.push(f.type === "long" ? `*${f.label}*\n>${v.replace(/\n/g, "\n>")}` : `*${f.label}* ${v}`);
  }

  if (!def.anonymous) {
    if ((values.name || "").split(/\s+/).filter(Boolean).length < 2 && def.fields.some((f) => f.name === "name" && /full|first/i.test(f.label)))
      return { error: "Please give your first and last name." };
    if (!values.email && !values.phone) return { error: "Leave an email or phone number so we can reach you." };
  }
  if (values.contactMe === "Yes" && !values.email)
    return { error: "Leave an email address so someone can contact you." };
  if (values.textOk && !values.phone) return { error: "Add a mobile number to receive text updates." };
  if (values.emailOk && !values.email) return { error: "Add an email address to receive email updates." };
  if ("emailOk" in values && !values.emailOk && !values.textOk)
    return { error: "Tick email, text or both so we know how to reach you." };

  return { text: out.join("\n") };
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 12_000) return NextResponse.json({ error: "Too long." }, { status: 413 });

  let body: Body;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.website || body.company) return fake();
  if (!tokenOk(body.token)) return fake();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`${body.kind}:${ip}`)) return fake();

  const def = typeof body.kind === "string" && Object.hasOwn(forms, body.kind) ? (forms as Record<string, FormDef>)[body.kind] : null;
  const built = def ? buildMessage(def, body) : null;
  if (!built) return NextResponse.json({ error: "Unknown form." }, { status: 400 });
  if ("spam" in built) return fake();
  if ("error" in built) return NextResponse.json({ error: built.error }, { status: 400 });

  // Delivery: email (Resend) when FORM_TO and RESEND_API_KEY are set, and/or a
  // Slack/Teams webhook when FORM_WEBHOOK_URL is set. With neither, say so.
  const webhook = process.env.FORM_WEBHOOK_URL;
  const key = process.env.RESEND_API_KEY;
  const to = (process.env.FORM_TO || "").split(",").map((x) => x.trim()).filter(Boolean);
  const byEmail = Boolean(key && to.length);
  if (!webhook && !byEmail) {
    return NextResponse.json(
      {
        error:
          "Our online form isn’t connected yet. Please message us on Facebook or call — we’d love to hear from you.",
      },
      { status: 503 },
    );
  }

  const replyTo = clean(body.email, 140);
  try {
    const sends: Promise<Response>[] = [];
    if (byEmail) {
      sends.push(
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            // Only @dfd.llc is verified on this Resend account; don't change the domain.
            from: process.env.FORM_FROM || `${church.name} website <forms@dfd.llc>`,
            to,
            reply_to: replyTo && okEmail(replyTo) ? replyTo : undefined,
            subject: `${def!.subject} — ${church.name} website`,
            // The message is written in Slack markup; strip it for plain email.
            text: built.text.replace(/^\*(.+?)\*( |$)/gm, "$1:$2").replace(/^>/gm, "    ").replace(/:\n {4}/g, ":\n    "),
          }),
        }),
      );
    }
    if (webhook) {
      sends.push(
        fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: built.text }),
        }),
      );
    }
    const results = await Promise.all(sends);
    const bad = results.find((r) => !r.ok);
    if (bad) {
      console.error("form delivery failed", bad.status, await bad.text().catch(() => ""));
      throw new Error(String(bad.status));
    }
  } catch {
    return NextResponse.json(
      { error: "We couldn’t send that just now. Please message us on Facebook or call instead." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
