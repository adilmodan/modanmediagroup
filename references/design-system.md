# Design system and site architecture

## Pages and flow

| URL | Source | Sections in order |
|---|---|---|
| `/` | `src/pages/index.html` + `src/data/home.mjs` | Dark hero (chip "Based in the San Francisco Bay Area", H1, lead, CTAs, 3-slide rotating showcase) → **What I do** (3 service cards with bullets) → "Need something else?" note → **Recent work** (dark band, 3 real projects) → **How working with me goes** (4-step tabs) → **Hi, I'm Adil** (photo + short story) → FAQs → contact band + "Let's talk" |
| `/services/website-design` | `src/data/services.mjs` | Hero → **Sound familiar?** (3 quote cards) → **Services and prices** (packages from JSON + optional note) → **How it works** (4 tabs) → **Recent work** (only if the service has real work) → FAQs → "I also help with" links → contact |
| `/services/ai-consulting` | same template | Same; hero CTA is "Book a consultation call"; 4 packages in a 2×2 grid |
| `/services/podcasts` | same template | Same; Waterfront Tales appears via `alsoFor: ['podcasts']` |
| `/work` | `src/pages/work.html` | Light hero → 3 project cards → contact. Filters and a podcast-show spotlight are commented out (not shipped) |
| `/about` | `src/pages/about.html` | "Hi, I'm Adil." + photo placeholder → Why I do this → How I work (4 principles) → What I do (3 tiles) → Where I work → contact |
| `/contact` | `src/pages/contact.html` | Form (mailto) + "Email directly" card + What happens next + Book an AI consultation card + location |
| 404 | `src/pages/404.html` | Root-absolute links (`absoluteRoot` meta) |

The case-study template is parked in `src/drafts/work/sample-project.html`
(not built). Move it into `src/pages/work/` to publish.

## Build system

- `node build.mjs` (Node 18+, **no dependencies**) writes `dist/`.
- A page starts with `<!--meta {"title": "...", "description": "...", "nav": "...", "bodyClass": "has-dark-hero"} -->`.
- Tokens:

  | Token | Does |
  |---|---|
  | `{{> partial}}` | include `src/partials/partial.html` |
  | `{{root}}` | relative path to site root |
  | `{{icon:name}}` | inline SVG from `src/data/icons.mjs` |
  | `{{viz:web\|ai\|podcast}}` | CSS illustration from `src/data/viz.mjs` |
  | `{{home:stages\|faqs}}` | homepage sections |
  | `{{work:carousel\|grid\|service:slug}}` | project cards from `src/data/work.mjs` |
  | `{{startingPrice:slug}}` | "From $X" badge: lowest one-time `from` in the prices JSON, or the typed override (blank if nothing is priced) |
  | `{{nav:key}}` | `aria-current` on the active nav item |
  | `{{year}}` | current year |

- The build strips **all HTML comments** (commented-out sections never ship) and
  fails on unresolved tokens, unknown packages, or bad meta JSON.
- When `VERCEL` or `CLEAN_URLS` is set, internal links drop `.html` to match `cleanUrls`.
- `services-and-prices.json` is read by `src/data/services.mjs` and merged into each service by `id`.

## Layout

- Container max 1240px, gutter `clamp(20px, 4vw, 40px)`.
- Section padding `clamp(72px, 9vw, 128px)`; `.section--warm`, `--white`, `--dark`, `--rule` (hairline top).
- Section head pattern everywhere: **eyebrow (lime dot) → H2 → one-line lead**.
- Breakpoints: 1100 (3-col → 1-col service cards), 960 (split layouts stack),
  900 (nav → hamburger), 720/520 (mobile tweaks).

## Components (class names)

| Component | Notes |
|---|---|
| Header `.site-header` | Fixed. Transparent over the hero; becomes a white floating pill (`.is-scrolled`) on scroll. Services mega-menu (one column, 3 items). Mobile menu panel |
| Buttons `.btn--primary` | Lime with a dark arrow square (`.btn__arrow`); optional "AM" avatar. `.btn--outline`, `.btn--ghost-light`, `--lg`, `--sm`, `--block` |
| Service card `.service-card` | Illustration on top, title, text, check list, outline button, optional price badge |
| Problem card `.problem-card` | Dotted art panel with icon tile and a blue quote bubble, title, one line |
| Package `.package` | Kicker, name, who it's for, price block (from JSON: "From $X", "$X–$Y", "$X", or "Contact for pricing"), check list, button. `--featured` = dark card with lime price and a flag. `.packages--4` = 2×2 grid |
| Packages note `.packages-note` | "Need something else?" row with icon, text, and button |
| Steps `.stages` | 4 tabs (pill, name, numbered dot on a line; active = lime dot with dark ring), panel with "You get" chips and an "Example" sticky-note board |
| Work card `.work-card` | 16:10 screenshot, lime client line, title, summary, pills. Becomes a link with a hover arrow only when `url` is set |
| FAQ `.faq` | Native `<details>`, plus/minus icon, animated height where supported |
| Footer `.site-footer` | Dark, 32px top radius, inset; brand, email, Services / Company / Visit columns |

## Motion and interaction

- Hero showcase crossfades (0.9s); the active progress dash fills over 6s and
  advances on `animationend`. Pauses on hover, focus, or when off-screen.
- Sections fade, slide up 18px, and un-blur 6px on scroll (`[data-reveal]`, IntersectionObserver).
- Hover is subtle (border darkens, arrow appears on cards, pale pill behind nav
  links). Selected states are strong (lime dot, dark filter pill, dark featured card).
- `prefers-reduced-motion`: no auto-rotation, no reveal motion. Without JS,
  everything is visible (reveal is gated on `html.js`).

## Contact form behavior (`src/assets/js/main.js`)

- `?service=slug` ticks the matching checkbox.
- `?package=Name` pre-fills the message. "AI consultation call" gets a booking
  sentence; "Something else" ticks "Something else".
- Submit validates name, email, and message, then opens a `mailto:` with subject
  `"<services> inquiry from <company>"` and a structured body.

## Testing approach used so far

- Link and anchor checker over `dist/` (all internal links, ids, no leftover `{{`).
- jsdom behavior tests (menus, tabs, rotator, filters, form prefill and mailto).
- Visual checks via WKWebView screenshots (desktop 1440 and mobile 390).

These scripts were temporary and deleted. Recreate them if needed.
