# Brand guide

## Logo: the "Forward M"

An M whose last stroke turns into an arrow pointing up and to the right.
Rounded-square tile, two colorways. **Settled: don't redesign unless Adil asks.**

```svg
<!-- 64×64 grid. Tile rx=16. Strokes 5px, round caps and joins. -->
<rect width="64" height="64" rx="16" fill="#242F28"/>
<path d="M15 45V20l11 14 11-14v8"   fill="none" stroke="#C6DD66" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M37 45 49 33M41 33h8v8"    fill="none" stroke="#C6DD66" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
```

| Version | Tile | Mark | Use on | File |
|---|---|---|---|---|
| Primary | `#242F28` | `#C6DD66` | light backgrounds | `website/src/assets/brand/modan-mark.svg` |
| Lime | `#C6DD66` | `#242F28` | dark backgrounds | `website/src/assets/brand/modan-mark-lime.svg` |
| Lockup (light bg) | primary mark + "**Modan** Media Group" | | | `modan-logo.svg` |
| Lockup (dark bg) | lime mark + white text | | | `modan-logo-white.svg` |
| Favicon | primary, strokes 5.6 | | browser tab | `website/src/assets/favicon.svg` |
| App icon / social | | | | `apple-touch-icon.png`, `og-image.png` (1200×630) |

- **Wordmark:** "Modan" in semibold (650) plus "Media Group" in regular at about 70%
  opacity, tight tracking (−0.025em), system sans.
- On the site, the header shows the lime tile over dark heroes and the dark tile
  once it becomes the white floating bar (`src/partials/logo-mark.html` + CSS).
- The lockup SVGs use live system-font text. Convert to outlines before print.
- Rejected directions (don't re-propose): viewfinder-corner M; play, aperture,
  lens, and waveform marks; seal; four squares; compass; chat bubble; arrow
  variants (rising, up-leg, trend line, steps, corner arrow, MG + arrow);
  three dots; overlapping circles; arches; three-part ring; serif wordmark; name stamp.

## Color

The palette is taken as-is from the Goodspeed Studio reference.

| Token | Hex | Use |
|---|---|---|
| `--lime` | `#C6DD66` | Primary CTAs, active states, check circles, logo |
| `--ink` | `#242F28` | Dark green-charcoal: footer, dark bands, featured cards, logo tile |
| `--hero` | `#202D32` | Hero gradient base (near-black to dark blue-teal) |
| `--arrow` | `#36493C` | Dark square holding the arrow inside lime buttons |
| `--bg` | `#FBFDFC` | Page background |
| `--warm` | `#F7F5EF` | Alternating warm sections |
| `--cream` | `#F6FAE6` | Pale lime highlights (notes, chips, icon tiles) |
| `--heading` / `--text` | `#24312A` / `#2F3B34` | Text |
| `--muted` | `#5D6A62` | Secondary text |
| `--line` | `#E3E8E4` | Hairline borders |
| `--lime-deep` | `#6F8424` | Lime-family text on light backgrounds (kickers, required marks) |

Contrast is high and restrained: one lime accent against charcoal, off-white,
and white. Alternate sections dark → white → warm → off-white.

## Typography

- System sans only: `system-ui, -apple-system, "Segoe UI", Roboto, …`. No web fonts.
- Headings: weight 500, sentence case, tight tracking (−0.033 to −0.038em),
  line-height ~1.02–1.06. H1 up to ~4.9rem, H2 up to ~3.2rem.
- Eyebrows: small label with a lime dot (`.eyebrow`), sentence case.
- Package kickers: monospace, uppercase, letter-spaced, `--lime-deep`.

## Voice and tone

Write as **Adil, in first person**. Plain, warm, specific, short sentences.
He wants it to sound human and authentic.

**Do**
- "I design and build websites for small businesses, nonprofits, and creators."
- Say the honest thing: "If you don't need something, I'll say so."
- Use concrete details (Spotify, RSS feed, email and calendar) over abstractions.
- Mix sentence lengths. Contractions are good.

**Don't (AI-speak list)**
- "Not X, but Y" or "X, not Y" constructions ("Proof, not promises", "Practical AI, not hype").
- Em dashes as flourishes (use commas or periods; titles use " | ").
- Stacked triplets and colon lists in every sentence.
- Buzzwords: elevate, seamless, unlock, empower, leverage, journey, game-changer, synergy, partner-speak.
- "Here's what usually happens… and what you get instead" blocks.
- Polished slogans that say nothing ("A consultant for businesses that want to look as good as they are" was rejected as weird).
- "Studio", "production company", "agency" framing.
- "We" for Adil. He's one person; "I" everywhere except "we'll talk it through" with the client.
- Claims he can't back up: client counts, ratings, "fastest", guarantees, invented scarcity ("2 spots left").
- Saying the AI consultation is free.

Copy lines still awaiting Adil's sign-off are listed in [todo.md](todo.md).

## Imagery

- Real screenshots only for work (16:10, taken from each project's build).
- Hero and service visuals are CSS illustrations (browser mock, AI workflow
  nodes, podcast recording card), labeled **"Example"**. Keep that label.
- Stand-ins (Adil's photo) are labeled clearly ("Placeholder: photo of Adil").
- No stock photos and no fake client logos.
