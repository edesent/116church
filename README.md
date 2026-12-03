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
  `/visit` now uses authentic Bible-study footage from the church’s Facebook page.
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

## Where things live

| To change… | Edit |
| --- | --- |
| The standing Bible Study line ("every other Saturday at 6:00 pm") | `gathering` in `src/lib/site.ts` |
| **The next Bible Study date** | add it to `events` in `src/lib/site.ts` (see below) |
| Online giving (Cash App tag, card link) | `giving` in `src/lib/site.ts` |
| City, phone, Facebook, Instagram, TikTok, YouTube, Linktree | `church` in `src/lib/site.ts` |
| Pastors’ names (blank right now, on purpose) | `pastor` in `src/lib/site.ts` — fill it in and the About page shows it by itself |
| The two verses | `verses` in `src/lib/site.ts` |
| **The Watch page** (podcast episodes, TikTok clips, Shorts, Instagram reels) | `media` in `src/lib/site.ts` — copy an entry, change the id |
| **This week’s Monday Manna** | `manna` in `src/lib/site.ts` (date, title, text) |
| Social accounts and handles (footer, home, Watch) | `socials` in `src/lib/site.ts` |
| "How 1:16 began" on the About page | `story` in `src/lib/site.ts` — their own announcement, word for word |
| Navigation | `nav` in `src/lib/site.ts` |
| Logo and authentic photos | `public/photos/`. Alt text sits beside each image where it is used |

### Adding the next Bible Study

The home page and `/visit` show "The next one" with a real date whenever there is one in
`events`, and fall back to "Every other Saturday · 6:00 pm · dates on Facebook" when there
isn’t. Each entry removes itself the day after `endsOn`. To add the next one:

```ts
{
  id: "bible-study-2026-12-19",
  title: "Bible Study",
  start: "2026-12-19",
  endsOn: "2026-12-19",
  time24: "18:00",
  summary: gathering.invitation,
  href: "/visit",
},
```

`services` in `site.ts` is deliberately **empty**. It generates a weekly rule, and the
gathering is every *other* Saturday — a weekly rule would advertise the wrong date half the
time. Dates go in `events` instead.

## Video and social content

- `/watch` gathers what they post: Remnant 116 episodes and Shorts (YouTube `@remnant116`),
  Saturday clips (TikTok `@116.holiness`), reels (Instagram) and the latest Monday Manna.
- Every player is `src/components/LiteEmbed.tsx`: a still or a title with a play button, and the
  real YouTube/TikTok/Instagram player only loads when it is pressed. Don’t paste raw iframes.
- `public/video/study-loop.mp4` is a silent 12-second loop cut from their own TikTok of the
  21 November study (captions cropped off). `src/components/LoopVideo.tsx` plays it on the home page.
- Episode and Short thumbnails in `public/photos/` are their own YouTube thumbnails.
- Their flyer graphics (Monday Manna art, "One Kingdom. Two States.") are AI-made, so the site
  sets their words in type instead of showing the images.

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

The contact and prayer forms post to `/api/form`, which needs `FORM_WEBHOOK_URL` (a Slack or
Teams incoming webhook) set in Vercel. Until it is set the forms tell people to call instead.
