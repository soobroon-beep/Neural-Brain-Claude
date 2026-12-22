/* NEURAL BRAIN · Repaso semanal: 3 hallazgos que cruzan tus apps (lo usan la app y el servidor nocturno).
   1) weekFacts: CUENTA, sin IA, lo que pasó en la semana y en la anterior. Cada dato lleva su clave (F1, F2…).
   2) La IA solo relaciona esos datos. parseReview tira todo hallazgo que no cite datos de 2 apps o que traiga un número que no está en ellos.
   3) Si la IA falla o le faltan hallazgos, se completan con relaciones calculadas (plainFindings). Nunca se inventa para llegar a 3.
   Los trabajos automáticos (experimentos, simulaciones, revisiones) no cuentan como cosas que hiciste tú. */
(function (root) {
  'use strict';
  const TZ = 'America/Mexico_City', DAY = 864e5;
  const APPS = {novahub: 'Nova Hub', vortex: 'VORTEX', inkbot: 'InkBot', agenda: 'Agenda'};
  const AUTO = /^(experimento del bot|resultado de bot|paper trading|resumen de|revisión de la app|versión del bot)/i;
  const DN = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const clip = (s, n) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  const dayOf = ms => new Intl.DateTimeFormat('en-CA', {timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date(ms));
  const addDays = (day, n) => new Date(Date.parse(day + 'T12:00:00Z') + n * DAY).toISOString().slice(0, 10);
  const dowOf = day => new Date(day + 'T12:00:00Z').getUTCDay();
  const mondayOf = day => addDays(day, -((dowOf(day) + 6) % 7));
  const label = (a, b) => { const f = (d, o) => new Intl.DateTimeFormat('es-MX', Object.assign({timeZone: 'UTC'}, o)).format(new Date(d + 'T12:00:00Z')); return `${f(a, {day: 'numeric', month: 'short'})} – ${f(b, {day: 'numeric', month: 'short', year: 'numeric'})}`; };
  const s = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const pnlOf = e => { const m = /([+\-−]?\s?\d+(?:[.,]\d+)?)\s*USD\s*$/.exec(String(e.title || '')); return m ? parseFloat(m[1].replace(/\s/g, '').replace('−', '-').replace(',', '.')) : null; };

  /* Última semana completa (lunes a domingo), o la que va corriendo si current = true */
  function range(now, current) { const mon = mondayOf(dayOf(now)), from = current ? mon : addDays(mon, -7); return {id: 'semana-' + from, from, to: addDays(from, 6), label: label(from, addDays(from, 6)), partial: !!current}; }

  function split(events, r) {
    const seen = new Set(), week = [], prev = [], p0 = addDays(r.from, -7);
    for (const e of events || []) {
      if (!e || !e.at || e.act === 'tenía' || AUTO.test(e.type || '')) continue;
      const k = e.id || `${e.app}|${e.act}|${e.ref || ''}|${e.title}|${e.at}`; if (seen.has(k)) continue; seen.add(k);
      const d = dayOf(e.at), x = Object.assign({}, e, {d}); if (d >= r.from && d <= r.to) week.push(x); else if (d >= p0 && d < r.from) prev.push(x);
    }
    return {week, prev};
  }

  function weekFacts(events, r, o) {
    o = o || {}; const {week, prev} = split(events, r), F = [];
    const add = (app, text, key) => F.push({k: 'F' + (F.length + 1), app, text, key: key || ''});
    const is = (e, app, type, act) => e.app === app && (!type || type.test(e.type || '')) && (!act || act.test(e.act || ''));
    const cnt = (a, ...q) => a.filter(e => is(e, ...q)).length;
    const cmp = (app, one, many, key, ...q) => { const a = cnt(week, app, ...q), b = cnt(prev, app, ...q); if (a || b) add(app, `${s(a, one, many)} (la semana anterior: ${b})`, key); return a; };
    const active = app => new Set(week.filter(e => e.app === app).map(e => e.d));
    for (const app of ['novahub', 'vortex', 'inkbot']) { const d = active(app); if (d.size) add(app, `Actividad en ${s(d.size, 'día', 'días')} de 7: ${[...d].sort().map(x => DN[dowOf(x)]).join(', ')}`, 'dias'); }
    // Nova Hub
    const done = cmp('novahub', 'tarea completada', 'tareas completadas', 'hechas', /^tarea$/i, /complet/i);
    const made = cmp('novahub', 'tarea nueva', 'tareas nuevas', 'nuevas', /^tarea$/i, /cre/i);
    cmp('novahub', 'hábito cumplido', 'hábitos cumplidos', 'habitos', /^hábito cumplido$/i);
    cmp('novahub', 'nota nueva', 'notas nuevas', 'notas', /^nota$/i, /cre/i);
    cmp('novahub', 'entrada de diario', 'entradas de diario', 'diario', /^diario$/i, /cre/i);
    const pr = {}; week.filter(e => is(e, 'novahub', /^tarea$/i, /complet/i)).forEach(e => { const m = /Proyecto:\s*(.+)/.exec(e.text || ''); if (m && m[1].trim()) pr[clip(m[1], 50)] = (pr[clip(m[1], 50)] || 0) + 1; });
    const tp = Object.entries(pr).sort((a, b) => b[1] - a[1])[0]; if (tp) add('novahub', `Proyecto con más avance: «${tp[0]}» con ${s(tp[1], 'tarea completada', 'tareas completadas')}`, 'proyecto');
    // VORTEX
    const ops = week.filter(e => is(e, 'vortex', /^operación$/i, /cerr/i)).map(e => ({d: e.d, v: pnlOf(e)})).filter(x => x.v != null);
    if (ops.length) { const net = ops.reduce((a, x) => a + x.v, 0), w = ops.filter(x => x.v > 0).length; add('vortex', `${s(ops.length, 'operación cerrada', 'operaciones cerradas')}: ${w} con ganancia, resultado neto ${net.toFixed(2)} USD`, 'ops');
      const byD = {}; ops.forEach(x => { byD[x.d] = (byD[x.d] || 0) + x.v; }); const worst = Object.entries(byD).sort((a, b) => a[1] - b[1])[0]; if (worst && worst[1] < 0) add('vortex', `Peor día operando: ${DN[dowOf(worst[0])]} con ${worst[1].toFixed(2)} USD`, 'peor'); }
    cmp('vortex', 'idea Long/Short dibujada', 'ideas Long/Short dibujadas', 'ideas', /^idea de trade$/i);
    cmp('vortex', 'alerta creada', 'alertas creadas', 'alertas', /^alerta$/i, /cre/i);
    cmp('vortex', 'cambio a tus bots', 'cambios a tus bots', 'bots', /^bot$/i);
    const pubs = {}; week.filter(e => /^actualización de /i.test(e.type || '')).forEach(e => { pubs[e.app] = (pubs[e.app] || 0) + 1; }); for (const [a, n] of Object.entries(pubs)) add(a, `${s(n, 'actualización publicada', 'actualizaciones publicadas')} de la app`, 'pubs');
    // InkBot
    const reels = week.filter(e => is(e, 'inkbot', /reel/i, /cre|hizo|gener|rehiz/i)).length; if (reels) add('inkbot', s(reels, 'reel creado o rehecho', 'reels creados o rehechos'), 'reels');
    const posts = week.filter(e => is(e, 'inkbot', null, /public/i)); if (posts.length) add('inkbot', `${s(posts.length, 'publicación', 'publicaciones')}: ${posts.slice(0, 3).map(e => '«' + clip(e.title, 60) + '»').join(', ')}`, 'posts');
    const like = week.filter(e => e.app === 'inkbot' && /gust|encant/i.test(e.act || '') && !/\bno\b/i.test(e.act)).length, no = cnt(week, 'inkbot', null, /no le gust|rechaz|descart/i);
    if (like) add('inkbot', s(like, 'contenido que te gustó', 'contenidos que te gustaron'), 'gusto'); if (no) add('inkbot', s(no, 'contenido que rechazaste', 'contenidos que rechazaste'), 'nogusto');
    const top = week.filter(e => is(e, 'inkbot', null, /vista|estad|result/i)).slice(0, 2); top.forEach(e => add('inkbot', clip(`${e.title} — ${e.text}`, 200), 'vistas'));
    // Citas de tatuaje: lo que la agenda guardada todavía muestra + los eventos de Nova Hub creados esta semana
    const tat = x => /tat[uú]|🔥/i.test(x || ''), cal = (o.agenda || []).filter(e => tat(e.cal) || tat(e.title)); if (cal.length) add('agenda', `${s(cal.length, 'cita de tatuaje próxima', 'citas de tatuaje próximas')} en tu agenda`, 'citas');
    const nv = week.filter(e => is(e, 'novahub', /^evento$/i, /cre/i) && tat(e.title + ' ' + e.text)).length; if (nv) add('agenda', s(nv, 'cita de tatuaje agregada', 'citas de tatuaje agregadas'), 'citasNuevas');
    return {facts: F, n: week.length, prevN: prev.length, apps: [...new Set(F.map(f => f.app))], days: {novahub: active('novahub'), vortex: active('vortex'), inkbot: active('inkbot')}, done, made, ops};
  }

  /* Relaciones calculadas, sin IA: solo dicen lo que se cuenta, no suponen causas */
  function plainFindings(W) {
    const f = key => W.facts.find(x => x.key === key), out = [], push = (titulo, texto, ...ks) => { if (ks.every(Boolean) && new Set(ks.map(k => k.app)).size > 1) out.push({titulo, texto, datos: ks.map(k => k.k), apps: [...new Set(ks.map(k => k.app))]}); };
    const h = f('hechas'), nu = f('nuevas'), op = f('ops'), pu = W.facts.find(x => x.key === 'pubs' && x.app === 'vortex'), re = f('reels') || f('posts'), ci = f('citasNuevas') || f('citas'), di = W.facts.filter(x => x.key === 'dias');
    push('Contenido y citas', `${re && re.text}. ${ci && ci.text}. Todavía no se puede saber si una cosa trajo la otra: pregunta a cada cliente por dónde llegó.`, re, ci);
    push('Tus apps y tus pendientes', `En VORTEX: ${pu && pu.text}. En Nova Hub: ${(h || nu || {}).text}.`, pu, h || nu);
    push('Operar y avanzar', `${op && op.text}. En Nova Hub: ${(h || nu || {}).text}.`, op, h || nu);
    if (di.length > 1) { const [a, b] = di.map(x => [x, W.days[x.app].size]).sort((x, y) => y[1] - x[1]).filter((x, i, l) => i === 0 || i === l.length - 1); if (a[1] > b[1]) push('A qué le diste más días', `${APPS[a[0].app]}: ${s(a[1], 'día', 'días')}. ${APPS[b[0].app]}: ${s(b[1], 'día', 'días')}.`, a[0], b[0]); }
    return out;
  }

  const factLines = W => W.facts.map(f => `${f.k} [${APPS[f.app] || f.app}] ${f.text}`).join('\n');
  function reviewMessages(W, r, o) {
    o = o || {}; return [{role: 'system', content: `Escribes el REPASO SEMANAL de ${o.name || 'el usuario'}. Respondes SOLO con JSON válido, en español de México, directo y sin relleno.
Encuentra hasta 3 HALLAZGOS que CRUCEN datos de 2 o más apps distintas y que le sirvan para decidir qué hacer la próxima semana.
REGLAS: usa únicamente los DATOS numerados; cada hallazgo cita las claves que usa. No escribas ningún número que no esté en los datos citados. Que dos cosas pasen juntas no prueba que una cause la otra: dilo así. En trading no prometas ganancias ni sugieras subir riesgo. Si no hay 3 hallazgos útiles, da menos. No felicites.
Formato: {"resumen":"1 frase","hallazgos":[{"titulo":"máx. 8 palabras","texto":"2 frases","accion":"un paso concreto","datos":["F1","F5"]}]}`},
    {role: 'user', content: `SEMANA: ${r.label}${r.partial ? ' (todavía no termina)' : ''}\n\nDATOS:\n${factLines(W)}${o.masters && o.masters.length ? '\n\nSUS REGLAS MAESTRAS:\n' + o.masters.slice(0, 8).map(m => '- ' + clip(m, 160)).join('\n') : ''}${o.last ? '\n\nHALLAZGOS DE LA SEMANA PASADA (no los repitas igual):\n' + clip(o.last, 700) : ''}`}];
  }
  const nums = t => (String(t || '').replace(/(\d),(?=\d{3}\b)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []).map(x => String(parseFloat(x.replace(',', '.'))));
  function parseReview(raw, W) {
    let j = null; const t = String(raw || '').replace(/```(?:json)?/g, ''), a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a >= 0 && b > a) try { j = JSON.parse(t.slice(a, b + 1).replace(/,\s*([}\]])/g, '$1')); } catch (e) {}
    const by = Object.fromEntries(W.facts.map(f => [f.k, f])), out = [];
    for (const h of (j && Array.isArray(j.hallazgos) ? j.hallazgos : [])) {
      const ks = [...new Set((Array.isArray(h && h.datos) ? h.datos : []).map(x => String(x).toUpperCase().trim()))].filter(k => by[k]), apps = [...new Set(ks.map(k => by[k].app))];
      if (!h || !h.texto || apps.length < 2) continue;
      const ok = new Set(ks.flatMap(k => nums(by[k].text))); if (nums(`${h.titulo} ${h.texto}`).some(n => !ok.has(n))) continue; // un número que no está en sus datos = inventado
      out.push({titulo: clip(h.titulo || 'Hallazgo', 80), texto: clip(h.texto, 420).replace(/\s*\(?\bF\d+\b(?:,\s*F\d+)*\)?/g, ''), accion: clip(h.accion, 200), datos: ks, apps});
    }
    const all = W.facts.flatMap(f => nums(f.text)), res = j && j.resumen && !nums(j.resumen).some(n => !all.includes(n)) ? clip(j.resumen, 220) : '';
    return {resumen: res, hallazgos: out.slice(0, 3)};
  }
  function finish(W, r, ai) {
    const hs = (ai && ai.hallazgos || []).slice(0, 3), used = new Set(hs.map(h => h.datos.slice().sort().join()));
    for (const p of plainFindings(W)) { if (hs.length >= 3) break; const k = p.datos.slice().sort().join(); if (!used.has(k)) { used.add(k); hs.push(Object.assign({calc: true}, p)); } }
    const by = Object.fromEntries(W.facts.map(f => [f.k, f]));
    const text = [ai && ai.resumen || '', ...hs.map(h => `### ${h.titulo}\n${h.texto}${h.accion ? `\n- **Siguiente paso:** ${h.accion}` : ''}`), hs.length ? '' : 'Esta semana no hubo suficiente en dos apps para cruzar datos.'].filter(Boolean).join('\n\n');
    return {kind: 'weekly', title: 'Repaso semanal · ' + r.label, week: r.id, from: r.from, to: r.to, partial: r.partial, resumen: ai && ai.resumen || '', text, alert: false,
      hallazgos: hs.map(h => ({titulo: h.titulo, texto: h.texto, accion: h.accion || '', calc: !!h.calc, apps: h.apps, datos: h.datos.map(k => ({app: by[k].app, texto: by[k].text}))}))};
  }
  /* chat = BrainLearn.chat. Devuelve el informe listo para guardar, o null si en la semana no hubo nada. */
  async function makeReview(o) {
    const r = range(o.now || Date.now(), o.current), W = weekFacts(o.events, r, o); if (!W.n) return null;
    let ai = null, model = ''; if (W.apps.length > 1) try { const x = await o.chat(reviewMessages(W, r, o), {maxTokens: 1100, temperature: .3, timeout: 100000}); ai = parseReview(x.text, W); model = x.model || ''; } catch (e) {}
    return Object.assign(finish(W, r, ai), {id: r.id, model});
  }
  const api = {APPS, range, weekFacts, plainFindings, reviewMessages, parseReview, finish, makeReview, dayOf, mondayOf};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WeekReview = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
