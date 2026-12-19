/* NEURAL BRAIN · Núcleo neural (pantalla de inicio).
   Un cerebro central que se alimenta de todos los mini cerebros:
   · Las apps (Nova Hub, VORTEX, InkBot) mandan señales a sus cerebros.
   · Cada mini cerebro manda pulsos de luz al núcleo; al llegar, el núcleo los absorbe (ondas).
   · Partículas de conocimiento viajan en espiral hacia el centro todo el tiempo.
   Los nodos son HTML (accesibles, se pueden tocar y soltar archivos encima); el canvas dibuja conexiones y energía.
   Sin librerías. Se pausa si no se ve. */
(function (root) {
  'use strict';
  const live = new Set();
  const rgba = (c, a) => { const n = parseInt(String(c).replace('#', '').slice(0, 6), 16) || 0x6d8dff; return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function mount(box, cfg) {
    const cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coreEl = box.querySelector('.core-node');
    const color = cfg.color || '#7c8cff', accent = cfg.accent || '#39d0ff';
    let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, rc = 40, sats = [], srcs = [], links = [], pulses = [], rings = [], dust = [], orbit = [];
    let raf = 0, last = 0, alive = true, visible = true, t0 = performance.now(), dropId = null, hits = 0;

    function layout() {
      const r = box.getBoundingClientRect(); if (!r.width) return;
      dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = W < 620;
      cx = W / 2; cy = H * (small ? .52 : .52);
      const cs = clamp(Math.min(W, H) * (small ? .36 : .34), 128, 236), ss = clamp(Math.min(W, H) * .15, 58, 84);
      box.style.setProperty('--cs', cs + 'px'); box.style.setProperty('--ss', ss + 'px');
      rc = cs * .27;
      coreEl.style.left = cx + 'px'; coreEl.style.top = cy + 'px';
      const list = cfg.sats.filter(s => s.el && s.el.isConnected), n = list.length;
      const rx = Math.min(W / 2 - ss * .62 - 8, small ? 230 : 360), ry = Math.min(cy - ss * .5 - (small ? 50 : 64), H - cy - ss * .5 - (small ? 84 : 70), small ? 220 : 205);
      const two = n > 8;
      sats = list.map((s, i) => {
        const a = -Math.PI / 2 + (i + .5) * 2 * Math.PI / Math.max(1, n), k = two ? (i % 2 ? .72 : 1) : 1;
        const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
        s.el.style.left = x + 'px'; s.el.style.top = y + 'px';
        const len = Math.hypot(cx - x, cy - y), sg = i % 2 ? 1 : -1;
        const c1 = {x: (x + cx) / 2 + (cy - y) / len * len * .16 * sg, y: (y + cy) / 2 - (cx - x) / len * len * .16 * sg};
        return Object.assign({}, s, {x, y, c1, sz: ss});
      });
      const ls = (cfg.srcs || []).filter(s => s.el && s.el.isConnected);
      srcs = ls.map((s, i) => { const x = W * (i + 1) / (ls.length + 1), y = small ? 26 : 30; s.el.style.left = x + 'px'; s.el.style.top = y + 'px'; return Object.assign({}, s, {x, y}); });
      links = [];
      for (const s of srcs) for (const b of sats) if ((b.sources || []).includes(s.key)) {
        const c1 = {x: (s.x + b.x) / 2 + (b.x < cx ? -1 : 1) * 30, y: Math.min(s.y, b.y) + Math.abs(b.y - s.y) * .25};
        links.push({a: s, b, c1, color: s.color, on: s.on !== false});
      }
      orbit = Array.from({length: small ? 16 : 24}, (_, i) => ({a: Math.random() * 6.28, r: rc * (1.55 + Math.random() * .9), s: (.002 + Math.random() * .004) * (i % 3 ? 1 : -1), z: .6 + Math.random() * 1.2}));
      dust = Array.from({length: small ? 34 : 60}, () => newDust(true));
      if (reduce) draw(performance.now());
    }
    function newDust(any) {
      const a = Math.random() * 6.28, d = Math.max(W, H) * (any ? .15 + Math.random() * .55 : .62 + Math.random() * .1);
      return {a, d, s: .25 + Math.random() * .5, sw: (Math.random() - .5) * .006, z: .5 + Math.random() * 1.2, h: Math.random() < .2 ? accent : color};
    }
    const bez = (p0, c, p1, t) => { const u = 1 - t; return {x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x, y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y}; };
    const CORE = () => ({x: cx, y: cy});

    function toCore(s, big) { pulses.push({kind: 'core', s, t: 0, sp: (big ? .012 : .007) + Math.random() * .006, color: s.color, big: !!big, tr: []}); }
    function fromSrc(l) { pulses.push({kind: 'src', l, t: 0, sp: .008 + Math.random() * .006, color: l.color, tr: []}); }
    function ping(el) { if (!el) return; el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping'); }

    function draw(now) {
      const t = now - t0; ctx.clearRect(0, 0, W, H); if (!W) return;
      // HUD: anillos y radios alrededor del núcleo
      ctx.save(); ctx.translate(cx, cy);
      const R = Math.min(W, H) * .5;
      ctx.lineWidth = 1;
      [1.75, 2.6, 3.7].forEach((k, i) => { ctx.strokeStyle = rgba(i === 1 ? accent : color, i === 1 ? .10 : .07); ctx.setLineDash(i === 0 ? [] : [2, 7 + i * 3]); ctx.lineDashOffset = (i % 2 ? 1 : -1) * t * .01; ctx.beginPath(); ctx.arc(0, 0, rc * k, 0, 6.283); ctx.stroke(); });
      ctx.setLineDash([]);
      for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; ctx.strokeStyle = rgba(color, i % 6 ? .03 : .07); ctx.beginPath(); ctx.moveTo(Math.cos(a) * rc * 1.9, Math.sin(a) * rc * 1.9); ctx.lineTo(Math.cos(a) * R * 1.2, Math.sin(a) * R * 1.2); ctx.stroke(); }
      // barrido de radar
      if (!reduce && ctx.createConicGradient) { const sa = t * .00045 % 6.283, g = ctx.createConicGradient(sa, 0, 0); g.addColorStop(0, rgba(accent, .13)); g.addColorStop(.09, rgba(accent, 0)); g.addColorStop(1, rgba(accent, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * 1.15, 0, 6.283); ctx.fill(); }
      // brillo del núcleo
      const glow = ctx.createRadialGradient(0, 0, rc * .5, 0, 0, rc * 4.2); glow.addColorStop(0, rgba(color, .30)); glow.addColorStop(.4, rgba(color, .08)); glow.addColorStop(1, rgba(color, 0)); ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, rc * 4.2, 0, 6.283); ctx.fill();
      ctx.restore();

      // polvo de conocimiento que cae en espiral al núcleo
      for (const p of dust) {
        if (!reduce) { p.d -= p.s * (1 + 40 / Math.max(30, p.d)); p.a += p.sw + .0025 * (60 / Math.max(40, p.d)); }
        if (p.d < rc * 1.05) Object.assign(p, newDust(false));
        const x = cx + Math.cos(p.a) * p.d, y = cy + Math.sin(p.a) * p.d * .92, al = clamp((p.d - rc) / (rc * 2), 0, 1) * clamp(1 - p.d / (Math.max(W, H) * .7), 0, 1);
        ctx.fillStyle = rgba(p.h, .55 * al); ctx.beginPath(); ctx.arc(x, y, p.z, 0, 6.283); ctx.fill();
      }
      // conexiones app → cerebro
      for (const l of links) {
        ctx.strokeStyle = rgba(l.color, l.on ? .22 : .07); ctx.lineWidth = 1; ctx.setLineDash([2, 6]); ctx.lineDashOffset = -t * .02;
        ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.quadraticCurveTo(l.c1.x, l.c1.y, l.b.x, l.b.y); ctx.stroke();
      }
      ctx.setLineDash([]);
      // conexiones cerebro → núcleo
      for (const s of sats) {
        const hi = dropId && (dropId === s.id || dropId === 'auto');
        const g = ctx.createLinearGradient(s.x, s.y, cx, cy); g.addColorStop(0, rgba(s.color, hi ? .95 : .55)); g.addColorStop(1, rgba(color, hi ? .5 : .12));
        ctx.strokeStyle = g; ctx.lineWidth = hi ? 2.6 : 1.5 + (s.w || 0) * 1.2; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.quadraticCurveTo(s.c1.x, s.c1.y, cx, cy); ctx.stroke();
        ctx.strokeStyle = rgba(s.color, hi ? .9 : .45); ctx.lineWidth = 1.2; ctx.setLineDash([3, 12]); ctx.lineDashOffset = -t * .045; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.quadraticCurveTo(s.c1.x, s.c1.y, cx, cy); ctx.stroke(); ctx.setLineDash([]);
      }
      // órbitas del núcleo
      for (const o of orbit) { if (!reduce) o.a += o.s; const x = cx + Math.cos(o.a) * o.r, y = cy + Math.sin(o.a) * o.r * .9; ctx.fillStyle = rgba(accent, .5); ctx.beginPath(); ctx.arc(x, y, o.z, 0, 6.283); ctx.fill(); }
      // pulsos
      for (const p of pulses) {
        const pos = p.kind === 'core' ? bez(p.s, p.s.c1, CORE(), p.t) : bez(p.l.a, p.l.c1, p.l.b, p.t);
        p.tr.push(pos); if (p.tr.length > (p.big ? 12 : 8)) p.tr.shift();
        p.tr.forEach((q, i) => { const a = (i + 1) / p.tr.length; ctx.fillStyle = rgba(p.color, a * .35); ctx.beginPath(); ctx.arc(q.x, q.y, (p.big ? 3.4 : 2) * a, 0, 6.283); ctx.fill(); });
        const rr = p.big ? 16 : p.kind === 'src' ? 7 : 10, gg = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, rr); gg.addColorStop(0, rgba(p.color, 1)); gg.addColorStop(1, rgba(p.color, 0));
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(pos.x, pos.y, rr, 0, 6.283); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(pos.x, pos.y, p.big ? 2.4 : 1.5, 0, 6.283); ctx.fill();
      }
      // ondas al absorber
      for (const r of rings) { ctx.strokeStyle = rgba(r.c, r.a); ctx.lineWidth = r.w; ctx.beginPath(); ctx.arc(cx, cy, r.r, 0, 6.283); ctx.stroke(); }
    }
    function step(now) {
      raf = requestAnimationFrame(step); if (now - last < 30) return; last = now;
      for (const s of sats) if (pulses.length < 26 && Math.random() < .012 + (s.w || 0) * .035) toCore(s);
      for (const l of links) if (l.on && pulses.length < 26 && Math.random() < .009) fromSrc(l);
      for (const p of pulses) {
        p.t += p.sp * (p.t > .6 ? 1.35 : 1);
        if (p.t >= 1) {
          p.done = true;
          if (p.kind === 'src') { toCore(p.l.b); ping(p.l.b.el); }
          else { rings.push({r: rc * .95, a: p.big ? .7 : .35, w: p.big ? 2.2 : 1.2, c: p.color, v: p.big ? 1.9 : 1.2}); hits++; if (cfg.onHit) cfg.onHit(hits); if (p.big) ping(coreEl); }
        }
      }
      pulses = pulses.filter(p => !p.done);
      for (const r of rings) { r.r += r.v; r.a -= .012; }
      rings = rings.filter(r => r.a > 0 && r.r < rc * 4.5);
      draw(now);
    }
    function start() { if (!alive || reduce || raf || !visible || document.hidden) return; raf = requestAnimationFrame(step); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? start() : stop(); });
    io.observe(box);
    const vis = () => document.hidden ? stop() : start();
    document.addEventListener('visibilitychange', vis);
    const ro = new ResizeObserver(() => layout()); ro.observe(box);
    layout(); start();

    const h = {
      burst(id, n) { const s = sats.find(x => x.id === id) || sats[0]; if (!s) return; ping(s.el); for (let i = 0; i < (n || 4); i++) setTimeout(() => toCore(s, true), i * 160); if (reduce) ping(coreEl); },
      srcBurst(key) { for (const l of links.filter(l => l.a.key === key)) fromSrc(l); },
      drop(id) { dropId = id; if (reduce) draw(performance.now()); },
      relayout: layout,
      destroy() { alive = false; stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis); live.delete(h); },
      alive: () => box.isConnected
    };
    live.add(h); return h;
  }
  function sweep() { for (const h of [...live]) if (!h.alive()) h.destroy(); }

  /* Etapas de evolución del cerebro central */
  const STAGES = [[1, 'Semilla'], [3, 'Despertando'], [5, 'Conectando'], [8, 'Consciente'], [12, 'Sabio'], [17, 'Trascendente']];
  function globalStats(G, brains, notesOf, eventsAll, notesAll) {
    let xp = 0; const per = {};
    for (const b of brains) { const st = G.stats(notesOf(b.id), b._ev || [], b.learned); per[b.id] = st; xp += st.xp; }
    const level = Math.floor(Math.sqrt(xp / 40)) + 1, lo = (level - 1) ** 2 * 40, hi = level ** 2 * 40;
    let stage = STAGES[0][1]; for (const [l, n] of STAGES) if (level >= l) stage = n;
    const next = (STAGES.find(s => s[0] > level) || [])[1] || '';
    const wk = Date.now() - 7 * 864e5, tOf = x => x.at || x.updatedAt || x.createdAt || 0;
    return {xp, level, stage, next, progress: Math.min(1, (xp - lo) / Math.max(1, hi - lo)), toNext: Math.max(0, hi - xp), per,
      neurons: notesAll.length + eventsAll.length, week: notesAll.filter(n => tOf(n) >= wk).length + eventsAll.filter(e => tOf(e) >= wk).length};
  }

  root.CoreViz = {mount, sweep, globalStats, STAGES};
})(typeof globalThis !== 'undefined' ? globalThis : this);
