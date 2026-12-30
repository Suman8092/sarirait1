import { esc, words, plain, list, chips, icon } from '../lib/html.mjs';
import { company, process3, principles, testimonials, homeFaqs, strengths, phases, standards } from '../data/site.mjs';
import { groups, services, servicesIn, groupOf, serviceBySlug } from '../data/services.mjs';
import { projects, cases, categories } from '../data/projects.mjs';
import { heroArt, artFor, groupArtFor, groupIcon } from './art.mjs';
import { ico, whyIcons, serviceIcons, principleIcons, strengthIcons } from './icons.mjs';
import { page, cta, groupHref, serviceHref } from './layout.mjs';

/* ---------------------------------------------------------------- shared bits */
const lbl = (s, light = false) => `<p class="lbl${light ? ' lbl-l' : ''}"><i></i>${esc(s)}</p>`;
const h2 = (s, id = '') => `<h2 class="h2 split"${id ? ` id="${id}"` : ''}>${words(s)}</h2>`;
const num = (i) => String(i + 1).padStart(2, '0');
const numWord = (n) => ({ 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six' })[n] || String(n);
const svcIcon = (slug, cls = '') => ico(serviceIcons[slug], cls);
// Group colour, plus a blue icon accent where the group itself is orange
const gs = (g) => `--gc:${g.color}${g.key === 'design' ? ';--ia:var(--g2)' : ''}`;
const svcLabel = (g, s) => (g.key === 'design' && s.slug === 'website-design' ? 'Website & UI/UX Design' : s.short);
const crumbs = (u, items) =>
  `<nav class="crumbs" aria-label="Breadcrumb">${items
    .map(([l, h], i) => (h && i < items.length - 1 ? `<a href="${u(h)}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`))
    .join('<i aria-hidden="true"></i>')}</nav>`;

const secHead = ({ label, title, text = '', id = '', side = '', light = false }) =>
  `<div class="sec-head${side ? ' sec-head-row' : ''}" data-r><div>${label ? lbl(label, light) : ''}${h2(title, id)}${text ? `<p class="lead">${esc(text)}</p>` : ''}</div>${side}</div>`;

// Page hero. tone: dark | light | tint | white
function phero(c, { tone = 'dark', crumbsList, label, title, lede, actions = '', art = '', accent = 'var(--g2)', cls = '', extra = '' }) {
  return `<section class="phero ph-${tone} ${cls}" style="--acc:${accent};--gc:${accent}">
  <div class="wrap phero-in${art ? '' : ' phero-solo'}">
    <div class="phero-copy">
      ${crumbs(c.u, crumbsList)}
      ${label ? lbl(label, tone === 'dark') : ''}
      <h1 class="h1 split" data-r aria-label="${esc(plain(title))}">${words(title)}</h1>
      ${lede ? `<p class="lead" data-r style="--d:.15s">${esc(lede)}</p>` : ''}
      ${actions ? `<div class="actions" data-r style="--d:.25s">${actions}</div>` : ''}
      ${extra}
    </div>
    ${art ? `<div class="phero-art" data-r style="--d:.1s">${art}</div>` : ''}
  </div>
</section>`;
}

// FAQ with a contact prompt under the heading, so the left column carries something useful
// Every FAQ heading has the same two-line shape; the label says which page it belongs to
const faqBlock = (items, about = '', tone = 'white') => `
<section class="band ${tone}" aria-labelledby="faq-h">
  <div class="wrap faq-wrap">
    <div class="faq-side">
      ${secHead({ label: about ? `FAQ · ${about}` : 'FAQ', title: 'Frequently|asked questions', id: 'faq-h' })}
      <div class="ask" data-r style="--d:.1s">
        <p><b>Still have a question?</b>Talk to the team directly.</p>
        <a href="${company.phoneHref}">${icon.phone}<span>${esc(company.phone)}</span></a>
        <a href="mailto:${company.email}">${icon.mail}<span>${esc(company.email)}</span></a>
      </div>
    </div>
    <div class="faq" data-r>${list(items, (f) => `<details><summary><span>${esc(f.q)}</span>${icon.plus}</summary><div class="faq-a"><p>${esc(f.a)}</p></div></details>`)}</div>
  </div>
</section>`;

// Numbered process: every stage visible, one highlighted at a time
const stepsBlock = (process, { label = 'How we deliver it', title, text = '' }) => `
<section class="band dark steps-band" aria-labelledby="steps-h">
  <div class="wrap">
    ${secHead({ label, title, text, id: 'steps-h', light: true })}
    <ol class="steps" data-steps style="--n:${process.length}">
      <li class="steps-track" aria-hidden="true"><span class="steps-fill"></span></li>
      ${list(process, (p, i) => `<li class="step${i ? '' : ' on'}" data-r style="--d:${i * 0.12}s">
        <button class="step-node" type="button" aria-label="Stage ${i + 1}: ${esc(p.title)}"><span>${num(i)}</span></button>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        ${p.tag ? `<span class="chip">${esc(p.tag)}</span>` : ''}
      </li>`)}
    </ol>
  </div>
</section>`;

// Three reasons side by side, each with its own icon
const why3 = (items, icons) => `<ul class="why3">${list(items, (w, i) => `<li data-r style="--d:${i * 0.1}s">
  <span class="why-ic">${ico(icons[i])}</span>
  <h3>${esc(w.t)}</h3>
  <p>${esc(w.d)}</p>
</li>`)}</ul>`;

const otherService = (u, s, g, sub = s.lede) =>
  `<a class="other" href="${u(serviceHref(s.slug))}" style="${gs(g)}" data-r><span class="other-ic">${svcIcon(s.slug)}</span><span><b>${esc(s.name)}</b><small>${esc(sub)}</small></span>${icon.arrow}</a>`;

// Closing headline for each service page, written by hand (two lines each on desktop)
const ctaTitles = {
  'website-design': 'Planning a new|website?',
  'logo-branding': 'Ready to shape|your brand?',
  'print-design': 'Have something|ready to print?',
  'packaging-product-design': 'Launching a|new product?',
  'video-production': 'Have a story|worth filming?',
  'web-applications': 'Have a web app|in mind?',
  'ecommerce-development': 'Planning an|online store?',
  'mobile-apps': 'Planning a|mobile app?',
  'google-ads': 'Ready to run|Google Ads?',
  'social-media-marketing': 'Want a stronger|social presence?',
  'lead-generation': 'Need more|qualified leads?',
  'email-marketing': 'Ready to start|email marketing?',
  'crm-solutions': 'Planning a|CRM rollout?',
  'erp-solutions': 'Planning an|ERP system?',
  'billing-systems': 'Need a better|billing system?',
  'school-management': 'Running a school|or institute?',
  'real-estate-apps': 'Have a property|platform in mind?',
  'b2b-applications': 'Planning a|B2B platform?',
};

/* ---------------------------------------------------------------- HOME */
// Loads the 3D product scene when the section is near. The step buttons belong to this script, so they
// work while the scene is loading, and with still pictures if the scene cannot run.
const productLoader = (u) => `(function(){var s=document.getElementById('product-design'),p,i,b=[].slice.call(s.querySelectorAll('#p3-steps button')),A=window.SAproduct={steps:b,want:null,pick:null,
mark:function(n){s.dataset.s=n;b.forEach(function(x,k){x.setAttribute('aria-pressed',k===n)})},
flat:function(){if(p)return;p=document.createElement('img');p.className='p3-still';s.classList.add('flat');b.forEach(function(x){x.classList.remove('run')});s.querySelector('.p3-stage').appendChild(p);A.pick=function(n){A.mark(n);p.alt='Desk globe design: '+b[n].textContent;p.src='${u('img/product/step-')}'+(n+1)+'.webp'};A.pick(A.want===null?3:A.want)}};
b.forEach(function(x,k){x.onclick=function(){A.want=k;A.mark(k);if(A.pick)A.pick(k)}});
function load(){var j=document.createElement('script');j.src='${u('js/product-design.js')}';j.onerror=A.flat;document.head.appendChild(j);addEventListener('error',function(e){if(!s.classList.contains('ready')&&/product-design/.test(e.filename))A.flat()})}
if(!window.IntersectionObserver)return load();i=new IntersectionObserver(function(e){if(e[0].isIntersecting){i.disconnect();load()}},{rootMargin:'1500px 0px'});i.observe(s)})()`;

export function home(c) {
  const { u } = c;
  const zone = { design: 'design', build: 'build', grow: 'grow', automate: 'auto' };
  const target = { design: 'design', build: 'develop', grow: 'growth', automate: 'systems' };
  let wi = 0;
  const w = (s) => `<span class="w"><span style="--i:${wi++}">${s}</span></span>`;
  const vb = (s, after = '') => `<span class="w"><span style="--i:${wi++}"><a class="vb" data-z="${zone[s]}" href="${u(groupHref(target[s]))}">${s}</a>${after}</span></span>`;
  const br = ' <br class="lb">';
  const title = `${w('We')} ${vb('design', ',')} ${vb('build', ',')}${br}${vb('grow')} ${w('and')} ${vb('automate')}${br}${w('digital')} ${w('businesses.')}`;

  const body = `
<section class="hhero">
  <div class="wrap hhero-in">
    <div class="hhero-copy">
      ${lbl('Full-service digital agency in Noida', true)}
      <h1 class="h-xl split" data-r aria-label="We design, build, grow and automate digital businesses.">${title}</h1>
      <p class="lead" data-r style="--d:.35s"><span class="hero-full">Brand identity, websites and apps, performance marketing and custom business software, made by one team so every part of your digital presence works with the rest.</span><span class="hero-short">One team for branding, websites, apps, marketing and business software.</span></p>
      <div class="actions" data-r style="--d:.45s">
        <a class="btn btn-orange mag" href="${u('services/index.html')}"><span>Explore services</span>${icon.arrow}</a>
        <a class="btn btn-ghost" href="${u('work/index.html')}"><span>View projects</span></a>
      </div>
      <ul class="proof" data-r style="--d:.55s">
        <li><b data-count="${services.length}">${services.length}</b><span>services</span></li>
        <li><b data-count="${groups.length}">${groups.length}</b><span>connected teams</span></li>
        <li><b data-count="${projects.length}">${projects.length}</b><span>brands in our portfolio</span></li>
      </ul>
    </div>
    <div class="hhero-art" data-r style="--d:.2s">
      ${heroArt()}
      <p class="hint" aria-hidden="true">Point at a word or a panel to see that part of the work</p>
    </div>
  </div>
</section>

<section class="marq" aria-label="Brands we have worked with">
  <div class="marq-track"><div class="marq-row">${[0, 1].map((k) => `<span${k ? ' aria-hidden="true"' : ''}>${list(projects, (p) => `<img src="${u(p.mark)}" alt="${k ? '' : esc(p.name)}" width="156" height="72" decoding="async">`)}</span>`).join('')}</div></div>
</section>

<section class="band white" aria-labelledby="what-h">
  <div class="wrap">
    ${secHead({ label: 'What we do', title: 'Four service areas, one connected team', text: 'From the first logo sketch to the software that runs your operations. Pick an area to see what it covers.', id: 'what-h' })}
    <div class="sw" data-sw>
      <div class="sw-tabs" role="tablist" aria-label="Service areas">
        ${list(groups, (g, i) => `<button class="sw-tab" role="tab" id="swt-${i}" aria-controls="swp-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" style="${gs(g)}">
          <span class="sw-n">${num(i)}</span><span class="sw-t"><b>${esc(g.name)}</b><small>${esc(g.line)}</small></span>${groupIcon(g.key)}<span class="sw-bar"><i></i></span></button>`)}
      </div>
      <div class="sw-panels">
        ${list(groups, (g, i) => `<div class="sw-panel${i ? '' : ' on'}" role="tabpanel" id="swp-${i}" aria-labelledby="swt-${i}" style="${gs(g)}">
          <div class="sw-art">${groupArtFor(g.key)}</div>
          <div class="sw-info">
            <p class="sw-lede">${esc(g.lede)}</p>
            <ul class="sw-list">${list(servicesIn(g.key), (s) => `<li><a href="${u(serviceHref(s.slug))}">${svcIcon(s.slug, 'ico-sm')}<span>${esc(svcLabel(g, s))}</span>${icon.arrow}</a></li>`)}</ul>
            <a class="btn-link" href="${u(groupHref(g.key))}"><span>Explore ${esc(g.name)}</span>${icon.arrow}</a>
          </div>
        </div>`)}
      </div>
    </div>
  </div>
</section>

<section class="p3" id="product-design" aria-labelledby="p3-h" data-s="0">
  <div class="p3-stage">
    <canvas id="p3-c" role="img" aria-label="A desk globe concept in 3D, shown as a sketch, a finished product, with its box and on its website. Drag to turn it."></canvas>
    <noscript><img class="p3-still" src="${u('img/product/step-4.webp')}" alt="Globe concept with its box and website"></noscript>
  </div>
  <div class="p3-in">
    <div class="p3-copy" data-r>
      <p class="lbl"><i></i>We also do product design</p>
      <h2 class="h2 split" id="p3-h">${words('From a rough sketch|to a finished product')}</h2>
      <p class="lead">You bring the idea. We design the product, its packaging and its website.</p>
    </div>
    <a class="btn btn-orange mag p3-cta" href="${u('contact.html')}"><span>Discuss your product</span>${icon.arrow}</a>
    <div class="p3-fin" id="p3-fin" role="group" aria-label="Finish"></div>
    <div class="p3-steps" id="p3-steps" role="group" aria-label="Design steps">${list(['Sketch', 'Finish', 'Packaging', 'Website'], (t, i) => `<button type="button" aria-pressed="${i === 0}"><i></i>${t}</button>`)}</div>
  </div>
  <script>${productLoader(u)}</script>
</section>

<section class="band dark work-band" aria-labelledby="work-h">
  <div class="wrap">
    ${secHead({ label: 'Selected work', title: 'Projects with|a story behind them', id: 'work-h', light: true, side: `<a class="btn btn-ghost" href="${u('work/index.html')}"><span>View all ${projects.length} projects</span>${icon.arrow}</a>` })}
    <div class="cstack">
      ${list(cases, (cs, i) => `<article class="ccard" style="--tint:${cs.tint};--ink:${cs.ink};--acc:${cs.accent};--i:${i}">
        <div class="ccard-copy">
          <p class="ccard-meta"><span>${num(i)}</span>${esc(cs.type)} · ${esc(cs.date)}</p>
          <h3>${esc(cs.name)}</h3>
          <p class="ccard-title">${esc(cs.title)}</p>
          <ul>${list(cs.deliverables.slice(0, 3), (d) => `<li>${icon.check}<span>${esc(d)}</span></li>`)}</ul>
          <a class="btn-link" href="${u(`work/${cs.slug}.html`)}"><span>Read the case study</span>${icon.arrow}</a>
        </div>
        <a class="ccard-img" href="${u(`work/${cs.slug}.html`)}" aria-label="${esc(cs.name)} case study" data-cursor="View">
          <img src="${u(`img/cases/${cs.img}.webp`)}" srcset="${u(`img/cases/${cs.img}-md.webp`)} 600w, ${u(`img/cases/${cs.img}.webp`)} 1024w" sizes="(max-width: 900px) 92vw, 560px" alt="${esc(cs.name)} project shown on devices" width="1024" height="1024" loading="lazy" decoding="async">
        </a>
      </article>`)}
    </div>
  </div>
</section>

<section class="band white" aria-labelledby="proc-h">
  <div class="wrap">
    ${secHead({ label: 'How we work', title: 'A clear process from first brief to launch', id: 'proc-h' })}
    <ol class="steps steps-light" data-steps style="--n:3">
      <li class="steps-track" aria-hidden="true"><span class="steps-fill"></span></li>
      ${list(process3, (p, i) => `<li class="step${i ? '' : ' on'}" data-r style="--d:${i * 0.12}s">
        <button class="step-node" type="button" aria-label="Stage ${i + 1}: ${esc(p.t)}"><span>${num(i)}</span></button>
        <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><span class="chip">${esc(p.tag)}</span></li>`)}
    </ol>
  </div>
</section>

<section class="band tint" aria-labelledby="why-h">
  <div class="wrap isent-wrap" data-isent>
    ${lbl('Why work with us')}
    <h2 class="sr-only" id="why-h">How we approach every project</h2>
    <p class="isent" data-r>On every project we ${list(principles, (p, i) => `<span class="ib${i ? '' : ' on'}" role="button" tabindex="0" data-i="${i}" aria-pressed="${i === 0}">${esc(p.k)}</span>${i === 0 ? ', ' : i === 1 ? ' and ' : '.'}`)}</p>
    <div class="isent-cards">
      ${list(principles, (p, i) => `<div class="ic-card${i ? '' : ' on'}" data-i="${i}"><span class="ic-ic">${ico(principleIcons[i])}</span><div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div></div>`)}
    </div>
  </div>
</section>

<section class="band dark quotes-band" aria-labelledby="q-h">
  <div class="wrap quotes" data-quotes>
    <div class="q-main">
      ${lbl('What clients say', true)}
      <h2 class="sr-only" id="q-h">Client testimonials</h2>
      <div class="q-stage" aria-live="polite">
        ${list(testimonials, (t, i) => `<figure class="q${i ? '' : ' on'}"><blockquote><p>${esc(t.q)}</p></blockquote><figcaption><span class="q-av">${esc(t.n[0])}</span>${esc(t.n)}</figcaption></figure>`)}
      </div>
      <div class="q-ctrl">
        <button class="q-btn" data-q="-1" aria-label="Previous testimonial">${icon.prev}</button>
        <div class="q-dots">${list(testimonials, (t, i) => `<button class="q-dot${i ? '' : ' on'}" data-qi="${i}" aria-label="Show testimonial from ${esc(t.n)}"><i></i></button>`)}</div>
        <button class="q-btn" data-q="1" aria-label="Next testimonial">${icon.next}</button>
      </div>
    </div>
    <aside class="q-side" data-r style="--d:.15s" aria-label="Our clients">
      <p class="q-big"><b data-count="500">500</b><i>+</i></p>
      <p class="q-cap">founders and business owners have trusted Sarira iT with their brand, website or software.</p>
      <ul class="q-logos">${list(projects.slice(0, 6), (p) => `<li><img src="${u(p.thumb)}" alt="${esc(p.name)}" width="210" height="148" loading="lazy"></li>`)}</ul>
    </aside>
  </div>
</section>

${faqBlock(homeFaqs)}
${cta(c)}`;

  const jsonld = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Organization', name: company.legal, alternateName: company.brand, url: 'https://sarirait.com/',
    logo: 'https://sarirait.com/img/brand/logo.png',
    email: company.email, telephone: company.phone, address: { '@type': 'PostalAddress', streetAddress: 'Fairfox EON, Sector 140A', addressLocality: 'Noida', addressCountry: 'IN' },
    sameAs: company.social.map((s) => s.href),
  })}</script>`;
  return page(c, { title: 'Sarira iT · Design, development and growth agency', desc: 'Sarira iT is a full-service digital agency in Noida for brand identity, websites and apps, performance marketing and custom business software.', body, bodyClass: 'p-home', jsonld });
}

/* ---------------------------------------------------------------- SERVICES HUB */
export function servicesHub(c) {
  const { u } = c;
  const body = `
<section class="hub-hero" aria-labelledby="hub-h">
  <div class="wrap">
    <div class="hub-head">
      ${crumbs(u, [['Home', 'index.html'], ['Services']])}
      ${lbl(`${services.length} services in ${groups.length} areas`)}
      <h1 class="h1 split" id="hub-h" data-r aria-label="Everything we do, and how it connects">${words('Everything we do,|and how it connects')}</h1>
      <p class="lead" data-r style="--d:.15s">Each area has its own team, and the work flows between them: a brand becomes a website, the website brings in leads, and the leads land in your systems.</p>
    </div>
    <div class="smap" data-smap data-r style="--d:.25s">
      <div class="smap-hub"><img src="${u('img/brand/logo.webp')}" alt="Sarira Infotech" width="112" height="27"><small>One connected team</small></div>
      <svg class="smap-lines" aria-hidden="true"></svg>
      <div class="smap-groups">
        ${list(groups, (g, i) => `<div class="smap-g" style="${gs(g)}" data-g="${g.key}">
          <a class="smap-gh" href="#g-${g.key}"><span class="smap-n">${num(i)}</span><span><b>${esc(g.name)}</b><small>${esc(g.label)}</small></span>${groupIcon(g.key)}</a>
          <ul>${list(servicesIn(g.key), (s) => `<li><a class="smap-s" href="${u(serviceHref(s.slug))}" data-lede="${esc(s.lede)}">${esc(svcLabel(g, s))}</a></li>`)}</ul>
        </div>`)}
      </div>
    </div>
    <p class="smap-info" aria-live="polite" data-def="Point at a service to preview what it covers. Select it to open its page.">Point at a service to preview what it covers. Select it to open its page.</p>
  </div>
</section>

${list(groups, (g, gi) => `
<section class="band ${gi % 2 ? 'white' : 'tint'} hubg" id="g-${g.key}" style="${gs(g)}" aria-labelledby="hg-${g.key}">
  <div class="wrap hubg-in">
    <div class="hubg-head" data-r>
      <span class="hubg-n" aria-hidden="true">${num(gi)}</span>
      ${lbl(g.label)}
      <h2 class="h2 split" id="hg-${g.key}">${words(g.name)}</h2>
      <p class="lead">${esc(g.what)}</p>
      <a class="btn-link" href="${u(groupHref(g.key))}"><span>${esc(g.name)} overview</span>${icon.arrow}</a>
    </div>
    <ul class="srows">${list(servicesIn(g.key), (s, i) => `<li data-r style="--d:${i * 0.06}s"><a class="srow" href="${u(serviceHref(s.slug))}"><span class="srow-ic">${svcIcon(s.slug)}</span><span class="srow-t"><b>${esc(s.name)}</b><small>${esc(s.lede)}</small></span>${icon.arrow}</a></li>`)}</ul>
  </div>
</section>`)}
${cta(c, { title: 'Need more than one of these?', text: 'Most projects combine several services. Tell us what you are trying to achieve and we will put the right team together.' })}`;
  return page(c, { title: 'Services', desc: `All ${services.length} Sarira iT services across design, development, growth marketing and business systems, with what each one includes.`, active: 'services', body });
}

/* ---------------------------------------------------------------- GROUP */
export function groupPage(c, g) {
  const { u } = c;
  const svc = servicesIn(g.key);
  const others = groups.filter((x) => x.key !== g.key);
  const body = `
${phero(c, {
  tone: 'tint',
  crumbsList: [['Home', 'index.html'], ['Services', 'services/index.html'], [g.name]],
  label: g.label, title: g.name, lede: g.lede,
  actions: `<a class="btn btn-orange mag" href="#list"><span>See the ${svc.length} services</span>${icon.arrow}</a><a class="btn btn-ghost" href="${u('contact.html')}"><span>Talk to the team</span></a>`,
  art: `<div class="art-disc">${groupArtFor(g.key)}</div>`, accent: g.color, cls: 'ph-group',
  extra: `<div class="inarea" data-r style="--d:.35s"><p>In this area</p><ul>${list(svc, (s) => `<li><a href="${u(serviceHref(s.slug))}">${svcIcon(s.slug, 'ico-sm')}${esc(svcLabel(g, s))}</a></li>`)}</ul></div>`,
})}

<section class="band white" aria-labelledby="about-h" style="${gs(g)}">
  <div class="wrap">
    ${secHead({ label: 'What it covers', title: 'What this area does for you', text: g.what, id: 'about-h' })}
    ${why3(g.why, whyIcons[g.key])}
    <dl class="facts" data-r>${list(g.facts, (f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`)}</dl>
  </div>
</section>

<section class="band tint" id="list" aria-labelledby="list-h" style="${gs(g)}">
  <div class="wrap">
    ${secHead({ label: 'Services in this area', title: `${numWord(svc.length)} services, each broken down`, text: 'Every service has its own page listing the specific work it includes. Open one to explore it.', id: 'list-h' })}
    <div class="scards n${svc.length}">
      ${list(svc, (s, i) => `<a class="scard" href="${u(serviceHref(s.slug))}" data-r style="--d:${(i % 3) * 0.08}s">
        <span class="scard-art" aria-hidden="true">${artFor(s.slug)}</span>
        <span class="scard-t"><b>${esc(s.name)}</b><small>${esc(s.lede)}</small></span>
        <span class="scard-meta"><span>${s.offerings.length} service types</span>${icon.arrow}</span>
      </a>`)}
    </div>
  </div>
</section>

${stepsBlock(g.process, { title: { design: 'How a design project runs', develop: 'How a development project runs', growth: 'How a growth campaign runs', systems: 'How a business system goes live' }[g.key], text: 'Every engagement follows the same four stages, with weekly milestones you can track.' })}

<section class="band white std" aria-label="Delivery standards" style="${gs(g)}">
  <div class="wrap std-in">${list(standards, (s, i) => `<div class="std-i" data-r style="--d:${i * 0.1}s">${icon.check}<span>${esc(s)}</span></div>`)}</div>
</section>

${faqBlock(g.faqs, g.name)}

<section class="band tint" aria-labelledby="oth-h">
  <div class="wrap">
    ${secHead({ label: 'Other areas', title: 'Explore the other three areas', id: 'oth-h' })}
    <div class="others">${list(others, (o) => `<a class="other" href="${u(groupHref(o.key))}" style="${gs(o)}" data-r><span class="other-ic">${groupIcon(o.key)}</span><span><b>${esc(o.name)}</b><small>${esc(o.line)}</small></span>${icon.arrow}</a>`)}</div>
  </div>
</section>
${cta(c)}`;
  return page(c, { title: `${g.name}: ${g.label}`, desc: `${g.lede} ${g.line}`, active: 'services', body, accent: g.color });
}

/* ---------------------------------------------------------------- SERVICE */
export function servicePage(c, s) {
  const { u } = c;
  const g = groupOf(s.group);
  const comps = s.offerings.reduce((n, o) => n + chips(o.includes).length, 0);
  const siblings = servicesIn(s.group).filter((x) => x.slug !== s.slug);
  const body = `
${phero(c, {
  tone: 'white',
  crumbsList: [['Home', 'index.html'], ['Services', 'services/index.html'], [g.name, groupHref(g.key)], [s.short]],
  label: g.name, title: s.name, lede: s.lede,
  actions: `<a class="btn btn-orange mag" href="${u('contact.html')}?service=${encodeURIComponent(s.name)}"><span>Discuss your project</span>${icon.arrow}</a><a class="btn btn-ghost" href="#included"><span>What’s included</span></a>`,
  art: `<div class="art-plate">${artFor(s.slug)}</div>`, accent: g.color, cls: 'ph-service',
  extra: `<ul class="tags" data-r style="--d:.35s">${list(s.tags, (t) => `<li>${esc(t)}</li>`)}</ul>`,
})}

<section class="band tint" aria-labelledby="what-h" style="${gs(g)}">
  <div class="wrap">
    ${secHead({ label: 'What it is', title: `What ${s.short} involves`, text: s.what, id: 'what-h' })}
    <p class="mini-h" data-r>Why businesses need it</p>
    ${why3(s.why, whyIcons[s.slug])}
  </div>
</section>

<section class="band white" id="included" aria-labelledby="inc-h" style="${gs(g)}">
  <div class="wrap">
    ${secHead({ label: 'What’s included', title: 'The service, broken down', text: 'Select a service type to see the components we deliver and who it is best suited to.', id: 'inc-h' })}
    <ol class="tree" data-r aria-label="Where this service sits">
      <li><a class="tree-n" href="${u(groupHref(g.key))}"><small>Area</small>${esc(g.name)}</a></li>
      <li><span class="tree-n on"><small>Service</small>${esc(s.short)}</span></li>
      <li><span class="tree-n"><small>Service types</small>${s.offerings.length}</span></li>
      <li><span class="tree-n"><small>Components</small>${comps}</span></li>
    </ol>
    <div class="ex" data-ex style="--n:${s.offerings.length}">
      ${list(s.offerings, (o, i) => `
      <button class="ex-tab${i ? '' : ' on'}" type="button" id="ext-${i}" aria-expanded="${i === 0}" aria-controls="exp-${i}"><span class="ex-n">${num(i)}</span><span class="ex-name">${esc(o.name)}</span>${icon.plus}</button>
      <div class="ex-panel${i ? '' : ' on'}" id="exp-${i}" role="region" aria-labelledby="ext-${i}">
        <p class="ex-k">Service type ${num(i)} of ${num(s.offerings.length - 1)}</p>
        <h3>${esc(o.name)}</h3>
        <p>${esc(o.desc)}</p>
        <h4>What’s included</h4>
        <ul class="chips">${list(chips(o.includes), (x, k) => `<li style="--k:${k}">${icon.check}${esc(x)}</li>`)}</ul>
        <h4>Best for</h4>
        <ul class="chips soft">${list(chips(o.bestFor), (x, k) => `<li style="--k:${k}">${esc(x)}</li>`)}</ul>
      </div>`)}
    </div>
  </div>
</section>

${stepsBlock(s.process, { title: 'From brief to delivery in four stages', text: s.processTitle })}

<section class="band white" aria-labelledby="val-h" style="${gs(g)}">
  <div class="wrap val">
    <div class="val-side" data-r>
      ${lbl('What you get')}
      ${h2('The value|you take away', 'val-h')}
      <p class="lead">Every ${esc(s.short)} engagement includes these, whatever its size.</p>
      <a class="btn btn-orange mag" href="${u('contact.html')}?service=${encodeURIComponent(s.name)}"><span>Discuss your project</span>${icon.arrow}</a>
    </div>
    <ol class="vlist">${list(s.value, (v, i) => `<li data-r style="--d:${i * 0.08}s"><span class="vcheck">${icon.check}</span><span>${esc(v)}</span><span class="vn">${num(i)}</span></li>`)}</ol>
  </div>
</section>

${faqBlock(s.faqs, s.short, 'tint')}

<section class="band white" aria-labelledby="rel-h">
  <div class="wrap">
    ${secHead({ label: `More in ${g.name}`, title: `Other services in ${g.name}`, id: 'rel-h', side: `<a class="btn-link" href="${u(groupHref(g.key))}"><span>${esc(g.name)} overview</span>${icon.arrow}</a>` })}
    <div class="others">${list(siblings, (o) => otherService(u, o, g))}</div>
  </div>
</section>
${cta(c, { title: ctaTitles[s.slug] || 'Have a project|in mind?', text: 'Tell us about your goals. We reply with a clear scope, milestones and a tailored estimate.' })}`;
  return page(c, { title: s.name, desc: `${s.lede} ${s.what.split('. ')[0]}.`, active: 'services', body, accent: g.color });
}

/* ---------------------------------------------------------------- WORK */
export function workPage(c) {
  const { u } = c;
  const caseKeys = new Set(cases.map((x) => x.project));
  const wall = projects.filter((p) => !caseKeys.has(p.slug));
  const count = (k, arr = projects) => arr.filter((p) => p.cats.includes(k)).length;
  const collage = `<div class="collage" aria-hidden="true">${list(cases, (cs, i) => `<a class="cl cl${i + 1}" href="${u(`work/${cs.slug}.html`)}" tabindex="-1" style="--tint:${cs.tint}"><img src="${u(`img/cases/${cs.img}-md.webp`)}" alt="" width="600" height="600" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></a>`)}<span class="cl-dot"></span></div>`;
  const body = `
${phero(c, {
  tone: 'dark',
  crumbsList: [['Home', 'index.html'], ['Work']],
  label: 'Selected portfolio',
  title: 'Brands, websites|and apps we built',
  lede: 'Selected branding, website, e-commerce and application work delivered by the Sarira iT creative and technology team.',
  extra: `<ul class="proof" data-r style="--d:.3s"><li><b data-count="${projects.length}">${projects.length}</b><span>projects</span></li>${list(categories, (k) => `<li><b data-count="${count(k.k)}">${count(k.k)}</b><span>${esc(k.label.toLowerCase())}</span></li>`)}</ul>`,
  art: collage, accent: 'var(--g1)', cls: 'ph-work',
})}

<section class="band white" aria-labelledby="cs-h">
  <div class="wrap">
    ${secHead({ label: 'Case studies', title: 'A closer look at four projects', id: 'cs-h' })}
    <div class="feat">
      ${list(cases, (cs, i) => `<article class="feat-i${i % 2 ? ' rev' : ''}" style="--tint:${cs.tint};--ink:${cs.ink};--acc:${cs.accent}">
        <a class="feat-img" href="${u(`work/${cs.slug}.html`)}" data-cursor="View" data-r aria-label="${esc(cs.name)} case study">
          <img src="${u(`img/cases/${cs.img}.webp`)}" srcset="${u(`img/cases/${cs.img}-md.webp`)} 600w, ${u(`img/cases/${cs.img}.webp`)} 1024w" sizes="(max-width: 900px) 92vw, 620px" alt="${esc(cs.name)} shown on devices" width="1024" height="1024" loading="lazy" decoding="async">
        </a>
        <div class="feat-copy" data-r style="--d:.1s">
          <p class="feat-n">${num(i)}</p>
          <p class="ccard-meta">${esc(cs.type)} · ${esc(cs.date)}</p>
          <h3 class="h3">${esc(cs.name)}</h3>
          <p class="lead">${esc(cs.headline)}</p>
          <ul class="tags tags-soft">${list(cs.services, (k) => `<li>${esc(serviceBySlug(k).short)}</li>`)}</ul>
          <a class="btn-link" href="${u(`work/${cs.slug}.html`)}"><span>Read the case study</span>${icon.arrow}</a>
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="band tint" aria-labelledby="wall-h">
  <div class="wrap">
    ${secHead({ label: 'More brands', title: `${wall.length} more brands|we have worked with`, text: 'Logo, website, e-commerce and app projects. Filter by type, and visit the live sites where available.', id: 'wall-h' })}
    <div class="filters" role="group" aria-label="Filter projects" data-r>
      <button class="flt on" data-f="all" aria-pressed="true">All <span>${wall.length}</span></button>
      ${list(categories, (k) => `<button class="flt" data-f="${k.k}" aria-pressed="false">${esc(k.label)} <span>${count(k.k, wall)}</span></button>`)}
    </div>
    <ul class="wall" data-wall>
      ${list(wall, (p, i) => `<li class="tile${i % 7 === 0 ? ' big' : ''}" data-cats="${p.cats.join(' ')}" style="--k:${i % 12}">
        <picture>
          <source media="(max-width: 699px)" srcset="${u(p.mark)}">
          <img src="${u(i % 7 === 0 ? p.img : p.thumb)}" alt="${esc(p.name)} logo" width="${i % 7 === 0 ? 900 : 420}" height="${i % 7 === 0 ? 636 : 297}" loading="lazy" decoding="async">
        </picture>
        <div class="tile-info"><b>${esc(p.name)}</b><span>${esc(p.catLabels.join(' · '))}</span>${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">Visit site ${icon.arrowUp}</a>` : ''}</div>
      </li>`)}
    </ul>
  </div>
</section>
${cta(c, { title: 'Create the next project|in our portfolio', text: 'From brand assets and custom websites to performance marketing and enterprise software. Let’s discuss your scope.' })}`;
  return page(c, { title: 'Work', desc: `Portfolio of ${projects.length} brand, website, e-commerce and app projects by Sarira iT, with case studies.`, active: 'work', body });
}

/* ---------------------------------------------------------------- CASE */
export function casePage(c, cs, next) {
  const { u } = c;
  const body = `
<section class="chero${cs.dark ? ' is-dark' : ''}" style="--tint:${cs.tint};--ink:${cs.ink};--acc:${cs.accent}">
  <div class="wrap chero-in">
    <div class="chero-copy">
      ${crumbs(u, [['Home', 'index.html'], ['Work', 'work/index.html'], [cs.name]])}
      <p class="ccard-meta">${esc(cs.type)}</p>
      <h1 class="h1 split" data-r>${words(cs.name)}</h1>
      <p class="lead" data-r style="--d:.15s">${esc(cs.title)}</p>
      <dl class="cmeta" data-r style="--d:.25s">
        <div><dt>Client</dt><dd>${esc(cs.client)}</dd></div>
        <div><dt>Project type</dt><dd>${esc(cs.type)}</dd></div>
        <div><dt>Date</dt><dd>${esc(cs.date)}</dd></div>
        <div><dt>Website</dt><dd>${cs.siteUrl ? `<a href="${cs.siteUrl}" target="_blank" rel="noopener">${esc(cs.site)} ${icon.arrowUp}</a>` : esc(cs.site)}</dd></div>
      </dl>
    </div>
    <div class="chero-img" data-r style="--d:.1s"><img src="${u(`img/cases/${cs.img}.webp`)}" alt="${esc(cs.name)} shown on devices" width="1024" height="1024" fetchpriority="high"></div>
  </div>
</section>

<section class="band white" aria-labelledby="story-h" style="--acc:${cs.accent}">
  <div class="wrap">
    ${secHead({ label: 'The project', title: cs.headline, text: cs.story, id: 'story-h' })}
    <div class="case-grid">
      <div data-r>
        <p class="mini-h">Key deliverables</p>
        <ol class="vlist">${list(cs.deliverables, (d, i) => `<li><span class="vcheck">${icon.check}</span><span>${esc(d)}</span><span class="vn">${num(i)}</span></li>`)}</ol>
      </div>
      <div data-r style="--d:.1s">
        <p class="mini-h">Services involved</p>
        <div class="others others-sm">${list(cs.services, (k) => { const s = serviceBySlug(k); return otherService(u, s, groupOf(s.group), groupOf(s.group).name); })}</div>
      </div>
    </div>
  </div>
</section>

<section class="band dark next-band">
  <div class="wrap">
    <a class="next" href="${u(`work/${next.slug}.html`)}" style="--tint:${next.tint};--acc:${next.accent}" data-cursor="Next">
      <span class="next-copy"><small>Next case study</small><b class="h2">${esc(next.name)}</b><span>${esc(next.title)}</span></span>
      <span class="next-img"><img src="${u(`img/cases/${next.img}-md.webp`)}" alt="" width="600" height="600" loading="lazy"></span>
    </a>
  </div>
</section>
${cta(c)}`;
  return page(c, { title: `${cs.name}: ${cs.title}`, desc: cs.story, active: 'work', body, image: `img/cases/${cs.img}-og.jpg` });
}

/* ---------------------------------------------------------------- ABOUT */
export function aboutPage(c) {
  const { u } = c;
  const orbit = `<div class="orbit" aria-hidden="true">
    <span class="ring r1"></span><span class="ring r2"></span><span class="ring r3"></span>
    <div class="orbit-spin">${list(groups, (g, i) => `<span class="orb" style="--gc:${g.color};--a:${i * 90}deg"><span>${groupIcon(g.key)}<small>${esc(g.label)}</small></span></span>`)}</div>
    <span class="orbit-core"><img src="${u('img/brand/logo.webp')}" alt="" width="150" height="36"></span>
  </div>`;
  const body = `
${phero(c, {
  tone: 'light',
  crumbsList: [['Home', 'index.html'], ['About']],
  label: 'About Sarira iT',
  title: 'Creative minds.|Smart technology.|Business growth.',
  lede: 'We bring design, software and digital marketing together to help businesses solve challenges, connect with their audiences and create digital experiences that support meaningful growth.',
  actions: `<a class="btn btn-orange mag" href="${u('contact.html')}"><span>Work with us</span>${icon.arrow}</a><a class="btn btn-ghost" href="${u('work/index.html')}"><span>See our work</span></a>`,
  art: orbit, accent: 'var(--g2)', cls: 'ph-about',
})}

<section class="band white" aria-labelledby="who-h">
  <div class="wrap">
    ${secHead({
      label: 'Who we are', title: 'Creative thinking, technology that works', id: 'who-h',
      text: 'We combine design and technology to create digital experiences that connect with customers, strengthen brands and support business growth. Sarira iT is the brand of Sarira Infotech Pvt Ltd, based in Noida.',
      side: `<div class="pair"><div><b>Brand identity</b><span>Build a brand people recognise.</span></div><div><b>Digital growth</b><span>Clear plans that keep every project on track.</span></div></div>`,
    })}
    <p class="mini-h" data-r>Our core strengths</p>
    ${why3(strengths, strengthIcons)}
  </div>
</section>

<section class="band tint" aria-labelledby="off-h">
  <div class="wrap">
    ${secHead({ label: 'What we offer', title: 'Technology for real business challenges', text: 'We connect creative thinking with practical technology to solve business challenges and turn promising ideas into useful digital solutions.', id: 'off-h' })}
    <div class="others others-4">${list(groups, (o, i) => `<a class="other other-lg" href="${u(groupHref(o.key))}" style="${gs(o)}" data-r><span class="other-n">${num(i)}</span><span class="other-ic">${groupIcon(o.key)}</span><span><b>${esc(o.name)}</b><small>${esc(o.line)}</small></span>${icon.arrow}</a>`)}</div>
  </div>
</section>

${stepsBlock(phases.map((p) => ({ title: p.t, desc: p.d })), { label: 'How we work', title: 'Strategy, craft and accountable execution' })}

<section class="band white" aria-labelledby="pr-h">
  <div class="wrap">
    ${secHead({ label: 'Why choose us', title: 'Built around your vision,|backed by expertise', text: 'We bring fresh perspectives, practical expertise and dependable service to every collaboration, helping businesses navigate digital challenges with clarity and confidence.', id: 'pr-h' })}
    <ol class="prom">${list(principles, (p, i) => `<li data-r style="--d:${i * 0.08}s"><span class="prom-n">${num(i)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></li>`)}</ol>
  </div>
</section>

<section class="band dark trust" aria-labelledby="tr-h">
  <div class="wrap">${secHead({ label: 'Our clients', title: 'Trusted by 500+ founders and business owners', id: 'tr-h', light: true })}</div>
  <div class="logo-marq" aria-hidden="true"><div class="logo-row">${[0, 1].map(() => list(projects.slice(0, 20), (p) => `<img src="${u(p.thumb)}" alt="" width="210" height="148" loading="lazy">`)).join('')}</div></div>
</section>
${cta(c)}`;
  return page(c, { title: 'About', desc: 'Sarira iT brings design, software and digital marketing together to help businesses grow. Learn how we work.', active: 'about', body });
}

/* ---------------------------------------------------------------- CONTACT */
export function contactPage(c) {
  const { u } = c;
  const endpoint = process.env.ENQUIRY_ENDPOINT?.trim();
  if (endpoint && new URL(endpoint).protocol !== 'https:') throw new Error('ENQUIRY_ENDPOINT must use HTTPS');
  const body = `
<section class="ct-hero" aria-labelledby="ct-h">
  <div class="wrap ct-in">
    <div class="ct-copy">
      ${crumbs(u, [['Home', 'index.html'], ['Contact']])}
      ${lbl('Contact Sarira iT', true)}
      <h1 class="h1 split" id="ct-h" data-r aria-label="Tell us what you want to build">${words('Tell us what|you want to build')}</h1>
      <p class="lead" data-r style="--d:.15s">Tell us about your project and we’ll suggest the next steps.</p>
      <div class="actions ct-actions">
        <a class="btn btn-orange" href="#cform">Enquiry form ${icon.arrow}</a>
        <a class="btn btn-ghost" href="${company.whatsapp}" target="_blank" rel="noopener">${icon.chat} WhatsApp</a>
      </div>
      <ul class="cways" data-r style="--d:.25s">
        <li><a href="${company.phoneHref}"><span class="cw-ic">${icon.phone}</span><span><small>Call us</small>${esc(company.phone)}</span></a></li>
        <li><a href="mailto:${company.email}"><span class="cw-ic">${icon.mail}</span><span><small>Email us</small>${esc(company.email)}</span></a></li>
        <li><span><span class="cw-ic">${icon.pin}</span><span><small>Office</small>${esc(company.address)}</span></span></li>
      </ul>
    </div>
    <div class="nexts" data-r style="--d:.35s">
        <p class="mini-h">What happens next</p>
        <ol>
          <li><span>01</span><div><b>We review your brief</b><p>A consultant reads your goals and requirements.</p></div></li>
          <li><span>02</span><div><b>We get in touch</b><p>We discuss scope, priorities and timeline with you.</p></div></li>
          <li><span>03</span><div><b>You receive a tailored plan</b><p>A clear proposal with milestones and an estimate.</p></div></li>
        </ol>
    </div>
    <form class="cform" id="cform" action="${esc(endpoint || 'mailto:' + company.email)}" method="post" enctype="${endpoint ? 'multipart/form-data' : 'text/plain'}" novalidate data-r style="--d:.15s">
      <h2 class="h3" id="form-h">Let’s discuss your project</h2>
      <p class="f-intro">Fields marked * are required. It takes about a minute.</p>
      <div class="frow">
        <label class="fld"><span>Full name *</span><input id="f-name" name="name" autocomplete="name" required></label>
        <label class="fld"><span>Work email *</span><input id="f-email" name="email" type="email" autocomplete="email" required></label>
      </div>
      <div class="frow">
        <label class="fld"><span>Phone number *</span><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></label>
        <label class="fld"><span>Service needed *</span><select id="f-service" name="service" required>
          <option value="">Select a service</option>
          ${list(groups, (g) => `<optgroup label="${esc(g.name)}"><option>${esc(g.name)}: not sure yet</option>${list(servicesIn(g.key).filter((s) => !(g.key === 'design' && s.slug === 'website-design')), (s) => `<option>${esc(s.name)}</option>`)}</optgroup>`)}
          <option>Several services</option>
        </select></label>
      </div>
      <label class="fld"><span>Project details</span><textarea id="f-msg" name="message" rows="5" placeholder="What are you trying to achieve? Any timeline or budget in mind?"></textarea></label>
      <p class="f-err" id="f-err" role="alert" hidden></p>
      <div class="f-send">
        <button class="btn btn-orange mag" type="submit"><span>${endpoint ? 'Send request' : 'Open email app'}</span>${icon.arrow}</button>
        <p class="f-note">${endpoint ? 'We’ll use your details to respond to this enquiry.' : 'Review the draft and tap Send in your email app.'}</p>
      </div>
      <div class="f-ok" id="f-ok" hidden tabindex="-1">${icon.check}<div>${endpoint
        ? '<h3>Request sent</h3><p>Thanks for sharing your project. Our team will be in touch.</p>'
        : `<h3>Your draft is ready</h3><p>Tap Send in your email app. If it didn’t open, email us at <a href="mailto:${company.email}">${esc(company.email)}</a>.</p>`}</div></div>
    </form>
  </div>
</section>
${faqBlock(homeFaqs)}`;
  return page(c, { title: 'Contact', desc: `Contact Sarira iT: ${company.phone}, ${company.email}, ${company.address}.`, active: 'contact', body });
}

/* ---------------------------------------------------------------- 404 */
export function notFound(c) {
  const { u } = c;
  const body = `${phero(c, {
    tone: 'light',
    crumbsList: [['Home', 'index.html'], ['Page not found']],
    label: 'Error 404', title: 'This page could|not be found',
    lede: 'The link may be old or mistyped. These pages are a good place to continue:',
    actions: `<a class="btn btn-orange" href="${u('index.html')}"><span>Home</span>${icon.arrow}</a><a class="btn btn-ghost" href="${u('services/index.html')}"><span>Services</span></a><a class="btn btn-ghost" href="${u('work/index.html')}"><span>Work</span></a>`,
  })}`;
  return page(c, { title: 'Page not found', desc: 'Page not found.', body });
}
