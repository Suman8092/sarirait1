// Content icons: one family, 48px grid, 2.4 strokes, a soft tint and one orange accent
// (the accent echoes the orange marks in the Sarira Infotech logo).
// Colour comes from currentColor; the accent from --ia (defaults to the logo orange).

const F = 'fill="currentColor" opacity=".13"'; // soft tint
const S = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const A = 'fill="var(--ia, #ed6a21)"'; // accent fill
const AS = 'fill="none" stroke="var(--ia, #ed6a21)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';

const p = (d, a = S) => `<path d="${d}" ${a}/>`;
const c = (x, y, r, a = S) => `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
const r = (x, y, w, h, rx, a = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${a}/>`;
const both = (fn, ...args) => fn(...args, F) + fn(...args, S);

const I = {
  // ---- discovery, people, communication
  compass: () => both(c, 24, 24, 18) + p('M24 11l5.5 13h-11z', A) + p('M18.5 24h11L24 37z', 'fill="currentColor" opacity=".55"') + c(24, 24, 2, 'fill="#fff"'),
  chat: () => both(p, 'M9 8h21a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H18l-7 6v-6H9a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z') + c(13, 17.5, 1.9, 'fill="currentColor"') + c(19.5, 17.5, 1.9, 'fill="currentColor"') + c(26, 17.5, 1.9, 'fill="currentColor"') + p('M38 17h1a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-1v5l-6-5h-8', AS),
  lifebuoy: () => c(24, 24, 12.5, 'fill="none" stroke="currentColor" stroke-width="9" opacity=".13"') + c(24, 24, 18) + c(24, 24, 7.5) + p('M18.7 18.7L11.3 11.3M29.3 18.7l7.4-7.4M29.3 29.3l7.4 7.4M18.7 29.3l-7.4 7.4', 'fill="none" stroke="var(--ia, #ed6a21)" stroke-width="4.6"'),
  target: () => both(c, 22, 26, 17) + c(22, 26, 10) + c(22, 26, 3.6, A) + p('M22 26L39 9M33 9h6v6'),
  pen: () => both(p, 'M24 5l11 14-4 17H17l-4-17z') + p('M24 5v15') + c(24, 22, 2.6, A) + p('M16 42h16'),
  link: () => c(24, 24, 17, F) + p('M19 23l-5 5a5.7 5.7 0 0 0 8 8l5-5') + p('M29 25l5-5a5.7 5.7 0 0 0-8-8l-5 5') + p('M19.5 28.5l9-9', AS),
  user: () => both(c, 22, 16, 7) + p('M8 41c1-8 7-12.5 14-12.5 3 0 5.6.8 7.7 2.2') + p('M32 28l10 4.2-4.3 1.6L36 38.4z', A),
  users: () => both(c, 18, 15, 6.5) + c(33, 17, 5.5) + p('M5 40c1-7.5 6.5-11.5 13-11.5S30 32.5 31 40') + p('M31 27.5c6 .2 10.5 4 11.5 10', AS),
  meet: () => both(r, 4, 8, 40, 30, 5) + p('M4 16h40') + c(9.5, 12, 1.4, 'fill="currentColor"') + c(14, 12, 1.4, 'fill="currentColor"') + c(24, 24.5, 4.2, A) + p('M15.5 37c1.2-4.2 4.5-6.5 8.5-6.5s7.3 2.3 8.5 6.5') + p('M18 43h12'),
  call: () => both(p, 'M13 6l6.5 1.2 2.8 8-4.3 3.2c2.2 5 6 8.8 11 11l3.2-4.3 8 2.8L41.5 34c.2 3.3-2.3 5.7-5.5 5.6C20.8 39 9 27.2 8.4 12c-.1-3.2 2.3-5.8 4.6-6z') + p('M29 8a11 11 0 0 1 11 11M29 14.5a4.5 4.5 0 0 1 4.5 4.5', AS),
  heart: () => both(p, 'M24 40S7 30 7 18.5a8.5 8.5 0 0 1 17-3 8.5 8.5 0 0 1 17 3C41 30 24 40 24 40z') + p('M13.5 17a4.5 4.5 0 0 1 4.5-4.5', AS),

  // ---- design & media
  eye: () => both(p, 'M4 24c5-9.3 12-14 20-14s15 4.7 20 14c-5 9.3-12 14-20 14S9 33.3 4 24z') + c(24, 24, 7, A) + c(26.5, 21.5, 2.2, 'fill="#fff"'),
  layers: () => both(p, 'M24 7L6 16l18 9 18-9z') + p('M6 24.5l18 9 18-9') + p('M6 33l18 9 18-9', AS),
  ruler: () => `<g transform="rotate(-38 24 24)">${both(r, 4, 16.5, 40, 15, 3)}${p('M11 16.5v5M17 16.5v8M23 16.5v5M29 16.5v8M35 16.5v5')}${p('M17 16.5v8', AS)}</g>`,
  palette: () => both(p, 'M24 6C13.5 6 6 13.8 6 23c0 9 7 16 15 16 3 0 4.3-2.2 3.2-4.4-1.3-2.8.7-5.6 3.8-5.6h5C38 29 42 25.5 42 20 42 12 34 6 24 6z') + c(15.5, 21, 3, A) + c(21.5, 13.5, 2.8, 'fill="currentColor"') + c(31, 13.5, 2.8, 'fill="currentColor" opacity=".55"') + c(35.5, 21, 3, A),
  printer: () => p('M14 18V7h20v11') + both(r, 5, 18, 38, 16, 4) + r(14, 29, 20, 13, 1.5, 'fill="#fff" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"') + p('M18.5 34h11M18.5 38h7') + c(36, 24, 2.3, A),
  leaflet: () => both(p, 'M5 12l12.7-4.5L30.3 12 43 7.5v28L30.3 40l-12.6-4.5L5 40z') + p('M17.7 7.5v28M30.3 12v28') + c(24, 22, 3.4, A) + p('M9.5 18h4M9.5 23h3M34.5 20h4M34.5 25h3'),
  timer: () => both(c, 24, 27, 15.5) + p('M19.5 5.5h9M24 5.5v6M37 14l2.8-2.8') + p('M24 27v-9', AS) + c(24, 27, 2.2, 'fill="currentColor"'),
  box: () => both(p, 'M24 6l17 8.5-17 8.5-17-8.5z') + p('M7 14.5v19L24 42l17-8.5v-19M24 23v19') + p('M15.5 10.2l17 8.5v6.5', AS),
  scale: () => p('M24 9v30M15 40h18M8 14h32') + both(p, 'M2.5 27a5.5 5.5 0 0 0 11 0z') + p('M8 14l-5.5 13M8 14l5.5 13') + p('M34.5 27a5.5 5.5 0 0 0 11 0z', A) + p('M40 14l-5.5 13M40 14l5.5 13') + c(24, 8, 2.6, A),
  play: () => both(r, 4, 7, 40, 28, 5) + p('M20.5 14.5l10 6.5-10 6.5z', A) + p('M17 41h14M24 35v6'),
  split: () => c(10, 24, 5.5, A) + p('M15.5 24H21M21 24l9-12.5M21 24l9 12.5M21 24h9') + both(r, 30, 6.5, 13, 10, 2.5) + both(r, 30, 19, 13, 10, 2.5) + both(r, 30, 31.5, 13, 10, 2.5),
  repeat: () => c(24, 24, 11, F) + p('M10 21.5A14.5 14.5 0 0 1 35 13.5l2 2') + p('M37.5 8v8h-8') + p('M38 26.5A14.5 14.5 0 0 1 13 34.5l-2-2') + p('M10.5 40v-8h8') + c(24, 24, 3.6, A),
  badge: () => both(c, 24, 19, 12.5) + p('M17 29.5L14 43l10-5 10 5-3-13.5') + p('M18.5 19l4 4 7.5-8', AS),
  book: () => both(p, 'M24 12.5c-5-3.2-11-4.3-18-3.5v28c7-.8 13 .3 18 3.5 5-3.2 11-4.3 18-3.5V9c-7-.8-13 .3-18 3.5z') + p('M24 12.5v28') + p('M30 10.5v10.5l3.2-2.2 3.3 2.2V9.5', A),
  doc: () => r(14, 4, 24, 31, 3, 'fill="none" stroke="currentColor" stroke-width="2.4" opacity=".4"') + p('M8 10h18l8 8v25H8z', 'fill="#fff"') + both(p, 'M8 10h18l8 8v25H8z') + p('M26 10v8h8') + p('M13 27h15M13 33h10') + p('M13 21h7', AS),

  // ---- development & technology
  globe: () => both(c, 24, 24, 17.5) + `<ellipse cx="24" cy="24" rx="7.5" ry="17.5" ${S}/>` + p('M6.5 24h35M9 15h30M9 33h30') + c(40, 9, 3.6, A),
  puzzle: () => both(p, 'M8 13h9a4 4 0 1 1 8 0h9v9a4 4 0 1 1 0 8v9h-9a4 4 0 1 0-8 0H8v-9a4 4 0 1 0 0-8z') + c(40.5, 8, 3.2, A),
  shield: () => both(p, 'M24 5l15.5 6v11.5C39.5 32.5 33 39.5 24 43 15 39.5 8.5 32.5 8.5 22.5V11z') + p('M16.8 23.5l5 5 9.5-10', AS),
  sheet: () => both(r, 7, 6, 34, 36, 4) + p('M7 15.5h34M7 25h34M7 34h34M19 15.5V42') + r(21.5, 17.8, 17, 5, 1.4, A),
  database: () => `<ellipse cx="24" cy="11" rx="15" ry="5.5" ${F}/><ellipse cx="24" cy="11" rx="15" ry="5.5" ${S}/>` + p('M9 11v26c0 3 6.7 5.5 15 5.5s15-2.5 15-5.5V11') + p('M9 20c0 3 6.7 5.5 15 5.5s15-2.5 15-5.5', AS) + p('M9 28.5c0 3 6.7 5.5 15 5.5s15-2.5 15-5.5'),
  fingerprint: () => c(24, 25, 18, F) + p('M13 37c-2-4-3-8.3-3-13a14 14 0 0 1 28 0') + p('M18.5 41c-2-5-3-10.3-3-16.5a8.5 8.5 0 0 1 17 0c0 6.2-1 11.5-3 16.5') + p('M24 24.5c0 7.3-1 12.5-3 17', AS) + p('M38 30c-.4 3.3-1 6.3-2 9'),
  phone: () => both(r, 13.5, 4.5, 21, 39, 5) + p('M21 10h6M19 18h10M19 23.5h7') + c(24, 37.5, 2.3, A),
  bell: () => both(p, 'M12 34V22a12 12 0 0 1 24 0v12l3.5 3.5h-31z') + p('M19.5 41.5a4.8 4.8 0 0 0 9 0') + c(36, 11, 5, A),
  wrench: () => both(p, 'M31 5.5a10.5 10.5 0 0 0-9.6 14.2L7 34a4.2 4.2 0 0 0 6 6l14.3-14.4A10.5 10.5 0 0 0 41.5 16l-6.3 6.3-6.6-2-1.9-6.5z') + c(10.4, 37.1, 2.2, A),
  cart: () => p('M12 15h29l-4.2 15H15.3z', F) + p('M4 8h5.5l5.8 22h21.5l4.2-15H12') + c(18, 38.5, 3.2) + c(33.5, 38.5, 3.2, A),
  moon: () => both(p, 'M31 7a17 17 0 1 0 10.5 26A13.5 13.5 0 0 1 31 7z') + p('M36 9v7M32.5 12.5h7', AS),
  sync: () => c(24, 24, 10, F) + p('M38.5 20A15 15 0 0 0 10.5 15') + p('M9.5 7.5v8h8') + p('M9.5 28a15 15 0 0 0 28 5') + p('M38.5 40.5v-8h-8', AS),
  portal: () => both(r, 19, 6, 22, 36, 3) + c(35, 25, 1.8, 'fill="currentColor"') + p('M5 24h20M19 17.5l6.5 6.5-6.5 6.5', AS),
  key: () => both(c, 16, 24, 9.5) + c(16, 24, 3.2, A) + p('M25.5 24H43M37 24v6.5M42.5 24v4.5'),
  bolt: () => p('M27 4L9.5 27.5h12.5L19 44l19.5-25.5H26z', 'fill="var(--ia, #ed6a21)" opacity=".9"') + p('M27 4L9.5 27.5h12.5L19 44l19.5-25.5H26z'),

  // ---- growth & marketing
  magnet: () => both(p, 'M9 7h9v15a6 6 0 0 0 12 0V7h9v15a15 15 0 0 1-30 0z') + p('M9 7h9v6.5H9zM30 7h9v6.5h-9z', A),
  coins: () => `<ellipse cx="19" cy="13" rx="12" ry="5" ${F}/><ellipse cx="19" cy="13" rx="12" ry="5" ${S}/>` + p('M7 13v8.5c0 2.8 5.4 5 12 5M7 21.5V30c0 2.8 5.4 5 12 5M31 13v6') + c(34, 32, 9, A) + c(34, 32, 4.6, 'fill="none" stroke="#fff" stroke-width="2"'),
  nodes: () => p('M12 14h24M12 14l12 21M36 14L24 35') + both(c, 12, 14, 6) + both(c, 36, 14, 6) + c(24, 35, 6.5, A),
  search: () => both(c, 21, 21, 13) + p('M30.5 30.5L41 41', 'fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"') + p('M14.5 19a6.5 6.5 0 0 1 6.5-6.5', AS),
  chart: () => p('M7 7v34h34') + r(13.5, 27, 6, 10, 1.5, F) + r(13.5, 27, 6, 10, 1.5) + r(23, 20, 6, 17, 1.5, F) + r(23, 20, 6, 17, 1.5) + r(32.5, 11, 6, 26, 1.5, A),
  feed: () => both(r, 12, 3.5, 23, 41, 5.5) + r(16.5, 10, 14, 9.5, 2.5, A) + r(16.5, 22.5, 14, 9.5, 2.5, 'fill="currentColor" opacity=".3"') + p('M16.5 37h14') + p('M41 15v17M38 29l3 3 3-3'),
  calendar: () => both(r, 6, 9, 36, 32, 5) + p('M6 18h36M16 5v8M32 5v8') + c(15, 25.5, 1.7, 'fill="currentColor"') + c(24, 25.5, 1.7, 'fill="currentColor"') + c(15, 33.5, 1.7, 'fill="currentColor"') + c(24, 33.5, 1.7, 'fill="currentColor"') + r(29.5, 29.5, 8, 8, 1.8, A),
  funnel: () => both(p, 'M6 8h36L28.5 25.5V38l-9 4.5v-17z') + p('M12.5 14.5h23', AS),
  thermo: () => both(p, 'M20 28.5V9a4 4 0 0 1 8 0v19.5a8.5 8.5 0 1 1-8 0z') + p('M24 18v14', 'fill="none" stroke="var(--ia, #ed6a21)" stroke-width="4" stroke-linecap="round"') + c(24, 35.5, 4.4, A) + p('M33 11h5M33 17h5M33 23h5'),
  inbox: () => both(p, 'M6 27l6-16h24l6 16v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z') + p('M6 27h10l3 5h10l3-5h10') + p('M24 5v14M19 14.5l5 5 5-5', AS),
  clock: () => both(c, 24, 24, 17.5) + p('M24 13.5V24') + p('M24 24l7.5 5', AS) + c(24, 24, 2.3, A) + p('M24 7.5v2.5M40.5 24H38M24 40.5V38M7.5 24H10'),
  trend: () => p('M6 35l9-9.5 7 6.5 14-15.5V41H6z', F) + p('M6 35l9-9.5 7 6.5 14-15.5') + p('M29.5 16.5H36v6.5', AS),
  pulse: () => both(r, 4, 7, 40, 29, 5) + p('M9.5 23h7l3.5-7.5 5 14 3.5-6.5h10', AS) + p('M17 42h14M24 36v6'),

  // ---- systems & operations
  columns: () => both(r, 5, 13, 10, 28, 5) + both(r, 19, 7, 10, 34, 5) + r(33, 16, 10, 25, 5, A),
  branch: () => p('M12 40V8M12 31c0-6 5-9 12-9h7M12 19c0-4.5 4.5-7 10-7h11') + both(c, 12, 8, 4.2) + both(c, 33, 22, 4.2) + c(36, 12, 4.4, A) + both(c, 12, 40, 4.2),
  drop: () => both(p, 'M5 17h38c0 12.5-8.4 21-19 21S5 29.5 5 17z') + p('M24 17l-3.5 7 5 4.5-2.5 6') + c(21, 44, 2.6, A),
  receipt: () => both(p, 'M11 4.5h26v39l-4.3-3-4.4 3-4.3-3-4.4 3-4.3-3-4.3 3z') + p('M17 13h14M17 20h14') + p('M17 27h8', AS) + c(30, 33, 2, 'fill="currentColor"'),
  percent: () => c(24, 24, 17.5, F) + p('M15 33L33 15', 'fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"') + c(16.5, 16.5, 4.2) + c(31.5, 31.5, 4.2, A),
  wallet: () => p('M7 14a4 4 0 0 1 4-4h22v4.5') + both(r, 6, 14, 36, 26, 5) + p('M42 21.5h-8a5.5 5.5 0 0 0 0 11h8') + c(34, 27, 2.4, A),
  house: () => p('M5 22.5L24 7l19 15.5') + both(p, 'M10 19.5V41h28V19.5') + p('M20 41V29.5h8V41', A),
  graduate: () => both(p, 'M24 9L3.5 18.5 24 28l20.5-9.5z') + p('M12 23v9c3.5 3.5 7.5 5 12 5s8.5-1.5 12-5v-9') + p('M40.5 20.5v11', AS) + c(40.5, 33.5, 2.4, A),
  factory: () => both(p, 'M5 41V20l10 6v-6l10 6v-6l10 6V8h8v33z') + r(10, 32, 5, 4, 1, A) + r(20, 32, 5, 4, 1) + r(30, 32, 5, 4, 1),
};

export const ICONS = Object.keys(I).filter((k) => I[k]() !== '');

export function ico(name, cls = '') {
  const body = I[name] ? I[name]() : '';
  return `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`;
}

// One icon per "why" point, in the order they appear in services.mjs
export const whyIcons = {
  design: ['eye', 'layers', 'ruler'],
  develop: ['globe', 'puzzle', 'shield'],
  growth: ['magnet', 'coins', 'nodes'],
  systems: ['sheet', 'database', 'fingerprint'],
  'website-design': ['meet', 'clock', 'doc'],
  'logo-branding': ['repeat', 'badge', 'book'],
  'print-design': ['printer', 'leaflet', 'palette'],
  'packaging-product-design': ['timer', 'box', 'scale'],
  'video-production': ['play', 'heart', 'split'],
  'web-applications': ['sheet', 'puzzle', 'user'],
  'ecommerce-development': ['cart', 'moon', 'sync'],
  'mobile-apps': ['phone', 'bell', 'wrench'],
  'google-ads': ['search', 'coins', 'chart'],
  'social-media-marketing': ['feed', 'calendar', 'target'],
  'lead-generation': ['funnel', 'thermo', 'bolt'],
  'email-marketing': ['key', 'clock', 'inbox'],
  'crm-solutions': ['drop', 'eye', 'heart'],
  'erp-solutions': ['columns', 'branch', 'pulse'],
  'billing-systems': ['receipt', 'percent', 'trend'],
  'school-management': ['doc', 'chat', 'wallet'],
  'real-estate-apps': ['house', 'bolt', 'key'],
  'b2b-applications': ['call', 'users', 'portal'],
};

// One icon per service, used wherever a service is listed
export const serviceIcons = {
  'website-design': 'meet', 'logo-branding': 'pen', 'print-design': 'printer', 'packaging-product-design': 'box',
  'video-production': 'play', 'web-applications': 'pulse', 'ecommerce-development': 'cart', 'mobile-apps': 'phone',
  'google-ads': 'search', 'social-media-marketing': 'heart', 'lead-generation': 'funnel', 'email-marketing': 'inbox',
  'crm-solutions': 'users', 'erp-solutions': 'database', 'billing-systems': 'receipt', 'school-management': 'graduate',
  'real-estate-apps': 'house', 'b2b-applications': 'factory',
};

// Principles, strengths
export const principleIcons = ['compass', 'chat', 'lifebuoy'];
export const strengthIcons = ['target', 'pen', 'link'];
