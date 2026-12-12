// Generates brand assets from images/brand/logixa-logo.png (LX mark on a black background).
// Run: node scripts/brand-assets.mjs
import sharp from "sharp";

const SRC = "images/brand/logixa-logo.png";
const NAVY = "#012070";

// 1. Knock out the black background → transparent mark.
const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const px = Buffer.from(data);
for (let i = 0; i < px.length; i += 4) {
  const m = Math.max(px[i], px[i + 1], px[i + 2]);
  const a = Math.min(1, Math.max(0, (m - 18) / 40));
  px[i + 3] = Math.round(a * 255);
}
const mark = await sharp(px, { raw: info }).png().trim().toBuffer();
await sharp(mark).toFile("images/brand/logixa-mark.png");

// 2. White-only version for navy backgrounds.
const { data: d2, info: i2 } = await sharp(mark).raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < d2.length; i += 4) { d2[i] = d2[i + 1] = d2[i + 2] = 255; }
await sharp(d2, { raw: i2 }).png().toFile("images/brand/logixa-mark-white.png");

// 3. App icons: mark centred on white with clear space.
async function icon(size, out, pad = 0.14) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(mark).resize(inner, inner, { fit: "contain", background: "#0000" }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: m, gravity: "center" }]).png().toFile(out);
}
await icon(512, "images/brand/icon.png");
await icon(180, "images/brand/apple-icon.png", 0.12);

// 4. Open Graph image 1200×630.
const badge = await sharp({ create: { width: 220, height: 220, channels: 4, background: "#ffffff" } })
  .composite([{ input: await sharp(mark).resize(170, 170, { fit: "contain", background: "#0000" }).toBuffer(), gravity: "center" }])
  .png().toBuffer();
const roundedBadge = await sharp(badge)
  .composite([{ input: Buffer.from('<svg width="220" height="220"><rect width="220" height="220" rx="40" fill="#fff"/></svg>'), blend: "dest-in" }])
  .png().toBuffer();
const text = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <style>
    .w { font-family: 'Segoe UI', Arial, sans-serif; fill: #ffffff; }
    .t { font-family: 'Segoe UI', Arial, sans-serif; fill: #00927F; }
  </style>
  <text x="80" y="318" class="w" font-size="38" font-weight="800" letter-spacing="6">LOGI<tspan class="t">X</tspan>A</text>
  <text x="80" y="410" class="w" font-size="62" font-weight="700">From campus to career,</text>
  <text x="80" y="486" class="w" font-size="62" font-weight="700">on one platform.</text>
  <text x="80" y="556" class="w" font-size="26" opacity="0.78">Jobs, internships and campus placements for students, colleges and employers.</text>
  <rect x="80" y="584" width="300" height="4" rx="2" fill="#00927F"/>
</svg>`;
await sharp({ create: { width: 1200, height: 630, channels: 4, background: NAVY } })
  .composite([{ input: roundedBadge, left: 80, top: 56 }, { input: Buffer.from(text), left: 0, top: 0 }])
  .png().toFile("images/brand/og-image.png");

console.log("brand assets written");
