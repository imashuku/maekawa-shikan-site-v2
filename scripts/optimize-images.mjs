import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const publicRoot = new URL("public/", root);
const outputRoot = new URL("optimized/", publicRoot);
const inputs = [
  { file: "kamon.png", widths: [448, 672, 896, 1024], quality: 78 },
  { file: "profile.png", widths: [384, 640, 900], quality: 82 },
  { file: "story-kimigahata.png", widths: [384, 640, 1024], quality: 82 },
  { file: "story-kagami.png", widths: [384, 640, 1024], quality: 82 },
  { file: "story-zansho.png", widths: [384, 640, 1024], quality: 82 },
  { file: "tarobo-three-nights.jpg", widths: [480, 768, 1100, 1370], quality: 82 },
  { file: "notogawa-flyer-front.png", widths: [480, 768, 1055], quality: 90 },
  { file: "video-invitation.webp", widths: [384, 640, 960, 1280], quality: 82 },
];
// Keep the WebP fallback; use a smaller AVIF for the critical decorative image.
const avifSettings = { "kamon.png": { quality: 40, effort: 6 } };

await mkdir(outputRoot, { recursive: true });
const assets = {};
for (const input of inputs) {
  const source = await readFile(new URL(input.file, publicRoot));
  const metadata = await sharp(source).metadata();
  const fingerprint = createHash("sha256").update(source).update(JSON.stringify({ ...input, sharp: sharp.versions.sharp })).digest("hex").slice(0, 12);
  const variants = [];
  for (const width of input.widths) {
    const output = await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: input.quality, effort: 6 }).toBuffer();
    const file = `${input.file.replace(/\.[^.]+$/, "")}-${width}-${fingerprint}.webp`;
    await writeFile(new URL(file, outputRoot), output);
    variants.push({ src: `/optimized/${file}`, width, bytes: output.length });
  }
  const avif = avifSettings[input.file];
  const avifVariants = [];
  if (avif) {
    const avifFingerprint = createHash("sha256").update(source).update(JSON.stringify({ widths: input.widths, avif, sharp: sharp.versions.sharp })).digest("hex").slice(0, 12);
    for (const width of input.widths) {
      const output = await sharp(source).rotate().resize({ width, withoutEnlargement: true }).avif(avif).toBuffer();
      const file = `${input.file.replace(/\.[^.]+$/, "")}-${width}-${avifFingerprint}.avif`;
      await writeFile(new URL(file, outputRoot), output);
      avifVariants.push({ src: `/optimized/${file}`, width, bytes: output.length });
    }
  }
  assets[`/${input.file}`] = { width: metadata.width, height: metadata.height, originalBytes: source.length, quality: input.quality, variants, ...(avif ? { avifVariants } : {}) };
  console.log(input.file, source.length, "->", variants.at(-1).bytes, "bytes (largest variant)");
}
const marker = "// GENERATED from scripts/optimize-images.mjs + public source images — DO NOT EDIT\n";
await writeFile(new URL("src/lib/optimized-images.ts", root), marker + "export const optimizedImages = " + JSON.stringify(assets, null, 2) + " as const;\n");
await writeFile(new URL("optimized/manifest.json", publicRoot), JSON.stringify({ generatedFrom: "scripts/optimize-images.mjs + public originals", assets }, null, 2) + "\n");

// Retain original image URLs for existing links, social metadata, and full-resolution downloads.
for (const input of inputs) await stat(fileURLToPath(new URL(input.file, publicRoot)));
