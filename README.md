# Sarira iT website

A static, multi-page website for Sarira Infotech Pvt Ltd. The pages are generated from data files and templates into plain HTML, CSS and JavaScript. There is no framework and nothing to install on the server.

## Requirements

- Node.js 20 or newer (built and tested on Node 22)
- `npm install` once. This installs development tools only: `sharp` for images, and `three`, `esbuild` and map data for the homepage 3D scene.

## Commands

| Command | What it does |
| --- | --- |
| `npm run build` | Generates the whole site into `dist/` (32 pages, sitemap.xml, robots.txt) |
| `npm run serve` | Serves `dist/` at http://localhost:4173 |
| `npm run dev` | Build, then serve |
| `npm run images` | Re-creates the optimised images in `public/img/` from the originals in `assets-src/` |
| `npm run product3d` | Re-bundles the homepage 3D scene after editing `src/product3d/main.js` |

`dist/` also works when opened straight from disk, because every link is relative.

## Deploying

Upload the contents of `dist/` to any static host, such as Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel or an S3 bucket. No server-side code is needed.

- Pages are served as `.html` files, for example `/services/crm-solutions.html`. Hosts that offer "pretty URLs" can drop the extension.
- `dist/404.html` is the not-found page. Most static hosts pick it up automatically.
- Vercel: `vercel.json` sets the build command to `npm run build` and the output folder to `dist`. Without that file, Vercel serves `public/`, which has no `index.html`, and every page returns 404. On other hosts, set the build command to `npm run build` and the publish/output folder to `dist`.
- Canonical URLs, Open Graph tags and the sitemap use `https://sarirait.com`. If the domain changes, edit `SITE_URL` in `src/data/site.mjs` and rebuild.

## Editing content

All content lives in `src/data/`. Change a file, then run `npm run build`.

| File | Contents |
| --- | --- |
| `site.mjs` | Company details (phone, email, address, social links), homepage FAQ, testimonials, process steps, principles |
| `services.mjs` | The 4 service areas and 18 services: names, short descriptions, why businesses need them, value lists, area-level process and FAQ |
| `service-content.json` | The detailed breakdown of each service: service types, what each includes, who it suits, the delivery process and FAQs |
| `projects.mjs` | The 39 portfolio projects and the 4 case studies |

To add a portfolio project, put its image in `assets-src/portfolio/` (named after the project, for example `newbrand.jpg`), add an entry to `portfolio-source.json`, then run `npm run images` and `npm run build`.

### Headings

Use `|` in a heading to set a line break by hand, for example `'Planning a new|website?'`. On screens 760px and wider the heading breaks there. On phones the heading wraps naturally. Hero headings resize with their column, so each hand-set line stays on one line.

### Logo and colours

The original logo is `assets-src/brand/logo-original.png`. Running `node src/tools/images.mjs brand` (or `npm run images`) generates these files from it:

- the header logo (`img/brand/logo.webp`)
- the white version for the footer (`logo-light.webp`)
- the favicons

The header logo animates once when a visitor arrives or reloads, and stays still while they click between pages. The motion is in `public/js/logo-intro.js`; raise `DURATION` to slow it down.

The brand strip on the homepage uses transparent logos in `public/img/brands/`, made from `assets-src/portfolio/`. Run `node src/tools/images.mjs strip` (or `npm run images`) after adding or changing a logo.

### Product design section

The homepage section "From a rough sketch to a finished product" (`#product-design`, also in the menu) is a 3D scene. Its source is `src/product3d/main.js`, bundled into `public/js/product-design.js`, which loads only when a visitor scrolls near it. If 3D is not available, the four steps show still pictures from `public/img/product/`. Add `?no3d` to the address to see that version. The "little world" brand is a sample concept.

The site colours come from the logo and are defined at the top of `public/css/site.css`:

- `--logo` and `--blue` for the wordmark blue
- `--orange` for the accent
- `--g1` to `--g4` for the four service areas

### Icons

All interface icons are in `src/views/icons.mjs`, a set of 63 duotone icons drawn on one 48px grid. Each service has its own icon (`serviceIcons`). Each "why it matters" point has its own icon (`whyIcons`), so no icon is reused for a different meaning.

## Structure

```
src/
  build.mjs          builds every page into dist/
  data/              content (see above)
  views/layout.mjs   page shell: head, header, mega menu, mobile menu, footer
  views/pages.mjs    one function per page type
  views/art.mjs      the animated SVG illustrations (hero, areas, all 18 services)
  views/icons.mjs    the 63-icon duotone set used across the site
  lib/html.mjs       small helpers (escaping, word-split headings with | line breaks)
  tools/             image optimiser and local server
public/
  css/site.css       all styles (mobile-first)
  js/site.js         all interactions (about 22 KB, no dependencies)
  fonts/             self-hosted Sora and DM Sans variable fonts
  img/               optimised images (generated by npm run images)
assets-src/          original images
```

## How the interactions work

- Animations only run while they are on screen. Illustrations pause when scrolled out of view.
- With "reduce motion" switched on in the visitor's system settings, every animation is turned off and each illustration shows its finished state. Carousels stop rotating automatically.
- If JavaScript fails to load, the content is still fully visible and readable.

## Contact form

The form on `contact.html` checks the fields, then opens the visitor's email app with a pre-filled message to info@sarirait.com. Nothing is stored or sent from the website itself.

To enable direct submission, set the build environment variable `ENQUIRY_ENDPOINT` to your public HTTPS form URL and rebuild. The URL is included in the HTML. Never include private keys or credentials. Remove the variable and rebuild to restore the email app flow.

Use a handler that accepts multipart POST fields `name`, `email`, `phone`, `service` and `message`. It must allow requests from your site, validate submissions, handle spam and return a 2xx status only on acceptance, without redirects. The browser sends no cookies. The form keeps the entered details on failure or timeout.
