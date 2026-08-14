import sharp from "sharp";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(__dirname, "..");
const svgPath = path.join(__dirname, "logo-mark.svg");
const svgBuf = readFileSync(svgPath);

const big = await sharp(svgBuf, { density: 1200 }).png().toBuffer();
const trimmed = await sharp(big).trim({ threshold: 5 }).png().toBuffer();
const meta = await sharp(trimmed).metadata();
console.log("trimmed size:", meta.width, meta.height);

const targetH = 240;
const targetW = Math.round((meta.width / meta.height) * targetH);
await sharp(trimmed)
  .resize({ height: targetH, width: targetW })
  .png()
  .toFile(path.join(repo, "public", "logo.png"));
console.log("wrote logo.png", targetW, targetH);

const pad = 64;
const inner = 512 - pad * 2;
let iw, ih;
if (meta.width > meta.height) {
  iw = inner;
  ih = Math.round((meta.height / meta.width) * inner);
} else {
  ih = inner;
  iw = Math.round((meta.width / meta.height) * inner);
}
const markResized = await sharp(trimmed).resize({ width: iw, height: ih }).png().toBuffer();
await sharp({
  create: {
    width: 512,
    height: 512,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([{ input: markResized, gravity: "center" }])
  .png()
  .toFile(path.join(repo, "public", "favicon.png"));
console.log("wrote favicon.png 512x512");
