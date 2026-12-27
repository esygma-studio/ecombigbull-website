/* EcomBigBull site behavior. No libraries. The page is fully readable without this file. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 961px)');
  const WA = 'https://wa.me/19292695144';
  const TICK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';

  /* ---------- Menu ---------- */
  const menu = $('.menu'), burger = $('.burger');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    menu.inert = !open;
    burger.setAttribute('aria-expanded', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) $('.menu-x').focus({ preventScroll: true });
  };
  burger.addEventListener('click', () => setMenu(true));
  menu.addEventListener('click', (e) => { if (e.target.closest('a, button')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
  wide.addEventListener('change', () => setMenu(false));

  /* ---------- Hero: logos circle the bull, passing behind and in front ---------- */
  const stage = $('.stage');
  if (stage) {
    const chips = $$('.chip', stage), nm = $('.now b', stage), nt = $('.now span', stage), btn = $('.spin', stage);
    let angle = 0.9, last = 0, seen = true, paused = calm, front = -1;
    const place = () => {
      const w = stage.clientWidth, h = stage.clientHeight, tilt = -0.14;
      let best = 0, bestZ = -2;
      chips.forEach((c, i) => {
        const a = angle + (i / chips.length) * Math.PI * 2, z = Math.sin(a);
        const x = Math.cos(a) * w * 0.425, y = z * h * 0.345;
        const s = 0.9 + z * 0.24;
        c.style.transform = `translate(${x * Math.cos(tilt) - y * Math.sin(tilt)}px, ${x * Math.sin(tilt) + y * Math.cos(tilt)}px) scale(${s})`;
        c.style.zIndex = z > 0 ? 8 : 2;
        if (z > bestZ) { bestZ = z; best = i; }
      });
      if (best !== front) { front = best; nm.textContent = chips[best].dataset.name; nt.textContent = chips[best].dataset.note; }
    };
    const loop = (t) => {
      if (!seen || paused) return;
      angle += Math.min(50, t - (last || t)) * 0.00036; last = t;
      place(); requestAnimationFrame(loop);
    };
    const go = () => { last = 0; requestAnimationFrame(loop); };
    const icon = () => {
      btn.innerHTML = paused ? '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z"/></svg>' : '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1h2v8H2zM6 1h2v8H6z"/></svg>';
      btn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    };
    btn.addEventListener('click', () => { paused = !paused; icon(); if (!paused) go(); });
    new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) go(); }).observe(stage);
    addEventListener('resize', place);
    icon(); place(); go();
  }

  /* ---------- Services: filter + picture that follows the active row ---------- */
  const rows = $$('.row'), pics = $$('.svc-media img');
  const lightRow = (row) => {
    rows.forEach((r) => r.classList.toggle('lit', r === row));
    if (!row || !pics.length) return;
    pics.forEach((p) => p.classList.toggle('on', p.dataset.for === row.dataset.id));
    $('.svc-cap b').textContent = $('strong', row).textContent;
    $('.svc-cap span').textContent = row.dataset.tags.split('|').filter((t) => t !== 'Strategy').join(', ');
  };
  $$('.tabs button').forEach((b) => b.addEventListener('click', () => {
    $$('.tabs button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    rows.forEach((r) => { r.hidden = b.dataset.tab !== 'All' && !r.dataset.tags.split('|').includes(b.dataset.tab); });
    lightRow(rows.find((r) => !r.hidden));
  }));

  /* ---------- Scroll-driven highlighting ---------- */
  const nearest = (items, at) => {
    let best = null, d = Infinity;
    for (const el of items) {
      if (el.hidden) continue;
      const r = el.getBoundingClientRect(), gap = at < r.top ? r.top - at : at > r.bottom ? at - r.bottom : 0;
      if (gap < d) { d = gap; best = el; }
    }
    return best;
  };
  const light = (items, on) => items.forEach((x) => x.classList.toggle('lit', x === on));
  const near = (el) => { const r = el.getBoundingClientRect(); return r.bottom > -200 && r.top < innerHeight + 200; };
  const why = $('.why'), whys = $$('.why li'), proc = $('.proc'), steps = $$('.proc ol > li:not(.line)'), mk = $$('.mk article');
  const top = $('.top'), bar = $('.bar'), contact = $('#contact'), pin = $('.pin');
  const setStep = (n) => {
    steps.forEach((s, i) => { s.classList.toggle('lit', i === n); s.classList.toggle('done', i < n); $('button', s).setAttribute('aria-expanded', i === n); });
    $('.line').style.setProperty('--p', n / (steps.length - 1));
  };
  const pinned = () => wide.matches && getComputedStyle(pin).position === 'sticky';
  let hold = false; // the pointer or keyboard chose an item: keep it until the next scroll
  const update = () => {
    const vh = innerHeight, y = scrollY;
    top.classList.toggle('solid', y > 20);
    if (bar) bar.classList.toggle('show', y > vh * 0.75 && !(contact && contact.getBoundingClientRect().top < vh * 0.7 && contact.getBoundingClientRect().bottom > vh * 0.4));
    if (hold) return;
    if (rows.length && near(rows[0].parentNode)) { const r = nearest(rows, vh * 0.5); if (r && !r.classList.contains('lit')) lightRow(r); }
    if (why && near(why)) {
      if (wide.matches) {
        const r = why.getBoundingClientRect(), p = (vh * 0.78 - r.top) / (vh * 0.78 - vh * 0.12);
        light(whys, whys[Math.max(0, Math.min(whys.length - 1, Math.floor(p * whys.length)))]);
      } else light(whys, nearest(whys, vh * 0.48));
    }
    if (proc && near(proc)) {
      if (pinned()) { const r = proc.getBoundingClientRect(); setStep(Math.max(0, Math.min(5, Math.floor((-r.top / (r.height - vh)) * 6)))); }
      else if (!wide.matches) setStep(steps.indexOf(nearest(steps, vh * 0.48)));
    }
    if (mk.length && near(mk[0].parentNode)) light(mk, nearest(mk, vh * 0.5));
  };
  let queued = false;
  const onScroll = () => { hold = false; if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; update(); }); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  if (matchMedia('(hover: hover)').matches) {
    rows.forEach((r) => r.addEventListener('pointermove', () => { if (!r.classList.contains('lit')) { hold = true; lightRow(r); } }));
    whys.forEach((w) => w.addEventListener('pointermove', () => { if (!w.classList.contains('lit')) { hold = true; light(whys, w); } }));
  }
  rows.forEach((r) => r.addEventListener('focus', () => { if (r.matches(':focus-visible')) { hold = true; lightRow(r); } }));
  steps.forEach((s, i) => $('button', s).addEventListener('click', () => {
    if (pinned()) {
      const r = proc.getBoundingClientRect();
      scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * ((i + 0.5) / 6), behavior: calm ? 'auto' : 'smooth' });
    } else { hold = true; setStep(i); }
  }));
  if (rows.length) lightRow(rows[0]);
  if (whys.length) light(whys, whys[0]);
  if (steps.length) setStep(0);
  update();

  /* ---------- Numbers count up once; the real value is already in the HTML ---------- */
  if (!calm) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const [, pre, num, post] = e.target.textContent.match(/^(\D*)([\d.]+)(.*)$/), dp = (num.split('.')[1] || '').length, t0 = performance.now(), full = e.target.textContent;
      const f = (t) => { const p = Math.min(1, (t - t0) / 1100); e.target.textContent = p === 1 ? full : pre + (num * (1 - Math.pow(1 - p, 4))).toFixed(dp) + post; if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }), { threshold: 0.6 });
    $$('[data-count]').forEach((n) => io.observe(n));
  }

  /* ---------- Forms ---------- */
  const NAMES = { name: 'your name', email: 'your email', phone: 'a phone or WhatsApp number', message: 'a short description', stage: 'where the business is today', services: 'at least one service', date: 'a day for the call', time: 'a time for the call' };
  const box = (el) => el.closest('.f');
  const setErr = (f, msg) => {
    const ctl = $$('input:not([type=hidden]), select, textarea', f);
    let e = $('.err', f);
    if (!msg) { if (e) e.remove(); ctl.forEach((c) => { c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); }); return; }
    if (!e) { e = document.createElement('p'); e.className = 'err'; e.id = 'e' + Math.random().toString(36).slice(2, 8); f.append(e); }
    e.textContent = msg;
    ctl.forEach((c) => { c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', e.id); });
  };
  const check = (f) => {
    const need = f.hasAttribute('data-need'), c = $('input, select, textarea', f);
    let msg = '';
    if ($('.picks', f)) { if (need && !$('input:checked', f)) msg = `Please choose ${NAMES[c.name]}.`; }
    else if (need && !c.value.trim()) msg = `Please add ${NAMES[c.name]}.`;
    else if (c.type === 'email' && c.value && !/^\S+@\S+\.[^\s.]{2,}$/.test(c.value.trim())) msg = 'This email looks incomplete. Example: name@brand.com';
    else if (c.type === 'tel' && c.value && c.value.replace(/\D/g, '').length < 7) msg = 'Please include the full number with area code.';
    else if (c.type === 'date' && c.value && c.value < c.min) msg = 'Please choose a day from tomorrow onward.';
    setErr(f, msg);
    return !msg;
  };
  const checkAll = (root) => {
    const bad = $$('.f', root).filter((f) => !check(f));
    if (bad.length) $('input, select, textarea', bad[0]).focus();
    return !bad.length;
  };
  const collect = (form) => {
    const out = {};
    new FormData(form).forEach((v, k) => { if (v === '') return; if (k in out) out[k] = [].concat(out[k], v); else out[k] = v; });
    out.type = form.dataset.lead;
    out.page = location.pathname;
    out.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return out;
  };
  const asText = (d) => ['Hi EcomBigBull, here are my details:'].concat(
    [['Name', d.name], ['Email', d.email], ['Phone', d.phone], ['Brand', d.brand], ['Website', d.website], ['Stage', d.stage], ['Revenue', d.revenue], ['Platforms', d.platforms], ['Need', d.services], ['Call', [d.date, d.time].filter(Boolean).join(' ')], ['Notes', d.message]]
      .filter(([, v]) => v && v.length).map(([k, v]) => `${k}: ${[].concat(v).join(', ')}`)).join('\n').slice(0, 1500);

  const wire = (form) => {
    form.noValidate = true;
    // Clear errors while typing, not on blur: a blur would move the button out from under the tap.
    form.addEventListener('input', (e) => { const f = box(e.target); if (f && $('.err', f)) check(f); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const active = $('[data-step]:not([hidden])', form);
      if (active && active.nextElementSibling && active.nextElementSibling.matches('[data-step]')) { $('[data-next]', form).click(); return; }
      if (!checkAll(form)) return;
      const btn = $('[type=submit]', form), label = btn.textContent, data = collect(form), out = $('.out', form);
      btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Sending…'; out.innerHTML = '';
      let ok = false;
      try {
        const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        ok = res.ok;
      } catch (err) { /* offline: handled below */ }
      btn.removeAttribute('aria-busy'); btn.textContent = label;
      if (ok) {
        const done = document.createElement('div');
        done.className = 'ok'; done.tabIndex = -1;
        done.innerHTML = `<div class="tick">${TICK}</div><h3>${form.dataset.lead === 'booking' ? 'Your call request is in.' : 'We have your details.'}</h3><p>${form.dataset.lead === 'booking' ? 'We will confirm the time with you' : 'We will read them and get back to you'} within one business day. Need us sooner? Message us on WhatsApp.</p><a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">Open WhatsApp</a>`;
        form.replaceWith(done); done.focus();
      } else {
        out.innerHTML = '<div class="fail" role="alert"><strong>We could not send this just now.</strong> Your answers are still here. You can send them to us on WhatsApp in one tap.<br><a class="btn btn-wa" target="_blank" rel="noopener">Send on WhatsApp</a></div>';
        $('a', out).href = `${WA}?text=${encodeURIComponent(asText(data))}`;
        out.scrollIntoView({ block: 'nearest' });
      }
    });
  };
  $$('form[data-lead]').forEach(wire);

  /* ---------- Booking window ---------- */
  const dlg = $('dialog.book');
  if (dlg) {
    const parts = $$('[data-step]', dlg), next = $('[data-next]', dlg), back = $('[data-back]', dlg), send = $('[type=submit]', dlg);
    const show = (n) => {
      parts.forEach((p, i) => { p.hidden = i !== n; });
      back.hidden = n === 0; next.hidden = n === parts.length - 1; send.hidden = n !== parts.length - 1;
      $('.bk-top p', dlg).textContent = `Step ${n + 1} of ${parts.length}: ${parts[n].dataset.step}`;
      $('.bk-bar i', dlg).style.transform = `scaleX(${(n + 1) / parts.length})`;
      dlg.scrollTop = 0;
    };
    const cur = () => parts.findIndex((p) => !p.hidden);
    const focusStep = () => { const l = $('legend', parts[cur()]); l.tabIndex = -1; l.style.outline = 'none'; l.focus({ preventScroll: true }); };
    next.addEventListener('click', () => { if (checkAll(parts[cur()])) { show(cur() + 1); focusStep(); } });
    back.addEventListener('click', () => { show(cur() - 1); focusStep(); });
    $('.bk-x', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('pointerdown', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
    const d = new Date(Date.now() + 864e5);
    $('[name=date]', dlg).min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    show(0);
    $$('[data-book]').forEach((b) => b.addEventListener('click', () => { dlg.showModal(); document.documentElement.style.overflow = 'hidden'; }));
  }
})();
