/* NEURAL BRAIN · Grafo de conocimiento (estilo Obsidian).
   Nodos: núcleo, cerebros, carpeta de bots, fuentes (apps), grupos y hojas (enseñanzas, archivos, recuerdos).
   · Física: repulsión + resortes + gravedad al centro; se enfría y se queda quieto.
   · Rueda / pellizco = zoom, arrastrar fondo = mover, arrastrar nodo = acomodarlo, pasar encima = resalta sus vecinos.
   · Señales: pequeños pulsos viajan de las hojas al núcleo (el cerebro aprendiendo).
   · animate(): reproduce cómo creció en el tiempo.
   Sin librerías. */
(function (root) {
  'use strict';
  const live = new Set();
  const rgba = (c, a) => { const n = parseInt(String(c || '#8b7cf6').replace('#', '').slice(0, 6), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
  const LEN = {core: 190, folder: 150, brain: 70, src: 150, hub: 30, cross: 110};
  const W8 = {core: 7, brain: 5, folder: 5, src: 3, hub: 2.2, note: 1, file: 1, event: 1};
  const R = {core: 13, brain: 8.5, folder: 8, src: 6, hub: 4.6, note: 3, file: 3.4, event: 2.4};

  function mount(box, data, opts) {
    opts = opts || {};
    const cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1, nodes = [], links = [], byId = new Map(), adj = new Map();
    let scale = 1, tx = 0, ty = 0, alpha = 1, raf = 0, alive = true, visible = true, last = 0;
    let hover = null, drag = null, pan = null, pts = new Map(), pinch = null, dropId = null, hidden = new Set(opts.hidden || []);
    let pulses = [], flash = 0, reveal = null, fitted = false, touched = false, refit = true, asp = 1;

    function setData(d, keep) {
      const old = byId; byId = new Map(); adj = new Map();
      nodes = d.nodes.map(n => { const o = old.get(n.id); const p = o ? {x: o.x, y: o.y, vx: 0, vy: 0} : null; return Object.assign({}, n, {r: n.r || R[n.type] || 3}, p || {}); });
      for (const n of nodes) byId.set(n.id, n);
      for (const n of nodes) if (n.x == null) { // nace cerca de su padre
        const p = byId.get(n.parent); const a = Math.random() * 6.283, dd = (p ? 18 : 60) + Math.random() * 30;
        n.x = (p && p.x != null ? p.x : 0) + Math.cos(a) * dd; n.y = (p && p.y != null ? p.y : 0) + Math.sin(a) * dd; n.vx = n.vy = 0;
      }
      links = d.links.map(l => ({s: byId.get(l.s), t: byId.get(l.t), k: l.k || 'hub'})).filter(l => l.s && l.t);
      for (const l of links) { (adj.get(l.s.id) || adj.set(l.s.id, new Set()).get(l.s.id)).add(l.t.id); (adj.get(l.t.id) || adj.set(l.t.id, new Set()).get(l.t.id)).add(l.s.id); }
      const core = byId.get('core'); if (core) { core.x = 0; core.y = 0; core.pin = true; }
      alpha = keep ? Math.max(alpha, .25) : 1;
      if (!keep) { for (let i = 0; i < 320; i++) tick(); fit(true); }
      wake();
    }
    const shown = n => !hidden.has(n.type) && !(reveal && n.leaf && !(n._rv > 0));
    function tick() {
      const ns = nodes.filter(shown), n = ns.length;
      for (let i = 0; i < n; i++) { const a = ns[i]; for (let j = i + 1; j < n; j++) { const b = ns[j]; let dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy; if (d2 > (a.leaf || b.leaf ? 40000 : 640000)) continue; if (d2 < 1) { dx = Math.random() - .5; dy = Math.random() - .5; d2 = 1; }
        const f = 110 * (W8[a.type] || 1) * (W8[b.type] || 1) * alpha / d2, fx = dx * f, fy = dy * f; a.vx -= fx; a.vy -= fy; b.vx += fx; b.vy += fy; } }
      for (const l of links) { if (!shown(l.s) || !shown(l.t)) continue; const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, d = Math.sqrt(dx * dx + dy * dy) || 1, L = LEN[l.k] || 30, k = l.k === 'cross' ? .006 : .06, f = (d - L) / d * k * alpha; l.s.vx += dx * f; l.s.vy += dy * f; l.t.vx -= dx * f; l.t.vy -= dy * f; }
      for (const a of ns) { if (a.pin || a === (drag && drag.n)) { a.vx = a.vy = 0; continue; } const gk = a.leaf ? .002 : .004; a.vx -= a.x * gk * asp * alpha; a.vy -= a.y * gk / Math.sqrt(asp) * alpha; a.vx *= .58; a.vy *= .58; a.x += a.vx; a.y += a.vy; }
      alpha = Math.max(.002, alpha * .985);
    }
    function layout() {
      const r = box.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(2, devicePixelRatio || 1);
      W = r.width; H = r.height; const na = Math.min(2.2, Math.max(1, H / W)); if (Math.abs(na - asp) > .2 && !touched) { asp = na; alpha = Math.max(alpha, .5); refit = true; wake(); } cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (!fitted) fit(true); draw(performance.now());
    }
    function fit(instant) {
      if (!W || !nodes.length) return; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const n of nodes) if (shown(n)) { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); }
      const s = Math.min(2.2, Math.max(.25, Math.min((W - (W < 600 ? 110 : 90)) / Math.max(60, x1 - x0), (H - 110) / Math.max(60, y1 - y0))));
      const T = {scale: s, tx: -(x0 + x1) / 2 * s, ty: -(y0 + y1) / 2 * s};
      if (instant || reduce) { scale = T.scale; tx = T.tx; ty = T.ty; } else zoomTo(T);
      fitted = true;
    }
    let zAnim = null; function zoomTo(T) { const F = {scale, tx, ty}, t0 = performance.now(); zAnim = t => { const p = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - p, 3); scale = F.scale + (T.scale - F.scale) * e; tx = F.tx + (T.tx - F.tx) * e; ty = F.ty + (T.ty - F.ty) * e; if (p >= 1) zAnim = null; }; wake(); }
    const sx = x => x * scale + W / 2 + tx, sy = y => y * scale + H / 2 + ty;
    const wx = x => (x - W / 2 - tx) / scale, wy = y => (y - H / 2 - ty) / scale;

    function spawn() {
      const leaves = nodes.filter(n => n.leaf && shown(n)); if (!leaves.length) return;
      const recent = leaves.filter(n => n.fresh), pool = recent.length && Math.random() < .5 ? recent : leaves, a = pool[Math.random() * pool.length | 0];
      const path = [a]; let p = byId.get(a.parent); while (p && path.length < 6) { path.push(p); if (p.id === 'core') break; p = byId.get(p.parent); }
      if (path.length > 1) pulses.push({path, seg: 0, t: 0, c: a.color, sp: .02 + Math.random() * .015});
    }
    function draw(now) {
      ctx.clearRect(0, 0, W, H); if (!W) return;
      const hv = hover || (drag && drag.n), nb = hv ? adj.get(hv.id) || new Set() : null;
      const lit = n => !hv || n === hv || nb.has(n.id);
      // aristas
      for (const l of links) {
        if (!shown(l.s) || !shown(l.t)) continue;
        const on = hv && (l.s === hv || l.t === hv), drop = dropId && (l.s.id === dropId || l.t.id === dropId);
        ctx.strokeStyle = on || drop ? rgba(hv ? hv.color : l.s.color, .85) : hv ? 'rgba(160,160,170,.05)' : l.k === 'cross' ? 'rgba(160,160,180,.07)' : l.k === 'src' ? 'rgba(160,160,180,.1)' : 'rgba(170,170,185,.17)';
        ctx.lineWidth = (on ? 1.4 : l.k === 'core' || l.k === 'folder' ? 1.2 : .8) * Math.min(1.4, Math.max(.6, scale));
        if (l.k === 'src') ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(sx(l.s.x), sy(l.s.y)); ctx.lineTo(sx(l.t.x), sy(l.t.y)); ctx.stroke(); ctx.setLineDash([]);
      }
      // señales hacia el núcleo
      for (const p of pulses) { const A = p.path[p.seg], B = p.path[p.seg + 1]; if (!A || !B) continue; const x = sx(A.x + (B.x - A.x) * p.t), y = sy(A.y + (B.y - A.y) * p.t);
        const g = ctx.createRadialGradient(x, y, 0, x, y, 6); g.addColorStop(0, rgba(p.c, .9)); g.addColorStop(1, rgba(p.c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 6, 0, 6.283); ctx.fill(); }
      // nodos
      for (const n of nodes) {
        if (!shown(n)) continue; const x = sx(n.x), y = sy(n.y);
        let r = n.r * Math.max(.7, Math.min(1.6, scale)); if (n._rv > 0 && n._rv < 1) r *= 1 + (1 - n._rv) * 1.4;
        const a = lit(n) ? 1 : .14, isDrop = dropId === n.id;
        if (n.type === 'core') { const pr = r + 6 + Math.sin(now / 700) * 2 + flash * 10; ctx.strokeStyle = rgba(n.color, .35 + flash * .5); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, pr, 0, 6.283); ctx.stroke(); }
        if (isDrop || n === hv) { ctx.fillStyle = rgba(n.color, .18); ctx.beginPath(); ctx.arc(x, y, r + 10, 0, 6.283); ctx.fill(); }
        ctx.fillStyle = n.leaf ? rgba(n.color, a * (n.type === 'event' ? .75 : .95)) : rgba(n.color, a);
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
        if (n.type === 'folder') { ctx.strokeStyle = rgba(n.color, a * .6); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x + 3, y - 3, r, 0, 6.283); ctx.stroke(); }
        if (n.master) { ctx.strokeStyle = rgba('#e0b65a', a); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r + 2.2, 0, 6.283); ctx.stroke(); }
        // etiquetas
        const big = n.type === 'core' || n.type === 'brain' || n.type === 'folder' || n.type === 'src';
        const show = big || (n.type === 'hub' && scale > .75) || (n.leaf && scale > 1.9) || n === hv || (hv && nb.has(n.id) && (scale > .9 || !n.leaf));
        if (show && n.label) {
          const fs = big ? 12 : 11; ctx.font = `${n.type === 'core' || n.type === 'brain' || n.type === 'folder' ? 600 : 500} ${fs}px Inter,system-ui,sans-serif`; ctx.textAlign = 'center';
          let t = n.label; if (t.length > 34) t = t.slice(0, 33) + '…';
          ctx.fillStyle = `rgba(222,222,228,${(lit(n) ? (big ? .95 : .78) : .12)})`; ctx.fillText(t, x, y + r + fs + 3);
        }
      }
      if (reveal && opts.onTime) opts.onTime(reveal.cur);
    }
    function step(now) {
      raf = requestAnimationFrame(step); if (now - last < 30) return; last = now;
      if (zAnim) zAnim(now);
      if (alpha > .004 || drag) { tick(); if (refit && !touched && alpha < .02) { refit = false; fit(false); } }
      if (!reduce && pulses.length < 10 && Math.random() < .09) spawn();
      for (const p of pulses) { p.t += p.sp; if (p.t >= 1) { p.seg++; p.t = 0; if (p.seg >= p.path.length - 1) { p.done = true; if (p.path[p.path.length - 1].id === 'core') flash = Math.min(1, flash + .35); } } }
      pulses = pulses.filter(p => !p.done); flash *= .93;
      if (reveal) { const p = Math.min(1, (now - reveal.t0) / reveal.dur), k = Math.floor(p * reveal.list.length);
        for (let i = 0; i < k; i++) { const n = reveal.list[i]; n._rv = Math.min(1, (n._rv || 0) + .08); }
        reveal.cur = reveal.list[Math.max(0, k - 1)] ? reveal.list[Math.max(0, k - 1)].t : 0;
        if (p >= 1 && reveal.list.every(n => n._rv >= 1)) { reveal = null; for (const n of nodes) delete n._rv; if (opts.onTime) opts.onTime(null); } }
      draw(now);
    }
    function wake() { if (!raf && alive && visible && !document.hidden) raf = requestAnimationFrame(step); }
    function sleep() { cancelAnimationFrame(raf); raf = 0; }

    function nodeAt(cx, cy) {
      const r = cv.getBoundingClientRect(), x = cx - r.left, y = cy - r.top; let best = null, bd = 1e9;
      for (const n of nodes) { if (!shown(n)) continue; const d = Math.hypot(sx(n.x) - x, sy(n.y) - y), rr = n.r * Math.max(.7, Math.min(1.6, scale)) + 6; if (d < rr && d < bd) { bd = d; best = n; } }
      return best;
    }
    // ── puntero ──
    cv.addEventListener('pointerdown', e => {
      touched = true; cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a.x - b.x, a.y - b.y), s: scale, tx, ty, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2}; drag = pan = null; return; }
      const n = nodeAt(e.clientX, e.clientY);
      if (n && !n.pin) { drag = {n, x0: e.clientX, y0: e.clientY, moved: false}; alpha = Math.max(alpha, .3); } else pan = {x0: e.clientX, y0: e.clientY, tx, ty, n, moved: false};
      wake();
    });
    cv.addEventListener('pointermove', e => {
      if (pts.has(e.pointerId)) pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), r = cv.getBoundingClientRect(); const ns = Math.min(5, Math.max(.15, pinch.s * d / pinch.d)), mx = pinch.mx - r.left - W / 2, my = pinch.my - r.top - H / 2; tx = mx - (mx - pinch.tx) * ns / pinch.s; ty = my - (my - pinch.ty) * ns / pinch.s; scale = ns; wake(); return; }
      if (drag) { if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 4) drag.moved = true; if (drag.moved) { const r = cv.getBoundingClientRect(); drag.n.x = wx(e.clientX - r.left); drag.n.y = wy(e.clientY - r.top); alpha = Math.max(alpha, .2); } wake(); return; }
      if (pan) { if (Math.hypot(e.clientX - pan.x0, e.clientY - pan.y0) > 4) pan.moved = true; tx = pan.tx + e.clientX - pan.x0; ty = pan.ty + e.clientY - pan.y0; wake(); return; }
      if (e.pointerType === 'mouse') { const n = nodeAt(e.clientX, e.clientY); if (n !== hover) { hover = n; cv.style.cursor = n ? 'pointer' : 'grab'; if (opts.onHover) opts.onHover(n, e); wake(); } else if (n && opts.onHover) opts.onHover(n, e); }
    });
    const up = e => {
      pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
      const c = drag && !drag.moved ? drag.n : pan && !pan.moved ? pan.n : null;
      if (c && opts.onOpen) opts.onOpen(c);
      if (drag) alpha = Math.max(alpha, .1); drag = pan = null;
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerleave', () => { if (hover) { hover = null; if (opts.onHover) opts.onHover(null); } });
    cv.addEventListener('wheel', e => { e.preventDefault(); touched = true; const r = cv.getBoundingClientRect(), mx = e.clientX - r.left - W / 2, my = e.clientY - r.top - H / 2, ns = Math.min(5, Math.max(.15, scale * Math.exp(-e.deltaY * .0015))); tx = mx - (mx - tx) * ns / scale; ty = my - (my - ty) * ns / scale; scale = ns; wake(); }, {passive: false});

    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? wake() : sleep(); }); io.observe(box);
    const vis = () => document.hidden ? sleep() : wake(); document.addEventListener('visibilitychange', vis);
    const ro = new ResizeObserver(layout); ro.observe(box);
    setData(data); layout();

    const h = {
      setData: d => setData(d, true), fit: () => fit(false), nodeAt,
      zoom: k => { scale = Math.min(5, Math.max(.15, scale * k)); tx *= k; ty *= k; wake(); },
      focus(id) { const n = byId.get(id); if (!n) return; const s = Math.max(scale, 1.4); zoomTo({scale: s, tx: -n.x * s, ty: -n.y * s}); hover = n; setTimeout(() => { if (hover === n) hover = null; }, 2200); },
      setHidden(types) { hidden = new Set(types); alpha = Math.max(alpha, .3); wake(); },
      drop(id) { dropId = id; wake(); },
      burst(id) { const b = byId.get(id); if (!b) return; for (let i = 0; i < 5; i++) { const kids = nodes.filter(n => n.parent && (n.parent === id || (byId.get(n.parent) || {}).parent === id) && n.leaf); const a = kids[Math.random() * kids.length | 0] || b; const path = [a]; let p = byId.get(a.parent); while (p && path.length < 6) { path.push(p); if (p.id === 'core') break; p = byId.get(p.parent); } if (path.length > 1) setTimeout(() => pulses.push({path, seg: 0, t: 0, c: b.color, sp: .04}), i * 140); } wake(); },
      animate(dur) { const list = nodes.filter(n => n.leaf).sort((a, b) => (a.t || 0) - (b.t || 0)); for (const n of list) n._rv = 0; reveal = {list, t0: performance.now(), dur: dur || 7000, cur: 0}; fit(false); wake(); },
      destroy() { alive = false; sleep(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis); live.delete(h); },
      alive: () => box.isConnected
    };
    live.add(h); return h;
  }
  function sweep() { for (const h of [...live]) if (!h.alive()) h.destroy(); }
  root.GraphView = {mount, sweep};
})(typeof globalThis !== 'undefined' ? globalThis : this);
