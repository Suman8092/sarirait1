// Builds the static site into /dist. Run: npm run build
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ctx } from './views/layout.mjs';
import { home, servicesHub, groupPage, servicePage, workPage, casePage, aboutPage, contactPage, notFound } from './views/pages.mjs';
import { groups, services } from './data/services.mjs';
import { cases } from './data/projects.mjs';
import { SITE_URL } from './data/site.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const pages = [
  ['index.html', home],
  ['services/index.html', servicesHub],
  ...groups.map((g) => [`services/${g.key}.html`, (c) => groupPage(c, g)]),
  ...services.map((s) => [`services/${s.slug}.html`, (c) => servicePage(c, s)]),
  ['work/index.html', workPage],
  ...cases.map((cs, i) => [`work/${cs.slug}.html`, (c) => casePage(c, cs, cases[(i + 1) % cases.length])]),
  ['about.html', aboutPage],
  ['contact.html', contactPage],
  ['404.html', notFound],
];

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });

let bytes = 0;
for (const [p, render] of pages) {
  const html = render(ctx(p));
  const out = path.join(dist, p);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  bytes += html.length;
}

const urls = pages.filter(([p]) => p !== '404.html').map(([p]) => `  <url><loc>${SITE_URL}/${p.replace(/index\.html$/, '')}</loc></url>`);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages (${Math.round(bytes / 1024)} KB of HTML) into dist/`);
