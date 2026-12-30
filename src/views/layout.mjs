import { esc, icon, list, words } from '../lib/html.mjs';
import { company, SITE_URL } from '../data/site.mjs';
import { groups, servicesIn } from '../data/services.mjs';
import { groupIcon } from './art.mjs';
import { ico, serviceIcons } from './icons.mjs';

// Every page gets a context { path, u } where u(target) returns a link relative to the page.
export const ctx = (path) => {
  const depth = path.split('/').length - 1;
  const pre = '../'.repeat(depth);
  return { path, u: (t) => pre + t };
};

export const groupHref = (k) => `services/${k}.html`;
export const serviceHref = (s) => `services/${s}.html`;

// The product design section lives on the homepage.
const productLink = (c) => (c.path === 'index.html' ? '#product-design' : c.u('index.html#product-design'));

function megaMenu(c) {
  const { u } = c;
  return `<div class="mega" id="mega" role="region" aria-label="Services">
    <div class="mega-in">
      ${list(groups, (g) => `<div class="mega-col" style="--gc:${g.color}${g.key === 'design' ? ';--ia:var(--g2)' : ''}">
        <a class="mega-head" href="${u(groupHref(g.key))}">${groupIcon(g.key)}<span><b>${esc(g.name)}</b><small>${esc(g.label)}</small></span></a>
        <ul>${list(servicesIn(g.key), (s) => `<li><a href="${u(serviceHref(s.slug))}">${ico(serviceIcons[s.slug], 'ico-sm')}<span>${esc(g.key === 'design' && s.slug === 'website-design' ? 'Website & UI/UX Design' : s.short)}</span></a></li>`)}${g.key === 'design' ? `<li><a href="${productLink(c)}">${ico(serviceIcons['packaging-product-design'], 'ico-sm')}<span>Product Design<em class="new-tag">New</em></span></a></li>` : ''}</ul>
      </div>`)}
      <a class="mega-all" href="${u('services/index.html')}"><span>See how all 18 services connect</span>${icon.arrow}</a>
    </div>
  </div>`;
}

function header(c, active) {
  const { u } = c;
  const nav = [
    ['work/index.html', 'Work', 'work'],
    ['about.html', 'About', 'about'],
    ['contact.html', 'Contact', 'contact'],
  ];
  return `<header class="hd" id="hd">
  <div class="hd-in">
    <a class="brand" href="${u('index.html')}" aria-label="Sarira iT home"><img src="${u('img/brand/logo.webp')}" alt="Sarira Infotech" width="142" height="34"></a>
    <nav class="nav" aria-label="Main">
      <div class="nav-item has-mega">
        <a class="nav-link${active === 'services' ? ' on' : ''}" href="${u('services/index.html')}">Services</a>
        <button class="mega-btn" aria-expanded="false" aria-controls="mega" aria-label="Show services menu">${icon.chevron}</button>
        ${megaMenu(c)}
      </div>
      ${list(nav, ([h, l, k]) => `<a class="nav-link${active === k ? ' on' : ''}" href="${u(h)}">${l}</a>`)}
    </nav>
    <a class="btn btn-orange btn-sm hd-cta" href="${active === 'contact' ? '#cform' : u('contact.html')}"><span>Start a project</span>${icon.arrow}</a>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><span></span><span></span></button>
  </div>
  <div class="mnav" id="mnav" hidden>
    <nav class="mnav-in" aria-label="Mobile">
      <a class="mnav-big" href="${u('index.html')}">Home</a>
      ${list(groups, (g) => `<details class="mnav-g" style="--gc:${g.color}"><summary>${groupIcon(g.key)}<span>${esc(g.name)}<small>${esc(g.label)}</small></span>${icon.plus}</summary>
        <ul><li><a href="${u(groupHref(g.key))}">Overview</a></li>${list(servicesIn(g.key), (s) => `<li><a href="${u(serviceHref(s.slug))}">${esc(s.short)}</a></li>`)}${g.key === 'design' ? `<li><a href="${productLink(c)}">Product Design<em class="new-tag">New</em></a></li>` : ''}</ul></details>`)}
      <a class="mnav-big" href="${u('services/index.html')}">All services</a>
      <a class="mnav-big" href="${u('work/index.html')}">Work</a>
      <a class="mnav-big" href="${u('about.html')}">About</a>
      <a class="mnav-big" href="${u('contact.html')}">Contact</a>
      <div class="mnav-foot"><a href="${company.phoneHref}">${icon.phone}${esc(company.phone)}</a><a href="mailto:${company.email}">${icon.mail}${esc(company.email)}</a></div>
    </nav>
  </div>
</header>`;
}

export function cta(c, { title = 'Have a project in mind?', text = 'Tell us about your goals and requirements. Our design and engineering team will get back to you with a tailored plan.' } = {}) {
  const { u } = c;
  return `<section class="band cta" aria-labelledby="cta-h">
  <div class="wrap cta-in">
    <div class="cta-copy" data-r>
      <h2 class="h2 split" id="cta-h">${words(title)}</h2>
      <p class="lead">${esc(text)}</p>
      <a class="btn btn-orange mag" href="${u('contact.html')}"><span>Start a conversation</span>${icon.arrow}</a>
    </div>
    <ul class="cta-ways" data-r style="--d:.15s">
      <li><a href="${company.phoneHref}"><span class="cw-ic">${icon.phone}</span><span><small>Call</small>${esc(company.phone)}</span></a></li>
      <li><a href="${company.whatsapp}" target="_blank" rel="noopener"><span class="cw-ic">${icon.chat}</span><span><small>WhatsApp</small>Chat with us</span></a></li>
      <li><a href="mailto:${company.email}"><span class="cw-ic">${icon.mail}</span><span><small>Email</small>${esc(company.email)}</span></a></li>
      <li><span><span class="cw-ic">${icon.pin}</span><span><small>Visit</small>${esc(company.address)}</span></span></li>
    </ul>
  </div>
</section>`;
}

function footer(c) {
  const { u } = c;
  return `<footer class="ft">
  <div class="wrap ft-in">
    <div class="ft-brand">
      <img src="${u('img/brand/logo-light.webp')}" alt="Sarira Infotech" width="176" height="42" loading="lazy">
      <p>A full-service digital agency for brand identity, websites and apps, performance marketing and business software.</p>
      <div class="social">${list(company.social, (s) => `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${icon[s.k]}</a>`)}</div>
    </div>
    <div class="ft-col"><h3>Services</h3><ul>${list(groups, (g) => `<li><a href="${u(groupHref(g.key))}">${esc(g.name)}</a></li>`)}<li><a href="${u('services/index.html')}">All services</a></li></ul></div>
    <div class="ft-col"><h3>Company</h3><ul><li><a href="${u('about.html')}">About us</a></li><li><a href="${u('work/index.html')}">Our work</a></li><li><a href="${u('contact.html')}">Contact</a></li></ul></div>
    <div class="ft-col ft-contact"><h3>Contact</h3><ul>
      <li><a href="${company.phoneHref}">${icon.phone}${esc(company.phone)}</a></li>
      <li><a href="mailto:${company.email}">${icon.mail}${esc(company.email)}</a></li>
      <li><span>${icon.pin}${esc(company.address)}</span></li></ul></div>
  </div>
  <div class="wrap ft-bottom"><p>© ${new Date().getFullYear()} ${esc(company.legal)}. All rights reserved.</p><a href="#main" class="to-top">Back to top ${icon.arrowUp}</a></div>
</footer>`;
}

// The header logo animates when a visitor arrives (or reloads), not on every click between pages.
// If the script never arrives, the plain logo comes back after 3 seconds.
const introGate = `(function(r){var n=(performance.getEntriesByType('navigation')[0]||{}).type;if(matchMedia('(prefers-reduced-motion: reduce)').matches||n==='back_forward'||(n!=='reload'&&(r.classList.contains('arrive')||document.referrer.indexOf(location.origin+'/')===0)))return;r.classList.add('intro');setTimeout(function(){if(!window.SAintro)r.classList.remove('intro')},3000)})(document.documentElement)`;

export function page(c, { title, desc, active = '', body, bodyClass = '', image = 'img/cases/admitworks-og.jpg', jsonld = '', accent = '' }) {
  const { u, path } = c;
  const canonical = `${SITE_URL}/${path.replace(/index\.html$/, '')}`;
  const fullTitle = path === 'index.html' ? title : `${title} · Sarira iT`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Sarira iT">
<meta property="og:title" content="${esc(fullTitle)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="${SITE_URL}/${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a1d3f">
<link rel="icon" href="${u('img/brand/icon-32.png')}" sizes="32x32"><link rel="apple-touch-icon" href="${u('img/brand/icon-180.png')}">
<link rel="preload" href="${u('fonts/sora.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u('fonts/dmsans.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('css/site.css')}">
<script>document.documentElement.classList.add('js');setTimeout(function(){if(!window.SA)document.documentElement.classList.remove('js')},3000);try{if(sessionStorage.getItem('sa-nav'))document.documentElement.classList.add('arrive')}catch(e){}</script>
<script>${introGate}</script>
<script src="${u('js/site.js')}" defer></script>
<script src="${u('js/logo-intro.js')}" defer></script>
${jsonld}
</head>
<body class="${bodyClass}"${accent ? ` style="--acc:${accent}${accent === 'var(--g1)' ? ';--ia:var(--g2)' : ''}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<div class="curtain" aria-hidden="true"><span></span></div>
${header(c, active)}
<main id="main">
${body}
</main>
${footer(c)}
</body>
</html>`;
}
