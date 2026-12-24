// Optimises source images from /assets-src into /public/img (WebP + small fallbacks).
// Run with: npm run images   (only needed when source images change)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '../..');
const src = (...p) => path.join(root, 'assets-src', ...p);
const out = (...p) => path.join(root, 'public', 'img', ...p);
for (const d of ['brand', 'work', 'cases']) fs.mkdirSync(out(d), { recursive: true });

// Brand: the original Sarira Infotech logo (blue wordmark, orange accents, grey INFOTECH)
const trimmed = await sharp(src('brand', 'logo-original.png')).trim().png().toBuffer();
const tmeta = await sharp(trimmed).metadata();
await sharp(trimmed).resize({ width: 600 }).png({ compressionLevel: 9 }).toFile(out('brand', 'logo.png'));
await sharp(trimmed).resize({ width: 600 }).webp({ quality: 92, alphaQuality: 100 }).toFile(out('brand', 'logo.webp'));
// Light version for dark backgrounds: blue becomes white, grey becomes light grey, orange stays
{
  const { data, info: li } = await sharp(trimmed).resize({ width: 600 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let p = 0; p < data.length; p += 4) {
    const [r, g, b] = [data[p], data[p + 1], data[p + 2]];
    const orange = r > 140 && r > b + 70;
    const blue = !orange && b > r + 18;
    if (blue) { data[p] = 255; data[p + 1] = 255; data[p + 2] = 255; }
    else if (!orange) { data[p] = 200; data[p + 1] = 207; data[p + 2] = 218; }
  }
  const light = sharp(data, { raw: { width: li.width, height: li.height, channels: 4 } });
  await light.clone().png({ compressionLevel: 9 }).toFile(out('brand', 'logo-light.png'));
  await light.clone().webp({ quality: 92, alphaQuality: 100 }).toFile(out('brand', 'logo-light.webp'));
}
// Favicon: the logo's S, in white, on a logo-blue tile
{
  const { data, info: ti } = await sharp(trimmed).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const band = Math.round(ti.height * 0.6); // SARIRA sits above INFOTECH
  const colHas = (x) => { for (let y = 0; y < band; y++) if (data[(y * ti.width + x) * 4 + 3] > 40) return true; return false; };
  let x0 = 0; while (!colHas(x0)) x0++;
  let x1 = x0; while (colHas(x1)) x1++;
  const S = await sharp(trimmed).extract({ left: x0, top: 0, width: x1 - x0, height: band }).trim().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let p = 0; p < S.data.length; p += 4) { S.data[p] = 255; S.data[p + 1] = 255; S.data[p + 2] = 255; }
  const sPng = await sharp(S.data, { raw: { width: S.info.width, height: S.info.height, channels: 4 } }).png().toBuffer();
  for (const sz of [32, 180, 512]) {
    const r = Math.round(sz * 0.22);
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b56a4"/><stop offset="1" stop-color="#1d3b67"/></linearGradient></defs><rect width="${sz}" height="${sz}" rx="${r}" fill="url(#g)"/><rect x="${sz * 0.3}" y="${sz * 0.8}" width="${sz * 0.4}" height="${Math.max(2, sz * 0.055)}" rx="${sz * 0.03}" fill="#ed6a21"/></svg>`);
    const glyph = await sharp(sPng).resize({ width: Math.round(sz * 0.62), height: Math.round(sz * 0.5), fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
    await sharp(tile).composite([{ input: glyph, top: Math.round(sz * 0.2), left: Math.round(sz * 0.19) }]).png().toFile(out('brand', `icon-${sz}.png`));
  }
}
console.log('logo', tmeta.width, 'x', tmeta.height);
if (process.argv[2] === 'brand') process.exit(0);

// Portfolio logos: normalise to 3:2 plates, transparent PNGs get a backing colour
const darkBacked = { rappomart: '#0b1b4d' };
for (const f of fs.readdirSync(src('portfolio'))) {
  const name = f.replace(/\.\w+$/, '');
  let img = sharp(src('portfolio', f));
  const meta = await img.metadata();
  if (meta.hasAlpha || meta.width / meta.height > 2) {
    const bg = darkBacked[name] || '#ffffff';
    const inner = await sharp(src('portfolio', f)).resize({ width: 900, height: 420, fit: 'inside' }).toBuffer();
    img = sharp({ create: { width: 1536, height: 1086, channels: 3, background: bg } }).composite([{ input: inner, gravity: 'center' }]);
    img = sharp(await img.png().toBuffer());
  }
  const buf = await img.toBuffer();
  await sharp(buf).resize({ width: 900 }).webp({ quality: 82 }).toFile(out('work', `${name}.webp`));
  await sharp(buf).resize({ width: 420 }).webp({ quality: 78 }).toFile(out('work', `${name}-sm.webp`));
}

// Case-study mockups
for (const f of fs.readdirSync(src('case-studies'))) {
  const name = f.replace(/\.\w+$/, '');
  await sharp(src('case-studies', f)).resize({ width: 1024 }).webp({ quality: 80 }).toFile(out('cases', `${name}.webp`));
  await sharp(src('case-studies', f)).resize({ width: 600 }).webp({ quality: 76 }).toFile(out('cases', `${name}-md.webp`));
  await sharp(src('case-studies', f)).resize({ width: 1200, height: 630, fit: 'cover' }).jpeg({ quality: 78, mozjpeg: true }).toFile(out('cases', `${name}-og.jpg`));
}
console.log('images done');
