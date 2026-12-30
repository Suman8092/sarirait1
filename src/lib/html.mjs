// Small helpers shared by every view.

export const esc = (s) =>
  String(s ?? '').replace(/(\w)'(\w)/g, '$1’$2').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Splits a heading into word spans so CSS can reveal it word by word.
// A "|" marks a hand-set line break, used from tablet width up (hidden on phones).
export const words = (s) => {
  let i = 0;
  return esc(s)
    .split(/\s*\|\s*/)
    .map((line) => line.split(' ').map((w) => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' '))
    .join(' <br class="lb">');
};
// Plain text of a heading that may contain "|" breaks
export const plain = (s) => String(s).replace(/\s*\|\s*/g, ' ');

export const list = (arr, fn) => arr.map(fn).join('');

// Splits "A, B, and C." style sentences into tidy chips.
export const chips = (s) =>
  String(s || '')
    .replace(/\.$/, '')
    .split(/,\s*(?![^()]*\))/)
    .map((x) => x.replace(/^and\s+/i, '').trim())
    .filter(Boolean);

const i = (d, extra = '') =>
  `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"${extra}>${d}</svg>`;

export const icon = {
  arrow: i('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowUp: i('<path d="M7 17 17 7M8 7h9v9"/>'),
  chevron: i('<path d="m6 9 6 6 6-6"/>'),
  plus: i('<path d="M12 5v14M5 12h14"/>'),
  check: i('<path d="m5 12.5 4.2 4.2L19 7"/>'),
  phone: i('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  mail: i('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  chat: i('<path d="M21 12a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4Z"/><path d="M8 10h8M8 14h5"/>'),
  pin: i('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  play: i('<path d="M8 5.5v13l10.5-6.5z"/>'),
  pause: i('<path d="M8 5v14M16 5v14"/>'),
  prev: i('<path d="M15 6l-6 6 6 6"/>'),
  next: i('<path d="m9 6 6 6-6 6"/>'),
  facebook: `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.6V21z"/></svg>`,
  instagram: i('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
  x: `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3.5h3l-6.6 7.5 7.8 9.5h-6.1l-4.8-6-5.4 6h-3l7.1-8L2.2 3.5h6.2l4.3 5.5zm-1 15.2h1.7L7.3 5.2H5.5z"/></svg>`,
};

export const btn = (href, label, cls = '', ic = icon.arrow) =>
  `<a class="btn ${cls}" href="${href}"><span>${esc(label)}</span>${ic}</a>`;
