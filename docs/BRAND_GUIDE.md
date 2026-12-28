# Cargo Veltrix — Brand Guide

> **Context:** The Cargo Veltrix platform is **already built and working**: public website, tracking engine, Express/SQLite API,
> admin console, documents and quotes. Claude is acting as a **senior professional developer** maintaining and improving
> this existing codebase. Nothing here is built from scratch; every task modifies the working system in place and must
> leave it working. See `CLAUDE.md §0`.

**Approach:** apply the brand through the existing design system (`src/styles/tokens.css`), not by replacing the UI.

## 1. Name usage

| Context | Use |
|---|---|
| Legal line, invoices, terms, footer copyright | **Cargo Veltrix** (`LEGAL_NAME`) |
| First mention on a page, titles, meta | **Cargo Veltrix** (`COMPANY`) |
| Repeated mentions, buttons, UI labels | **Cargo Veltrix** (`COMPANY_SHORT`) |

All three come from `src/config/brand.ts`; never hard-code them. The full name is also the short name. `CV` is an ID prefix only, not a name for copy.

Copyright line: `© {currentYear} Cargo Veltrix. All rights reserved.` (year computed, not hard-coded).

## 2. Positioning

**One line:** Cargo Veltrix moves time-critical and high-value cargo across borders, with one tracking number
and one accountable team from pickup to proof of delivery.

**Tagline:** *Global Logistics Solutions* (`TAGLINE` in `brand.ts`).

**Pillars** (every page should reinforce at least one):
1. **Global reach.** Air, ocean and road connected under one network.
2. **Total visibility.** One 8-character tracking ID and live milestones from start to finish.
3. **Custody you can trust.** Scanned hand-offs, sealed high-value cargo, signed proof of delivery.
4. **People who answer.** Real coordinators, around the clock, across time zones.

## 3. Voice & tone

- **Confident, clear, calm.** We sound like the coordinator who already has it handled.
- Short sentences. Active voice. Concrete nouns ("customs clearance", "signed POD") over buzzwords.
- **Avoid:** "revolutionary", "cutting-edge", "seamless synergy", "60 FPS telemetry", Americanisms that
  assume a U.S. reader ("interstate", "nationwide", "coast to coast").
- **Spelling:** International English (British spelling: *organisation, colour, centre, licence*) to suit a
  worldwide audience. Be consistent.
- **Numbers:** only real, verifiable numbers. Otherwise, describe the capability without a figure.
- **Tracking term:** "tracking ID" everywhere in the public site (not "consignment ID", "waybill number", etc.).
  On documents: "Tracking ID / Waybill No.".

## 4. Colour

The palette comes from the logo: deep navy and flame orange. Tokens live in `src/styles/tokens.css`.

- **Brand Primary** = navy (the "CARGO VEL" lettering).
- **Brand Accent** = orange. 500 (`#C74300`) is the text-safe shade; `--cv-flame` (`#F85000`) is the logo orange for large text and decoration.
- **Ink / Deep** = very dark navy for the dark hero, footer and admin sidebar.
- **Contrast:** body text on backgrounds ≥ 4.5:1; large text/buttons ≥ 3:1. Adjust lightness, not hue.

### 4.1 Token names

```css
:root {
  /* Brand */
  --cv-primary-50 … --cv-primary-900;   /* navy */
  --cv-accent-50  … --cv-accent-900;    /* orange */
  --cv-ink-950, --cv-ink-900, --cv-ink-800, --cv-ink-700;  /* deep surfaces */

  /* Semantic (keep: shipment status colours must stay universally readable) */
  --cv-success-*  (green)   /* Delivered */
  --cv-warning-*  (amber)   /* Delayed / Exception pending */
  --cv-danger-*   (red)     /* Exception / Held */
  --cv-info-*     (blue)    /* In transit */

  /* Neutrals */
  --cv-slate-50 … --cv-slate-900, --cv-white;

  /* Role aliases, which components should use */
  --cv-color-bg, --cv-color-surface, --cv-color-text, --cv-color-muted,
  --cv-color-brand, --cv-color-brand-contrast, --cv-color-accent, --cv-color-border, --cv-color-focus;
}
```

Component classes use the `cv-` prefix (e.g. `.cv-nav-link`, `.cv-timeline-card`).

### 4.2 Palette

| Role | Hex | Notes |
|---|---|---|
| Primary 900 (headings, mark) | `#061438` | navy |
| Accent 500 (buttons, small text on white) | `#C74300` | white text passes 4.5:1 |
| Accent 400 (small text on Ink) | `#FF7A2E` | |
| Flame (large headlines, stripes) | `#F85000` | the logo orange; not for small text on white |
| Ink 950 | `#040E2C` | hero, footer, admin sidebar |

## 5. Typography

Self-hosted (`src/assets/fonts/`, Latin and Latin Extended WOFF2, `font-display: swap`).

| Use | Font | Weights |
|---|---|---|
| Display / headings | Sora | 600, 700, 800 |
| Body / UI | Manrope | 400, 500, 600 |
| Tracking IDs, codes, labels | IBM Plex Mono | 500, 600 |

- Headings: tight tracking (-0.02em), line-height 1.1. Hero and centred section headings lean (italic), like the logo.
- Body: 16px min (17–18px on marketing pages), line-height 1.6.

## 6. Logo usage

- Source: `images/Cargo Veltrix Global Logistics Logo.png` (2170×725 transparent PNG; a vector original is still wanted):
  globe, aircraft, container ship and truck emblem, navy and orange wordmark.
  `scripts/optimize-images.mjs --brand` builds the files in `Public/brand/`: `logo.png` (full colour), `logo-white.png`
  (dark surfaces: navy lettering turns white and the emblem gets a white keyline), `mark.png` (an orange "V" swoosh on navy,
  drawn in the script), the favicons and app icons, `og-image.jpg`, and the small WebP copies (661×192).
- Header uses the full-colour logo; dark surfaces use the white one.
- Clear space = the height of the "C" in "CARGO" around the logo. Minimum width: 180px.
- Never stretch, recolour, add shadows, or place on busy photos without an overlay.

## 7. Tracking ID and other identifiers

**Tracking ID (8 characters exactly):** `SC` + 6 characters from the safe alphabet (`TRACKING_PREFIX` in `brand.ts`).

```
Format:    CV + [6 chars]            e.g. CV7K2M9P, CVQ4X8TA
Alphabet:  23456789ABCDEFGHJKLMNPQRSTUVWXYZ   (no 0/O, 1/I, to avoid misreading)
Capacity:  32^6 = 1,073,741,824 unique IDs
Regex:     ^CV[2-9A-HJ-NP-Z]{6}$
Input:     trim, uppercase, strip spaces and dashes before validating ("sc 7k2-m9p" → CV7K2M9P)
```

- One shared module, `src/shared/trackingId.ts`, used by the server and the client. **The server is the authority:**
  `server/trackingIds.ts` generates with `crypto.randomInt`, checks uniqueness against the DB and retries on collision.
- **Multi-piece child labels:** base ID + piece suffix, e.g. `CV7K2M9P-01`, `CV7K2M9P-02`. The tracking ID
  itself stays 8 characters, and a search for a child label resolves to the parent.
- **Returns:** a return gets its own new SC ID and is linked to the original (no `RTO-` prefix).

**Other references** (`src/shared/references.ts`, prefix `REFERENCE_PREFIX`; not tracking IDs, so not bound by the
8-character rule):

| Reference | Format | Example |
|---|---|---|
| Security seal | `CV-SL-######` | CV-SL-892401 |
| Support / contact ticket | `CV-TKT-######` | CV-TKT-418230 |
| Invoice | `CV-INV-######` | CV-INV-004091 |
| Customer review | `CV-REV-######` | CV-REV-305718 |
| Tracking ID not yet assigned | `CV······` placeholder | shown until the server returns the ID |
| Quote | `QR-2026-#####` | server-issued; format still open (tracker Blocked #35) |

## 8. Imagery

**Style:** real operations with real people in them: aircraft loading, container terminals, warehouses, couriers
handing over parcels, customs and documentation, vehicles on carriers. Natural light, slightly cool grade, no
cheesy stock handshakes. Diverse global settings (Africa, Europe, Asia, the Americas, the Middle East).
No photo may show a company name or logo.

**Pipeline:** source photos live in `images/veltrix/` (credits in `SOURCES.md`).
`scripts/optimize-images.mjs` writes WebP + JPG per width into `Public/images/site/` and the manifest
`src/data/siteImages.ts` (`SITE_IMAGES`), which `<ResponsiveImage>` reads. Slot names, pages and alt text: CONTENT §12.

## 9. UI details that carry the brand

The brand layer is `src/styles/veltrix.css` plus `veltrix-pages.css` (inner page layouts), loaded after the page styles.

- **Leaf corners:** buttons and cards have two sharp and two round corners.
- **Speed lines:** three slanted bars under section headings.
- **Flame stripe:** closes the utility bar, tops the footer and hero tracking dock, and runs across cards on hover.
- **Motion:** "slipstream" reveals (blocks uncovered with a slight forward lean), a drifting hero photo and a transport-mode ticker. All stop under `prefers-reduced-motion`.
- **Icons:** lucide-react, sized 18/20/24.
- **Status chips:** fixed semantic colours (see §4.1), never brand colours.
