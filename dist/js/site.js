/* Sarira iT · site behaviour. Plain JS, no dependencies. */
(() => {
  'use strict';
  window.SA = true;

  const d = document;
  const root = d.documentElement;
  const $ = (s, el = d) => el.querySelector(s);
  const $$ = (s, el = d) => Array.from(el.querySelectorAll(s));
  const mqRM = matchMedia('(prefers-reduced-motion: reduce)');
  const RM = () => mqRM.matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const IO = 'IntersectionObserver' in window;

  // Run `fn(visible)` whenever `el` enters or leaves the viewport.
  const watch = (el, fn, margin = '0px') => {
    if (!IO) return fn(true);
    new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting)), { rootMargin: margin }).observe(el);
  };

  /* ---------------------------------------------------------- arrival */
  try { sessionStorage.removeItem('sa-nav'); } catch (e) { /* storage blocked */ }
  if (root.classList.contains('arrive')) setTimeout(() => root.classList.remove('arrive'), 1000);

  /* ---------------------------------------------------------- header */
  const hd = $('#hd');
  const mega = $('.has-mega');
  const megaBtn = $('.mega-btn');
  const burger = $('#burger');
  const mnav = $('#mnav');

  const setMega = (open) => {
    if (!mega) return;
    mega.classList.toggle('open', open);
    megaBtn.setAttribute('aria-expanded', String(open));
  };
  if (megaBtn) {
    megaBtn.addEventListener('click', (e) => { e.stopPropagation(); setMega(!mega.classList.contains('open')); });
    d.addEventListener('click', (e) => { if (!mega.contains(e.target)) setMega(false); });
    // A link to a section of this page: close the menu even though the pointer is still over it.
    mega.addEventListener('click', (e) => {
      const a = e.target.closest('.mega a[href^="#"]');
      if (!a) return;
      setMega(false);
      a.blur();
      mega.classList.add('shut');
      hd.classList.add('hide');
    });
    mega.addEventListener('mouseleave', () => mega.classList.remove('shut'));
    mega.addEventListener('focusout', (e) => { if (!mega.contains(e.relatedTarget)) setMega(false); });
  }

  const setMenu = (open) => {
    if (!burger) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mnav.hidden = !open;
    d.body.classList.toggle('menu-open', open);
    if (open) hd.classList.remove('hide');
  };
  if (burger) {
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    $('.hd-cta', hd).addEventListener('click', () => setMenu(false));
    mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    matchMedia('(min-width: 1000px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
  }

  d.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (mega && mega.classList.contains('open')) { setMega(false); megaBtn.focus(); }
    if (burger && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
  });

  // Hide the header while scrolling down, bring it back on the way up.
  let lastY = scrollY;
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      const busy = d.body.classList.contains('menu-open') || (mega && mega.matches(':hover, :focus-within, .open'));
      if (!busy && Math.abs(y - lastY) > 6) hd.classList.toggle('hide', y > lastY && y > 240);
      if (y < 240) hd.classList.remove('hide');
      lastY = y;
      ticking = false;
    });
  }, { passive: true });
  hd.addEventListener('focusin', () => hd.classList.remove('hide'));

  /* ---------------------------------------------------------- reveal */
  const revealEls = $$('[data-r], .split');
  if (IO) {
    const ro = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => ro.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------------------------------------------------------- illustrations */
  // CSS animations only run on visible art (.run); SMIL timelines are paused off-screen.
  $$('svg.art').forEach((svg) => {
    if (svg.pauseAnimations) svg.pauseAnimations();
    watch(svg, (on) => {
      svg.classList.toggle('run', on);
      if (svg.pauseAnimations) {
        if (on && !RM()) svg.unpauseAnimations();
        else svg.pauseAnimations();
      }
    }, '80px');
  });

  // Gentle pointer parallax on layered illustrations.
  if (FINE) {
    $$('svg.art').filter((s) => $('[data-depth]', s)).forEach((svg) => {
      const layers = $$('[data-depth]', svg);
      const host = svg.closest('section') || svg;
      let raf = 0;
      let tx = 0, ty = 0, cx = 0, cy = 0;
      const step = () => {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        layers.forEach((l) => {
          const k = +l.dataset.depth / 22;
          l.style.transform = `translate(${(cx * k * 14).toFixed(2)}px, ${(cy * k * 10).toFixed(2)}px)`;
        });
        raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(step) : 0;
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
      host.addEventListener('pointermove', (e) => {
        if (RM()) return;
        const r = svg.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
        ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
        kick();
      });
      host.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
    });
  }

  /* ---------------------------------------------------------- hero: verbs and zones */
  const hero = $('[data-hero]');
  const verbs = $$('.vb[data-z]');
  if (hero) {
    const zones = $$('.zone[data-zone]', hero);
    const labels = $$('.zl[data-for]', hero);
    const hrefFor = {};
    verbs.forEach((v) => { hrefFor[v.dataset.z] = v.href; });
    const keys = zones.map((z) => z.dataset.zone);
    let cur = -1;
    let auto = null;
    let held = false;

    const show = (key, hov) => {
      zones.forEach((z) => z.classList.toggle('on', z.dataset.zone === key));
      labels.forEach((l) => l.classList.toggle('on', l.dataset.for === key));
      verbs.forEach((v) => v.classList.toggle('on', v.dataset.z === key));
      hero.classList.toggle('hov', !!key && hov);
      cur = keys.indexOf(key);
    };
    const clear = () => show(null, false);
    const stop = () => { clearInterval(auto); auto = null; };
    const start = () => {
      if (auto || RM() || held) return;
      auto = setInterval(() => show(keys[(cur + 1) % keys.length], false), 2600);
    };

    verbs.forEach((v) => {
      const on = () => { held = true; stop(); show(v.dataset.z, true); };
      const off = () => { held = false; clear(); start(); };
      v.addEventListener('pointerenter', on);
      v.addEventListener('pointerleave', off);
      v.addEventListener('focus', on);
      v.addEventListener('blur', off);
    });
    zones.forEach((z) => {
      z.addEventListener('pointerenter', () => { held = true; stop(); show(z.dataset.zone, true); });
      z.addEventListener('pointerleave', () => { held = false; clear(); start(); });
      z.addEventListener('click', () => { if (hrefFor[z.dataset.zone]) go(hrefFor[z.dataset.zone]); });
    });
    watch(hero, (vis) => { if (vis) start(); else stop(); });
  }

  // Mobile brand strip: advance one group of three, leaving native swipe and snap intact.
  const brands = $('.marq-row');
  if (brands) {
    const mobile = matchMedia('(max-width: 699px)');
    let visible = false, held = false, timer;
    const schedule = () => {
      clearTimeout(timer);
      if (!mobile.matches || !visible || held || RM() || d.hidden) return;
      timer = setTimeout(() => {
        const width = brands.clientWidth;
        const next = (Math.round(brands.scrollLeft / width) + 1) * width;
        brands.scrollLeft = next >= brands.scrollWidth - 1 ? 0 : next;
        brands.animate?.([{ opacity: .25 }, { opacity: 1 }], { duration: 350 });
      }, 3500);
    };
    brands.addEventListener('scroll', schedule, { passive: true });
    brands.addEventListener('touchstart', () => { held = true; schedule(); }, { passive: true });
    const release = () => { held = false; schedule(); };
    brands.addEventListener('touchend', release);
    brands.addEventListener('touchcancel', release);
    mobile.addEventListener('change', schedule);
    mqRM.addEventListener('change', schedule);
    d.addEventListener('visibilitychange', schedule);
    watch(brands, (on) => { visible = on; schedule(); });
  }

  /* ---------------------------------------------------------- tab-style components */
  // Switchboard: tabs advance when their progress bar finishes (CSS animation), so
  // hovering pauses everything for free and reduced motion never auto-advances.
  $$('[data-sw]').forEach((sw) => {
    const tabs = $$('.sw-tab', sw);
    const panels = $$('.sw-panel', sw);
    const select = (i, focus) => {
      tabs.forEach((t, k) => {
        t.setAttribute('aria-selected', String(k === i));
        t.tabIndex = k === i ? 0 : -1;
      });
      panels.forEach((p, k) => p.classList.toggle('on', k === i));
      if (focus) tabs[i].focus();
    };
    const idx = () => tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        const n = tabs.length;
        const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        if (e.key in map) { e.preventDefault(); select((i + map[e.key] + n) % n, true); }
        if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        if (e.key === 'End') { e.preventDefault(); select(n - 1, true); }
      });
    });
    sw.addEventListener('animationend', (e) => {
      if (e.animationName === 'swbar') select((idx() + 1) % tabs.length);
    });
    pauseWhenBusy(sw);
  });

  // Testimonials rotate the same way, driven by the active dot's bar.
  $$('[data-quotes]').forEach((qs) => {
    const items = $$('.q', qs);
    const dots = $$('.q-dot', qs);
    let i = 0;
    const show = (k) => {
      i = (k + items.length) % items.length;
      items.forEach((q, n) => q.classList.toggle('on', n === i));
      dots.forEach((b, n) => {
        b.classList.toggle('on', n === i);
        b.setAttribute('aria-current', n === i ? 'true' : 'false');
      });
    };
    $$('[data-q]', qs).forEach((b) => b.addEventListener('click', () => show(i + +b.dataset.q)));
    dots.forEach((b) => b.addEventListener('click', () => show(+b.dataset.qi)));
    qs.addEventListener('animationend', (e) => { if (e.animationName === 'qbar') show(i + 1); });
    show(0);
    pauseWhenBusy(qs);
  });

  function pauseWhenBusy(el) {
    let hover = false, focus = false, vis = true;
    const upd = () => el.classList.toggle('paused', hover || focus || !vis);
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true; upd(); } });
    el.addEventListener('pointerleave', () => { hover = false; upd(); });
    el.addEventListener('focusin', () => { focus = true; upd(); });
    el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) { focus = false; upd(); } });
    watch(el, (v) => { vis = v; upd(); });
  }

  /* ---------------------------------------------------------- process steps */
  $$('[data-steps]').forEach((ol) => {
    const steps = $$('.step', ol);
    const n = steps.length;
    let i = 0;
    let timer = null;
    let manual = false;
    const set = (k) => {
      i = k;
      steps.forEach((s, j) => {
        s.classList.toggle('on', j === k);
        s.classList.toggle('done', j < k);
        $('.step-node', s).setAttribute('aria-pressed', String(j === k));
      });
      ol.style.setProperty('--p', n > 1 ? (k / (n - 1)).toFixed(3) : 1);
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      if (timer || manual || RM()) return;
      timer = setInterval(() => set((i + 1) % n), 3400);
    };
    steps.forEach((s, k) => $('.step-node', s).addEventListener('click', () => { manual = true; stop(); set(k); }));
    set(0);
    watch(ol, (v) => { if (v) start(); else stop(); }, '-15% 0px');
  });

  /* ---------------------------------------------------------- offering explorer */
  $$('[data-ex]').forEach((ex) => {
    const tabs = $$('.ex-tab', ex);
    const panels = $$('.ex-panel', ex);
    tabs.forEach((t, i) => t.addEventListener('click', () => {
      if (t.classList.contains('on')) return;
      const before = t.getBoundingClientRect().top;
      tabs.forEach((x, k) => {
        x.classList.toggle('on', k === i);
        x.setAttribute('aria-expanded', String(k === i));
      });
      panels.forEach((p, k) => p.classList.toggle('on', k === i));
      // On narrow screens the panels sit between the tabs: keep the clicked tab where it was.
      const shift = t.getBoundingClientRect().top - before;
      if (Math.abs(shift) > 1) scrollBy({ top: shift, behavior: 'instant' });
    }));
  });

  /* ---------------------------------------------------------- interactive sentence */
  $$('[data-isent]').forEach((box) => {
    const btns = $$('.ib', box);
    const cards = $$('.ic-card', box);
    let i = 0;
    let timer = null;
    let manual = false;
    const set = (k) => {
      i = k;
      btns.forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-pressed', String(j === k)); });
      cards.forEach((c, j) => c.classList.toggle('on', j === k));
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      if (timer || manual || RM()) return;
      timer = setInterval(() => set((i + 1) % btns.length), 4200);
    };
    btns.forEach((b, k) => {
      b.addEventListener('click', () => { manual = true; stop(); set(k); });
      b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); manual = true; stop(); set(k); } });
      b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { manual = true; stop(); set(k); } });
    });
    watch(box, (v) => { if (v) start(); else stop(); });
  });

  /* ---------------------------------------------------------- service map */
  $$('[data-smap]').forEach((map) => {
    const svg = $('.smap-lines', map);
    const hub = $('.smap-hub', map);
    const grps = $$('.smap-g', map);
    const info = $('.smap-info', map.parentNode);
    const NS = 'http://www.w3.org/2000/svg';
    const paths = grps.map((g) => {
      const p = d.createElementNS(NS, 'path');
      p.style.setProperty('--gc', getComputedStyle(g).getPropertyValue('--gc'));
      svg.appendChild(p);
      return p;
    });
    const draw = () => {
      const m = map.getBoundingClientRect();
      const h = hub.getBoundingClientRect();
      const hx = h.left + h.width / 2 - m.left;
      const hy = h.bottom - m.top;
      const tops = grps.map((g) => g.getBoundingClientRect().top);
      const firstRow = Math.min(...tops);
      grps.forEach((g, i) => {
        const r = g.getBoundingClientRect();
        // Only link the first row; later rows would cut through the cards above them.
        if (r.top - firstRow > 4) { paths[i].setAttribute('d', ''); return; }
        const gx = r.left + r.width / 2 - m.left;
        const gy = r.top - m.top;
        const my = (hy + gy) / 2;
        paths[i].setAttribute('d', `M${hx.toFixed(1)} ${hy.toFixed(1)} C${hx.toFixed(1)} ${my.toFixed(1)} ${gx.toFixed(1)} ${my.toFixed(1)} ${gx.toFixed(1)} ${gy.toFixed(1)}`);
      });
    };
    draw();
    if ('ResizeObserver' in window) new ResizeObserver(draw).observe(map);
    else addEventListener('resize', draw);
    d.fonts && d.fonts.ready.then(draw);

    const light = (g, on) => {
      const i = grps.indexOf(g);
      g.classList.toggle('on', on);
      paths[i].classList.toggle('on', on);
    };
    grps.forEach((g) => {
      g.addEventListener('pointerenter', () => light(g, true));
      g.addEventListener('pointerleave', () => light(g, false));
      g.addEventListener('focusin', () => light(g, true));
      g.addEventListener('focusout', (e) => { if (!g.contains(e.relatedTarget)) light(g, false); });
    });
    if (info) {
      const def = info.dataset.def;
      const say = (a) => {
        if (!a) { info.textContent = def; return; }
        info.textContent = '';
        const b = d.createElement('b');
        b.textContent = a.textContent.trim();
        info.append(b, ` · ${a.dataset.lede}`);
      };
      $$('.smap-s', map).forEach((a) => {
        a.addEventListener('pointerenter', () => say(a));
        a.addEventListener('focus', () => say(a));
        a.addEventListener('pointerleave', () => say(null));
        a.addEventListener('blur', () => say(null));
      });
    }
  });

  /* ---------------------------------------------------------- portfolio filter */
  $$('[data-wall]').forEach((wall) => {
    const tiles = $$('.tile', wall);
    const btns = $$('.flt[data-f]');
    btns.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.f;
      btns.forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      const first = new Map(tiles.filter((t) => !t.classList.contains('gone')).map((t) => [t, t.getBoundingClientRect()]));
      tiles.forEach((t) => t.classList.toggle('gone', f !== 'all' && !t.dataset.cats.split(' ').includes(f)));
      if (RM() || !Element.prototype.animate) return;
      let k = 0;
      tiles.forEach((t) => {
        if (t.classList.contains('gone')) return;
        const last = t.getBoundingClientRect();
        const was = first.get(t);
        if (was) {
          const dx = was.left - last.left, dy = was.top - last.top;
          const sx = was.width / last.width, sy = was.height / last.height;
          if (dx || dy || sx !== 1 || sy !== 1) {
            t.animate([{ transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transformOrigin: '0 0', transform: 'none' }],
              { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' });
          }
        } else {
          t.animate([{ opacity: 0, transform: 'translateY(24px) scale(.96)' }, { opacity: 1, transform: 'none' }],
            { duration: 550, delay: Math.min(k++, 10) * 35, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
        }
      });
    }));
  });

  /* ---------------------------------------------------------- count-up */
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count;
    if (RM() || !IO || !end) return;
    let done = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1300;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      setTimeout(() => requestAnimationFrame(tick), 350);
    }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(el);
  });

  /* ---------------------------------------------------------- micro-interactions */
  if (FINE) {
    // Magnetic buttons lean towards the pointer.
    $$('.mag').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (RM()) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
        el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      el.addEventListener('pointerleave', () => {
        const from = el.style.translate;
        el.style.translate = '';
        if (from && el.animate && !RM()) el.animate([{ translate: from }, { translate: '0px 0px' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    });

    // Cursor bubble over project images.
    const targets = $$('[data-cursor]');
    if (targets.length) {
      const bub = d.createElement('div');
      bub.className = 'cbub';
      bub.setAttribute('aria-hidden', 'true');
      d.body.appendChild(bub);
      let x = 0, y = 0, raf = 0;
      const place = () => { bub.style.translate = `${x}px ${y}px`; raf = 0; };
      addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(place); }, { passive: true });
      targets.forEach((t) => {
        t.addEventListener('pointerenter', () => { bub.textContent = t.dataset.cursor; bub.classList.add('on'); });
        t.addEventListener('pointerleave', () => bub.classList.remove('on'));
      });
      addEventListener('scroll', () => {
        const el = d.elementFromPoint(x, y);
        if (!el || !el.closest('[data-cursor]')) bub.classList.remove('on');
      }, { passive: true });
    }
  }

  /* ---------------------------------------------------------- page transitions */
  function go(href) {
    if (RM()) { location.href = href; return; }
    try { sessionStorage.setItem('sa-nav', '1'); } catch (e) { /* storage blocked */ }
    d.body.classList.add('leaving');
    setTimeout(() => { location.href = href; }, 430);
  }
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.protocol !== location.protocol || url.host !== location.host) return;
    if (url.pathname === location.pathname && url.search === location.search) return; // same page / hash link
    if (!/\.html?$|\/$/.test(url.pathname)) return;
    e.preventDefault();
    go(url.href);
  });
  addEventListener('pageshow', (e) => {
    if (e.persisted) {
      d.body.classList.remove('leaving');
      root.classList.remove('arrive');
      setMenu(false);
    }
  });

  /* ---------------------------------------------------------- contact form */
  const form = $('#cform');
  if (form) {
    const err = $('#f-err');
    const ok = $('#f-ok');
    const want = new URLSearchParams(location.search).get('service');
    const sel = $('#f-service');
    if (want && sel) {
      const opt = Array.from(sel.options).find((o) => o.text === want);
      if (opt) sel.value = opt.value || opt.text;
    }
    const fields = {
      name: { el: $('#f-name'), test: (v) => v.length > 1, msg: 'your name' },
      email: { el: $('#f-email'), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), msg: 'a valid email address' },
      phone: { el: $('#f-phone'), test: (v) => v.replace(/\D/g, '').length >= 7, msg: 'a phone number' },
      service: { el: sel, test: (v) => !!v, msg: 'the service you need' },
    };
    const mark = (f, bad) => {
      f.el.closest('.fld').classList.toggle('bad', bad);
      if (bad) f.el.setAttribute('aria-invalid', 'true');
      else f.el.removeAttribute('aria-invalid');
    };
    Object.values(fields).forEach((f) => {
      const evt = f.el.tagName === 'SELECT' ? 'change' : 'input';
      f.el.addEventListener(evt, () => { if (f.el.closest('.fld.bad') && f.test(f.el.value.trim())) mark(f, false); });
    });
    const send = $('button[type="submit"]', form);
    form.addEventListener('input', () => { ok.hidden = true; });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (send.disabled) return;
      const missing = [];
      let firstBad = null;
      Object.values(fields).forEach((f) => {
        const bad = !f.test(f.el.value.trim());
        mark(f, bad);
        if (bad) { missing.push(f.msg); firstBad = firstBad || f.el; }
      });
      if (missing.length) {
        const list = missing.length > 1 ? `${missing.slice(0, -1).join(', ')} and ${missing.slice(-1)}` : missing[0];
        err.textContent = `Please add ${list}.`;
        err.hidden = false;
        ok.hidden = true;
        firstBad.focus();
        return;
      }
      err.hidden = true;
      ok.hidden = true;
      if (form.action.startsWith('https://')) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);
        const label = $('span', send);
        const original = label.textContent;
        send.disabled = true;
        label.textContent = 'Sending…';
        try {
          const response = await fetch(form.action, {
            method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
            signal: controller.signal, credentials: 'omit', redirect: 'error',
          });
          if (!response.ok) throw new Error('Enquiry rejected');
          ok.hidden = false;
          ok.focus();
        } catch {
          err.textContent = 'We couldn’t confirm delivery. Your details are still here. Please retry or contact us by phone or WhatsApp.';
          err.hidden = false;
        } finally {
          clearTimeout(timeout);
          send.disabled = false;
          label.textContent = original;
        }
        return;
      }
      const v = (k) => fields[k].el.value.trim();
      const msg = $('#f-msg').value.trim();
      const to = form.getAttribute('action').replace(/^mailto:/, '');
      const subject = `Project enquiry: ${v('service')}`;
      const body = [
        `Name: ${v('name')}`,
        `Email: ${v('email')}`,
        `Phone: ${v('phone')}`,
        `Service: ${v('service')}`,
        '',
        msg || '(No project details added yet.)',
      ].join('\n');
      location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      ok.hidden = false;
      ok.focus();
    });
  }
})();
