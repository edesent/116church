/**
 * Everything a pastor or volunteer is likely to change lives in this file:
 * service times, special events, giving, address and links.
 *
 * Sources for 1:16 Church, Henderson NC (checked 3 December 2026):
 *  - their Facebook page  facebook.com/116Holiness  (intro, posts, photos, logo)
 *  - their Linktree       linktr.ee/116holiness     (bio, giving links, socials)
 *  - their TikTok        tiktok.com/@116.holiness  (branding and profile identity)
 *  - their YouTube       youtube.com/@remnant116   (the Remnant 116 podcast and real imagery)
 *  - Eli's CRM note       (Henderson NC 27536, phone, "every other Saturday 6pm")
 * Authentic photos in public/photos come from those official Facebook and YouTube pages.
 * Nothing on this site comes from anywhere else. Blanks below are blanks on
 * purpose — see "Confirm with the church" in README.md.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://116church.elijahdesent.com";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** The church's own time zone. Every "today" and "next service" is worked out here. */
export const TZ = "America/New_York";

export const church = {
  name: "1:16 Church",
  /** What they call themselves everywhere: their Facebook page is literally named "116". */
  short: "116",
  street: "",
  streetNumber: "",
  city: "Henderson",
  stateCode: "NC",
  state: "North Carolina",
  zip: "27536",
  /** Their Facebook intro, word for word. */
  welcome: "1:16 is for those who desire truth, holiness and a deeper relationship with Jesus.",
  /** Their Linktree bio, word for word. */
  tagline: "A call to holiness. A life set apart. Walking the Highway of Holiness.",
  /**
   * The church phone, base64'd so it never sits in the HTML for scrapers:
   * `printf 5551234567 | base64`. Rendered by components/Phone.tsx.
   * Never type the digits into a page.
   */
  phoneB64: "OTE5NDgyMTg5MA==",
  /** No street address is published anywhere yet, so there is no map. */
  mapsUrl: "",
  facebook: "https://www.facebook.com/116Holiness",
  youtube: "https://youtube.com/@remnant116",
  instagram: "https://www.instagram.com/116.holiness",
  tiktok: "https://www.tiktok.com/@116.holiness",
  linktree: "https://linktr.ee/116holiness",
  /** From their Facebook intro: "Affiliate of Open Arms- Eagle Lake,TX". */
  affiliate: { name: "Open Arms", place: "Eagle Lake, Texas" },
};

/**
 * Nobody is named as pastor on their Facebook, their Linktree or anywhere else
 * online, so nobody is named here. Fill this in once the church confirms it and
 * the About page picks it up by itself.
 */
export const pastor = {
  name: "",
  title: "Pastor",
  styled: "",
};

/** The two verses the church is built on. Both are theirs — they quote both. */
export const verses = {
  name: {
    ref: "1 Peter 1:16",
    text: "Be holy, for I am holy.",
  },
  highway: {
    ref: "Isaiah 35:8",
    text:
      "And a highway shall be there, and it shall be called the Way of Holiness; the unclean shall not pass over it. It shall belong to those who walk on the way; even if they are fools, they shall not go astray.",
  },
};

/**
 * The regular week. `nth` limits a service to certain weeks of the month
 * (e.g. worship on the first and third Sundays only).
 *
 * Left empty on purpose. Their gathering runs every OTHER Saturday, which a
 * weekly rule would get wrong half the time — and a wrong time sends somebody
 * to a locked door. The standing cadence is written out in `gathering` below
 * and the next confirmed date lives in `events`.
 */
export type Service = {
  id: string;
  name: string;
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  time24: string;
  nth?: number[];
  rule: string;
  note: string;
};

export const services: Service[] = [];

/** The standing gathering, written the way the church describes it. */
export const gathering = {
  name: "Bible Study",
  /** Eli's CRM note; their posts say "this Saturday" two weeks apart, which fits. */
  rule: "Every other Saturday",
  time24: "18:00",
  where: "In person and online",
  /** Their own words, from the post on 2 December 2026. */
  invitation:
    "Come ready to dive into the Word, grow in Christ and fellowship with the 1:16 family. Bring somebody with you.",
};

/**
 * Special events. Give each one a start date and an `endsOn` date; it drops
 * off the site by itself the day after it ends (the layout re-renders hourly).
 * Dates are YYYY-MM-DD.
 *
 * This is also where the next Bible Study date goes. Add the next one each time
 * the church announces it and the home page picks it up with no other change.
 */
export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  endsOn: string;
  /** Shown instead of a time. Leave out when `time24` is set. */
  when?: string;
  time24?: string;
  summary: string;
  href?: string;
};

export const events: SpecialEvent[] = [
  {
    id: "bible-study-2026-12-05",
    title: "Bible Study",
    start: "2026-12-05",
    endsOn: "2026-12-05",
    time24: "18:00",
    summary: gathering.invitation,
    href: "/visit",
  },
];

/**
 * Online giving. Both links were checked on 3 December 2026 and both open.
 * Leave `url` empty and the Give page says how to give in person instead.
 */
export const giving = {
  provider: "Cash App",
  url: "https://cash.app/$116Holiness",
  label: "Give with Cash App",
  /** Their Cash App handle, shown as text so people can find it in the app. */
  tag: "$116Holiness",
  card: {
    label: "Give by card",
    url: "https://checkout.square.site/merchant/MLEZD63K3G419/checkout/QI6FJMO2C4IGNGTIKULI734H",
    provider: "Square",
  },
};

/** Keep labels short: long uppercase labels wrap and break the header on phones. */
export const nav: { href: string; label: string; short: string }[] = [
  { href: "/visit", label: "Bible Study", short: "Study" },
  { href: "/about", label: "About 1:16", short: "About" },
  { href: "/give", label: "Give", short: "Give" },
  { href: "/contact", label: "Contact", short: "Contact" },
];
