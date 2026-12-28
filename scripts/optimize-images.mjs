// Prepares brand assets and responsive photos from the untouched originals in images/.
// The originals are not kept in git (repo size); copy them back into images/ before running.
// Licence records stay in images/*/SOURCES.md.
// Run with: node scripts/optimize-images.mjs            (everything)
//           node scripts/optimize-images.mjs --brand    (logos, mark, icons and OG image only)
//           node scripts/optimize-images.mjs --icons    (favicon and app icons only)
// Outputs: Public/brand/* (logo, logo-white, mark, icons, OG image) and Public/images/site/* (WebP + JPG per width),
// plus src/data/siteImages.ts (the manifest <ResponsiveImage> reads).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'images');
const BRAND_OUT = path.join(ROOT, 'Public', 'brand');
const PHOTO_OUT = path.join(ROOT, 'Public', 'images', 'site');
const MANIFEST_OUT = path.join(ROOT, 'src', 'data', 'siteImages.ts');

const STEP_WIDTHS = [640, 1024, 1600, 2400];
// Every card/tile photo is cropped to this exact square so rows line up at the same height.
// 340 px is the base size (the smallest card source when the cards were set up); larger squares follow.
const CARD_SIZE = 340;
// Larger square variants for retina screens, emitted only when the source is big enough.
const CARD_STEP_SIZES = [640, 1024, 1400];

fs.mkdirSync(BRAND_OUT, { recursive: true });
fs.mkdirSync(PHOTO_OUT, { recursive: true });

// ---------------------------------------------------------------------------------------------
// Logo: the supplied file, transparent: a globe, aircraft, container ship and truck emblem beside
// the "CARGO VELTRIX" wordmark. Its alpha channel is noisy (faint haze, and solid areas that stop
// short of fully opaque), so both are levelled here to keep edges clean on any surface.
// ---------------------------------------------------------------------------------------------
const LOGO_SRC = 'Cargo Veltrix Global Logistics Logo.png';
const ALPHA_FLOOR = 40;   // at or below this is haze: fully transparent
const ALPHA_FULL = 200;   // at or above this is solid artwork: fully opaque

async function loadTransparentLogo(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a <= ALPHA_FLOOR) data[i] = data[i + 1] = data[i + 2] = data[i + 3] = 0;
    else data[i + 3] = a >= ALPHA_FULL ? 255 : Math.round((a - ALPHA_FLOOR) * 255 / (ALPHA_FULL - ALPHA_FLOOR));
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

// Crops to the artwork's bounding box (every pixel with alpha > 0).
async function trimTransparent(pngBuffer) {
  const { data, info } = await sharp(pngBuffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let minX = info.width, minY = info.height, maxX = -1, maxY = -1;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    if (data[(y * info.width + x) * 4 + 3] === 0) continue;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return sharp(pngBuffer).extract({ left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 }).png().toBuffer();
}

// The wordmark sits to the right of the emblem. Measured on the 2170 px original.
const WORDMARK_LEFT = 895;

// Reversed logo for dark surfaces. The navy lettering turns white; the emblem keeps its colours and
// gets a white keyline so its navy globe and hull don't disappear into a navy background.
async function toWhiteVersion(source) {
  const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  for (let y = 0; y < height; y++) for (let x = WORDMARK_LEFT; x < width; x++) {
    const i = (y * width + x) * 4;
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    if (r - b < 60) data[i] = data[i + 1] = data[i + 2] = 255;
  }
  const art = await sharp(data, { raw: { width, height, channels: 4 } }).png().toBuffer();

  // Keyline: the emblem's alpha, blurred and thresholded to grow it by a few pixels, filled white.
  const grown = await sharp(source).ensureAlpha().extractChannel('alpha').blur(4).linear(12, -300).raw().toBuffer();
  const halo = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < WORDMARK_LEFT; x++) {
    const p = y * width + x;
    halo.fill(255, p * 4, p * 4 + 3);
    halo[p * 4 + 3] = grown[p];
  }
  return sharp(halo, { raw: { width, height, channels: 4 } }).composite([{ input: art }]).png().toBuffer();
}

// Icon mark: an original "V" in flight, drawn from the wordmark's two colours. The full emblem is far
// too detailed to read at tab-icon size.
const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#061438"/>
  <path d="M76 132h102l68 184 58-92 62 14-102 170h-92z" fill="#ffffff"/>
  <path d="M250 300 368 148l-34-18 130-54-10 140-30-26c-44 74-100 118-174 144z" fill="#F85000"/>
  <path d="M60 420c118 40 270 34 392-52-84 110-260 134-392 52z" fill="#F85000"/>
</svg>`;

async function buildSquareMark() {
  return sharp(Buffer.from(MARK_SVG)).png().toBuffer();
}

// Browser, home-screen and PWA icons, all rendered straight from the square mark at their exact
// size (never resized from another icon). `inset` is the share of the canvas the mark may fill.
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };
const ICONS = [
  // Tab icons sit on a white rounded tile so the red mark stays visible on dark browser tabs.
  { file: 'favicon-16.png', size: 16, inset: 1, bg: CLEAR },  // browser tab (standard DPI)
  { file: 'favicon-32.png', size: 32, inset: 1, bg: CLEAR }, // browser tab (retina), taskbar
  { file: 'icon-192.png', size: 192, inset: 1, bg: CLEAR },           // Android home screen, manifest
  { file: 'favicon.png', size: 512, inset: 0.92, bg: CLEAR },         // manifest, install splash
  { file: 'icon-maskable-512.png', size: 512, inset: 0.8, bg: '#061438' }, // Android adaptive: fits the 80% safe circle
  { file: 'apple-touch-icon.png', size: 180, inset: 1, bg: '#061438' },     // iOS fills transparency, so navy
];

async function buildIcons(squareMark) {
  for (const { file, size, inset, bg } of ICONS) {
    const inner = Math.round(size * inset);
    const edge = size - inner;
    let icon = sharp(squareMark)
      .resize(inner, inner, { fit: 'contain', background: CLEAR, kernel: 'lanczos3' })
      .extend({ top: Math.floor(edge / 2), bottom: Math.ceil(edge / 2), left: Math.floor(edge / 2), right: Math.ceil(edge / 2), background: CLEAR });
    if (bg !== CLEAR) {
      icon = sharp(await icon.png().toBuffer()).flatten({ background: bg });
    }
    // Full-colour PNG for the tiny sizes: palette quantising visibly bands 16/32 px edges.
    const png = size <= 32 ? { compressionLevel: 9 } : { palette: true, quality: 95, effort: 10, compressionLevel: 9 };
    await icon.png(png).toFile(path.join(BRAND_OUT, file));
  }
}

const LOGO_PNG = { palette: true, quality: 90, effort: 10, compressionLevel: 9 };
const OG_BACKGROUND = '#040E2C'; // --cv-ink-950, the dark hero/footer surface
const OG_LOGO_WIDTH = 1060;
const LOGO_WEB_HEIGHT = 192; // 2x the footer logo, the largest on the public site
const LOGO_FULL_WIDTH = 1200; // plenty for PDFs and the admin console

async function loadSourceLogo() {
  return loadTransparentLogo(path.join(SRC, LOGO_SRC));
}

async function buildBrand() {
  const transparent = await loadSourceLogo();
  const trimmed = await trimTransparent(transparent);
  await sharp(trimmed).resize({ width: LOGO_FULL_WIDTH }).png(LOGO_PNG).toFile(path.join(BRAND_OUT, 'logo.png'));

  const white = await toWhiteVersion(trimmed);
  await sharp(white).resize({ width: LOGO_FULL_WIDTH }).png(LOGO_PNG).toFile(path.join(BRAND_OUT, 'logo-white.png'));

  // Small WebP copies for the site header and footer (brand.ts LOGO_WEB*).
  await sharp(trimmed).resize({ height: LOGO_WEB_HEIGHT, kernel: 'lanczos3' }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(BRAND_OUT, 'logo-web.webp'));
  await sharp(white).resize({ height: LOGO_WEB_HEIGHT, kernel: 'lanczos3' }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(BRAND_OUT, 'logo-white-web.webp'));

  const squareMark = await buildSquareMark();
  await sharp(squareMark).png(LOGO_PNG).toFile(path.join(BRAND_OUT, 'mark.png'));
  await buildIcons(squareMark);

  // OG image 1200x630: reversed logo centred on the brand Ink. Never upscaled.
  const { width: logoW } = await sharp(white).metadata();
  const ogLogo = await sharp(white).resize({ width: Math.min(OG_LOGO_WIDTH, logoW), kernel: 'lanczos3' }).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: OG_BACKGROUND } })
    .composite([{ input: ogLogo, gravity: 'centre' }])
    .flatten({ background: OG_BACKGROUND })
    .jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(BRAND_OUT, 'og-image.jpg'));
}

// ---------------------------------------------------------------------------------------------
// Photos
// ---------------------------------------------------------------------------------------------
// kind 'card' = fixed CARD_SIZE square (plus 640 when the source allows it).
// kind 'hero' = keeps the given aspect ratio, widths from STEP_WIDTHS up to the source width (or `maxWidth`);
// `widths` limits a hero to the step widths its page actually uses.
// veltrix/* are Pexels photos (see images/veltrix/SOURCES.md); each slot has its own photo.
// Outputs stay capped at STEP_WIDTHS / CARD_STEP_SIZES.
const PHOTOS = [
  { name: 'hero-home', src: 'veltrix/hero-home.jpg', kind: 'hero', aspect: 16 / 9, quality: { webp: 58, jpeg: 62 } },
  { name: 'hero-home-mobile', src: 'veltrix/hero-home-mobile.jpg', kind: 'hero', aspect: 9 / 16, maxWidth: 1290, quality: { webp: 58, jpeg: 62 } },
  { name: 'track-hero', src: 'veltrix/track-hero.jpg', kind: 'hero', aspect: 2 / 1, quality: { webp: 58, jpeg: 62 } },
  { name: 'locations-hero', src: 'veltrix/locations-hero.jpg', kind: 'hero', aspect: 2 / 1, quality: { webp: 58, jpeg: 62 } },
  { name: 'callback-banner', src: 'veltrix/callback-banner.jpg', kind: 'hero', aspect: 3 / 1, quality: { webp: 66, jpeg: 70 } },
  { name: 'services-hero', src: 'veltrix/services-hero.jpg', kind: 'hero', aspect: 12 / 5, quality: { webp: 58, jpeg: 62 } },
  { name: 'about-hero', src: 'veltrix/about-hero.jpg', kind: 'hero', aspect: 12 / 5, quality: { webp: 58, jpeg: 62 } },
  { name: 'about-compliance', src: 'veltrix/about-compliance.jpg', kind: 'hero', aspect: 3 / 1 },
  // CSS background heroes (ShipPage.css and friends) reference the 1024 and 1600 widths.
  { name: 'ship-hero', src: 'veltrix/ship-hero.jpg', kind: 'hero', aspect: 16 / 9, maxWidth: 1600, widths: [1024, 1600], quality: { webp: 66, jpeg: 70 } },
  { name: 'quote-result-hero', src: 'veltrix/quote-result-hero.jpg', kind: 'hero', aspect: 16 / 9, maxWidth: 1600, widths: [1024, 1600], quality: { webp: 58, jpeg: 62 } },
  { name: 'quote-hero', src: 'veltrix/quote-hero.jpg', kind: 'hero', aspect: 16 / 9, maxWidth: 1600, widths: [1024, 1600], quality: { webp: 66, jpeg: 70 } },
  { name: 'contact-hero', src: 'veltrix/contact-hero.jpg', kind: 'hero', aspect: 16 / 9, maxWidth: 1600, widths: [1024, 1600], quality: { webp: 66, jpeg: 70 } },
  { name: 'help-hero', src: 'veltrix/help-hero.jpg', kind: 'hero', aspect: 16 / 9, maxWidth: 1600, widths: [1024, 1600], quality: { webp: 66, jpeg: 70 } },
  { name: 'legal-hero', src: 'veltrix/legal-hero.jpg', kind: 'hero', aspect: 16 / 9, maxWidth: 1600, widths: [1024, 1600], quality: { webp: 66, jpeg: 70 } },
  { name: 'service-priority-express', src: 'veltrix/service-priority-express.jpg', kind: 'card' },
  { name: 'service-freight-linehaul', src: 'veltrix/service-freight-linehaul.jpg', kind: 'card', quality: { webp: 58, jpeg: 62 } },
  { name: 'service-vehicle-transport', src: 'veltrix/service-vehicle-transport.jpg', kind: 'card', crop: { left: 1240, top: 440, width: 900, height: 900 } },
  { name: 'service-secure-vault', src: 'veltrix/service-secure-vault.jpg', kind: 'card', crop: { left: 0, top: 250, width: 2400, height: 2400 } },
  { name: 'industry-healthcare', src: 'veltrix/industry-healthcare.jpg', kind: 'card' },
  { name: 'industry-technology', src: 'veltrix/industry-technology.jpg', kind: 'card' },
  { name: 'industry-automotive', src: 'veltrix/industry-automotive.jpg', kind: 'card', crop: { left: 750, top: 0, width: 1350, height: 1350 } },
  { name: 'industry-ecommerce', src: 'veltrix/industry-ecommerce.jpg', kind: 'card', crop: { left: 500, top: 0, width: 1600, height: 1600 } },
  { name: 'track-result-vehicle', src: 'veltrix/track-result-vehicle.jpg', kind: 'card' },
  { name: 'about-operations', src: 'veltrix/about-operations.jpg', kind: 'card' },
  { name: 'about-story', src: 'veltrix/about-story.jpg', kind: 'card' },
  { name: 'about-team', src: 'veltrix/about-team.jpg', kind: 'card' },
];

// `position` picks which part of the source a cover crop keeps (sharp: 'centre', 'top', 'bottom', ...).
// `quality` overrides the encoder quality for photos that would otherwise exceed the size budget.
async function writeVariants(pipelineFactory, name, width, height, position = 'centre', quality = { webp: 78, jpeg: 80 }) {
  const base = path.join(PHOTO_OUT, `${name}-${width}`);
  await pipelineFactory().resize(width, height, { fit: 'cover', position }).webp({ quality: quality.webp }).toFile(`${base}.webp`);
  await pipelineFactory().resize(width, height, { fit: 'cover', position }).flatten({ background: '#ffffff' })
    .jpeg({ quality: quality.jpeg, mozjpeg: true, progressive: true }).toFile(`${base}.jpg`);
}

async function buildPhotos(list = PHOTOS) {
  const manifest = {};
  for (const p of list) {
    const srcPath = path.join(SRC, p.src);
    const factory = () => (p.crop ? sharp(srcPath).extract(p.crop) : sharp(srcPath));
    const meta = await factory().metadata();
    const srcW = p.crop ? p.crop.width : meta.width;
    const srcH = p.crop ? p.crop.height : meta.height;
    const variants = [];

    if (p.kind === 'card') {
      const maxSquare = Math.min(srcW, srcH);
      // Never upscale: a source smaller than CARD_SIZE is output at its own size. Every card is
      // still a 1:1 square, so CSS renders them all at the same height.
      const base = Math.min(CARD_SIZE, maxSquare);
      const sizes = [base, ...CARD_STEP_SIZES.filter(s => s <= maxSquare)];
      for (const s of sizes) {
        await writeVariants(factory, p.name, s, s, p.position, p.quality);
        variants.push(s);
      }
      manifest[p.name] = { width: base, height: base, widths: variants };
    } else {
      // Largest crop of the requested aspect that fits the source, served at no more than the
      // largest step width (UHD originals are source files only), then the step widths below it.
      const cropW = Math.min(srcW, Math.floor(srcH * p.aspect));
      const maxW = Math.min(cropW, p.maxWidth ?? STEP_WIDTHS[STEP_WIDTHS.length - 1]);
      const widths = (p.widths ?? STEP_WIDTHS).filter(w => w <= maxW);
      if (!widths.includes(maxW) && (widths.length === 0 || maxW - widths[widths.length - 1] > 200)) widths.push(maxW);
      for (const w of widths) {
        await writeVariants(factory, p.name, w, Math.round(w / p.aspect), p.position, p.quality);
        variants.push(w);
      }
      manifest[p.name] = { width: maxW, height: Math.round(maxW / p.aspect), widths: variants };
    }
  }
  return manifest;
}

function writeManifest(manifest) {
  const body = Object.entries(manifest)
    .map(([k, v]) => `  '${k}': { width: ${v.width}, height: ${v.height}, widths: [${v.widths.join(', ')}] },`)
    .join('\n');
  const ts = `// Generated by scripts/optimize-images.mjs. Do not edit by hand; re-run the script instead.
// Each entry lists the widths available as /images/site/<name>-<width>.webp and .jpg.
export interface SiteImageInfo {
  width: number;
  height: number;
  widths: number[];
}

export const SITE_IMAGES = {
${body}
} satisfies Record<string, SiteImageInfo>;

export type SiteImageName = keyof typeof SITE_IMAGES;
`;
  fs.writeFileSync(MANIFEST_OUT, ts);
}

// The sizes already listed in siteImages.ts, so rebuilding a few photos keeps the other entries.
function readManifest() {
  const manifest = {};
  const entry = /'([^']+)': \{ width: (\d+), height: (\d+), widths: \[([^\]]*)\] \}/g;
  for (const [, name, width, height, widths] of fs.readFileSync(MANIFEST_OUT, 'utf8').matchAll(entry)) {
    manifest[name] = { width: Number(width), height: Number(height), widths: widths.split(',').map(Number) };
  }
  return manifest;
}

// --icons rebuilds only the icon set, leaving the logos, OG image and photos untouched.
if (process.argv.includes('--photos')) {
  // --photos name [name...] rebuilds only those slots; their originals must be in images/.
  const names = process.argv.slice(process.argv.indexOf('--photos') + 1);
  writeManifest({ ...readManifest(), ...await buildPhotos(PHOTOS.filter(p => names.includes(p.name))) });
  console.log('Photos done.');
} else if (process.argv.includes('--icons')) {
  await buildIcons(await buildSquareMark());
  console.log('Icons done.');
} else if (process.argv.includes('--brand')) {
  // --brand rebuilds logos, mark, icons and the OG image, leaving the photos untouched.
  await buildBrand();
  console.log('Brand done.');
} else {
  await buildBrand();
  const manifest = await buildPhotos();
  writeManifest(manifest);
  console.log('Done.');
}
