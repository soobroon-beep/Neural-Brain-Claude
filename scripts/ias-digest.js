/* NEURAL BRAIN · resume de noche lo que importaste de ChatGPT, Claude y Gemini (de lo más nuevo a lo más viejo).
   Toma las que están en «cola» (brains/ias/charlas), le pide a la IA gratuita proyecto, resumen y pendientes, y las saca de la cola.
   Si la IA no puede con una dos veces, se queda con su extracto y deja de insistir. Nunca imprime datos. */
'use strict';
const I = require('../ias-lib.js');
const POR_VEZ = 4;

/* Con las IAs gratis en su límite, esperar es mejor que rendirse: reintenta con pausas y, si hace falta, con un mensaje más corto. */
function paciente(chat, o) {
  o = o || {}; const sleep = o.sleep || (ms => new Promise(r => setTimeout(r, ms))), waits = o.waits || [0, 25000, 40000, 60000, 75000], clock = o.now || Date.now;
  return async (msgs, opt) => {
    let last; for (const [i, w] of waits.entries()) {
      if (w) { if (o.hasta && clock() + w > o.hasta) break; await sleep(w); }
      try { return await chat(i < 2 ? msgs : corto(msgs, i < 4 ? 15000 : 9000), opt); } catch (e) { last = e; }
    } throw last || new Error('Sin tiempo');
  };
}
function corto(msgs, max) { // recorta por en medio el mensaje más largo; conserva las instrucciones del inicio y lo último
  const out = msgs.map(m => Object.assign({}, m)), len = () => out.reduce((a, m) => a + m.content.length, 0);
  for (let i = 0; i < 8 && len() > max; i++) { const m = out.reduce((a, b) => b.content.length > a.content.length ? b : a), keep = Math.max(1500, m.content.length - (len() - max) - 20); if (keep >= m.content.length) break; const h = Math.ceil(keep * .6); m.content = m.content.slice(0, h) + '\n[…]\n' + m.content.slice(m.content.length - (keep - h)); }
  return out;
}

async function resumir(u, o) { // u = users/{uid}; o = {chat, del, proyectos, max, hasta}
  const ref = u.collection('brains').doc('ias'), res = {hechas: 0, fallas: 0}, max = o.max || 48;
  while (res.hechas + res.fallas < max && (!o.hasta || Date.now() < o.hasta)) {
    const L = (await ref.collection('charlas').orderBy('cola', 'desc').limit(POR_VEZ).get()).docs.map(d => Object.assign({}, d.data(), {id: d.id})); if (!L.length) break;
    const tx = await Promise.all(L.map(c => ref.collection('textos').doc(c.id).get().then(d => (d.exists && d.data().t) || c.resumen || ''))); let R;
    try { R = I.parseResumenes((await o.chat(I.resumirMessages(L.map((c, i) => ({ia: c.ia, title: c.title, t: tx[i]})), o.proyectos), {maxTokens: 1500, temperature: .2, timeout: 90000, task: 'json'})).text, L.length); }
    catch (e) { console.warn('Mis IAs: la IA no pudo resumir por ahora:', String(e.message || e).slice(0, 100)); break; }
    for (const [i, c] of L.entries()) {
      const d = ref.collection('charlas').doc(c.id);
      if (R[i]) { await d.set(Object.assign(I.conResumen(c, R[i], Date.now()), {cola: o.del}), {merge: true}); if (R[i].proyecto && !o.proyectos.includes(R[i].proyecto)) o.proyectos.push(R[i].proyecto); res.hechas++; }
      else { const f = (c.fallos || 0) + 1; await d.set(f >= 2 ? {fallos: f, sum: 1, estado: 'terminada', cola: o.del} : {fallos: f, cola: Math.max(1, (c.cola || 1) - 3650 * 864e5)}, {merge: true}); res.fallas++; } // al final de la fila
    }
  } return res;
}
module.exports = {paciente, corto, resumir};
