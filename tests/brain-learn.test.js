const assert = require('assert'), L = require('../brain-learn.js');
const brain = {name: 'Trading', sources: ['vortex'], instructions: 'Ayúdame a no sobreoperar', learned: {text: 'Opera en 1h y 4h'}};
const evs = [{app: 'vortex', act: 'cerró', type: 'operación', title: 'LONG BTCUSDT · 50 USD', text: 'entrada 100', at: 2e12}, {app: 'novahub', act: 'creó', type: 'nota', title: 'Koi', text: 'tatuaje', at: 2e12 + 1}];
const mine = L.brainEvents(brain, evs); assert.strictEqual(mine.length, 1);
const m = L.learnMessages(brain, [{text: 'Nunca sin stop', master: true}, {text: 'Retroceso a la nube', kind: 'estrategia', author: 'Ana'}], mine, 'Payi');
assert(/Payi/.test(m[0].content) && /REGLA MAESTRA\] Nunca sin stop/.test(m[1].content) && /\[Estrategia · Ana\]/.test(m[1].content) && /Cerró operación: LONG BTCUSDT/.test(m[1].content) && /Opera en 1h y 4h/.test(m[1].content));
const sys = L.askSystem(brain, [], [{app: 'vortex', act: 'cerró', type: 'operación', title: 'SHORT ETHUSDT', text: 'perdió', at: 1}, ...Array.from({length: 100}, (_, i) => ({app: 'vortex', act: 'creó', type: 'alerta', title: 'X' + i, text: '', at: 10 + i}))], '¿cómo me fue con ETHUSDT?');
assert(/SHORT ETHUSDT/.test(sys), 'trae el recuerdo relacionado aunque sea viejo');
(async () => {
  let calls = 0; const fake = async (url) => { calls++; if (calls < 2) return {ok: false, status: 429}; return {ok: true, json: async () => ({choices: [{message: {content: 'Hola, ya aprendí.'}}]})}; };
  const r = await L.chat([{role: 'user', content: 'x'}], {fetch: fake}); assert.strictEqual(r.text, 'Hola, ya aprendí.'); assert.strictEqual(calls, 2);
  // sin créditos en un servidor: se salta al siguiente; Pollinations sin créditos no se insiste con otro modelo
  const seen = []; const fake2 = async (url, init) => { seen.push(url.split('/')[2] + ':' + JSON.parse(init.body).model);
    if (url.includes('nova-hub')) return {ok: false, status: 503};
    if (url.includes('vortex')) return {ok: true, json: async () => ({choices: [{message: {content: 'You do not have enough credits, top up'}}]})};
    if (url.includes('gen.')) return {ok: false, status: 402};
    return {ok: true, json: async () => ({choices: [{message: {content: '<think>mm</think>Listo, aprendido.'}}]})}; };
  const r2 = await L.chat([{role: 'user', content: 'x'}], {fetch: fake2}); assert.strictEqual(r2.text, 'Listo, aprendido.');
  assert.deepStrictEqual(seen, ['nova-hub-push.soobroon.workers.dev:openai', 'vortex-push.soobroon.workers.dev:openai', 'gen.pollinations.ai:openai', 'text.pollinations.ai:openai']);
  console.log('brain-learn: OK');
})();
// cerebro de tatuaje conectado a InkBot: usa el aprendizaje de contenido
{
  const tb = {name: 'Tatuaje', sources: ['inkbot']};
  const ev = [{app: 'inkbot', act: 'le gustó', type: 'reel', title: 'Revelación al beat', text: 'gancho: De esto a esto', at: 3e12}, {app: 'vortex', act: 'cerró', type: 'operación', title: 'x', at: 3e12}];
  const mine2 = L.brainEvents(tb, ev); assert.strictEqual(mine2.length, 1);
  const m2 = L.learnMessages(tb, [], mine2, 'Payi');
  assert(/cerebro de tatuaje/.test(m2[0].content) && /Le gustó reel: Revelación al beat/.test(m2[1].content) && /InkBot/.test(m2[1].content));
  console.log('brain-learn inkbot: OK');
}

require('node:test')('la IA elegida viaja solo a tu servidor y se sabe cuál contestó', async () => {
  const L = require('../brain-learn.js'), sent = [];
  const f = async (u, o) => { sent.push([u, JSON.parse(o.body)]); return sent.length === 1 ? {ok: true, json: async () => ({model: 'm', used: 'llama', choices: [{message: {content: 'Aquí estoy.'}}]})} : {ok: false, status: 500}; };
  const r = await L.chat([{role: 'user', content: 'x'}], {fetch: f, pick: 'llama', task: 'chat'});
  assert.strictEqual(r.used, 'llama'); assert.strictEqual(sent[0][1].pick, 'llama'); assert.strictEqual(sent[0][1].task, 'chat');
});
