// Animated SVG illustrations. Motion comes from CSS classes in site.css
// (fl float, pu pulse, dr draw, gr grow-up, gx grow-right, po pop, sp spin, fw flow, bl blink, sl slide, fd fade, mvx move-x)
// and from SMIL <animateMotion> for things travelling along paths. JS pauses everything off-screen.

const C = {
  n: '#0c1c3a', n2: '#173262', b: '#1561b8', s: '#9cc6f2', p: '#e7f0fa', w: '#ffffff',
  c: '#ed6a21', g: '#0f9f74', v: '#6a4fd8', y: '#f6b73c', l: '#d8e2ee', m: '#8792aa', cy: '#00aeef', mg: '#ec008c',
};

const sv = (o) => (o ? ` style="${Object.entries(o).map(([k, x]) => `--${k}:${x}`).join(';')}"` : '');
const A = (cls, o) => `class="${cls}"${sv(o)}`;
const R = (x, y, w, h, r, f, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${ex ? ' ' + ex : ''}/>`;
const shade = (x, y, w, h, r) => `<rect x="${x + 5}" y="${y + 9}" width="${w}" height="${h}" rx="${r}" fill="${C.n}" opacity=".13"/>`;
const panel = (x, y, w, h, r = 14, f = C.w, ex = '') => shade(x, y, w, h, r) + R(x, y, w, h, r, f, `stroke="${f === C.w ? C.l : 'none'}" stroke-width="1.5" ${ex}`);
const bar = (x, y, w, f = C.l, h = 6, ex = '') => R(x, y, w, h, h / 2, f, ex);
const T = (x, y, s, size = 12, f = C.n, ex = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" font-family="Sora, sans-serif"${/font-weight/.test(ex) ? '' : ' font-weight="600"'} ${ex}>${s}</text>`;
const dots3 = (x, y) => [C.c, C.y, C.g].map((f, i) => `<circle cx="${x + i * 11}" cy="${y}" r="3.4" fill="${f}"/>`).join('');
const browser = (x, y, w, h, inner = '') =>
  panel(x, y, w, h, 14) + `<path d="M${x} ${y + 28}h${w}" stroke="${C.l}" stroke-width="1.5"/>` + dots3(x + 15, y + 14) + bar(x + 56, y + 10, Math.min(150, w - 90), C.p, 8) + inner;
const phone = (x, y, w, h, inner = '', ex = '') =>
  `<g ${ex}>${shade(x, y, w, h, 20)}${R(x, y, w, h, 20, C.n)}${R(x + 6, y + 16, w - 12, h - 26, 13, C.w)}${bar(x + w / 2 - 12, y + 7, 24, '#2c4170', 4)}${inner}</g>`;
const glow = (col, cx = 280, cy = 220, r = 205) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" opacity=".12"/><circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.6)}" fill="${col}" opacity=".1"/>`;
const svg = (label, body, vb = '0 0 560 440', ex = '') =>
  `<svg class="art" viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" ${ex}>${body}</svg>`;

// Travels along a path, visible only between fractions [a, b] of the cycle.
const mv = (path, { dur = 8, a = 0.01, b = 0.99, r = 5, f = C.c, begin = 0, shape } = {}) => {
  const kt = `0;${a};${b};1`;
  const op = `<animate attributeName="opacity" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${a};${(a + 0.005).toFixed(3)};${b};${(b + 0.005).toFixed(3)};1"/>`;
  const am = `<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}" keyPoints="0;0;1;1" keyTimes="${kt}" calcMode="linear"/>`;
  return shape ? `<g opacity="0">${shape}${am}${op}</g>` : `<circle r="${r}" fill="${f}" opacity="0">${am}${op}</circle>`;
};
// Continuous loop along a path
const loop = (path, { dur = 3, r = 4, f = C.c, begin = 0, shape, rot = '' } = {}) => {
  const am = `<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}"${rot ? ` rotate="${rot}"` : ''}/>`;
  return shape ? `<g>${shape}${am}</g>` : `<circle r="${r}" fill="${f}">${am}</circle>`;
};
const flowPath = (d, col = C.s, w = 2, o = 0.9) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${o}" ${A('fw')}/>`;
const drawPath = (d, col, w, vars, ex = '') => `<path d="${d}" pathLength="1" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${A('dr', vars)} ${ex}/>`;
const cursor = (path, dur, a, b, begin = 0) =>
  mv(path, { dur, a, b, begin, shape: `<path d="M0 0 L0 17 L4.5 13 L8 20 L11 18.5 L7.6 11.8 L13 11.5 Z" fill="${C.n}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>` });
const gear = (cx, cy, r, n = 8, f = C.b) => {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a1 = (Math.PI * i) / n, a2 = (Math.PI * (i + 1)) / n, rr = i % 2 ? r * 0.78 : r;
    d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a1)).toFixed(1)} ${(cy + rr * Math.sin(a1)).toFixed(1)} L${(cx + rr * Math.cos(a2)).toFixed(1)} ${(cy + rr * Math.sin(a2)).toFixed(1)} `;
  }
  return `<path d="${d}Z" fill="${f}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.34}" fill="#fff"/>`;
};
const heart = (x, y, s = 1, f = C.c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -3 C -2 -8, -10 -7, -10 -1 C -10 4, -3 8, 0 11 C 3 8, 10 4, 10 -1 C 10 -7, 2 -8, 0 -3Z" fill="${f}"/>`;
const env = (x, y, w = 34, h = 24, f = C.w, s = C.b) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}" stroke="${s}" stroke-width="2"/><path d="M${x + 2} ${y + 3} L${x + w / 2} ${y + h * 0.58} L${x + w - 2} ${y + 3}" fill="none" stroke="${s}" stroke-width="2" stroke-linejoin="round"/></g>`;
const pin = (x, y, f = C.b, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C -12 -14, -12 -30, 0 -30 C 12 -30, 12 -14, 0 0Z" fill="${f}"/><circle cx="0" cy="-19" r="4.5" fill="#fff"/></g>`;
const avatar = (x, y, r = 9, f = C.s) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${x}" cy="${y - r * 0.18}" r="${r * 0.36}" fill="#fff" opacity=".9"/>`;
const check = (x, y, r = 11, f = C.g, vars) => `<g ${A('po', vars)}><circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><path d="M${x - r * 0.42} ${y} l${r * 0.3} ${r * 0.32} l${r * 0.56} ${-r * 0.62}" fill="none" stroke="#fff" stroke-width="${Math.max(2, r * 0.2)}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const iso = (x, y, w, f1 = C.p, f2 = C.s, f3 = C.b, h = w * 0.8) =>
  `<polygon points="${x},${y} ${x + w},${y + w / 2} ${x},${y + w} ${x - w},${y + w / 2}" fill="${f1}"/>` +
  `<polygon points="${x - w},${y + w / 2} ${x},${y + w} ${x},${y + w + h} ${x - w},${y + w / 2 + h}" fill="${f2}"/>` +
  `<polygon points="${x},${y + w} ${x + w},${y + w / 2} ${x + w},${y + w / 2 + h} ${x},${y + w + h}" fill="${f3}"/>`;

/* ------------------------------------------------------------------ HOME HERO */
export function heroArt() {
  const t = '9s', D = 9;
  const v = (d) => ({ t, d: d + 's' });
  const design = `<g class="zone" data-zone="design"><g data-depth="10">
    <rect class="zr" fill="none" x="6" y="26" width="258" height="200" rx="24"/>
    ${panel(20, 40, 230, 172, 18)}
    ${bar(36, 56, 54, C.p, 8)}${bar(96, 56, 28, C.p, 8)}
    <circle cx="104" cy="138" r="46" fill="none" stroke="${C.s}" stroke-width="1.3" stroke-dasharray="4 5"/>
    <path d="M52 138h104M104 86v104" stroke="${C.s}" stroke-width="1.1" stroke-dasharray="3 5"/>
    ${drawPath('M70 168 C 66 118, 122 98, 142 128 C 158 152, 128 182, 98 162', C.n, 10, { t, e: 'linear' })}
    <circle ${A('po', v(1.3))} cx="152" cy="94" r="11" fill="${C.b}"/>
    ${[[70, 168], [142, 128], [98, 162]].map(([x, y], i) => `<rect ${A('po', v(0.3 + i * 0.6))} x="${x - 4}" y="${y - 4}" width="8" height="8" fill="#fff" stroke="${C.b}" stroke-width="1.6"/>`).join('')}
    ${[C.n, C.b, C.s, C.c].map((f, i) => `<circle ${A('po', v(1.6 + i * 0.18))} cx="222" cy="${92 + i * 26}" r="9" fill="${f}"/>`).join('')}
    ${mv('M70 168 C 66 118, 122 98, 142 128 C 158 152, 128 182, 98 162', { dur: D, a: 0.01, b: 0.4, shape: `<circle r="6" fill="#fff" stroke="${C.c}" stroke-width="2.6"/>` })}
  </g></g>`;

  const build = `<g class="zone" data-zone="build"><g data-depth="18">
    <rect class="zr" fill="none" x="262" y="8" width="334" height="306" rx="24"/>
    ${browser(272, 22, 300, 214)}
    <circle ${A('po', v(3.1))} cx="296" cy="67" r="7" fill="${C.b}"/>
    ${[0, 1, 2].map((i) => bar(462 + i * 32, 64, 22, C.l, 6)).join('')}
    ${R(288, 84, 268, 80, 12, C.p)}
    <g ${A('sl', { ...v(3.3), x: '-14px' })}>${bar(304, 102, 134, C.n, 11)}</g>
    <g ${A('sl', { ...v(3.5), x: '-14px' })}>${bar(304, 121, 96, C.m, 6)}</g>
    <g ${A('po', v(3.7))}>${R(304, 138, 66, 17, 8.5, C.c)}</g>
    <circle ${A('po', v(3.6))} cx="510" cy="124" r="27" fill="${C.s}"/>
    <circle ${A('po', v(3.75))} cx="524" cy="114" r="9" fill="#fff" opacity=".8"/>
    ${[0, 1, 2].map((i) => `<g ${A('gr', v(3.9 + i * 0.15))}>${R(288 + i * 90, 176, 80, 48, 10, C.p)}${bar(298 + i * 90, 190, 44, C.s, 6)}${bar(298 + i * 90, 202, 58, C.l, 5)}</g>`).join('')}
    ${cursor('M470 214 C 430 200, 360 170, 334 150', D, 0.47, 0.55)}
    <circle ${A('po', v(5))} cx="337" cy="147" r="13" fill="none" stroke="${C.c}" stroke-width="2"/>
    ${phone(494, 128, 98, 180, `
      <g ${A('po', v(5.4))}>${R(504, 150, 78, 20, 10, C.n)}${bar(516, 157, 40, '#fff', 6)}</g>
      ${[0, 1, 2, 3].map((i) => `<g ${A('sl', { ...v(4.2 + i * 0.2), x: '18px' })}><circle cx="513" cy="${188 + i * 27}" r="8" fill="${[C.s, C.c, C.g, C.y][i]}"/>${bar(526, 184 + i * 27, 44, C.l, 7)}</g>`).join('')}`)}
  </g></g>`;

  const grow = `<g class="zone" data-zone="grow"><g data-depth="14">
    <rect class="zr" fill="none" x="6" y="250" width="284" height="222" rx="24"/>
    ${panel(20, 262, 256, 196, 18)}
    ${bar(36, 280, 70, C.p, 8)}
    ${[[C.b, 'M-4 -4 a4.5 4.5 0 1 1 0.1 0 M3 3 l4 4'], [C.c, ''], [C.g, '']].map(([f, g], i) => {
      const y = 312 + i * 40;
      const glyph = i === 0 ? `<circle cx="${41}" cy="${y - 1}" r="4.2" fill="none" stroke="#fff" stroke-width="2"/><path d="M44 ${y + 2} l3.5 3.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` : i === 1 ? heart(43, y - 1, 0.5, '#fff') : `<rect x="36" y="${y - 5}" width="14" height="10" rx="2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M37 ${y - 4} l6 4.5 l6 -4.5" fill="none" stroke="#fff" stroke-width="1.6"/>`;
      return `<circle cx="43" cy="${y}" r="12" fill="${f}"/>${glyph}${bar(62, y - 3, 30, C.l, 6)}`;
    }).join('')}
    ${flowPath('M95 312 C 112 312, 112 360, 124 372')}${flowPath('M95 352 C 108 352, 112 372, 124 380')}${flowPath('M95 392 C 108 392, 112 388, 124 386')}
    <path d="M118 440 H262" stroke="${C.l}" stroke-width="1.5"/>
    ${[30, 46, 38, 66, 92].map((h, i) => `<rect ${A('gr', v(5.6 + i * 0.14))} x="${124 + i * 27}" y="${440 - h}" width="17" height="${h}" rx="4" fill="${i === 4 ? C.g : C.s}"/>`).join('')}
    ${drawPath('M132 398 L159 380 L186 388 L213 360 L240 332', C.g, 3, { ...v(5.8), e: 'ease' })}
    <circle ${A('pu', { t: '2.2s' })} cx="240" cy="332" r="6" fill="${C.g}"/>
  </g></g>`;

  const auto = `<g class="zone" data-zone="auto"><g data-depth="22">
    <rect class="zr" fill="none" x="294" y="262" width="300" height="230" rx="24"/>
    ${flowPath('M366 358 C 366 420, 430 456, 482 456', C.v, 2, 0.6)}${flowPath('M514 394 L 514 430', C.v, 2, 0.6)}${flowPath('M442 421 C 462 421, 466 446, 484 450', C.v, 2, 0.6)}
    ${panel(304, 276, 126, 82, 14)}
    ${[0, 1, 2].map((i) => R(314 + i * 38, 298, 32, 50, 6, C.p) + bar(318 + i * 38, 290, 18, C.l, 4)).join('')}
    ${R(318, 318, 24, 12, 4, C.s)}${R(356, 304, 24, 12, 4, C.s)}${R(394, 318, 24, 12, 4, C.g)}
    <g class="kb">${R(318, 304, 24, 12, 4, C.c)}</g>
    ${panel(452, 316, 124, 78, 14)}
    ${R(468, 342, 20, 20, 4, C.s)}${R(490, 342, 20, 20, 4, C.b)}${R(479, 326, 20, 16, 4, C.p)}${bar(520, 340, 42, C.l, 6)}${bar(520, 354, 30, C.l, 6)}
    ${panel(330, 384, 112, 76, 14)}
    ${bar(344, 400, 50, C.n, 7)}${bar(344, 416, 70, C.l, 5)}${bar(344, 428, 58, C.l, 5)}${bar(344, 440, 40, C.l, 5)}
    ${check(420, 408, 10, C.g, v(7.6))}
    <g class="fl" style="--y:-5px;--t:3s">
      <ellipse cx="514" cy="456" rx="30" ry="9" fill="${C.v}"/><rect x="484" y="456" width="60" height="26" fill="${C.v}"/>
      <ellipse cx="514" cy="482" rx="30" ry="9" fill="#5a3fc6"/><ellipse cx="514" cy="456" rx="30" ry="9" fill="#a996ee"/>
      <path d="M484 468 a30 9 0 0 0 60 0" fill="none" stroke="#a996ee" stroke-width="2"/>
    </g>
    ${loop('M366 358 C 366 420, 430 456, 482 456', { dur: 2.6, f: C.v, r: 4 })}
    ${loop('M514 394 L 514 430', { dur: 1.6, f: C.v, r: 4, begin: -0.6 })}
    ${loop('M442 421 C 462 421, 466 446, 484 450', { dur: 2, f: C.v, r: 4, begin: -1 })}
  </g></g>`;

  // Connections between zones: brand -> site, site -> growth, growth -> CRM
  const links = `
    ${flowPath('M152 94 C 196 24, 252 24, 296 67', C.s, 1.6, 0.5)}
    ${flowPath('M337 160 C 336 246, 226 236, 206 300', C.s, 1.6, 0.5)}
    ${flowPath('M240 332 C 272 306, 292 300, 318 304', C.s, 1.6, 0.5)}
    ${mv('M152 94 C 196 24, 252 24, 296 67', { dur: D, a: 0.25, b: 0.34, r: 7, f: C.b })}
    ${mv('M337 160 C 336 246, 226 236, 206 300', { dur: D, a: 0.56, b: 0.63, r: 6, f: C.c })}
    ${mv('M240 332 C 272 306, 292 300, 318 304', { dur: D, a: 0.8, b: 0.85, r: 6, f: C.g })}`;

  const labels = [
    ['design', 30, 28, 'Design', 'var(--g1)', 64],
    ['build', 506, 10, 'Build', 'var(--g2)', 56],
    ['grow', 30, 250, 'Grow', 'var(--g3)', 54],
    ['auto', 318, 264, 'Automate', 'var(--g4)', 80],
  ].map(([z, x, y, s, f, w]) => `<g class="zl" data-for="${z}"><rect x="${x}" y="${y - 12}" width="${w}" height="24" rx="12" fill="${f}"/>${T(x + w / 2, y + 4.5, s, 12, '#fff', 'text-anchor="middle"')}</g>`).join('');

  return svg('Illustration: a brand mark is designed, becomes a website and app, brings in customers, and flows into business systems', `${links}${design}${grow}${build}${auto}${labels}`, '0 0 600 500', 'data-hero="1"');
}

/* ------------------------------------------------------------------ GROUPS */
const groupArt = {
  design() {
    const t = '8s', v = (d) => ({ t, d: d + 's' });
    const mark = 'M112 196 C 106 126, 190 98, 214 142 C 234 182, 176 214, 150 186';
    return svg('Illustration: a logo being drawn on an artboard, beside a brochure, a product box and a video frame', `
      ${glow(C.c)}
      ${panel(40, 40, 300, 224, 20)}
      ${bar(58, 58, 60, C.p, 8)}${bar(124, 58, 30, C.p, 8)}
      <circle cx="160" cy="156" r="64" fill="none" stroke="${C.s}" stroke-width="1.3" stroke-dasharray="4 5"/>
      <circle cx="214" cy="142" r="38" fill="none" stroke="${C.s}" stroke-width="1.1" stroke-dasharray="3 5"/>
      <path d="M80 156h180M160 84v160" stroke="${C.s}" stroke-width="1" stroke-dasharray="3 6"/>
      ${drawPath(mark, C.n, 13, { t, e: 'linear' })}
      <circle ${A('po', v(1.6))} cx="232" cy="96" r="14" fill="${C.c}"/>
      ${[[112, 196], [214, 142], [150, 186]].map(([x, y], i) => `<rect ${A('po', v(0.3 + i * 0.7))} x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#fff" stroke="${C.b}" stroke-width="1.8"/>`).join('')}
      ${mv(mark, { dur: 8, a: 0.01, b: 0.4, shape: `<circle r="7" fill="#fff" stroke="${C.c}" stroke-width="3"/>` })}
      ${[C.n, C.b, C.c, C.y].map((f, i) => `<circle ${A('po', v(2 + i * 0.2))} cx="306" cy="${92 + i * 30}" r="11" fill="${f}"/>`).join('')}
      <g class="fl" style="--y:-6px;--t:4s">
        <g class="fold-l">${R(362, 70, 56, 156, 4, C.w, `stroke="${C.l}" stroke-width="1.5"`)}${R(370, 82, 40, 46, 4, C.s)}${bar(370, 140, 36, C.l, 5)}${bar(370, 152, 28, C.l, 5)}</g>
        ${R(418, 64, 56, 156, 4, C.p)}${bar(426, 80, 40, C.n, 7)}${bar(426, 96, 30, C.m, 5)}${R(426, 112, 40, 60, 4, C.c, 'opacity=".85"')}
        <g class="fold-r">${R(474, 70, 56, 156, 4, C.w, `stroke="${C.l}" stroke-width="1.5"`)}${bar(482, 84, 36, C.l, 5)}${bar(482, 96, 40, C.l, 5)}${R(482, 120, 40, 40, 20, C.b)}</g>
      </g>
      <g class="fl" style="--y:-9px;--t:3.4s;--d:-1s">${iso(452, 262, 56, C.p, C.s, C.b, 44)}<polygon points="402,314 430,328 430,348 402,334" fill="${C.w}" opacity=".85"/></g>
      ${panel(54, 290, 250, 126, 16, C.n)}
      <circle cx="104" cy="338" r="16" fill="${C.y}"/>
      <path d="M70 392 L130 346 L170 380 L210 352 L286 392 Z" fill="${C.b}"/><path d="M70 392 L112 370 L150 392 Z" fill="${C.s}"/>
      <circle class="bl" cx="278" cy="308" r="5" fill="${C.c}"/>
      ${bar(70, 400, 218, '#24406e', 5)}<g ${A('gx', { t: '6s' })}>${bar(70, 400, 218, C.c, 5)}</g>
    `);
  },
  develop() {
    const t = '8s', v = (d) => ({ t, d: d + 's' });
    const code = [[24, 60, C.c], [40, 90, C.s], [40, 54, C.y], [56, 80, C.g], [56, 40, C.s], [40, 70, '#7a92bf'], [24, 30, C.c], [40, 96, C.s], [24, 46, C.y]];
    return svg('Illustration: code being written in an editor and turning into a website and a mobile app', `
      ${glow(C.b)}
      ${panel(36, 44, 252, 236, 18, C.n)}
      ${dots3(54, 62)}
      ${code.map(([x, w, f], i) => `${bar(52, 88 + i * 19, 12, '#24406e', 6)}<g ${A('gx', v(i * 0.32))}>${bar(52 + x, 88 + i * 19, w, f, 6)}</g>`).join('')}
      <rect class="bl" x="196" y="240" width="3" height="13" fill="#fff"/>
      ${browser(206, 112, 300, 214)}
      <circle cx="228" cy="156" r="6" fill="${C.b}"/>${bar(420, 153, 22, C.l)}${bar(450, 153, 22, C.l)}
      <g ${A('fd', v(3))}>${R(220, 174, 272, 70, 10, C.p)}${bar(236, 192, 120, C.n, 10)}${bar(236, 210, 86, C.m, 6)}${R(236, 224, 56, 12, 6, C.b)}<circle cx="452" cy="208" r="22" fill="${C.s}"/></g>
      ${[0, 1, 2].map((i) => `<g ${A('gr', v(3.4 + i * 0.15))}>${R(220 + i * 93, 254, 84, 56, 10, C.p)}${bar(230 + i * 93, 268, 40, C.s)}</g>`).join('')}
      ${phone(426, 206, 98, 188, [0, 1, 2, 3].map((i) => `<g ${A('sl', { ...v(4.2 + i * 0.2), x: '16px' })}>${R(440, 236 + i * 34, 70, 26, 7, i === 0 ? C.b : C.p)}${i ? bar(448, 246 + i * 34, 40, C.l, 6) : bar(448, 246, 40, '#fff', 6)}</g>`).join(''))}
      <g class="sp" style="--t:9s">${gear(98, 344, 30, 9, C.b)}</g>
      <g class="sp rev" style="--t:6s">${gear(146, 380, 18, 7, C.s)}</g>
      <g ${A('fl', { y: '-6px', t: '3s' })}>${R(206, 352, 104, 38, 19, C.w, `stroke="${C.l}" stroke-width="1.5"`)}${T(226, 376, 'API', 13, C.n)}${[0, 1, 2].map((i) => `<circle ${A('pu', { t: '1.2s', d: i * 0.2 + 's' })} cx="${268 + i * 12}" cy="371" r="3.6" fill="${C.g}"/>`).join('')}</g>
    `);
  },
  growth() {
    const srcs = [[150, 64, C.b], [280, 46, C.c], [410, 64, C.g]];
    return svg('Illustration: visitors from search, social and email flowing through a funnel and becoming growth in a chart', `
      ${glow(C.g)}
      ${srcs.map(([x, y, f], i) => `<g class="fl" style="--y:-6px;--t:${3 + i * 0.4}s"><circle cx="${x}" cy="${y}" r="25" fill="#fff" stroke="${C.l}" stroke-width="1.5"/>${
        i === 0 ? `<circle cx="${x - 2}" cy="${y - 2}" r="8" fill="none" stroke="${f}" stroke-width="3"/><path d="M${x + 4} ${y + 4} l6 6" stroke="${f}" stroke-width="3" stroke-linecap="round"/>` : i === 1 ? heart(x, y - 1, 1, f) : env(x - 12, y - 8, 24, 17, '#fff', f)
      }</g>`).join('')}
      <path d="M150 120 H410 L382 176 H178 Z" fill="${C.g}" opacity=".3"/>
      <path d="M184 184 H376 L352 236 H208 Z" fill="${C.g}" opacity=".5"/>
      <path d="M214 244 H346 L326 290 H234 Z" fill="${C.g}" opacity=".75"/>
      <path d="M240 298 H320 L306 326 H254 Z" fill="${C.g}"/>
      ${srcs.map(([x, y, f], i) => [0, 1, 2].map((k) => loop(`M${x} ${y + 26} Q ${(x + 280) / 2} ${150 + k * 6}, ${262 + k * 18} 200 T 280 318`, { dur: 3.2, f, r: 4.5, begin: -(i * 1.07 + k * 0.9) })).join('')).join('')}
      ${loop('M280 328 C 290 360, 330 372, 372 356', { dur: 1.6, f: C.g, r: 5 })}
      ${panel(350, 300, 180, 120, 16)}
      <path d="M366 400 H514" stroke="${C.l}" stroke-width="1.5"/>
      ${[28, 40, 34, 56, 74].map((h, i) => `<rect ${A('gr', { t: '6s', d: i * 0.15 + 's' })} x="${372 + i * 28}" y="${400 - h}" width="18" height="${h}" rx="4" fill="${i === 4 ? C.g : C.s}"/>`).join('')}
      ${drawPath('M380 350 L408 336 L436 342 L464 320 L492 306', C.g, 3, { t: '6s', d: '.6s' })}
      <g ${A('fl', { y: '-5px', t: '3s' })}>${panel(380, 240, 136, 42, 21)}${avatar(402, 261, 11, C.g)}${bar(420, 254, 60, C.n, 6)}${bar(420, 266, 40, C.l, 5)}</g>
      <circle cx="110" cy="330" r="44" fill="none" stroke="${C.l}" stroke-width="11"/>
      <circle cx="110" cy="330" r="44" fill="none" stroke="${C.g}" stroke-width="11" pathLength="1" transform="rotate(-90 110 330)" ${A('dr', { t: '6s' })}/>
      ${T(110, 335, 'ROAS', 13, C.n, 'text-anchor="middle"')}
    `);
  },
  systems() {
    const pos = [[280, 74], [428, 146], [428, 296], [280, 368], [132, 296], [132, 146]];
    const names = ['CRM', 'ERP', 'Billing', 'School', 'Real estate', 'B2B'];
    const icons = [
      (x, y) => [0, 1, 2].map((i) => R(x - 22 + i * 16, y - 14, 12, 24, 3, i === 2 ? C.g : C.s)).join(''),
      (x, y) => R(x - 18, y - 4, 16, 14, 3, C.s) + R(x + 2, y - 4, 16, 14, 3, C.v) + R(x - 8, y - 18, 16, 14, 3, C.p, `stroke="${C.s}"`),
      (x, y) => R(x - 12, y - 18, 24, 30, 4, '#fff', `stroke="${C.v}" stroke-width="2"`) + bar(x - 7, y - 11, 14, C.s, 3) + bar(x - 7, y - 4, 10, C.s, 3) + bar(x - 7, y + 3, 14, C.v, 3),
      (x, y) => `<polygon points="${x},${y - 18} ${x + 22},${y - 8} ${x},${y + 2} ${x - 22},${y - 8}" fill="${C.v}"/>` + R(x - 12, y - 4, 24, 12, 4, C.s) + `<path d="M${x + 18} ${y - 7} v14" stroke="${C.y}" stroke-width="2.5" stroke-linecap="round"/>`,
      (x, y) => `<polygon points="${x},${y - 20} ${x + 20},${y - 4} ${x - 20},${y - 4}" fill="${C.v}"/>` + R(x - 15, y - 4, 30, 18, 2, C.s) + R(x - 4, y + 3, 8, 11, 1, '#fff'),
      (x, y) => R(x - 22, y - 14, 18, 28, 3, C.s) + R(x + 4, y - 20, 18, 34, 3, C.v) + `<path d="M${x - 4} ${y} h8" stroke="${C.n}" stroke-width="2.5"/>`,
    ];
    return svg('Illustration: CRM, ERP, billing, school, real estate and B2B modules connected to one central database', `
      ${glow(C.v)}
      ${pos.map(([x, y]) => flowPath(`M280 220 L${x} ${y}`, C.v, 2, 0.45)).join('')}
      ${pos.map(([x, y], i) => loop(i % 2 ? `M280 220 L${x} ${y}` : `M${x} ${y} L280 220`, { dur: 2.2, f: i % 2 ? C.v : C.c, r: 4.5, begin: -i * 0.4 })).join('')}
      ${pos.map(([x, y], i) => `<g ${A('pu', { t: '3.6s', d: i * 0.6 + 's', s: '1.06' })}>${panel(x - 48, y - 34, 96, 68, 16)}${icons[i](x, y - 4)}${T(x, y + 26, names[i], 11, C.n, 'text-anchor="middle"')}</g>`).join('')}
      <g class="fl" style="--y:-8px;--t:3.2s">
        <rect x="236" y="196" width="88" height="50" fill="${C.v}"/>
        <ellipse cx="280" cy="246" rx="44" ry="14" fill="#5a3fc6"/>
        <path d="M236 214 a44 14 0 0 0 88 0 M236 230 a44 14 0 0 0 88 0" fill="none" stroke="#a996ee" stroke-width="2"/>
        <ellipse cx="280" cy="196" rx="44" ry="14" fill="#a996ee"/>
      </g>
    `);
  },
};

/* ------------------------------------------------------------------ SERVICES */
const serviceArt = {
  'website-design'() {
    const t = '8s', v = (d) => ({ t, d: d + 's' });
    return svg('Illustration: a website wireframe becoming a finished design on desktop and mobile', `
      ${glow(C.b)}
      ${browser(30, 36, 350, 262)}
      <circle cx="54" cy="82" r="7" fill="${C.b}"/>${[0, 1, 2].map((i) => bar(276 + i * 30, 79, 20)).join('')}
      <g fill="none" stroke="${C.m}" stroke-width="1.5" stroke-dasharray="5 5"><rect x="46" y="100" width="318" height="96" rx="10"/><path d="M46 100 L364 196 M364 100 L46 196"/>${[0, 1, 2].map((i) => `<rect x="${46 + i * 108}" y="210" width="98" height="72" rx="10"/>`).join('')}</g>
      <g ${A('fd', v(0))}>${R(46, 100, 318, 96, 10, C.p)}${bar(64, 122, 150, C.n, 12)}${bar(64, 144, 110, C.m, 7)}${R(64, 162, 74, 18, 9, C.c)}<circle cx="304" cy="148" r="32" fill="${C.s}"/></g>
      ${[0, 1, 2].map((i) => `<g ${A('fd', v(0.3 + i * 0.2))}>${R(46 + i * 108, 210, 98, 72, 10, C.p)}<circle cx="${68 + i * 108}" cy="${232}" r="9" fill="${[C.b, C.c, C.g][i]}"/>${bar(60 + i * 108, 250, 62, C.n, 6)}${bar(60 + i * 108, 262, 44, C.l, 5)}</g>`).join('')}
      <g ${A('fd', { t, d: '4s' })} opacity=".9">${[0, 1, 2, 3, 4, 5].map((i) => R(46 + i * 54, 92, 42, 198, 4, C.c, 'opacity=".09"')).join('')}</g>
      ${cursor('M330 270 C 300 230, 160 220, 100 172', 8, 0.18, 0.42)}
      ${flowPath('M382 160 C 396 150, 404 150, 412 156', C.s, 2)}
      ${phone(404, 112, 128, 260, `
        <circle cx="426" cy="140" r="6" fill="${C.b}"/>${bar(494, 137, 22)}
        <g ${A('fd', v(0))}>${R(418, 154, 100, 84, 10, C.p)}${bar(428, 172, 70, C.n, 9)}${bar(428, 188, 54, C.m, 6)}${R(428, 204, 50, 14, 7, C.c)}</g>
        ${[0, 1].map((i) => `<g ${A('fd', v(0.3 + i * 0.2))}>${R(418, 246 + i * 52, 100, 44, 10, C.p)}<circle cx="436" cy="${268 + i * 52}" r="8" fill="${[C.b, C.c][i]}"/>${bar(452, 264 + i * 52, 52, C.n, 6)}</g>`).join('')}`)}
      <g ${A('fl', { y: '-5px', t: '3.2s' })}>${panel(40, 322, 168, 76, 38)}
        <path d="M70 374 a26 26 0 0 1 52 0" fill="none" stroke="${C.l}" stroke-width="8" stroke-linecap="round"/>
        <path d="M70 374 a26 26 0 0 1 52 0" fill="none" stroke="${C.g}" stroke-width="8" stroke-linecap="round" pathLength="1" ${A('dr', { t: '5s' })}/>
        ${T(134, 362, '90+', 18, C.n)}${T(134, 380, 'Speed score', 10, C.m, 'font-weight="500"')}</g>
    `);
  },
  'logo-branding'() {
    const t = '8s', v = (d) => ({ t, d: d + 's' });
    const p1 = 'M150 262 C 146 160, 250 110, 318 168', p2 = 'M196 286 C 280 290, 344 248, 344 186';
    return svg('Illustration: a logo constructed on a geometric grid, with colour swatches, typography and applications', `
      ${glow(C.c)}
      ${panel(56, 30, 448, 300, 22)}
      <g stroke="${C.p}" stroke-width="1.2">${Array.from({ length: 9 }, (_, i) => `<path d="M${100 + i * 46} 46 V314"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<path d="M72 ${70 + i * 46} H488"/>`).join('')}</g>
      <g fill="none" stroke="${C.s}" stroke-width="1.4" stroke-dasharray="4 5"><circle cx="248" cy="200" r="96"/><circle cx="314" cy="160" r="54"/><circle cx="190" cy="244" r="36"/></g>
      ${drawPath(p1, C.n, 20, { t, e: 'linear' })}${drawPath(p2, C.b, 20, { t, d: '.8s', e: 'linear' })}
      <circle ${A('po', v(2.2))} cx="356" cy="104" r="18" fill="${C.c}"/>
      <g ${A('fd', v(0.4))} stroke="${C.c}" stroke-width="1.5"><path d="M150 262 L146 160 M318 168 L250 110"/><circle cx="146" cy="160" r="5" fill="#fff"/><circle cx="250" cy="110" r="5" fill="#fff"/></g>
      ${mv(p1, { dur: 8, a: 0.01, b: 0.4, shape: `<circle r="7" fill="#fff" stroke="${C.c}" stroke-width="3"/>` })}
      ${panel(56, 352, 96, 70, 16)}${T(78, 398, 'Aa', 28, C.n, 'font-weight="700"')}
      ${[C.n, C.b, C.c, C.y].map((f, i) => `<circle ${A('po', v(2.6 + i * 0.2))} cx="${196 + i * 36}" cy="387" r="15" fill="${f}"/>`).join('')}
      <g ${A('fl', { y: '-6px', t: '3s' })}>${R(350, 354, 66, 66, 18, C.n)}<path d="M366 404 C 364 380, 388 368, 402 382" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="404" cy="368" r="5" fill="${C.c}"/></g>
      <g ${A('fl', { y: '-8px', t: '3.6s', d: '-1s' })}><g transform="rotate(-8 480 390)">${panel(436, 358, 100, 60, 8)}<circle cx="456" cy="378" r="6" fill="${C.c}"/>${bar(452, 396, 56, C.n, 5)}${bar(452, 406, 36, C.l, 4)}</g></g>
    `);
  },
  'print-design'() {
    const sheet = (x, f, inner) => R(x, 72, 92, 214, 4, f, `stroke="${C.l}" stroke-width="1.5"`) + inner;
    return svg('Illustration: a tri-fold brochure opening, with crop marks, CMYK colour circles and business cards', `
      ${glow(C.c)}
      <g stroke="${C.n}" stroke-width="1.5">${[[132, 62, 1, 1], [430, 62, -1, 1], [132, 296, 1, -1], [430, 296, -1, -1]].map(([x, y, a, b]) => `<path d="M${x - a * 16} ${y} h${a * 10} M${x} ${y - b * 16} v${b * 10}"/>`).join('')}</g>
      <g class="fold-l">${sheet(142, C.w, R(154, 88, 68, 76, 6, C.s) + bar(154, 178, 60, C.n, 7) + bar(154, 194, 50, C.l, 5) + bar(154, 206, 62, C.l, 5) + bar(154, 218, 40, C.l, 5))}</g>
      ${sheet(234, C.p, bar(248, 92, 64, C.n, 10) + bar(248, 112, 40, C.m, 6) + R(248, 132, 64, 96, 6, C.c, 'opacity=".9"') + `<circle cx="280" cy="180" r="18" fill="#fff" opacity=".85"/>` + bar(248, 244, 56, C.l, 5))}
      <g class="fold-r">${sheet(326, C.w, `<circle cx="372" cy="124" r="28" fill="${C.b}"/>` + bar(340, 172, 64, C.n, 7) + bar(340, 188, 48, C.l, 5) + bar(340, 200, 60, C.l, 5) + bar(340, 240, 40, C.c, 8))}</g>
      <g class="sp" style="--t:14s"><circle cx="84" cy="120" r="16" fill="none" stroke="${C.n}" stroke-width="1.5"/><path d="M84 96 V144 M60 120 H108" stroke="${C.n}" stroke-width="1.5"/></g>
      <g opacity=".88"><circle cx="78" cy="340" r="22" fill="${C.cy}"/><circle cx="106" cy="340" r="22" fill="${C.mg}" opacity=".85"/><circle cx="92" cy="364" r="22" fill="#ffd200" opacity=".85"/><circle cx="120" cy="366" r="12" fill="${C.n}"/></g>
      ${['C', 'M', 'Y', 'K'].map((s, i) => T(156 + i * 22, 396, s, 13, [C.cy, C.mg, '#d4a900', C.n][i])).join('')}
      <g ${A('fl', { y: '-7px', t: '3.4s' })}>
        <g transform="rotate(-10 440 350)">${R(380, 318, 136, 80, 8, C.n)}<circle cx="402" cy="342" r="8" fill="${C.c}"/>${bar(398, 366, 70, '#fff', 6)}${bar(398, 378, 46, C.s, 5)}</g>
        <g transform="rotate(6 450 340)">${panel(390, 300, 136, 80, 8)}<circle cx="414" cy="324" r="8" fill="${C.b}"/>${bar(408, 348, 76, C.n, 6)}${bar(408, 360, 50, C.l, 5)}</g>
      </g>
    `);
  },
  'packaging-product-design'() {
    const net = 'M120 70 H200 V130 H260 V220 H200 V350 H120 V220 H60 V130 H120 Z';
    return svg('Illustration: a flat packaging dieline being cut, and the finished box and bottle', `
      ${glow(C.c)}
      ${panel(36, 50, 248, 320, 20, '#fff')}
      <path d="${net}" fill="${C.p}"/>
      ${drawPath(net, C.n, 2.5, { t: '7s', e: 'linear' })}
      <path d="M120 130 H200 M120 220 H200 M120 130 V220 M200 130 V220 M120 285 H200" stroke="${C.c}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
      ${R(136, 156, 48, 40, 6, C.b, 'opacity=".9"')}<circle cx="160" cy="250" r="12" fill="${C.c}" opacity=".85"/>
      ${mv(net, { dur: 7, a: 0.01, b: 0.4, shape: `<g transform="rotate(0)"><circle r="7" fill="${C.c}"/><circle r="3" fill="#fff"/></g>` })}
      ${flowPath('M292 210 C 320 200, 330 200, 350 206', C.c, 2.5)}
      <g ${A('fl', { y: '-10px', t: '3.6s' })}>
        ${iso(430, 116, 82, C.p, C.s, C.b, 120)}
        <polygon points="356,206 420,238 420,280 356,248" fill="#fff" opacity=".9"/>
        <circle ${A('po', { t: '7s', d: '3s' })} cx="470" cy="250" r="20" fill="${C.c}"/>
        ${bar(368, 226, 34, C.n, 6, 'transform="skewY(27) translate(0 -190)"')}
      </g>
      <g ${A('fl', { y: '-6px', t: '3s', d: '-1.2s' })}>
        ${R(310, 320, 22, 18, 4, C.c)}${R(300, 336, 42, 84, 14, C.n)}${R(304, 360, 34, 34, 6, '#fff')}<circle cx="321" cy="377" r="7" fill="${C.y}"/>
      </g>
    `);
  },
  'video-production'() {
    return svg('Illustration: a video being recorded and edited on a timeline with a moving playhead', `
      ${glow(C.c)}
      ${panel(36, 26, 488, 272, 20, C.n)}
      ${R(52, 42, 456, 240, 12, '#12305e')}
      <circle ${A('pu', { t: '4s', s: '1.08' })} cx="420" cy="104" r="28" fill="${C.y}"/>
      <g ${A('mvx', { t: '14s', x: '120px' })}>${R(90, 80, 70, 18, 9, '#fff', 'opacity=".25"')}${R(110, 70, 40, 18, 9, '#fff', 'opacity=".25"')}</g>
      <path d="M52 282 V240 L150 178 L226 232 L300 186 L410 250 L508 210 V282 Z" fill="${C.b}"/>
      <path d="M52 282 V262 L120 236 L200 270 L262 248 L340 282 Z" fill="${C.s}" opacity=".9"/>
      <circle cx="280" cy="160" r="30" fill="#fff" opacity=".92"/><path d="M271 146 L294 160 L271 174 Z" fill="${C.n}"/>
      <circle cx="280" cy="160" r="30" fill="none" stroke="#fff" stroke-width="2" ${A('pu', { t: '2s', s: '1.4' })}/>
      <g stroke="#fff" stroke-width="2.5" opacity=".7" fill="none"><path d="M70 74 V60 H84 M490 74 V60 H476 M70 250 V264 H84 M490 250 V264 H476"/></g>
      <circle class="bl" cx="80" cy="270" r="6" fill="${C.c}"/>${T(92, 275, 'REC', 12, '#fff')}
      ${panel(36, 316, 488, 104, 18)}
      ${[[60, 120, C.b], [186, 90, C.b], [282, 150, C.b], [440, 60, C.b]].map(([x, w, f]) => R(x, 334, w, 18, 6, f)).join('')}
      ${[[60, 70, C.c], [140, 140, C.c], [290, 60, C.y], [360, 140, C.c]].map(([x, w, f]) => R(x, 358, w, 18, 6, f, 'opacity=".9"')).join('')}
      ${Array.from({ length: 40 }, (_, i) => { const h = 4 + Math.abs(Math.sin(i * 1.7)) * 12; return R(60 + i * 11.5, 398 - h / 2, 6, h, 3, C.g); }).join('')}
      <g ${A('mvx', { t: '6s', x: '440px' })}><path d="M60 326 V412" stroke="${C.n}" stroke-width="2.5"/><path d="M53 322 H67 L60 331 Z" fill="${C.n}"/></g>
    `);
  },
  'web-applications'() {
    const t = '8s', v = (d) => ({ t, d: d + 's' });
    return svg('Illustration: a web application dashboard with live charts, a data table and connected microservices', `
      ${glow(C.b)}
      ${browser(26, 30, 508, 300)}
      ${R(26, 58, 94, 272, 0, C.n)}${R(26, 316, 94, 14, 0, C.n)}
      ${[0, 1, 2, 3, 4].map((i) => bar(42, 82 + i * 30, i === 1 ? 62 : 48, i === 1 ? C.c : '#2f4a7a', 7)).join('')}
      ${[0, 1, 2].map((i) => `${R(136 + i * 130, 74, 118, 60, 12, C.p)}${bar(150 + i * 130, 88, 40, C.m, 5)}<g ${A('gx', v(i * 0.3))}>${bar(150 + i * 130, 104, [70, 54, 82][i], [C.b, C.g, C.c][i], 14)}</g>`).join('')}
      ${panel(136, 148, 248, 166, 12)}
      <path d="M152 290 H368" stroke="${C.l}" stroke-width="1.5"/>
      <path d="M152 280 L190 248 L226 262 L262 214 L300 230 L336 186 L368 196 V290 H152 Z" fill="${C.b}" opacity=".12" ${A('fd', v(1))}/>
      ${drawPath('M152 280 L190 248 L226 262 L262 214 L300 230 L336 186 L368 196', C.b, 3.2, v(0.6))}
      <circle ${A('pu', { t: '2s' })} cx="336" cy="186" r="6" fill="${C.b}"/>
      ${R(396, 148, 124, 166, 12, C.p)}
      ${[0, 1, 2, 3, 4].map((i) => `<g ${A('sl', { ...v(0.4 + i * 0.25), x: '14px' })}><circle cx="414" cy="${174 + i * 28}" r="7" fill="${[C.g, C.c, C.b, C.g, C.y][i]}"/>${bar(428, 170 + i * 28, 70, '#fff', 8)}</g>`).join('')}
      ${['API', 'Auth', 'DB', 'Queue'].map((s, i) => `<g ${A('fl', { y: '-5px', t: `${2.6 + i * 0.3}s` })}><circle cx="${110 + i * 112}" cy="384" r="26" fill="#fff" stroke="${C.l}" stroke-width="1.5"/>${T(110 + i * 112, 389, s, 11, C.n, 'text-anchor="middle"')}</g>`).join('')}
      ${flowPath('M136 384 H196 M248 384 H308 M360 384 H420', C.b, 2, 0.6)}
      ${loop('M136 384 H420', { dur: 3, f: C.c, r: 4.5 })}${loop('M420 384 H136', { dur: 3.4, f: C.b, r: 4, begin: -1.2 })}
    `);
  },
  'ecommerce-development'() {
    const t = '7s', v = (d) => ({ t, d: d + 's' });
    return svg('Illustration: a product added to the cart flies to the basket, then checkout and payment complete', `
      ${glow(C.b)}
      ${browser(26, 40, 336, 300)}
      ${R(42, 84, 142, 160, 14, C.p)}
      <g ${A('fl', { y: '-6px', t: '3s' })}>${R(100, 110, 26, 18, 5, C.c)}${R(88, 126, 50, 98, 16, C.b)}${R(94, 156, 38, 40, 6, '#fff')}<circle cx="113" cy="176" r="8" fill="${C.y}"/></g>
      ${bar(200, 92, 126, C.n, 12)}${bar(200, 114, 90, C.m, 7)}
      ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${206 + i * 16}" cy="140" r="5.5" fill="${C.y}"/>`).join('')}
      ${bar(200, 158, 70, C.c, 14)}
      <g ${A('pu', { t: '3.5s', s: '1.05' })}>${R(200, 194, 140, 36, 18, C.b)}${T(270, 217, 'Add to cart', 12, '#fff', 'text-anchor="middle"')}</g>
      ${[0, 1, 2].map((i) => R(42 + i * 50, 256, 42, 42, 8, i ? C.p : C.s)).join('')}${bar(200, 262, 120, C.l)}${bar(200, 276, 96, C.l)}
      ${mv('M270 212 C 340 100, 420 60, 468 76', { dur: 7, a: 0.12, b: 0.27, shape: `${R(-8, -8, 16, 16, 4, C.c)}` })}
      <g ${A('fl', { y: '-5px', t: '2.8s' })}><circle cx="470" cy="80" r="34" fill="#fff" stroke="${C.l}" stroke-width="1.5"/>
        <path d="M450 68 h6 l6 22 h20 l5 -15 h-28" fill="none" stroke="${C.n}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="465" cy="96" r="3" fill="${C.n}"/><circle cx="480" cy="96" r="3" fill="${C.n}"/>
        <g ${A('po', v(1.9))}><circle cx="494" cy="58" r="11" fill="${C.c}"/>${T(494, 62.5, '1', 12, '#fff', 'text-anchor="middle"')}</g></g>
      ${panel(386, 150, 148, 224, 18)}
      ${['Cart', 'Pay', 'Done'].map((s, i) => `<circle cx="${414 + i * 46}" cy="182" r="11" fill="${C.l}"/><circle ${A('po', v(2.2 + i * 0.6))} cx="${414 + i * 46}" cy="182" r="11" fill="${C.g}"/>${T(414 + i * 46, 208, s, 10, C.m, 'text-anchor="middle" font-weight="500"')}`).join('')}
      <path d="M425 182 H449 M471 182 H495" stroke="${C.l}" stroke-width="3"/>
      ${R(400, 224, 120, 72, 12, C.n)}${R(412, 238, 20, 15, 3, C.y)}${bar(412, 266, 70, '#fff', 6)}${bar(412, 280, 40, C.s, 5)}
      ${check(460, 334, 18, C.g, v(4))}
    `);
  },
  'mobile-apps'() {
    const t = '8s', v = (d) => ({ t, d: d + 's' });
    return svg('Illustration: an iOS and an Android app side by side, with a notification and offline sync', `
      ${glow(C.b)}
      <g transform="rotate(-7 190 220)">${phone(116, 60, 150, 300, `
        ${bar(134, 92, 60, C.n, 9)}${R(132, 112, 118, 66, 12, C.b)}${bar(144, 128, 70, '#fff', 8)}${bar(144, 144, 46, C.s, 6)}
        ${[0, 1, 2, 3].map((i) => `<g ${A('sl', { ...v(0.3 + i * 0.25), x: '-16px' })}><circle cx="146" cy="${202 + i * 34}" r="10" fill="${[C.c, C.g, C.y, C.s][i]}"/>${bar(164, 196 + i * 34, 70, C.l, 7)}${bar(164, 208 + i * 34, 40, C.p, 5)}</g>`).join('')}`)}
        ${T(191, 384, 'iOS', 12, C.m, 'text-anchor="middle"')}</g>
      <g transform="rotate(7 370 240)">${phone(296, 80, 150, 300, `
        ${R(302, 96, 138, 270, 13, C.p)}
        <g stroke="#fff" stroke-width="7" stroke-linecap="round">${['M302 160 H440', 'M302 250 H440', 'M350 96 V366', 'M402 96 V366'].map((d) => `<path d="${d}"/>`).join('')}</g>
        ${drawPath('M322 330 C 330 280, 360 270, 370 230 S 410 170, 400 130', C.b, 4, v(0.2))}
        <g ${A('po', v(1.5))}>${pin(400, 132, C.c, 1)}</g><circle cx="322" cy="330" r="7" fill="${C.b}"/>`)}
        ${T(371, 404, 'Android', 12, C.m, 'text-anchor="middle"')}</g>
      <g ${A('sl', { ...v(2.4), x: '0px', y2: '-18px' })}>${panel(196, 22, 168, 46, 23)}<circle cx="220" cy="45" r="11" fill="${C.c}"/>${bar(238, 37, 90, C.n, 6)}${bar(238, 49, 60, C.l, 5)}</g>
      <g ${A('fl', { y: '-6px', t: '3s' })}>${panel(442, 330, 92, 76, 20)}
        <path d="M466 378 a12 12 0 0 1 3 -23 a16 16 0 0 1 30 4 a10 10 0 0 1 0 19 Z" fill="${C.s}"/>
        <g class="sp" style="--t:3s"><path d="M478 362 a8 8 0 1 1 -2 6" fill="none" stroke="${C.n}" stroke-width="2.5" stroke-linecap="round"/><path d="M474 360 l4 3 l-1 -5" fill="${C.n}"/></g></g>
    `);
  },
  'google-ads'() {
    const t = '8s', v = (d) => ({ t, d: d + 's' });
    return svg('Illustration: a search query is typed, a sponsored result appears at the top and gets clicked, and conversions rise', `
      ${glow(C.g)}
      ${panel(30, 30, 500, 262, 22)}
      ${R(54, 52, 452, 46, 23, C.p)}
      <circle cx="80" cy="74" r="8" fill="none" stroke="${C.b}" stroke-width="3"/><path d="M86 80 l6 6" stroke="${C.b}" stroke-width="3" stroke-linecap="round"/>
      ${[[104, 50], [160, 70], [236, 40], [282, 56]].map(([x, w], i) => `<g ${A('gx', v(i * 0.35))}>${bar(x, 70, w, C.n, 8)}</g>`).join('')}
      <rect class="bl" x="346" y="64" width="3" height="20" fill="${C.n}"/>
      <g ${A('fd', v(1.6))}>${R(46, 112, 468, 76, 12, '#eafaf4')}</g>
      <g ${A('po', v(1.5))}>${R(62, 126, 28, 18, 5, C.g)}${T(76, 139.5, 'Ad', 10.5, '#fff', 'text-anchor="middle"')}</g>
      ${bar(100, 129, 200, C.b, 11)}${bar(62, 154, 120, C.g, 6)}${bar(62, 168, 320, C.l, 6)}
      ${[0, 1].map((i) => `${bar(62, 208 + i * 40, 180, C.s, 9)}${bar(62, 226 + i * 40, 300, C.p, 6)}`).join('')}
      ${cursor('M420 260 C 380 210, 260 170, 190 136', 8, 0.3, 0.5)}
      <circle ${A('po', v(4.1))} cx="193" cy="134" r="14" fill="none" stroke="${C.c}" stroke-width="2.4"/>
      ${panel(30, 310, 240, 112, 18)}${T(50, 336, 'Conversions', 11, C.m)}
      ${[18, 26, 22, 38, 52].map((h, i) => `<rect ${A('gr', v(4.4 + i * 0.15))} x="${54 + i * 40}" y="${406 - h}" width="22" height="${h}" rx="5" fill="${i === 4 ? C.g : C.s}"/>`).join('')}
      ${panel(290, 310, 240, 112, 18)}${T(310, 336, 'ROAS', 11, C.m)}
      <path d="M350 404 a60 60 0 0 1 120 0" fill="none" stroke="${C.l}" stroke-width="12" stroke-linecap="round"/>
      <path d="M350 404 a60 60 0 0 1 120 0" fill="none" stroke="${C.g}" stroke-width="12" stroke-linecap="round" pathLength="1" ${A('dr', v(4.5))}/>
      <g class="needle"><path d="M410 404 L410 356" stroke="${C.n}" stroke-width="4" stroke-linecap="round"/></g><circle cx="410" cy="404" r="7" fill="${C.n}"/>
    `);
  },
  'social-media-marketing'() {
    const post = (y, f) => `${avatar(222, y + 16, 10, f)}${bar(240, y + 10, 70, C.n, 6)}${bar(240, y + 21, 40, C.l, 5)}${R(208, y + 36, 144, 96, 10, f, 'opacity=".9"')}<circle cx="${250}" cy="${y + 80}" r="16" fill="#fff" opacity=".5"/>${heart(222, y + 150, 0.7, C.c)}${R(238, y + 144, 14, 12, 4, C.s)}${bar(264, y + 146, 60, C.l, 6)}`;
    return svg('Illustration: a social feed scrolling on a phone, with likes floating up, comments popping and followers growing', `
      ${glow(C.c)}
      <defs><clipPath id="cp-social"><rect x="198" y="40" width="164" height="350" rx="14"/></clipPath></defs>
      ${phone(192, 24, 176, 376)}
      <g clip-path="url(#cp-social)"><g class="feed">${[C.b, C.c, C.g, C.b, C.c, C.g].map((f, i) => post(48 + i * 170, f)).join('')}</g></g>
      ${[0, 1, 2, 3, 4].map((i) => `<g class="rise" style="--d:${i * 0.7}s">${heart(400 + (i % 3) * 18, 330 - (i % 2) * 20, 0.9 + (i % 2) * 0.3, i % 2 ? C.c : '#ff8fa3')}</g>`).join('')}
      ${[[38, 110, C.v], [60, 196, C.b], [30, 282, C.g]].map(([x, y, f], i) => `<g ${A('po', { t: '7s', d: i * 1.2 + 's' })}>${panel(x, y, 138, 48, 18)}${avatar(x + 22, y + 24, 11, f)}${bar(x + 40, y + 16, 80, C.n, 6)}${bar(x + 40, y + 28, 56, C.l, 5)}</g>`).join('')}
      <g ${A('fl', { y: '-6px', t: '3.2s' })}>${panel(392, 70, 140, 56, 28)}<circle cx="420" cy="98" r="13" fill="${C.b}"/><path d="M414 98 h12 M420 92 v12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><g ${A('gx', { t: '5s' })}>${bar(442, 92, 72, C.g, 12)}</g></g>
    `);
  },
  'lead-generation'() {
    const t = '6s';
    return svg('Illustration: visitors from a landing page enter a funnel, unqualified ones drop out, qualified leads reach the CRM with a score', `
      ${glow(C.g)}
      ${browser(26, 60, 160, 240, `${bar(42, 104, 90, C.n, 10)}${bar(42, 122, 70, C.m, 6)}${[0, 1, 2].map((i) => R(42, 140 + i * 30, 128, 22, 6, C.p)).join('')}<g ${A('pu', { t: '2.4s', s: '1.06' })}>${R(42, 238, 128, 28, 14, C.g)}${T(106, 256, 'Get the guide', 11, '#fff', 'text-anchor="middle"')}</g>`)}
      <path d="M212 90 H352 L330 150 H234 Z" fill="${C.g}" opacity=".28"/>
      <path d="M238 160 H326 L310 214 H254 Z" fill="${C.g}" opacity=".5"/>
      <path d="M258 224 H306 L298 270 H266 Z" fill="${C.g}" opacity=".8"/>
      ${flowPath('M186 254 C 200 254, 200 100, 230 96', C.s, 2)}
      ${[0, 1, 2, 3, 4, 5].map((k) => loop('M190 252 C 204 252, 206 96, 282 100 L282 280', { dur: 3, f: [C.b, C.c, C.g, C.y, C.s, C.v][k], r: 4.5, begin: -k * 0.5 })).join('')}
      ${[0, 1].map((k) => loop('M300 130 C 340 160, 360 220, 340 300', { dur: 3, f: C.m, r: 4, begin: -k * 1.5 })).join('')}
      ${loop('M282 280 C 286 320, 330 330, 392 320', { dur: 1.5, f: C.g, r: 5 })}
      ${panel(390, 70, 146, 300, 18)}${T(408, 98, 'CRM', 12, C.n)}
      ${[0, 1, 2, 3, 4].map((i) => `<g ${A('sl', { t, d: i * 0.5 + 's', x: '-14px' })}>${avatar(414, 128 + i * 48, 11, [C.s, C.b, C.g, C.s, C.v][i])}${bar(432, 120 + i * 48, 50, C.n, 6)}${bar(432, 132 + i * 48, 34, C.l, 5)}${R(492, 116 + i * 48, 28, 24, 7, i % 2 ? C.y : C.g)}${T(506, 132 + i * 48, i % 2 ? 'B' : 'A', 12, '#fff', 'text-anchor="middle"')}</g>`).join('')}
      <g ${A('fl', { y: '-5px', t: '2.6s' })}><circle cx="508" cy="398" r="20" fill="${C.c}"/><path d="M500 404 h16 l-3 -4 v-6 a5 5 0 0 0 -10 0 v6 Z M505 407 a3 3 0 0 0 6 0" fill="#fff"/></g>
    `);
  },
  'email-marketing'() {
    const n = [[52, 196, 'Welcome'], [226, 98, 'Opened'], [226, 296, 'Not opened'], [404, 54, 'Tips'], [404, 150, 'Offer'], [404, 296, 'Reminder']];
    const e = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
    const path = ([a, b]) => { const [x1, y1] = n[a], [x2, y2] = n[b]; return `M${x1 + 40} ${y1 + 14} C ${x1 + 100} ${y1 + 14}, ${x2 - 60} ${y2 + 14}, ${x2} ${y2 + 14}`; };
    return svg('Illustration: an automated email sequence branching into follow-ups based on what each subscriber does', `
      ${glow(C.g)}
      ${e.map((x) => flowPath(path(x), C.s, 2.5, 0.9)).join('')}
      ${e.map((x, i) => loop(path(x), { dur: 3, begin: -i * 0.6, shape: env(-9, -6, 18, 12, C.c, '#fff') })).join('')}
      ${n.map(([x, y, s], i) => `<g ${A('fl', { y: '-5px', t: `${2.8 + i * 0.3}s` })}>${panel(x - 10, y - 12, 62, 54, 14)}${env(x + 4, y + 2, 34, 24, '#fff', i === 2 || i === 5 ? C.c : C.b)}</g>${T(x + 21, y + 62, s, 11, C.m, 'text-anchor="middle" font-weight="500"')}`).join('')}
      <g transform="translate(150 246)"><circle r="16" fill="#fff" stroke="${C.l}" stroke-width="1.5"/><g class="sp" style="--t:4s"><path d="M0 0 V-9" stroke="${C.n}" stroke-width="2.5" stroke-linecap="round"/></g><path d="M0 0 h6" stroke="${C.n}" stroke-width="2.5" stroke-linecap="round"/></g>
      ${check(470, 70, 12, C.g, { t: '6s', d: '1s' })}${check(470, 166, 12, C.g, { t: '6s', d: '2s' })}
      ${panel(60, 360, 440, 56, 18)}
      ${['Delivered', 'Opened', 'Clicked'].map((s, i) => `${T(84 + i * 146, 384, s, 11, C.m, 'font-weight="500"')}<g ${A('gx', { t: '6s', d: i * 0.4 + 's' })}>${bar(84 + i * 146, 394, [110, 80, 46][i], [C.b, C.g, C.c][i], 8)}</g>`).join('')}
    `);
  },
  'crm-solutions'() {
    const cols = ['Lead', 'Qualified', 'Proposal', 'Won'];
    const fills = [C.s, C.b, C.v, C.g];
    return svg('Illustration: a sales pipeline board where a deal card moves from lead to won', `
      ${glow(C.v)}
      ${panel(26, 36, 508, 280, 20)}
      ${cols.map((s, i) => `${R(42 + i * 122, 54, 110, 246, 12, C.p)}${R(42 + i * 122, 54, 110, 30, 12, fills[i])}${T(97 + i * 122, 74, s, 11, '#fff', 'text-anchor="middle"')}
        ${[0, 1, 2].slice(0, [3, 2, 2, 1][i]).map((k) => `${R(52 + i * 122, 140 + k * 52, 90, 42, 8, '#fff')}${avatar(66 + i * 122, 161 + k * 52, 8, fills[i])}${bar(80 + i * 122, 154 + k * 52, 52, C.n, 5)}${bar(80 + i * 122, 165 + k * 52, 34, C.l, 5)}`).join('')}`).join('')}
      <g class="deal">${R(52, 94, 90, 40, 8, '#fff', `stroke="${C.c}" stroke-width="2.5"`)}${avatar(66, 114, 8, C.c)}${bar(80, 107, 52, C.n, 5)}${bar(80, 118, 30, C.c, 5)}</g>
      ${check(512, 100, 13, C.g, { t: '8s', d: '6s' })}
      ${panel(40, 338, 240, 82, 18)}${avatar(80, 379, 20, C.v)}${bar(110, 362, 90, C.n, 8)}${bar(110, 378, 120, C.l, 6)}
      ${[C.b, C.g, C.c].map((f, i) => `<circle cx="${118 + i * 28}" cy="402" r="9" fill="${f}" opacity=".9"/>`).join('')}
      ${panel(300, 338, 232, 82, 18)}${T(318, 362, 'Forecast', 11, C.m)}
      ${[20, 30, 26, 42, 52].map((h, i) => `<rect ${A('gr', { t: '8s', d: i * 0.15 + 's' })} x="${410 + i * 22}" y="${406 - h}" width="14" height="${h}" rx="4" fill="${i === 4 ? C.v : C.s}"/>`).join('')}
    `);
  },
  'erp-solutions'() {
    return svg('Illustration: warehouse stock on shelves and a conveyor, scanned and synced into a live finance ledger', `
      ${glow(C.v)}
      ${panel(26, 44, 236, 230, 18)}
      ${[112, 180, 248].map((y) => `<path d="M40 ${y} H248" stroke="${C.n}" stroke-width="3" stroke-linecap="round"/>`).join('')}
      ${[[50, 70, 40, C.s], [96, 82, 28, C.b], [130, 64, 46, C.p], [182, 78, 34, C.v], [50, 140, 30, C.b], [86, 132, 44, C.s], [136, 146, 26, C.y], [168, 136, 40, C.p], [50, 210, 46, C.p], [102, 214, 30, C.v], [138, 206, 50, C.s]].map(([x, y, w, f]) => R(x, y, w, (y < 112 ? 112 : y < 180 ? 180 : 248) - y - 1.5, 4, f, `stroke="${C.n}" stroke-opacity=".12"`)).join('')}
      ${[0, 1, 2].map((i) => `${bar(212, 84 + i * 68, 28, C.l, 6)}<g ${A('gx', { t: '4s', d: i * 0.5 + 's' })}>${bar(212, 84 + i * 68, [22, 12, 26][i], [C.g, C.c, C.g][i], 6)}</g>`).join('')}
      ${R(26, 316, 260, 20, 10, C.n)}${Array.from({ length: 9 }, (_, i) => `<circle cx="${40 + i * 29}" cy="326" r="5" fill="#2f4a7a"/>`).join('')}
      <g class="belt">${[0, 1, 2, 3].map((i) => R(-60 + i * 80, 286, 40, 30, 5, [C.s, C.b, C.y, C.s][i], `stroke="${C.n}" stroke-opacity=".15"`)).join('')}</g>
      <path d="M150 262 V280" stroke="${C.n}" stroke-width="3"/>${R(136, 250, 28, 14, 4, C.n)}<path d="M140 280 L160 280 L170 314 L130 314 Z" fill="${C.c}" class="bl" opacity=".35"/>
      ${flowPath('M262 160 C 280 160, 290 150, 304 150', C.v, 2.5)}${loop('M262 160 C 280 160, 290 150, 304 150', { dur: 1.2, f: C.v, r: 4.5 })}
      ${panel(304, 44, 230, 290, 18)}${T(322, 72, 'Ledger', 12, C.n)}
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M322 ${100 + i * 30} H516" stroke="${C.p}" stroke-width="1.5"/><g ${A('gx', { t: '6s', d: i * 0.35 + 's' })}>${bar(322, 86 + i * 30, [80, 60, 96, 70, 54, 88][i], C.l, 7)}</g><g ${A('po', { t: '6s', d: 0.2 + i * 0.35 + 's' })}>${bar(470, 86 + i * 30, 46, i === 3 ? C.c : C.g, 7)}</g>`).join('')}
      ${R(322, 284, 194, 30, 8, C.n)}${bar(334, 296, 50, '#fff', 6)}<g ${A('gx', { t: '6s', d: '2.4s' })}>${bar(452, 296, 52, C.y, 6)}</g>
      ${['Finance', 'Inventory', 'HR', 'Production'].map((s, i) => `<g ${A('po', { t: '8s', d: i * 0.3 + 's' })}>${R(304 + (i % 2) * 118, 352 + Math.floor(i / 2) * 36, 110, 28, 14, i % 2 ? C.v : C.n)}${T(359 + (i % 2) * 118, 370 + Math.floor(i / 2) * 36, s, 11, '#fff', 'text-anchor="middle"')}</g>`).join('')}
    `);
  },
  'billing-systems'() {
    const t = '7s';
    return svg('Illustration: an invoice fills in line by line, tax is added, payment arrives and it is stamped paid', `
      ${glow(C.v)}
      ${panel(150, 26, 244, 350, 16)}
      <circle cx="178" cy="56" r="10" fill="${C.v}"/>${T(196, 61, 'Invoice', 14, C.n, 'font-weight="700"')}${bar(330, 52, 46, C.l, 6)}
      ${bar(170, 86, 90, C.m, 5)}${bar(170, 98, 70, C.l, 5)}
      ${[0, 1, 2, 3, 4].map((i) => `<g ${A('sl', { t, d: i * 0.35 + 's', x: '-12px' })}>${bar(170, 130 + i * 30, [120, 96, 136, 80, 110][i], C.l, 7)}${bar(330, 130 + i * 30, 44, C.n, 7)}</g>`).join('')}
      <path d="M170 286 H374" stroke="${C.n}" stroke-width="1.5"/>
      ${T(170, 306, 'GST', 11, C.m)}${bar(330, 298, 44, C.v, 7)}
      ${R(170, 320, 204, 34, 9, C.p)}${T(184, 342, 'Total', 12, C.n)}${bar(316, 333, 46, C.n, 9)}
      <g ${A('po', { t, d: '3.2s' })}><g transform="rotate(-14 312 230)"><rect x="252" y="206" width="120" height="48" rx="10" fill="none" stroke="${C.g}" stroke-width="4"/>${T(312, 240, 'PAID', 24, C.g, 'text-anchor="middle" font-weight="700" letter-spacing="3"')}</g></g>
      <g transform="translate(76 120)"><g class="sp" style="--t:6s"><path d="M-40 0 a40 40 0 0 1 72 -24" fill="none" stroke="${C.v}" stroke-width="4" stroke-linecap="round"/><path d="M40 0 a40 40 0 0 1 -72 24" fill="none" stroke="${C.v}" stroke-width="4" stroke-linecap="round"/><path d="M32 -24 l2 -12 l-12 4 Z M-32 24 l-2 12 l12 -4 Z" fill="${C.v}"/></g>${R(-20, -18, 40, 36, 6, '#fff', `stroke="${C.l}" stroke-width="1.5"`)}${R(-20, -18, 40, 10, 5, C.c)}${T(0, 12, '30', 13, C.n, 'text-anchor="middle"')}</g>
      <g ${A('fl', { y: '-6px', t: '3s' })}>${R(414, 92, 124, 78, 12, C.n)}${R(428, 108, 22, 16, 3, C.y)}${bar(428, 138, 80, '#fff', 6)}${bar(428, 152, 48, C.s, 5)}${R(480, 106, 46, 20, 10, C.g)}${T(503, 120, 'UPI', 10, '#fff', 'text-anchor="middle"')}</g>
      ${flowPath('M414 160 C 396 180, 392 200, 380 210', C.g, 2.5)}${mv('M414 160 C 396 180, 392 200, 380 210', { dur: 7, a: 0.3, b: 0.42, f: C.g, r: 5 })}
      <g transform="translate(470 296)"><circle r="30" fill="#fff" stroke="${C.l}" stroke-width="1.5"/><g class="bell"><path d="M-12 8 V-2 a12 12 0 0 1 24 0 V8 l4 4 H-16 Z" fill="${C.c}"/><circle cx="0" cy="15" r="3.5" fill="${C.c}"/></g></g>
    `);
  },
  'school-management'() {
    const days = ['M', 'T', 'W', 'T', 'F'];
    const colors = [C.v, C.s, C.c, C.g, C.y, C.b];
    return svg('Illustration: a timetable filling in, attendance being marked, a report card and a school bus on its route', `
      ${glow(C.v)}
      ${panel(26, 30, 300, 222, 18)}
      ${days.map((d, i) => T(78 + i * 52, 56, d, 11, C.m, 'text-anchor="middle"')).join('')}
      ${[0, 1, 2, 3].map((r) => days.map((_, c) => `${R(56 + c * 52, 68 + r * 44, 44, 36, 8, C.p)}<g ${A('po', { t: '8s', d: ((r * 5 + c) * 0.17).toFixed(2) + 's' })}>${R(56 + c * 52, 68 + r * 44, 44, 36, 8, colors[(r + c * 2) % 6], 'opacity=".85"')}</g>`).join('')).join('')}
      ${panel(346, 30, 188, 222, 18)}${T(364, 58, 'Attendance', 12, C.n)}
      ${[0, 1, 2, 3].map((i) => `${avatar(374, 90 + i * 40, 11, [C.s, C.v, C.b, C.s][i])}${bar(394, 85 + i * 40, 70, C.l, 7)}${R(484, 79 + i * 40, 22, 22, 6, '#fff', `stroke="${C.l}" stroke-width="2"`)}${i === 2 ? `<circle ${A('po', { t: '6s', d: '2s' })} cx="495" cy="${90 + i * 40}" r="6" fill="${C.c}"/>` : drawPath(`M489 ${90 + i * 40} l4 5 l8 -10`, C.g, 3, { t: '6s', d: i * 0.5 + 's' })}`).join('')}
      <g ${A('po', { t: '6s', d: '2.4s' })}>${R(420, 214, 104, 26, 13, C.c)}${T(472, 231, 'SMS to parent', 9.5, '#fff', 'text-anchor="middle"')}</g>
      ${panel(26, 276, 200, 144, 18)}${T(44, 302, 'Report card', 12, C.n)}
      ${[0, 1, 2, 3].map((i) => `${bar(44, 320 + i * 22, 50, C.l, 7)}${bar(104, 320 + i * 22, 90, C.p, 7)}<g ${A('gx', { t: '6s', d: i * 0.3 + 's' })}>${bar(104, 320 + i * 22, [80, 64, 86, 72][i], C.v, 7)}</g>`).join('')}
      ${flowPath('M252 404 C 320 404, 380 400, 420 360 S 480 318, 494 316', C.m, 3, 0.7)}
      <g transform="translate(494 300)"><polygon points="0,-24 26,-6 -26,-6" fill="${C.v}"/><rect x="-20" y="-6" width="40" height="30" fill="${C.s}"/><rect x="-5" y="8" width="10" height="16" fill="#fff"/><path d="M0 -24 V-40 l10 4 l-10 4" fill="${C.c}" stroke="${C.c}" stroke-width="1.5"/></g>
      ${loop('M252 404 C 320 404, 380 400, 420 360 S 480 318, 494 316', { dur: 6, rot: 'auto', shape: `${R(-18, -16, 36, 22, 6, C.y)}${R(-13, -12, 8, 7, 2, '#fff')}${R(-2, -12, 8, 7, 2, '#fff')}${R(9, -12, 6, 7, 2, '#fff')}<circle cx="-9" cy="7" r="4" fill="${C.n}"/><circle cx="9" cy="7" r="4" fill="${C.n}"/>` })}
    `);
  },
  'real-estate-apps'() {
    const t = '8s';
    return svg('Illustration: a map search where an area is drawn, property pins drop in, and a listing with a virtual tour opens', `
      ${glow(C.v)}
      ${panel(26, 26, 332, 330, 20, '#edf3fa')}
      <path d="M26 250 C 120 230, 160 300, 358 250" stroke="${C.s}" stroke-width="16" fill="none" opacity=".7"/>
      <circle cx="96" cy="96" r="34" fill="${C.g}" opacity=".22"/>
      ${[[40, 40, 70, 48], [124, 40, 92, 48], [230, 40, 112, 48], [140, 102, 76, 60], [230, 102, 52, 60], [296, 102, 46, 60], [40, 150, 84, 70], [140, 176, 120, 44], [276, 176, 66, 44], [40, 290, 100, 50], [160, 300, 80, 40], [258, 284, 84, 56]].map(([x, y, w, h]) => R(x, y, w, h, 8, '#fff')).join('')}
      <path d="M150 96 L300 92 L326 200 L232 236 L132 196 Z" fill="${C.c}" opacity=".1" ${A('fd', { t, d: '1.6s' })}/>
      ${drawPath('M150 96 L300 92 L326 200 L232 236 L132 196 Z', C.c, 3, { t }, 'stroke-dasharray="1"')}
      ${[[190, 140], [268, 128], [236, 206], [170, 190]].map(([x, y], i) => `<g class="drop" style="--d:${2 + i * 0.35}s">${pin(x, y, i === 1 ? C.c : C.b, 1)}</g>`).join('')}
      <circle ${A('pu', { t: '2s', s: '1.5' })} cx="268" cy="128" r="9" fill="none" stroke="${C.c}" stroke-width="2"/>
      <g ${A('sl', { t, d: '3.4s', x: '20px' })}>${panel(380, 40, 154, 236, 18)}
        ${R(392, 52, 130, 92, 12, C.s)}<polygon points="457,70 487,94 427,94" fill="#fff"/>${R(434, 94, 46, 34, 3, '#fff')}${R(451, 108, 12, 20, 2, C.s)}
        ${bar(394, 158, 100, C.n, 9)}${bar(394, 176, 70, C.l, 6)}${bar(394, 196, 64, C.v, 10)}
        <g transform="translate(470 238)"><circle r="20" fill="${C.n}"/><g class="sp" style="--t:4s"><path d="M-11 0 a11 4.5 0 1 0 22 0" fill="none" stroke="#fff" stroke-width="2"/><path d="M9 2.5 l3 -2 l-0.5 3.5" stroke="#fff" stroke-width="2" fill="none"/></g>${T(0, -6, '360°', 7.5, '#fff', 'text-anchor="middle"')}</g></g>
      ${flowPath('M456 280 C 456 320, 440 344, 412 360', C.v, 2.5)}${mv('M456 280 C 456 320, 440 344, 412 360', { dur: 8, a: 0.55, b: 0.65, f: C.v })}
      <g ${A('fl', { y: '-5px', t: '3s' })}>${panel(256, 352, 174, 56, 28)}${avatar(284, 380, 15, C.v)}${bar(308, 368, 80, C.n, 7)}${bar(308, 382, 98, C.l, 6)}</g>
    `);
  },
  'b2b-applications'() {
    const D = [[230, 70], [230, 250]], S = [[420, 30], [420, 166], [420, 302]];
    const fa = [95, 205];
    const lk = [...D.map(([x, y]) => `M150 ${fa[1] - 0} C 190 ${fa[1]}, 190 ${y + 50}, ${x} ${y + 50}`), ...S.map(([x, y], i) => { const [dx, dy] = D[i < 2 ? 0 : 1]; return `M${dx + 110} ${dy + 50} C ${dx + 150} ${dy + 50}, ${x - 40} ${y + 45}, ${x} ${y + 45}`; })];
    const box = `${R(-7, -7, 14, 14, 3, C.b)}<path d="M-7 -1 H7" stroke="#fff" stroke-width="1.5"/>`;
    return svg('Illustration: a manufacturer supplying distributors and dealers, with goods flowing out and orders flowing back', `
      ${glow(C.v)}
      ${lk.map((d) => flowPath(d, C.s, 2.5, 0.9)).join('')}
      ${lk.map((d, i) => loop(d, { dur: 2.8, begin: -i * 0.5, shape: box })).join('')}
      ${lk.map((d, i) => loop(d, { dur: 3.4, begin: -i * 0.7 - 1.4, f: C.c, r: 4.5 }).replace('<animateMotion', '<animateMotion keyPoints="1;0" keyTimes="0;1" calcMode="linear"')).join('')}
      <g ${A('fl', { y: '-6px', t: '3.4s' })}>${panel(40, 140, 110, 130, 18)}
        <path d="M58 240 V186 L80 200 V186 L102 200 V186 L124 200 V170 H134 V240 Z" fill="${C.v}"/>${R(70, 214, 14, 14, 2, '#fff')}${R(96, 214, 14, 14, 2, '#fff')}
        ${T(95, 260, 'Manufacturer', 10, C.n, 'text-anchor="middle"')}</g>
      ${D.map(([x, y], i) => `<g ${A('fl', { y: '-5px', t: `${3 + i * 0.4}s` })}>${panel(x, y, 110, 100, 18)}<path d="M${x + 22} ${y + 74} V${y + 40} L${x + 55} ${y + 22} L${x + 88} ${y + 40} V${y + 74} Z" fill="${C.s}"/>${R(x + 42, y + 50, 26, 24, 2, C.n)}${T(x + 55, y + 90, 'Distributor', 10, C.n, 'text-anchor="middle"')}
        <g ${A('po', { t: '6s', d: i * 2 + 's' })}>${R(x + 70, y - 10, 50, 22, 11, C.y)}${T(x + 95, y + 5, `Tier ${i + 1}`, 10, C.n, 'text-anchor="middle"')}</g></g>`).join('')}
      ${check(342, 344, 13, C.g, { t: "6s", d: "3s" })}
      ${S.map(([x, y], i) => `<g ${A('fl', { y: '-5px', t: `${2.6 + i * 0.3}s` })}>${panel(x, y, 110, 90, 18)}${R(x + 24, y + 44, 62, 30, 2, C.p)}<path d="M${x + 20} ${y + 44} h70 l-6 -16 h-58 Z" fill="${C.c}"/><path d="M${x + 38} ${y + 28} v16 M${x + 55} ${y + 28} v16 M${x + 72} ${y + 28} v16" stroke="#fff" stroke-width="5"/>${R(x + 46, y + 54, 18, 20, 2, C.v)}${T(x + 55, y + 86, 'Dealer', 10, C.n, 'text-anchor="middle"')}</g>`).join('')}
    `);
  },
};

export const artFor = (slug) => (serviceArt[slug] ? serviceArt[slug]() : '');
export const groupArtFor = (key) => (groupArt[key] ? groupArt[key]() : '');

/* ------------------------------------------------------------------ SMALL ICONS */
// Step icons: 0 discover, 1 plan, 2 build, 3 launch
export function stepIcon(k) {
  const s = (b) => `<svg class="sicon" viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`;
  if (k === 0) return s(`<rect x="10" y="10" width="32" height="42" rx="6" fill="currentColor" opacity=".14"/><path d="M17 21h18M17 29h14M17 37h16" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".5"/><g class="scan"><circle cx="40" cy="38" r="10" fill="none" stroke="currentColor" stroke-width="4"/><path d="M47 45l8 8" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></g>`);
  if (k === 1) return s(`<rect x="8" y="10" width="48" height="44" rx="7" fill="none" stroke="currentColor" stroke-width="3" opacity=".4"/>${[[14, 16, 36, 9], [14, 30, 16, 18], [34, 30, 16, 8], [34, 42, 16, 6]].map(([x, y, w, h], i) => `<rect class="blk" style="--d:${i * 0.25}s" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="currentColor"/>`).join('')}`);
  if (k === 2) return s(`<path d="M22 18 L8 32 L22 46 M42 18 L56 32 L42 46" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><g class="spin">${gear(32, 32, 9, 7, 'currentColor')}</g>`);
  return s(`<g class="lift"><path d="M32 6 C 42 14, 44 28, 40 40 H24 C 20 28, 22 14, 32 6 Z" fill="currentColor"/><circle cx="32" cy="24" r="5" fill="#fff"/><path d="M24 34 L16 42 L24 42 Z M40 34 L48 42 L40 42 Z" fill="currentColor" opacity=".6"/><path class="flame" d="M27 43 C 27 50, 32 56, 32 58 C 32 56, 37 50, 37 43 Z" fill="${C.c}"/></g>`);
}

export function groupIcon(key) {
  const s = (b) => `<svg class="gicon" viewBox="0 0 40 40" aria-hidden="true">${b}</svg>`;
  if (key === 'design') return s(`<circle cx="15" cy="15" r="9" fill="currentColor" opacity=".35"/><path d="M20 33 L29 14 L38 33 Z" fill="currentColor"/><circle cx="12" cy="30" r="5" fill="none" stroke="currentColor" stroke-width="3"/>`);
  if (key === 'develop') return s(`<rect x="3" y="7" width="34" height="26" rx="5" fill="currentColor" opacity=".25"/><path d="M15 15 L10 20 L15 25 M25 15 L30 20 L25 25 M22 13 L18 27" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  if (key === 'growth') return s(`<rect x="5" y="24" width="7" height="11" rx="2" fill="currentColor" opacity=".35"/><rect x="16" y="17" width="7" height="18" rx="2" fill="currentColor" opacity=".6"/><rect x="27" y="10" width="7" height="25" rx="2" fill="currentColor"/><path d="M5 17 L14 10 L20 13 L33 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`);
  return s(`<path d="M20 20 L8 9 M20 20 L33 11 M20 20 L12 33 M20 20 L31 31" stroke="currentColor" stroke-width="2.4" opacity=".45"/><circle cx="20" cy="20" r="7" fill="currentColor"/>${[[8, 9], [33, 11], [12, 33], [31, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="currentColor" opacity=".7"/>`).join('')}`);
}
