import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const photos = [
  ["family-conversation.jpg", "https://images.pexels.com/photos/8550830/pexels-photo-8550830.jpeg?auto=compress&dpr=1&h=1200&w=1600"],
  ["family-autumn-forest.jpg", "https://images.pexels.com/photos/5533872/pexels-photo-5533872.jpeg?auto=compress&dpr=1&h=1200&w=1600"],
  ["forest-hike.jpg", "https://images.pexels.com/photos/33720066/pexels-photo-33720066/free-photo-of-group-hiking-through-lush-forest-trail.jpeg?auto=compress&dpr=1&h=1200&w=1600"],
  ["team-forest-activity.jpg", "https://images.pexels.com/photos/10855491/pexels-photo-10855491.jpeg?auto=compress&dpr=1&h=1200&w=1600"],
];
const directory = path.resolve("public/assets/img/stock");
await mkdir(directory, { recursive: true });

async function valid(file) {
  try {
    const info = await stat(file);
    const meta = await sharp(file).metadata();
    return info.size >= 30_000 && meta.format === "jpeg" && (meta.width ?? 0) >= 600 && (meta.height ?? 0) >= 400;
  } catch { return false; }
}
for (const [fileName, url] of photos) {
  const outputPath = path.join(directory, fileName);
  if (await valid(outputPath)) {
    console.log(`[stock] already verified: ${fileName}`);
    continue;
  }
  let lastError;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "KhrustalnyGorizontSiteAssetBuilder/1.0", "Accept": "image/jpeg,image/*;q=0.9,*/*;q=0.5" },
        signal: AbortSignal.timeout(35_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (!(response.headers.get("content-type") ?? "").toLowerCase().includes("image/")) throw new Error("Unexpected content type");
      const input = Buffer.from(await response.arrayBuffer());
      if (input.length < 30_000 || input[0] !== 0xff || input[1] !== 0xd8) throw new Error("Invalid JPEG signature or file size");
      const original = await sharp(input).metadata();
      if (original.format !== "jpeg" || (original.width ?? 0) < 600 || (original.height ?? 0) < 400) throw new Error("Unexpected source dimensions");
      const optimized = await sharp(input).rotate().resize({ width: 1440, withoutEnlargement: true, fit: "inside" })
        .jpeg({ quality: 82, mozjpeg: true, progressive: true }).toBuffer();
      const metadata = await sharp(optimized).metadata();
      if (optimized.length < 20_000 || metadata.format !== "jpeg" || (metadata.width ?? 0) < 600 || (metadata.height ?? 0) < 400) throw new Error("Optimized image failed validation");
      await writeFile(outputPath, optimized);
      await sharp(outputPath).metadata();
      console.log(`[stock] downloaded ${fileName}: ${metadata.width}x${metadata.height}, ${optimized.length} bytes`);
      lastError = null;
      break;
    } catch (error) {
      lastError = error;
      console.error(`[stock] attempt ${attempt} failed for ${fileName}: ${error.message}`);
      if (attempt === 1) await new Promise(resolve => setTimeout(resolve, 1_500));
    }
  }
  if (lastError) throw new Error(`Unable to prepare ${fileName}: ${lastError.message}`);
}
for (const [fileName] of photos) if (!(await valid(path.join(directory, fileName)))) throw new Error(`Missing or broken stock photo: ${fileName}`);
console.log(`[stock] all ${photos.length} local photographs are ready`);
