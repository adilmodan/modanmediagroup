# Modan Media Group — website

Static, responsive site for Modan Media Group, Adil Modan’s consultancy in the
San Francisco Bay Area. Three services: websites, AI & tech consulting
(including personal AI agent setup), and podcast consulting (setup and
distribution). Other requests (general tech help, company audio newsletters,
internal podcasts) go through a "something else?" note to email.

Copy is written in Adil’s voice, first person, plain and conversational.

- **Zero dependencies.** Plain HTML, CSS, and JavaScript, with a ~150-line Node
  build script that stitches shared pieces (header, footer, sections) into pages.
- **One file for services and prices:** `services-and-prices.json` (see below).
- **No backend.** The contact form opens the visitor's email app with a
  pre-filled message to modanmediagroup@gmail.com.
- **No external assets.** System fonts, CSS illustrations, inline SVG icons.
  Nothing is loaded from a CDN.

## Pages

| URL | Source |
|---|---|
| `/` | `src/pages/index.html` + `src/data/home.mjs` |
| `/services/website-design` | `src/data/services.mjs` |
| `/services/podcasts` | `src/data/services.mjs` |
| `/services/ai-consulting` | `src/data/services.mjs` |
| `/work` | `src/pages/work.html` + `src/data/work.mjs` |
| `/about` | `src/pages/about.html` |
| `/contact` | `src/pages/contact.html` |
| 404 | `src/pages/404.html` |

## Build and preview

```bash
node build.mjs        # writes the finished site to dist/
open dist/index.html  # preview straight from disk, no server needed
```

Requires Node 18+. There is nothing to `npm install`.

## Deploy to Vercel

`vercel.json` already sets the build command (`node build.mjs`), the output
folder (`dist`), clean URLs (`/about` instead of `/about.html`), and a few
security headers.

**Option A — connect the repo (recommended)**

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New… → Project → Import** the repo.
3. If this folder is not the repo root, set **Root Directory** to this folder
   (e.g. `website`).
4. Leave Framework Preset as **Other**. Vercel reads the rest from `vercel.json`.
5. **Deploy.** Every push to the main branch redeploys.

**Option B — drag and drop**

1. Run `node build.mjs`.
2. Drag the `dist/` folder onto vercel.com/new (or run `npx vercel deploy dist --prod`).

Note: links inside `dist/` end in `.html` when built locally, so the folder
also works opened from disk. On Vercel's own build they are written without
`.html`. Both work on Vercel.

**Custom domain:** in the Vercel project, open **Settings → Domains** and add
the domain.

## Services and prices: `services-and-prices.json`

Every package on the three service pages comes from this one file: its name,
who it's for, what's included, and its price. Edit it, run `node build.mjs`
(or push to GitHub so Vercel rebuilds), and every page updates.

| Field | What it does |
|---|---|
| `from` / `to` | The price, as plain numbers. `from` only → **From $1,500**. Both → **$1,500–$3,000**. Same number in both → **$1,500**. Both blank → **Contact for pricing** |
| `priceNote` | Small line under the price (`"per month"`, `"per episode"`). Blank = `one-time` / `per month` once priced, nothing while unpriced |
| `startingPrice` | Per service. Leave blank and it's worked out from the lowest one-time `from` (shown on the homepage card and service hero). Type text to override it |
| `emptyPriceLabel` | What to show while unpriced instead of "Contact for pricing" (the consultation call shows "Paid call") |
| `billing` | `"one-time"` or `"monthly"` |
| `featured` / `flag` | Highlights one package per service, with a label such as "Start here" |
| `buttonLabel` | Button text (default: "Ask about …") |

Typos fail the build with a clear message (e.g. `"abc" is not a valid price`, or a `to` lower than `from`), so a bad price never goes live.

The full list of services:

- **Websites:** Starter site · Full website · Google Business Profile (from $350/month) · Website care (monthly)
- **AI & tech consulting:** AI consultation call (paid) · Personal AI agent setup · Business AI setup · Team AI training · Other tech help (extra)
- **Podcast consulting:** Podcast setup · Publishing & distribution (monthly) · Social clips (monthly) · Podcast consulting (extra)

Package buttons link to the contact page with the service ticked and the
message pre-filled (e.g. "I'd like to book an AI consultation call").

## Logo and brand files

The logo is the "Forward M": an M whose last stroke becomes an arrow pointing
up and to the right. Files are in `src/assets/brand/`.

| File | Use |
|---|---|
| `modan-mark.svg` | Dark tile, lime mark. Use on light backgrounds |
| `modan-mark-lime.svg` | Lime tile, dark mark. Use on dark backgrounds |
| `modan-logo.svg` / `modan-logo-white.svg` | Mark plus "Modan Media Group" for light and dark backgrounds. The name uses the system font; convert the text to outlines in a design tool before sending to a printer |
| `apple-touch-icon.png`, `og-image.png` | iPhone home-screen icon and link-preview image (copied to the site root on build) |
| `../favicon.svg` | Browser tab icon (slightly heavier strokes so it reads at 16px) |

On the site, the header shows the lime tile over dark heroes and switches to
the dark tile once it turns into the white bar on scroll (`src/partials/logo-mark.html`).

## How to edit

| To change… | Edit |
|---|---|
| Colors, type, spacing, radii | top of `src/assets/css/styles.css` (`:root` variables) |
| Service page copy and FAQs | `src/data/services.mjs` |
| Homepage steps and FAQs | `src/data/home.mjs` |
| Homepage hero, service cards, about teaser | `src/pages/index.html` |
| Work / portfolio entries | `src/data/work.mjs` |
| Packages and prices | `services-and-prices.json` |
| Header, footer, CTAs | `src/partials/` |
| Behavior (menu, carousel, tabs, form) | `src/assets/js/main.js` |

**Work:** `src/data/work.mjs` lists real projects only. These are the
three websites built for Nelson Scott (The Houseboat Whisperer, PLR, Waterfront Tales),
with screenshots taken from each project's own build. When a site is live, set its
`url` and the card becomes a link. To add a project, copy an entry, drop a
16:10 screenshot in `src/assets/img/work/`, and point `image` at it. `alsoFor`
shows a project on extra service pages (Waterfront Tales also appears on
Podcasts). A service page's "See the work" section only appears once that
service has a project.

**Hidden for now (commented out, not published):** placeholder work entries
(bottom of `work.mjs`), the Work page filters and podcast-show spotlight,
the placeholder notices, and the case-study template (moved to
`src/drafts/work/sample-project.html`; move it back into `src/pages/work/` to
publish). The build strips all HTML comments, so none of this appears in the
page source.

## Still a placeholder (needs real content)

- **Live URLs** for the three projects (`url` in `src/data/work.mjs`).
- **Photo of Adil** on the About page (the labeled "AM" portrait), and the
  "AM" avatars in buttons and CTAs.
- **Prices:** every package shows "Contact for pricing" until you fill in
  `services-and-prices.json`.
- **Booking:** "Book a consultation call" opens the contact form with the
  request pre-filled. If you use Calendly or Cal.com, the link can replace it.
- **Social links:** none yet. Add them to `src/partials/footer.html`.
- **Domain:** once known, make `og:image` in `src/partials/head.html` an
  absolute URL so link previews work everywhere.

## Copy for Adil to approve

Everything is written in Adil's voice. Worth a read-through, especially:

- **Homepage hero:** "I help you build a website, get set up with AI, and launch a podcast."
- **About page:** "Hi, I'm Adil." and the "Why I do this" paragraphs.
- **Promises stated as policy:** fixed price in writing before work starts;
  accounts set up in the client's name; "I read every email myself";
  a follow-up check-in after AI setups; meeting in person if nearby.
- **Package names and contents** in `services-and-prices.json`.
- **Podcast FAQ:** recording and editing are "not part of my standard packages, but ask me."

No testimonials, statistics, or awards were invented. Client work is limited
to the three real projects.

## Design notes

Following the brief, the look takes its cues from the Goodspeed Studio
reference: its palette as-is (lime `#C6DD66`, dark green-charcoal `#242F28`,
page `#FBFDFC`), generous rounded corners, dot-led eyebrow labels, large
tight-tracked sentence-case headings, and restrained motion. Motion includes
the crossfading three-slide hero showcase with progress dashes, the nav turning into a
floating white pill on scroll, and a fade, slide, and un-blur reveal as
sections enter. Hover states are subtle (arrows appearing on cards, pale
backgrounds); selected states are strong (lime stage dots, dark filter pills,
the dark featured package). The copy, layout, and structure are Modan's own.

Accessibility: the skip link, keyboard-operable tabs and menus, native
`<details>` accordions, and visible focus rings all work. Reduced motion
stops auto-rotation and reveal motion, and without JavaScript all content
still shows.
