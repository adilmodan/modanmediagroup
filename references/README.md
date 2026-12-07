# Modan Media Group: handoff for AI agents and collaborators

Start here. This folder holds everything needed to keep working on the Modan
Media Group website without re-reading the whole history.

Last updated: 2026-12-06.

| File | What's in it |
|---|---|
| [project-context.md](project-context.md) | Who Adil is, what the business does, the three services, how decisions were made, and what was tried and rejected |
| [brand-guide.md](brand-guide.md) | Logo, colors, type, voice and tone (including the "no AI speak" rules), and imagery rules |
| [design-system.md](design-system.md) | Layout, components, motion, page structure, and how the code is organized |
| [todo.md](todo.md) | Open items, things waiting on Adil, and ideas for later |

## The 60-second version

- **Business:** Modan Media Group is Adil Modan's one-person **consultancy**,
  based in the **San Francisco Bay Area** (never name a city). Contact:
  modanmediagroup@gmail.com.
- **Three services only:** Websites (including Google Business Profile management, from $350/month) · AI & tech consulting (including a
  **paid** consultation call and personal AI agent setup) · Podcast consulting
  (setup and distribution). Anything else goes through a "something else?"
  email prompt.
- **Voice:** first person ("I"), plain, human. No AI-sounding copy. See the
  rules in [brand-guide.md](brand-guide.md#voice-and-tone).
- **Look:** the palette follows the Goodspeed Studio reference (lime `#C6DD66`,
  dark green-charcoal `#242F28`, off-white `#FBFDFC`), with rounded cards,
  restrained motion, and system fonts.
- **Logo:** the "Forward M", an M whose last stroke becomes an arrow pointing
  up and to the right. Settled. Don't redesign it unless asked.
- **Proof:** only real work. That means three websites built for Nelson Scott:
  The Houseboat Whisperer, PLR (Peace Love Respect), and Waterfront Tales.
  Never add placeholder clients, testimonials, or stats.

## Where things live

```
modan-media-group-website/          ← git repo root (github.com/adilmodan/modanmediagroup)
├── references/                     ← this folder (handoff docs)
├── website/                        ← the site; Vercel "Root Directory" = website
│   ├── services-and-prices.json    ← ALL services, packages, and prices (edit here)
│   ├── build.mjs                   ← zero-dependency build → dist/
│   ├── vercel.json
│   ├── README.md                   ← developer docs (editing, deploying)
│   └── src/ (pages, partials, data, assets)
├── modan-media-group-brief.md      ← original brief (gitignored, local only)
├── goodspeed-reference.md          ← design teardown of the reference site (gitignored)
└── screenshots/                    ← 93 reference screenshots (gitignored)
```

## Common tasks

| Task | Where |
|---|---|
| Change a price or package | `website/services-and-prices.json` (`from`/`to` per package: starting price or range), then push (Vercel rebuilds) |
| Edit service page copy or FAQs | `website/src/data/services.mjs` |
| Edit homepage steps or FAQs | `website/src/data/home.mjs` |
| Edit homepage hero, service cards, about teaser | `website/src/pages/index.html` |
| Add or edit a portfolio project | `website/src/data/work.mjs` (+ screenshot in `src/assets/img/work/`) |
| Header, footer, contact band | `website/src/partials/` |
| Colors and design tokens | top of `website/src/assets/css/styles.css` |
| Build locally | `cd website && node build.mjs`, then open `dist/index.html` |

## Working rules for agents

- Don't `git commit` or `git push` unless Adil asks in that message.
- This machine is behind Apple's Floodgate firewall: public sites (Vercel,
  GitHub web, npmjs) are usually unreachable, and dev servers can't bind
  sockets. Preview with `open dist/index.html`. For screenshots, a small Swift
  `WKWebView` + `takeSnapshot` script works; inject
  `transition:none;animation:none` first, since offscreen views don't run CSS
  transitions.
- Run the build after every change. It fails loudly on unknown tokens, missing
  packages, or bad meta JSON.
- Clean up temp files you create.
