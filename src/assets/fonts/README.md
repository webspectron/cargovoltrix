# Brand fonts (self-hosted)

WOFF2 files for the Latin and Latin Extended subsets of the brand fonts (BRAND_GUIDE §5), copied
from the `@fontsource` v5 packages, with `fonts.css` declaring them (`font-display: swap`).

| Family | Weights | License |
|---|---|---|
| Sora | 500, 600, 700, 800 | SIL Open Font License 1.1 (`OFL-Sora.txt`) |
| Manrope | 400, 500, 600, 700, 800 | SIL Open Font License 1.1 (`OFL-Manrope.txt`) |
| IBM Plex Mono | 500, 600 | SIL Open Font License 1.1 (`OFL-IBMPlexMono.txt`) |

Text in other scripts (Cyrillic, Greek, Vietnamese, ...) falls back to the system fonts in the
`--cv-font-*` stacks in `src/styles/tokens.css`. To add a weight or subset, copy the file from the
matching `@fontsource/<family>/files/` folder and add its `@font-face` block from that package's CSS.
