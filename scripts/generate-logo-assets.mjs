/**
 * Export crisp web and production variants from the APPROVED original logo.
 *
 * Master: design/logo-master.png (1405×505). Keep this artwork as the source
 * of truth. Do not redraw, simplify, trace or replace its mountain, tors,
 * crystalline facets, river, wordmark or lettering.
 *
 * Run automatically as part of `npm run build`.
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "public", "assets");
const SRC = path.join(root, "design", "logo-master.png");

const HEADER_HEIGHT = 442; // Original illustration + wordmark; excludes tagline.
const MARK_HEIGHT = 330; // Original landscape illustration only.
const OUTPUT_WIDTHS = [640, 1280];

const webpOptions = {
  quality: 96,
  alphaQuality: 100,
  effort: 6,
  smartSubsample: true,
};
const screenSharpen = { sigma: 0.45 };

async function writeResponsiveVariants(makeImage, name, meta) {
  await makeImage()
    .sharpen(screenSharpen)
    .webp(webpOptions)
    .toFile(path.join(assets, `${name}.webp`));

  for (const width of OUTPUT_WIDTHS) {
    await makeImage()
      .resize({ width, kernel: "lanczos3", withoutEnlargement: true })
      .sharpen(screenSharpen)
      .webp(webpOptions)
      .toFile(path.join(assets, `${name}-${width}.webp`));
  }

  console.log(`${name}.webp generated from original at ${meta.width}px source width`);
}

async function main() {
  const meta = await sharp(SRC).metadata();
  console.log(`Original logo master: ${meta.width}×${meta.height}, alpha: ${meta.hasAlpha}`);

  if (!meta.width || !meta.height || meta.width < 1000) {
    throw new Error("The original logo master is missing or unexpectedly small");
  }
  if (HEADER_HEIGHT >= meta.height || MARK_HEIGHT >= meta.height) {
    throw new Error("Logo crop settings exceed the original master dimensions");
  }

  // Lossless production masters. No sharpening or artistic changes.
  await sharp(SRC).png({ compressionLevel: 9 }).toFile(path.join(assets, "logo-approved.png"));
  await sharp(SRC)
    .extract({ left: 0, top: 0, width: meta.width, height: HEADER_HEIGHT })
    .png({ compressionLevel: 9 })
    .toFile(path.join(assets, "logo-header.png"));
  await sharp(SRC)
    .extract({ left: 0, top: 0, width: meta.width, height: MARK_HEIGHT })
    .png({ compressionLevel: 9 })
    .toFile(path.join(assets, "logo-mark.png"));

  const full = () => sharp(SRC);
  const header = () =>
    sharp(SRC).extract({ left: 0, top: 0, width: meta.width, height: HEADER_HEIGHT });
  const mark = () =>
    sharp(SRC).extract({ left: 0, top: 0, width: meta.width, height: MARK_HEIGHT });
  const mono = () => sharp(SRC).greyscale().tint({ r: 24, g: 52, b: 60 });
  await mono().png({ compressionLevel: 9 }).toFile(path.join(assets, "logo-mono.png"));

  await writeResponsiveVariants(full, "logo-approved", meta);
  await writeResponsiveVariants(header, "logo-header", meta);
  await writeResponsiveVariants(mark, "logo-mark", meta);
  await writeResponsiveVariants(mono, "logo-mono", meta);

  // Favicon: a square crop around the original crystal summit, rock tors and river.
  // It is cropped from the approved master, never redrawn as a new symbol.
  const faviconSize = Math.min(MARK_HEIGHT, 340, meta.width);
  const faviconLeft = Math.max(0, Math.round((meta.width - faviconSize) / 2));
  await sharp(SRC)
    .extract({ left: faviconLeft, top: 0, width: faviconSize, height: faviconSize })
    .resize({ width: 256, height: 256, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .sharpen(screenSharpen)
    .png({ compressionLevel: 9 })
    .toFile(path.join(assets, "favicon.png"));

  // Social preview: composite the complete original lockup onto the site's warm paper.
  const background = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f7f4ec"/>
          <stop offset="1" stop-color="#e9efeb"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <rect x="0" y="606" width="1200" height="24" fill="#0f8f96"/>
    </svg>`,
  );
  const logoForCard = await sharp(SRC)
    .resize({ width: 940, kernel: "lanczos3", withoutEnlargement: true })
    .png()
    .toBuffer();

  await sharp(background)
    .composite([{ input: logoForCard, gravity: "center" }])
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(path.join(assets, "og-image.jpg"));

  console.log("Original-logo exports complete: approved / header / mark / monochrome / favicon / social preview");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
