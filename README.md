# 1:16 Church — Henderson, North Carolina

Website concept for **1:16 Church** ("116"), a new ministry in Henderson, NC 27536.
Built December 2026. They have no previous website; everything here comes from their own
Facebook page (`facebook.com/116Holiness`), their Linktree (`linktr.ee/116holiness`),
TikTok (`@116.holiness`) and their YouTube channel (`@remnant116`, now branded
`@116Holiness`).

Preview: https://116church.elijahdesent.com (hidden from search engines; see "Going live").

## The concept — the Highway of Holiness

Their logo already contains the website. Inside the blue-flame badge, a **road with a dashed
centre line climbs out of an open Bible, through the middle of the 116, up to a lit cross** —
and their Linktree bio says "Walking the Highway of Holiness," quoting Isaiah 35:8.

So the site **is** that road:

- `src/components/Highway.tsx` draws it — asphalt running away to a lit horizon with their
  blue flame standing up both shoulders. It remains the illustrated home-page hero, while
  every inner page opens on the same road (`PageHero` in `src/components/ui.tsx`).
- `public/photos/logo.webp` is their real profile badge, downloaded from their official
  Facebook page. `src/components/Logo.tsx` renders that exact artwork in the header, hero,
  About page and footer. Do not replace it with the older vector interpretation.
- `src/components/Mile.tsx` carries the road on between sections, so the page keeps moving
  down the highway.

Colours in `src/app/globals.css` are sampled off the logo: near-black `#05070d`, flame blue
`#1f7bff` → `#6fd3ff`, and the chalky bone white of the numerals.

## Read this before editing (for people and AI assistants)

- **Next.js 16.2 (App Router) + React 19 + Tailwind CSS v4.** This is NOT Next 13/14:
  - Page `params` and `searchParams` are **Promises**. Write `({ params }: { params: Promise<{ slug: string }> })` and `await` it.
  - Never name a component prop `ref`; it is reserved in React 19.
  - Tailwind v4 has no `tailwind.config.js`. Colours and fonts live in `src/app/globals.css` under `:root` and `@theme inline`. Custom classes go inside `@layer components`.
- **Type curly quotes and apostrophes as the characters themselves (’ “ ”), not as `&rsquo;` / `&ldquo;`.**
- **Deploys:** every push to `main` auto-deploys on Vercel. Run `npm run build` first. If the type-check fails, the live site does not update.
- **Commit email** must be `Elimark1611@gmail.com`, or Vercel blocks the deploy.
- **Fonts are self-hosted** in `src/fonts/` — Anton (headlines), Cinzel (the carved caps, which
  echo the "1 PETER 1:16" lettering on their cover photo) and Barlow (body and times).
  Re-download with `bash scripts/get-font.sh "<Family>" <weight>`. Don’t switch to `next/font/google`.
- **Times are set in the sans** (`.time` class), never in a display serif.

## The pages (the church's own outline, December 2026)

The structure, section order, headings and nearly all wording come from the outline the
church sent. Their words are used as written; do not reword them.

| Page | Route | File |
| --- | --- | --- |
| Home | `/` | `src/app/page.tsx` |
| Who We Are | `/who-we-are` | `src/app/who-we-are/page.tsx` |
| Gather With Us (Bible studies, 1:16 Kids, the 1:16 Scoop) | `/gather` | `src/app/gather/page.tsx` |
| 1:16 Foundation (team + Vision Partner forms) | `/foundation` | `src/app/foundation/page.tsx` |
| 1:16 Impact (outreach, community needs) | `/impact` | `src/app/impact/page.tsx` |
| The Highway (YouTube, podcast, resources, prayer) | `/highway` | `src/app/highway/page.tsx` |
| Give | `/give` | `src/app/give/page.tsx` |
| Connect | `/connect` | `src/app/connect/page.tsx` |

Old addresses (`/visit`, `/about`, `/watch`, `/contact`) redirect in `next.config.ts`.

## Where things live

| To change… | Edit |
| --- | --- |
| **A gathering date, time or location** (they have no permanent building) | `events` in `src/lib/site.ts` — each has `start`, `time24`, `where`, optional `flyer`; it shows on the 1:16 Scoop and drops off the day after `endsOn` |
| The standing Bible study line ("every other Saturday at 6:00 pm") | `gathering` in `src/lib/site.ts` |
| **An outreach initiative** (coat drive: date, location, items needed, flyer) | `initiatives` in `src/lib/site.ts`; set `done: true` when finished |
| **Founders: names, titles, bios, photos** | `founders` in `src/lib/site.ts` (photos in `public/photos/`) |
| Giving: Cash App tag, **Tithe.ly link**, card link | `giving` in `src/lib/site.ts`. The QR code is drawn from the Cash App link automatically |
| **GroupMe invitation link**, ministry email, phone, social accounts | `church` and `socials` in `src/lib/site.ts` |
| Downloadable resources on The Highway | `resources` in `src/lib/site.ts` (PDFs in `public/resources/`) |
| This week’s Monday Manna | `manna` in `src/lib/site.ts` |
| Core values, ministry areas, vision-partner options, "building toward" milestones, impact numbers | `src/lib/content.ts` |
| **A form's questions or options** | `src/lib/forms.ts` — one list drives both the page and the server check |
| Menu | `nav` in `src/lib/site.ts` |

### Forms

Seven forms (Foundational Team, Vision Partner, community need, serve, prayer, connect,
Scoop sign-up) are all drawn by `src/components/InterestForm.tsx` from `src/lib/forms.ts` and
post to `/api/form`. "Pick several" questions are a dropdown tick list and yes/no questions are
a dropdown, to keep the forms short.

Each submission is **emailed** through Resend to the address(es) in the `FORM_TO` env var on
Vercel (comma-separated). During the demo that is Eli’s inbox; at go-live change it to the
church’s address (`npx vercel env rm FORM_TO production`, then `env add`, then redeploy).
`RESEND_API_KEY` is the shared DFD key linked to this project, so the From address must stay
`@dfd.llc`. Replies go to the person who filled in the form. Setting `FORM_WEBHOOK_URL` as well
also posts each one to a Slack or Teams channel. Prayer requests should go only to an inbox
leaders and the prayer team can see. The Scoop sign-up collects consent for email and text but
nothing sends automatically.

### Backgrounds and motion

- `public/photos/bg-road.webp` (home hero) and `bg-flames.webp` (top of every other page) were
  made with ChatGPT's image model to match the blue-fire style of the church's own artwork and
  the inspiration pictures they texted on 4 December 2026. They are scenery only: no people,
  no building, no text. `src/components/Highway.tsx` (the old drawn road) is no longer used.
- Motion lives at the bottom of `src/app/globals.css`: the running tagline band
  (`components/Marquee.tsx`), rising sparks (`Embers.tsx`), the flickering headline, the brush
  stroke under a word (`.stroke`) and the countdown to the next Bible study (`Countdown.tsx`,
  shown whenever `events` in `site.ts` has an upcoming date). All of it stops for visitors who
  ask their device for reduced motion.

### Photos

`public/photos/community-*.jpg` are free Unsplash-licensed photographs, added because the church
asked for more pictures and more nationalities in the community sections. They are never
captioned as members. Replace them with the church’s own photos as they arrive.
`coat-drive.jpg` is the church’s own flyer. The favicon (`src/app/icon.png`) is their badge.

### Waiting on the church

1. Founders’ names, leadership titles, bios and professional photos (frames are in place).
2. Official Tithe.ly giving link (the Square card page stands in as "Give Online").
3. GroupMe invitation link (the button asks for an invite meanwhile).
4. Official ministry email address.
5. Coat drive date and location (the flyer is in).
6. The original Open Arms logo file — the one on the site is cut from their announcement video.
7. The address form submissions should go to at go-live.

## Confirm with the church

1. **Is Bible Study every other Saturday, or every Saturday?** Their posts say "this Saturday"
   on dates two weeks apart, which fits every-other; Eli’s note says every other. The site says
   "every other Saturday at 6:00 pm". One confirmed date (Sat 5 Dec 2026) is in `events`.
2. **Where do you meet?** No street address appears anywhere online, so the site says
   "We meet in Henderson, NC" and asks people to message for the address. Put the real address
   into `church.street` / `streetNumber` and add a map when they give it.
3. **The online link.** Their posts say every study is "In-Person & Virtual", but the link is
   posted on Facebook each time, so the site points there. If it’s a fixed Zoom/Meet link,
   it can live on `/visit` instead.
4. **Who are the pastors?** Nothing online names them. Several names appear tagged in their
   posts (Mashay Freeman, Charles Huffman, Shawana Huffman) but **none is confirmed**, so the
   site names nobody and has no leadership section.
5. **The phone number** (919) 482-1890 is Eli’s CRM record for them, shown on `/contact` as
   "call or text". If it’s a personal cell they don’t want published, delete `church.phoneB64`.
6. **Photos.** The site uses real imagery from their official social accounts: a Bible-study
   video still from Facebook and the Remnant 116 podcast hosts from YouTube. Ask the church to
   confirm names before identifying anyone in copy, and replace social-video stills with their
   preferred originals whenever they provide them.
7. **Giving.** Both links were checked and both open: Cash App `$116Holiness` and a Square
   checkout page. Confirm the Square page is the one they want people to land on.

## Rules that keep the site honest

- Real church photos only. No stock photos and no AI images. (Most of their own Facebook post
  graphics are labelled as AI content by Facebook, so none of them are used here.)
- No "Watch live" button — they say "in person and virtual", but they do not run a public stream.
- The phone number is stored base64 (`phoneB64`) and assembled in the browser by
  `src/components/Phone.tsx`. Never type the digits into a page.
- No raw email addresses on the site. Link to `/contact`.

## Going live

Set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel. That turns off the noindex robots rule
and the `X-Robots-Tag` header, and fixes canonicals and JSON-LD in one move. **Delete the two
demo-tracking lines in `src/app/layout.tsx`** (the comment and the `demo.js` script) when the
church pays or goes live.

See "Forms" above for `FORM_WEBHOOK_URL`.
