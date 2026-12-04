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
  /** The official ministry email. Blank until the church provides it; it is never printed raw, only used for a "send us an email" button. */
  email: "",
  /** The GroupMe invitation link. Blank until the church provides it; the button asks for an invite meanwhile. */
  groupme: "",
  facebook: "https://www.facebook.com/116Holiness",
  youtube: "https://youtube.com/@remnant116",
  /** Where the podcast lives today: the Podcasts tab of their YouTube channel. Swap for Spotify/Apple if that changes. */
  podcast: "https://youtube.com/@remnant116/podcasts",
  instagram: "https://www.instagram.com/116.holiness",
  tiktok: "https://www.tiktok.com/@116.holiness",
  /** From their Facebook intro: "Affiliate of Open Arms- Eagle Lake,TX". */
  affiliate: {
    name: "Open Arms",
    place: "Eagle Lake, Texas",
    /** The handle 1:16 tags in every post about the affiliation. */
    tiktok: "https://www.tiktok.com/@openarmschurch_",
    /** Lettered around the Open Arms seal in 1:16's own announcement video. */
    mission: "Reaching the lost, restoring hope, walking in destiny.",
  },
};

/**
 * Every place 1:16 posts, with the handle exactly as it appears there.
 * The footer, the Contact page and the Watch page all read this list.
 */
export const socials: { id: "facebook" | "instagram" | "tiktok" | "youtube"; label: string; handle: string; href: string; what: string }[] = [
  { id: "facebook", label: "Facebook", handle: "116Holiness", href: church.facebook, what: "Bible Study dates and the online link" },
  { id: "instagram", label: "Instagram", handle: "@116.holiness", href: church.instagram, what: "Reels, baptisms and invitations" },
  { id: "tiktok", label: "TikTok", handle: "@116.holiness", href: church.tiktok, what: "Clips from Saturday night" },
  { id: "youtube", label: "YouTube", handle: "@116Holiness", href: church.youtube, what: "Teachings, clips and the podcast" },
];

/**
 * What 1:16 has put out, taken from their own channels on 3 December 2026.
 * To add something new, copy an entry and change the id — the Watch page and
 * the home page pick it up.
 */
export const media = {
  /** Full podcast episodes on YouTube. `id` is the part after "watch?v=". Newest first. */
  episodes: [
    {
      id: "ZzWRiyMAF00",
      title: "Christian or Disciple?",
      sub: "Does your life reflect who you follow?",
      poster: "/photos/ep-christian-or-disciple.jpg",
    },
    {
      id: "OWbE8sTE-y0",
      title: "God Is Bringing Forth a Remnant",
      sub: "Who is Remnant 116?",
      poster: "/photos/ep-who-is-remnant-116.jpg",
    },
  ],
  /** YouTube Shorts with real footage. */
  shorts: [
    { id: "TW73EIoDj54", title: "Saturday at 6, in person or live", poster: "/photos/short-every-saturday.jpg" },
    { id: "vfc_M1qjGJE", title: "Are y’all ready?", poster: "/photos/short-are-yall-ready.jpg" },
  ],
  /** TikTok clips. `id` is the long number at the end of the video's link. */
  clips: [
    {
      id: "7711519012852632863",
      date: "2026-11-23",
      title: "Faith & Fire Demands a Shift",
      note: "From the study on Saturday, 21 November.",
    },
    {
      id: "7714751317431962911",
      date: "2026-12-02",
      title: "My word is like fire",
      note: "“It first has to break everything that you’re holding onto. Once it breaks, the fire can do its job.”",
    },
    {
      id: "7712992990804888862",
      date: "2026-11-27",
      title: "The fire in Texas has reached NC",
      note: "The announcement: 1:16 becomes an affiliate of Open Arms.",
    },
    {
      id: "7712905088527797535",
      date: "2026-11-27",
      title: "A Spiritual Birth. A New Assignment.",
      note: "How Remnant 116 became 1:16, in the church’s own words.",
    },
  ],
  /** Instagram posts. `code` is the part after /p/ in the post's link. */
  reels: [
    { code: "DgKaTRoRo3F", title: "Baptism", note: "Buried with Christ, raised to new life. October 2026." },
    { code: "DdRkxtrRxst", title: "You’re invited", note: "A personal invitation to Bible Study." },
  ],
};

/**
 * Monday Manna — "a little spiritual nourishment to start your week", posted
 * every Monday. Paste the newest one here; the date is YYYY-MM-DD.
 */
export const manna = {
  date: "2026-11-30",
  title: "Don’t Reject Jesus Because of Judas",
  text: "Don’t allow the actions of people to change your heart toward Jesus. Judas may have betrayed Him, but Jesus is still faithful.",
};

/**
 * How 1:16 began, from the church's own announcement on 27 November 2026.
 * These are their sentences; do not paraphrase them.
 */
export const story = {
  heading: "A spiritual birth. A new assignment. A divine alignment.",
  paragraphs: [
    "What appeared to be a season of transition was really a season of spiritual birthing. God was working behind the scenes, developing, stretching, preparing, and positioning us for what He had already ordained.",
    "Remnant 116 was not the final destination; it was the womb that carried what God intended to birth. The groundwork was not in vain. Every prayer, every sacrifice, every lesson, and every season of preparation served a greater Kingdom purpose.",
    "This is more than a name change or a new affiliation. It is a divine alignment, a posture of submission, and an intentional yes to the direction God is leading us. Together, we will labor to reach the lost, restore hope, live holy, and walk in destiny.",
  ],
  close: "The birthing was necessary. The alignment is intentional. The assignment is Kingdom.",
  verse: { ref: "Isaiah 66:9 KJV", text: "Shall I bring to the birth, and not cause to bring forth? saith the LORD." },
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
  /** Where it meets, e.g. "Henderson, NC" or a street address once there is one. */
  where?: string;
  /** A flyer image in public/photos, e.g. "/photos/coat-drive.jpg". Optional. */
  flyer?: string;
  /** The small label on the Scoop card: "Bible Study", "Outreach", "Worship & Prayer", "Announcement". */
  tag?: string;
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
    where: "Henderson, NC · in person and online",
    tag: "Bible Study",
    summary: gathering.invitation,
    href: "/gather",
  },
];

/**
 * 1:16 Impact outreach initiatives. Each one becomes a card on the Impact page
 * and on the Scoop. Leave `date`, `where` and `needs` empty until they are set;
 * the card says "to be announced" instead of guessing.
 */
export type Initiative = {
  id: string;
  name: string;
  line: string;
  description: string;
  date: string;
  time: string;
  where: string;
  needs: string[];
  ways: string[];
  flyer: string;
  /** Set to true once it is finished; it moves to "See the Impact". */
  done?: boolean;
};

export const initiatives: Initiative[] = [
  {
    id: "coat-drive",
    name: "Cover the Community Coat Drive",
    line: "Help us keep our community warm this season.",
    description:
      "Through this initiative, we aim to collect and distribute coats to individuals and families in need throughout our community.",
    date: "",
    time: "",
    where: "",
    needs: ["New or gently used coats, all sizes"],
    ways: ["Donate a coat", "Volunteer to collect and distribute", "Spread the word"],
    flyer: "/photos/coat-drive.jpg",
  },
];

/**
 * Meet Our Founders. Names, titles, bios and professional photos are coming
 * from the church; until then each slot shows a "coming soon" frame. Put photos
 * in public/photos and fill in the fields — nothing else needs to change.
 */
export const founders = {
  togetherPhoto: "",
  intro: "",
  people: [
    { name: "", title: "", photo: "", bio: "" },
    { name: "", title: "", photo: "", bio: "" },
  ],
};

/**
 * Downloadable resources on The Highway (study guides, reading plans, prayer
 * guides…). Put the PDF in public/resources and add a line:
 *   { title: "21-Day Prayer Guide", kind: "Prayer guide", file: "/resources/prayer-guide.pdf" }
 */
export const resources: { title: string; kind: string; file: string }[] = [];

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
  /** Their official Tithe.ly giving page. Blank until the church provides it; the card-giving link below stands in. */
  tithely: "",
  card: {
    label: "Give by card",
    url: "https://checkout.square.site/merchant/MLEZD63K3G419/checkout/QI6FJMO2C4IGNGTIKULI734H",
    provider: "Square",
  },
};

/** The menu, in the church's own order. `short` is used where space is tight. */
export const nav: { href: string; label: string; short: string }[] = [
  { href: "/who-we-are", label: "Who We Are", short: "Who We Are" },
  { href: "/gather", label: "Gather With Us", short: "Gather" },
  { href: "/foundation", label: "1:16 Foundation", short: "Foundation" },
  { href: "/impact", label: "1:16 Impact", short: "Impact" },
  { href: "/highway", label: "The Highway", short: "The Highway" },
  { href: "/give", label: "Give", short: "Give" },
  { href: "/connect", label: "Connect", short: "Connect" },
];
