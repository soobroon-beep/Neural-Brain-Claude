const assert = require('assert'), W = require('../week-review.js');
const at = (d, h = 12) => Date.parse(`${d}T${String(h).padStart(2, '0')}:00:00-06:00`), now = at('2026-12-21', 3); // lunes 3 a. m.
const r = W.range(now);
assert.deepStrictEqual([r.from, r.to, r.id], ['2026-12-14', '2026-12-20', 'semana-2026-12-14']);
assert.strictEqual(W.range(at('2026-12-20', 23)).from, '2026-12-07', 'el domingo en la noche la semana aún no cierra');
assert.strictEqual(W.range(now, true).from, '2026-12-21');
const ev = [
  {id: 1, app: 'novahub', act: 'completó', type: 'tarea', title: 'A', text: 'A\nProyecto: Vortex', at: at('2026-12-14', 1)},
  {id: 2, app: 'novahub', act: 'completó', type: 'tarea', title: 'B', text: 'B\nProyecto: Vortex', at: at('2026-12-20', 23)},
  {id: 2, app: 'novahub', act: 'completó', type: 'tarea', title: 'B', text: 'B\nProyecto: Vortex', at: at('2026-12-20', 23)}, // repetido
  {id: 3, app: 'novahub', act: 'completó', type: 'tarea', title: 'C', text: '', at: at('2026-12-13', 23)}, // semana anterior
  {id: 4, app: 'novahub', act: 'tenía', type: 'tarea', title: 'vieja', at: at('2026-12-15')},
  {id: 5, app: 'vortex', act: 'cerró', type: 'operación', title: 'LONG BTCUSDT · -12.5 USD', at: at('2026-12-16')},
  {id: 6, app: 'vortex', act: 'cerró', type: 'operación', title: 'SHORT ETHUSDT · 30 USD', at: at('2026-12-17')},
  {id: 7, app: 'vortex', act: 'obtuvo', type: 'experimento del bot', title: 'noche', at: at('2026-12-17')},
  {id: 8, app: 'inkbot', act: 'creó', type: 'reel', title: 'Dragón', at: at('2026-12-18')}];
const F = W.weekFacts(ev, r, {agenda: [{title: 'Cita Ana', cal: '🔥Tatuajes🔥'}, {title: 'Dentista', cal: 'Casa'}]});
const t = F.facts.map(f => f.text).join('\n');
assert(/2 tareas completadas \(la semana anterior: 1\)/.test(t), t); assert(/2 operaciones cerradas: 1 con ganancia, resultado neto 17\.50 USD/.test(t), t);
assert(/«Vortex» con 2 tareas/.test(t)); assert(/1 cita de tatuaje próxima/.test(t)); assert(!/noche|vieja/.test(t)); assert.strictEqual(F.n, 5);
const key = k => F.facts.find(f => f.key === k).k;
const raw = o => '```json\n' + JSON.stringify(o) + '\n```';
let p = W.parseReview(raw({resumen: 'Bien', hallazgos: [
  {titulo: 'Bueno', texto: 'Cerraste 2 operaciones y completaste 2 tareas.', accion: 'x', datos: [key('ops'), key('hechas')]},
  {titulo: 'Inventado', texto: 'Ganaste 900 USD.', datos: [key('ops'), key('hechas')]},
  {titulo: 'Una sola app', texto: 'Hola', datos: [key('ops')]}, {titulo: 'Clave falsa', texto: 'Hola', datos: ['F99', key('ops')]}]}), F);
assert.deepStrictEqual(p.hallazgos.map(h => h.titulo), ['Bueno']);
(async () => {
  let x = await W.makeReview({events: ev, now, chat: async () => { throw new Error('caída'); }});
  assert.strictEqual(x.kind, 'weekly'); assert(x.hallazgos.length >= 2 && x.hallazgos.length <= 3 && x.hallazgos.every(h => h.apps.length > 1 && h.calc)); assert(!/undefined|null/.test(JSON.stringify(x).replace(/null/g, 'null')) );
  assert.strictEqual(await W.makeReview({events: [], now, chat: async () => ({text: ''})}), null);
  x = await W.makeReview({events: ev.slice(0, 2), now, chat: async () => { throw new Error('no debe llamarse'); }}); assert.strictEqual(x.hallazgos.length, 0);
  console.log('week-review: OK');
})().catch(e => { console.error(e); process.exit(1); });
