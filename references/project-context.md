# Project context

## Who and what

- **Adil Modan** runs **Modan Media Group**, a one-person consultancy based in
  the **San Francisco Bay Area**. He previously listed San Rafael; he asked for
  the city to be removed. Always write "based in the San Francisco Bay Area".
- Email: **modanmediagroup@gmail.com**. No phone, no social links yet.
- He sees himself as **a consultant first**, not a production studio or agency.

## The three services (and only these)

1. **Websites:** designs and builds clean, quick sites for small businesses,
   nonprofits, and creators that clients can update themselves. Packages:
   Starter site, Full website, **Google Business Profile** (monthly management of what
   used to be called Google My Business, from $350/month), and Website care (monthly).
   No ranking guarantees; the FAQ says so.
2. **AI & tech consulting:** for businesses *and individuals*:
   - **AI consultation call**: **paid** (never call it free). Featured as "Start here".
   - **Personal AI agent setup**: a big service. An assistant set up around
     one person's work and life (email, scheduling, research, reminders).
   - **Business AI setup**: tools and workflows, connecting apps, moving off old systems.
   - **Team AI training**: basic AI principles, prompting, what's safe to share.
   - Other (non-AI) tech help → "send me a note".
3. **Podcast consulting**, setup and distribution:
   - Podcast website, RSS feed and hosting, channels on Spotify, Apple
     Podcasts, YouTube, and other directories.
   - Uploads, publishing, and distribution of every episode.
   - Clipping episodes and posting to YouTube, Instagram, TikTok, and Facebook.
   - Other podcast consulting (format, equipment, guests, growth) → contact.
   - **Not offered as a standard package:** recording or editing ("ask me").

**Out of scope, but welcome by email:** general tech consulting, corporate
audio newsletters, internal or company podcasts, anything else. Every page has
a "Need something else? Send me a note" prompt.

Packages and prices live in `website/services-and-prices.json`. Each package
has `from` and `to` (numbers): `from` only shows "From $X", both show a range
"$X–$Y", and blank shows "Contact for pricing" (the consultation call shows "Paid call").
Each service's starting price is worked out from its lowest one-time `from`.
All prices are currently blank.

## Real work (the only proof on the site)

All three projects were built by Adil for **Nelson Scott** (Sausalito). The
source repos are in `/Users/adilmodan/Personal/Personal/projects/nelson/`.

| Project | What it is | Repo |
|---|---|---|
| The Houseboat Whisperer | Website for Nelson's Sausalito painting company (since 1991): gallery, clients, testimonials, free estimates. Astro + Tailwind. | `nelson/houseboat-whisperer` → github.com/adilmodan/houseboat-whisperer |
| PLR (Peace Love Respect) | Website + logo kit for a Marin County community organization Nelson leads. | `nelson/plr/site` → github.com/adilmodan/plr |
| Waterfront Tales | Website for a podcast ("A podcast from PLR 94965"); episodes load automatically from the Spotify RSS feed. Also shown on the Podcasts page. | `nelson/nelson-podcast/website` → github.com/adilmodan/waterfront-tales |

- Screenshots were taken from each project's own build on 2026-12-06 (1440×900).
- **None of the three has a live URL on the site yet**, so the cards don't link
  out. Set `url` in `website/src/data/work.mjs` once Adil confirms the URLs.
- Also in that folder, deliberately **not** on the site: `whispering-wall`, kiosk
  software for a two-screen photo installation (not a website). It has an
  AI-assistant/MCP angle and could be AI proof later. Ask Adil first.
- **Never** invent clients, testimonials, numbers, awards, or timelines. If a
  service has no real work, its page simply has no "work" section (automatic).

## History and decisions (2026-12-06)

1. **Brief:** build a site advertising four services (websites, corporate video,
   podcasts, AI consulting), with Goodspeed Studio (goodspeed.studio) as the
   look-and-feel reference: palette as-is, rounded cards, subtle hover, restrained
   motion. The brief, a teardown, and 93 screenshots are in the repo root
   (gitignored).
2. **First build:** a full multi-page static site with placeholder work.
3. **"I don't have work proof":** placeholder work was commented out and
   replaced with the three real Nelson Scott sites.
4. **AI and podcast offerings defined** (see above). AI consultation is paid.
5. **"Don't mention San Rafael":** changed to "San Francisco Bay Area".
6. **One prices file:** `services-and-prices.json` drives every package, price,
   and starting price.
7. **"We're more of a consultant":** removed studio and production framing.
8. **Restructure to three services:** corporate video removed. Flow simplified:
   comparison tables, "what usually happens vs. what you get" blocks, and
   "In short" definitions were all removed as filler.
9. **"No AI speak":** all copy rewritten in first person, plain and human.
10. **Logo rounds:**
    - Rejected: "M" in camera-viewfinder corners.
    - Rejected: media marks (play button, aperture, lens, waveforms).
    - Rejected: consultant marks (seal, four squares, compass, chat bubble).
    - Rejected: arrow variations of the M.
    - Rejected: non-arrow marks (three dots, overlapping circles, arches, serif wordmark, stamp).
    - **Chosen:** the original **Forward M** (#3 from the second round).
11. **Repo and deploy:** pushed to github.com/adilmodan/modanmediagroup, repo
    root = `modan-media-group-website/`, reference files gitignored. Deployed on
    Vercel with Root Directory = `website`. The live URL is on `.vercel.app`; an
    early 404 came from visiting `.vercel.com`.
12. **Prices as ranges:** packages switched from a free-text price to `from`/`to`
    (starting price or range), with an automatic per-service starting price.
13. **Google Business Profile** added as a Websites package.

## Constraints

- No backend. The contact form opens the visitor's email app (`mailto:`) with a
  pre-filled message. The page says so honestly.
- No external fonts, CDNs, or libraries. System font stack, inline SVG icons,
  CSS illustrations.
- Static output, Vercel free tier. `cleanUrls: true`, so links are written
  without `.html` on Vercel builds and with `.html` locally.
- American spelling.
