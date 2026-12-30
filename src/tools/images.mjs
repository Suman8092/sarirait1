// Optimises source images from /assets-src into /public/img (WebP + small fallbacks).
// Run with: npm run images   (only needed when source images change)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '../..');
const src = (...p) => path.join(root, 'assets-src', ...p);
const out = (...p) => path.join(root, 'public', 'img', ...p);
for (const d of ['brand', 'work', 'cases', 'brands']) fs.mkdirSync(out(d), { recursive: true });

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
await brandStrip();
if (process.argv[2] === 'strip') process.exit(0);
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

// Homepage brand strip: each logo trimmed to its artwork, background made transparent, sized to
// a similar visual weight and placed in an identical box, so the strip has one rhythm and one centre line.
async function brandStrip() {
  const BOX_W = 156, BOX_H = 72, AREA = 5600, MAX_W = 156, MAX_H = 56, SCALE = 2.5; // CSS px; SCALE for sharp screens
  let count = 0;
  for (const f of fs.readdirSync(src('portfolio'))) {
    const name = f.replace(/\.\w+$/, '');
    const dark = darkBacked[name];
    const { data, info } = await sharp(src('portfolio', f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = info;
    if (data[3] === 255) {
      // Flood the plate colour in from the edges; whites inside the artwork stay
      const bg = [data[0], data[1], data[2]];
      const diff = (i) => Math.max(...bg.map((v, k) => Math.abs(v - data[i * 4 + k])));
      const seen = new Uint8Array(W * H);
      const stack = [];
      const push = (i) => { if (!seen[i]) { seen[i] = 1; stack.push(i); } };
      for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
      for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
      while (stack.length) {
        const i = stack.pop();
        const t = diff(i);
        if (t > 40) continue;
        // Soft edge: recover the artwork colour from its blend with the plate
        const a = t <= 8 ? 0 : (t - 8) / 32;
        for (let k = 0; k < 3; k++) data[i * 4 + k] = a ? Math.max(0, Math.min(255, Math.round((data[i * 4 + k] - (1 - a) * bg[k]) / a))) : 255;
        data[i * 4 + 3] = Math.round(a * 255);
        const x = i % W;
        if (x) push(i - 1);
        if (x < W - 1) push(i + 1);
        if (i >= W) push(i - W);
        if (i < W * (H - 1)) push(i + W);
      }
    }
    // Trim to visible pixels
    let [x0, y0, x1, y1] = [W, H, 0, 0];
    for (let i = 0; i < W * H; i++) if (data[i * 4 + 3] > 60) {
      const x = i % W, y = (i / W) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    const [w, h] = [x1 - x0 + 1, y1 - y0 + 1];
    const [px, py] = dark ? [12, 9] : [0, 0];
    const k = Math.min(Math.sqrt(AREA / (w * h)), (MAX_W - px * 2) / w, (MAX_H - py * 2) / h);
    const [tw, th] = [Math.round(w * k * SCALE), Math.round(h * k * SCALE)];
    // Centre on where the ink is, not on the outline: a mark taller than its wordmark would otherwise push the name off the line
    let ink = 0, sum = 0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = data[(y * W + x) * 4 + 3]; ink += a; sum += a * (y - y0 + 0.5); }
    const [bw, bh] = [BOX_W * SCALE, BOX_H * SCALE];
    const top = Math.max(0, Math.min(bh - th, Math.round(bh / 2 - (dark ? 0.5 : sum / ink / h) * th)));
    const logo = await sharp(data, { raw: { width: W, height: H, channels: 4 } }).extract({ left: x0, top: y0, width: w, height: h })
      .resize({ width: tw, height: th, fit: 'fill' }).png().toBuffer();
    const layers = [{ input: logo, left: Math.round((bw - tw) / 2), top }];
    if (dark) {
      // White artwork sits on its own rounded plate
      const [pw, ph] = [tw + px * 2 * SCALE, th + py * 2 * SCALE].map(Math.round);
      layers.unshift({
        input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" rx="${11 * SCALE}" fill="${dark}"/></svg>`),
        left: Math.floor((bw - pw) / 2), top: Math.round((bh - ph) / 2),
      });
    }
    await sharp({ create: { width: bw, height: bh, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 0 } } })
      .composite(layers).webp({ quality: 86, alphaQuality: 95 }).toFile(out('brands', `${name}.webp`));
    count++;
  }
  console.log('brand strip', count);
}
