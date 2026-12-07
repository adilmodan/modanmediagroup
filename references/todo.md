# To-do

Last updated: 2026-12-06. The site is live on Vercel (`*.vercel.app`) from
github.com/adilmodan/modanmediagroup, Root Directory = `website`.

## Waiting on Adil

- [ ] **Prices.** Fill in `from` (and optionally `to`, for a range) for each
      package in `website/services-and-prices.json`. Everything shows
      "Contact for pricing" (or "Paid call" for the consultation) until then. Starting prices on the homepage
      fill in automatically.
- [ ] **AI consultation call price.** It's paid. Once set, also review the FAQ
      "Is the consultation call free?" in `src/data/services.mjs`.
- [ ] **Live URLs** for The Houseboat Whisperer, PLR, and Waterfront Tales.
      Set `url` in `src/data/work.mjs` and the cards become links.
- [ ] **Photo of Adil** for the About hero and the homepage "Hi, I'm Adil" section.
      Replace the "AM" placeholders (`.portrait`, `.avatar`) with an `<img>`.
- [ ] **Read-through of first-person copy**, especially:
  - [ ] Homepage H1: "I help you build a website, get set up with AI, and launch a podcast."
  - [ ] Homepage and About "Why I do this" story paragraphs.
  - [ ] Promises: fixed price in writing before work starts; accounts set up in
        the client's name; "I read every email myself"; follow-up check-in after
        AI setup; in-person meetings if nearby.
  - [ ] Package names and what each includes (`services-and-prices.json`).
  - [ ] Podcast FAQ: recording and editing "not part of my standard packages, but ask me".
- [ ] **Custom domain?** If bought: add it in Vercel → Settings → Domains, then
      make `og:image` in `src/partials/head.html` an absolute URL and add a
      `<link rel="canonical">` and a sitemap.
- [ ] **Booking link?** If Adil uses Calendly or Cal.com, point "Book a
      consultation call" (AI hero, featured package, contact card) at it.
- [ ] **Google Business Profile proof?** If Adil has optimized a profile for a
      client (e.g. The Houseboat Whisperer), it could be shown as work, with permission.
- [ ] **Social links?** None yet. The footer has room (`src/partials/footer.html`).

## Ready to do (no input needed)

- [ ] Add `sitemap.xml` once the final domain is known.
- [ ] Optional: a real form backend (e.g. Formspree) instead of `mailto:`.
      The form already has the fields; it needs an endpoint and a honeypot.
- [ ] Optional: per-project case-study pages using the parked template
      `src/drafts/work/sample-project.html`, with real details from the Nelson repos.
- [ ] Optional: convert the lockup SVG text to outlined paths for print use.

## Ideas parked (ask before doing)

- Show **Whispering Wall** (`/Users/adilmodan/Personal/Personal/projects/nelson/whispering-wall`)
  as AI and tech proof. It's kiosk software with an AI-assistant (MCP) editing angle.
- Re-enable the Work page service filters once there's work in more than one service
  (commented out in `src/pages/work.html`).
- Testimonials from Nelson Scott, only if he provides real quotes and permission.

## Don't do

- Don't add placeholder clients, fake testimonials, stats, ratings, or scarcity lines.
- Don't bring back corporate video, the comparison tables, "what usually
  happens" blocks, or "In short" definitions.
- Don't mention San Rafael.
- Don't redesign the logo unless asked.
- Don't call the AI consultation free.
