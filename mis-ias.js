/* NEURAL BRAIN · pantalla «Mis IAs»: lo que avanzas con Claude, ChatGPT y Gemini.
   · Sin terminar: por proyecto, lo que quedó pendiente en cualquiera de tus IAs (se palomea).
   · Conversaciones: todas juntas, con buscador.
   · Conectar: tu dirección privada para que cada IA guarde sola, y subir lo que ya platicaste.
   Datos: brains/ias (el cerebro) → charlas (resumen de cada una), textos (extracto, solo para resumir) y privado/llave.
   Lo que viene del conector lo escribe worker/ias.mjs de Nova-HUB; leer descargas y resumir vive en ias-lib.js. Usa S, U, esc, ic… de app.js. */
(function () {
  'use strict';
  const I = window.IasLib, SRV = 'https://nova-hub-push.soobroon.workers.dev/ias', MARCA = {claude: 'claude', chatgpt: 'openai', gemini: 'gemini'}, N = I.IAS;
  const X = {tab: '', ia: '', q: '', key: undefined, un: [], abre: new Set(), imp: null, res: null, all: {}, busy: ''};
  const ref = () => U().collection('brains').doc('ias'), col = n => ref().collection(n), del = () => firebase.firestore.FieldValue.delete();
  const logo = (ia, s) => `<span class="iam ${ia}" style="--s:${s || 22}px">${MARCA[ia] ? `<img src="icons/marcas/${MARCA[ia]}.svg" alt="">` : ic('chat')}</span>`;
  const soft = () => softRender(), listo = () => S.ia || [], cola = () => listo().filter(c => c.cola);
  const url = () => X.key ? `${SRV}/${X.key}/mcp` : '';

  function attach() {
    X.key = undefined;
    X.un.push(col('charlas').orderBy('at', 'desc').limit(600).onSnapshot(s => { const first = !S.iaInit; S.iaInit = true; S.ia = s.docs.map(d => Object.assign({}, d.data(), {id: d.id, app: 'ias', _brain: 'ias'})); if (!first && !X.imp) s.docChanges().filter(c => c.type === 'added' && (c.doc.data().sync || 0) > Date.now() - 6e5).slice(0, 3).forEach((c, i) => { S.fresh.add(c.doc.id); setTimeout(() => vizBurst('ias'), i * 300); }); soft(); }, () => {}));
    X.un.push(col('privado').doc('llave').onSnapshot(d => { X.key = d.exists ? d.data().k || '' : ''; if (S.view === 'ias') soft(); }, () => { X.key = ''; }));
  }
  function detach() { X.un.forEach(f => { try { f(); } catch {} }); X.un = []; S.ia = []; S.iaInit = false; Object.assign(X, {key: undefined, imp: null, res: null, tab: ''}); }
  async function cerebro() { // el cerebro «Mis IAs» se crea la primera vez que hace falta
    if (S.brains.some(b => b.id === 'ias')) return;
    await ref().set({name: 'Mis IAs', icon: 'spark', color: '#2bd4a4', desc: 'Lo que avanzo con Claude, ChatGPT y Gemini: en qué va cada proyecto, qué decidí y qué me falta.', sources: ['ias'], toVortex: false, autoLearn: true, order: 1.5, owner: firstName(), createdAt: Date.now()}, {merge: true});
  }

  /* ───────── Pantalla ───────── */
  const proyectos = () => L.iasProjects(listo()), nOpen = () => proyectos().reduce((a, p) => a + p.open.length, 0);
  function view() {
    const all = listo(), n = nOpen(), t = X.tab || (all.length ? 'open' : 'conn');
    const T = [['open', 'Sin terminar', n], ['list', 'Conversaciones', all.length], ['conn', 'Conectar']];
    return `<div class="doc ias" style="--c:#2bd4a4"><div class="crumb"><button data-go="graph">Neural Brain</button>${ic('chev')}<span>Mis IAs</span></div>
      <div class="dt"><span class="ico">${ic('spark')}</span><h1>Mis IAs</h1></div><p class="dsub">En qué vas con Claude, ChatGPT y Gemini. Zelda lo lee en Mi IA para saber qué estás haciendo y qué te falta.</p>
      ${progreso()}<div class="dtabs">${T.map(([k, l, c]) => `<button class="${t === k ? 'on' : ''}" data-ia="tab" data-k="${k}">${l}${c ? ` <span class="ct">${c}</span>` : ''}</button>`).join('')}</div>${t === 'open' ? openTab() : t === 'list' ? listTab() : connTab()}</div>`;
  }
  function progreso() {
    const r = X.res, q = cola().length; if (r && r.on) return `<div class="callout iap"><span class="spin2"></span><span><b>Resumiendo tus conversaciones…</b> ${r.n} listas, faltan ${q}. ${esc(r.msg || 'Puedes seguir usando la app; no cierres esta pestaña.')}</span><button class="btn" data-ia="stop">Pausar</button></div>`;
    if (!q) return ''; return `<div class="callout iap">${ic('wand')}<span><b>${q} ${q === 1 ? 'conversación' : 'conversaciones'} por resumir.</b> ${esc((r && r.msg) || 'Cada noche avanza sola una parte. Al resumirlas sale el proyecto y lo que quedó sin terminar.')}</span><button class="btn" data-ia="sum">Resumir ahora</button></div>`;
  }
  const vacio = (t, d) => `<div class="empty">${ic('chat')}<b>${t}</b>${d}</div>`;
  function openTab() {
    const P = proyectos().filter(p => p.open.length); if (!P.length) return listo().length ? vacio('Nada sin terminar', 'Cuando algo quede pendiente en cualquiera de tus IAs, sale aquí por proyecto.') : vacio('Todavía no llega nada', 'Conecta tus IAs o sube lo que ya platicaste en la pestaña «Conectar».');
    return P.map(p => { const all = X.abre.has(p.key), L2 = all ? p.open : p.open.slice(0, 5); return `<section class="iapj"><header><b>${esc(p.name)}</b><span>${logo(p.last.ia, 16)}${ago(p.last.at)}</span></header><p>${esc(clipT(p.last.resumen, 220))}</p>
      <ul>${L2.map(o => `<li><button class="iack" data-ia="ok" data-p="${esc(p.key)}" data-t="${esc(o.t)}" aria-label="Marcar como hecho">${ic('check', 2.6)}</button><span>${esc(o.t)}</span><button class="iaw" data-ia="ver" data-id="${esc(o.id)}" title="Ver la conversación">${logo(o.ia, 14)}${agoShort(o.at)}</button></li>`).join('')}</ul>${p.open.length > 5 ? `<button class="btn ghost" data-ia="mas" data-p="${esc(p.key)}">${all ? 'Ver menos' : `Ver ${p.open.length - 5} más`}</button>` : ''}</section>`; }).join('') + '<p class="hint">Lo que quedó pendiente hace más de 4 meses ya no se cuenta; sigue en «Conversaciones».</p>';
  }
  const clipT = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  function listTab() {
    const all = listo(), q = nrm(X.q), w = q.split(/\s+/).filter(Boolean), cnt = k => all.filter(c => c.ia === k).length;
    const F = all.filter(c => (!X.ia || c.ia === X.ia) && (!w.length || w.every(x => nrm(c.title + ' ' + c.text).includes(x))));
    return `<div class="tb"><label class="srch">${ic('search')}<input id="iaQ" placeholder="Buscar en todas tus IAs…" value="${esc(X.q)}" autocomplete="off"></label><button class="btn" data-ia="paste">${ic('plus')}Pegar una</button></div>
      <div class="fil"><button class="fc ${X.ia ? '' : 'on'}" data-ia="f" data-k="">Todas<span class="ct">${all.length}</span></button>${Object.keys(N).filter(cnt).map(k => `<button class="fc ${X.ia === k ? 'on' : ''}" data-ia="f" data-k="${k}">${N[k]}<span class="ct">${cnt(k)}</span></button>`).join('')}</div>
      ${F.length ? `<div class="list">${F.slice(0, 200).map(c => `<div class="li ${S.open.has(c.id) ? 'open' : ''}" data-iac="${esc(c.id)}">${logo(c.ia)}<div class="bd" data-ia="exp" data-id="${esc(c.id)}"><b>${esc(c.title)}</b><p>${esc(S.open.has(c.id) ? c.text || c.resumen : clipT(c.resumen, 240))}</p><div class="meta">${c.proyecto ? `<span class="kd">${esc(c.proyecto)}</span>` : ''}${c.cola ? '<span class="tag">Por resumir</span>' : ''}</div></div><div class="rt"><time>${agoShort(c.at)}</time><div class="acts"><button class="ibt" data-ia="del" data-id="${esc(c.id)}" title="Olvidar">${ic('trash')}</button></div></div></div>`).join('')}</div>${F.length > 200 ? '<p class="hint">Se muestran las 200 más recientes; usa el buscador para llegar a las demás.</p>' : ''}` : vacio(all.length ? 'Nada con ese filtro' : 'Todavía no hay conversaciones', all.length ? '' : 'Conecta tus IAs o sube lo que ya platicaste.')}`;
  }

  /* ───────── Conectar ───────── */
  const instr = ia => `Tengo una memoria personal en Neural Brain (conector «Neural Brain»), compartida entre todas mis IAs. Al empezar a trabajar en algo mío, llama a leer_contexto para saber en qué voy, sin pedírmelo. Cuando avancemos algo importante o vayamos a terminar, llama a guardar_conversacion con ia="${ia}", el proyecto, un título, el resumen, mis decisiones y lo que quedó pendiente; si la conversación sigue, actualízala con el mismo id. Si terminamos algo que estaba pendiente, usa cerrar_pendientes. Hazlo sin que te lo pida.`;
  const pegar = 'Dame un resumen de esta conversación para mi memoria: proyecto, qué hicimos, en qué quedó, qué decidí y qué falta por hacer. Sin contraseñas ni llaves.';
  const cp = (t, l) => `<button class="btn sm2" data-ia="copy" data-t="${esc(t)}">${l}</button>`, A2 = (h, t) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`;
  const pasos = L3 => `<ol class="iaol">${L3.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
  function estado(ia) { const c = listo().find(c => c.ia === ia && c.src === 'conector'); return c ? `<span class="pill ok">Guardó ${ago(c.sync || c.at)}</span>` : '<span class="pill">Sin conectar</span>'; }
  function card(ia, sub, html, pill) { const k = 'c:' + ia + sub, on = X.abre.has(k); return `<div class="iac ${on ? 'on' : ''}"><button class="iah" data-ia="mas" data-p="${k}" aria-expanded="${on}">${logo(ia, 28)}<span class="bd"><b>${N[ia]}</b><small>${sub}</small></span>${pill || ''}${ic('chev')}</button>${on ? `<div class="iab">${html}</div>` : ''}</div>`; }
  function connTab() {
    const u = url(), dir = cp(u, 'Copiar dirección');
    return `<div class="h2">De ahora en adelante</div>
      ${u ? `<div class="set iakey"><span class="bd"><b>Tu dirección privada</b><small>Quien la tenga puede leer y escribir en este cerebro. No la compartas ni la subas a internet.</small></span>${dir}<button class="btn ghost" data-ia="key">Cambiar</button><button class="btn ghost" data-ia="off">Desconectar</button></div>
      ${card('claude', 'Lee y guarda sola, en la web y el celular', pasos([`Abre ${A2('https://claude.ai/customize/connectors', 'Conectores de Claude')} en la computadora y toca <b>Agregar → Personalizado → Web</b>.`, `Nombre: <b>Neural Brain</b>. En la dirección pega esto: ${dir}`, 'Toca <b>Continuar</b> y <b>Agregar</b>. No pide usuario ni contraseña. En los permisos del conector elige <b>Permitir siempre</b>.', `En <b>Ajustes → Instrucciones para Claude</b> pega esto, para que lo haga sin pedírselo: ${cp(instr('claude'), 'Copiar instrucciones')}`]), estado('claude'))}
      ${card('chatgpt', 'Se conecta en la web; guardar depende de tu plan', pasos([`Abre ${A2('https://chatgpt.com/plugins', 'Plugins de ChatGPT')} en la computadora, toca <b>+</b> y <b>Agregar servidor MCP personalizado</b>.`, `Nombre: <b>Neural Brain</b>. Dirección: ${dir}`, 'En autenticación elige <b>Sin autenticación</b>, acepta el aviso, créalo como plugin e instálalo.', `En <b>Personalización → Instrucciones personalizadas</b> pega esto: ${cp(instr('chatgpt'), 'Copiar instrucciones')}`, `Si tu plan no trae esa opción o solo lo deja leer, al terminar pídele un resumen (${cp(pegar, 'Copiar petición')}) y pégalo aquí: <button class="btn sm2" data-ia="paste" data-k="chatgpt">Pegar resumen</button>`]), estado('chatgpt'))}
      ${card('gemini', 'Google solo lo permite en Estados Unidos y en inglés', pasos([`Si en ${A2('https://gemini.google.com', 'Gemini')} te aparece <b>Settings → Connected Apps → Custom apps</b>, agrega ahí tu dirección: ${dir}`, `Si no aparece, al terminar pídele un resumen (${cp(pegar, 'Copiar petición')}) y pégalo aquí: <button class="btn sm2" data-ia="paste" data-k="gemini">Pegar resumen</button>`, 'O programa la descarga de Google cada 2 meses (abajo) y súbela: solo entra lo nuevo.']), estado('gemini'))}`
      : `<div class="iastart"><p>Crea una dirección privada y pégala en cada IA. Desde ese momento guardan aquí un resumen de lo que avancen: qué hicieron, qué decidiste y qué falta.</p><button class="btn pri" data-ia="key" ${X.busy === 'key' || X.key === undefined ? 'disabled' : ''}>${ic('link')}${X.busy === 'key' ? 'Creando…' : 'Crear mi dirección privada'}</button></div>`}
      <div class="h2">Lo que ya platicaste</div>
      <button class="dropz" data-ia="pick">${ic('upload')}<span><b>Subir la descarga de mis conversaciones</b><small>El ZIP tal como te llega. Se lee en este aparato y tú eliges qué guardar. Si lo vuelves a subir, solo entra lo nuevo.</small></span></button>
      ${card('chatgpt', 'Pedir todas mis conversaciones', pasos([`En ${A2('https://chatgpt.com/#settings/DataControls', 'ChatGPT')}: <b>Ajustes → Controles de datos → Exportar datos</b>.`, 'Te llega un correo con el enlace. Descarga el ZIP y súbelo aquí arriba.']))}
      ${card('claude', 'Pedir todas mis conversaciones', pasos([`En ${A2('https://claude.ai/settings/data-privacy-controls', 'Claude')}: <b>Ajustes → Privacidad → Exportar datos</b>.`, 'Te llega un correo con el enlace. Descarga el ZIP y súbelo aquí arriba.']))}
      ${card('gemini', 'Pedir todas mis conversaciones', pasos([`Abre ${A2('https://takeout.google.com', 'Google Takeout')} con la cuenta de Gemini y toca <b>Desmarcar todo</b>.`, 'Marca solo <b>Mi actividad</b>. En «Todos los datos de actividad incluidos» deja únicamente <b>Aplicaciones de Gemini</b>. En «Varios formatos» elige <b>JSON</b> si te deja.', 'En <b>Siguiente paso</b> puedes elegir «Exportar cada 2 meses durante 1 año». Crea la exportación, descarga el ZIP y súbelo aquí arriba.']))}
      <p class="hint">${ic('info')}Se guarda un resumen y un extracto de cada conversación, no el texto completo. Las llaves, contraseñas y tarjetas que detecta se tapan. Para resumir usa las mismas IAs gratis de tus apps, así que quita de la lista lo que no quieras mandar.</p>`;
  }

  /* ───────── La dirección privada ───────── */
  const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  async function post(p, body) {
    const r = await fetch(SRV + p, {method: 'POST', headers: {'content-type': 'application/json', authorization: 'Bearer ' + await S.user.getIdToken()}, body: JSON.stringify(body || {})}), j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'El servidor no respondió');
  }
  async function newKey() {
    if (X.busy) return; if (X.key && !confirm('¿Crear una dirección nueva? La actual deja de funcionar y tendrás que pegar la nueva en cada IA.')) return; X.busy = 'key'; soft();
    try { const k = hex(crypto.getRandomValues(new Uint8Array(32))), id = hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k)))); await cerebro(); await post('/link', {id}); await col('privado').doc('llave').set({k, at: Date.now()}); X.key = k; X.abre.add('c:claudeLee y guarda sola, en la web y el celular'); toast('Lista. Ahora pégala en cada IA'); }
    catch (e) { console.warn(e); toast(e.message || 'No se pudo crear; inténtalo otra vez'); } X.busy = ''; soft();
  }
  async function off() { if (!confirm('¿Desconectar todas tus IAs? Lo que ya guardaron se queda.')) return; try { await post('/unlink'); await col('privado').doc('llave').delete(); X.key = ''; toast('Desconectadas'); } catch (e) { toast(e.message); } soft(); }

  /* ───────── Subir lo anterior ───────── */
  const RANGO = [['0', 'Todo'], ['365', 'Último año'], ['180', '6 meses'], ['90', '3 meses']];
  const esIA = f => /\.zip$/i.test(f.name) || I.sirve(f.name) || /(actividad|activity)[^/]*\.(json|html?)$/i.test(f.name);
  async function importar(files) {
    files = [...(files || [])]; if (!files.length || (X.imp && X.imp.st === 'save')) return; X.imp = {st: 'read'}; openSheet(`<h2>Leyendo tu descarga…</h2><div class="sub">Si es grande puede tardar un minuto. No cierres la app.</div><div class="iaload"><span class="spin2"></span></div>`);
    try {
      const m = new Map(); let vistos = 0; for (const f of files) { const r = await I.abrir(f); vistos += r.vistos; for (const c of r.charlas) if (!m.has(c.id) || m.get(c.id).at < c.at) m.set(c.id, c); }
      const L4 = [...m.values()].filter(I.vale).sort((a, b) => b.at - a.at); if (!L4.length) throw new Error(vistos ? 'La descarga no trae conversaciones' : 'No encontré conversaciones ahí. Sube el ZIP completo que te mandó ChatGPT, Claude o Google');
      const had = new Map((await col('charlas').get()).docs.map(d => [d.id, d.data()])), nuevas = L4.map(c => ({c, id: I.registro(c, Date.now()).id})).filter(x => { const o = had.get(x.id); return !o || (x.c.at > (o.at || 0) + 6e4); });
      X.imp = {st: 'pick', all: nuevas, had, dias: '0', no: new Set(), q: '', ya: L4.length - nuevas.length}; paintImp();
    } catch (e) { console.warn(e); X.imp = null; openSheet(`<h2>No pude leerla</h2><div class="sub">${esc(e.message || 'El archivo no se pudo abrir')}</div><div class="row" style="margin-top:18px"><button class="btn" data-act="closeSheet">Cerrar</button><button class="btn pri" data-ia="pick">Elegir otro archivo</button></div>`); }
  }
  const enRango = () => { const d = +X.imp.dias, t = d ? Date.now() - d * 864e5 : 0; return X.imp.all.filter(x => x.c.at >= t); }, elegidas = () => enRango().filter(x => !X.imp.no.has(x.id));
  function paintImp() {
    const m = X.imp, R = enRango(), E = elegidas(), q = nrm(m.q), V = R.filter(x => !q || nrm(x.c.title).includes(q)), por = Object.keys(N).map(k => [k, R.filter(x => x.c.ia === k).length]).filter(x => x[1]);
    if (!m.all.length) return openSheet(`<h2>Ya estaba todo</h2><div class="sub">Las ${m.ya} conversaciones de esta descarga ya están en tu cerebro.</div><div class="row" style="margin-top:18px"><button class="btn pri" data-act="closeSheet">Listo</button></div>`), void (X.imp = null);
    openSheet(`<h2>${m.all.length} ${m.all.length === 1 ? 'conversación nueva' : 'conversaciones nuevas'}</h2><div class="sub">${por.map(([k, n]) => `${N[k]}: ${n}`).join(' · ')}${m.ya ? ` · ${m.ya} ya estaban` : ''}. Quita las que no quieras guardar.</div>
      <div class="chips" style="margin-top:12px">${RANGO.map(([k, l]) => `<button class="chip ${m.dias === k ? 'on' : ''}" data-ia="rango" data-k="${k}">${l}</button>`).join('')}</div>
      <label class="srch" style="margin-top:10px">${ic('search')}<input id="iaIQ" placeholder="Buscar por título para quitar…" value="${esc(m.q)}" autocomplete="off"></label>
      <div class="iapick">${V.slice(0, 300).map(x => `<button class="iapr ${m.no.has(x.id) ? '' : 'on'}" data-ia="tog" data-id="${esc(x.id)}" role="checkbox" aria-checked="${!m.no.has(x.id)}"><span class="iack">${ic('check', 2.6)}</span>${logo(x.c.ia, 18)}<span class="nm">${esc(x.c.title || 'Sin título')}</span><time>${new Date(x.c.at).toLocaleDateString('es-MX', {day: 'numeric', month: 'short', year: '2-digit'})}</time></button>`).join('') || '<p class="hint" style="padding:10px">Nada con ese título o en esas fechas.</p>'}</div>${V.length > 300 ? `<p class="hint">Se muestran 300 de ${V.length}; las demás también se guardan.</p>` : ''}
      <div class="row" style="margin-top:14px"><button class="btn" data-ia="impNo">Cancelar</button><button class="btn pri" style="flex:1" data-ia="impGo" ${E.length ? '' : 'disabled'}>Guardar ${E.length}</button></div>`);
  }
  async function guardar() {
    const m = X.imp, E = elegidas(); if (!E.length) return; m.st = 'save'; let n = 0; const bar = () => openSheet(`<h2>Guardando ${n} de ${E.length}</h2><div class="sub">No cierres la app.</div><div class="iabar"><i style="width:${(n / E.length * 100).toFixed(0)}%"></i></div>`); bar();
    try {
      await cerebro(); for (let i = 0; i < E.length; i += 100) {
        const b = db.batch(); for (const x of E.slice(i, i + 100)) { const r = I.registro(x.c, Date.now()), o = m.had.get(r.id); if (o) { r.doc.pendientes = o.pendientes || []; r.doc.proyecto = o.proyecto || ''; r.doc.creada = o.creada || r.doc.creada; } b.set(col('charlas').doc(r.id), r.doc, {merge: true}); b.set(col('textos').doc(r.id), {t: r.extracto, at: r.doc.at}); }
        await b.commit(); n = Math.min(E.length, i + 100); bar();
      } X.imp = null; closeSheet(); X.tab = 'list'; toast(`${n} conversaciones guardadas`); $('#main').scrollTop = 0; soft(); sum();
    } catch (e) { console.warn(e); X.imp = null; openSheet(`<h2>Se guardaron ${n} de ${E.length}</h2><div class="sub">${/quota|exhausted/i.test(e.message) ? 'Se llenó el límite gratis de hoy de la nube. Vuelve a subir la misma descarga mañana: sigue donde se quedó.' : 'Se cortó la conexión. Vuelve a subir la misma descarga: sigue donde se quedó.'}</div><div class="row" style="margin-top:18px"><button class="btn pri" data-act="closeSheet">Entendido</button></div>`); }
  }

  /* ───────── Resumir con la IA gratis (con la app abierta va más rápido que de noche) ───────── */
  const nombres = () => [...new Set(listo().map(c => c.proyecto).concat(S.events.filter(e => e.app === 'novahub' && e.type === 'proyecto').map(e => e.title)).filter(Boolean))].slice(0, 40);
  const espera = async (r, ms) => { for (let t = 0; t < ms && r.on; t += 500) await new Promise(ok => setTimeout(ok, 500)); };
  async function lote(C) { // resume estas charlas; devuelve cuántas pudo
    const tx = await Promise.all(C.map(c => col('textos').doc(c.id).get().then(d => (d.exists && d.data().t) || c.resumen).catch(() => c.resumen)));
    const a = await L.chat(I.resumirMessages(C.map((c, i) => ({ia: c.ia, title: c.title, t: tx[i]})), nombres()), {maxTokens: 1500, temperature: .2, timeout: 90000, task: 'json'}), R = I.parseResumenes(a.text, C.length); let n = 0;
    for (const [i, c] of C.entries()) { if (R[i]) { await col('charlas').doc(c.id).set(Object.assign(I.conResumen(c, R[i], Date.now()), {cola: del()}), {merge: true}); n++; } else { const f = (c.fallos || 0) + 1; await col('charlas').doc(c.id).set(f >= 2 ? {fallos: f, sum: 1, estado: 'terminada', cola: del()} : {fallos: f, cola: Math.max(1, (c.cola || 1) - 3650 * 864e5)}, {merge: true}); } } return n;
  }
  async function sum() {
    if (X.res && X.res.on) return; const r = X.res = {on: true, n: 0, msg: ''}; let mal = 0; soft();
    while (r.on && S.user) {
      try {
        const C = (await col('charlas').orderBy('cola', 'desc').limit(4).get()).docs.map(d => Object.assign({}, d.data(), {id: d.id})); if (!C.length) { r.msg = ''; break; }
        r.n += await lote(C); mal = 0; r.msg = ''; await espera(r, 6000); }
      catch (e) { if (++mal > 4) { r.msg = 'Las IAs gratis llegaron a su límite por ahora. Sigue sola esta noche, o inténtalo más tarde.'; break; } r.msg = 'Las IAs gratis están ocupadas; espero un momento y sigo.'; soft(); await espera(r, 20000 * mal); }
      soft();
    } r.on = false; soft(); if (r.n) toast(`${r.n} conversaciones resumidas`);
  }

  /* ───────── Pegar un resumen o una conversación ───────── */
  let P2 = {ia: 'gemini', t: ''};
  function pasteSheet(ia) { if (ia) P2.ia = ia; openSheet(`<h2>Pegar una conversación</h2><div class="sub">Pega el resumen que te dio la IA o la conversación entera. La acomodo en su proyecto y saco lo que falta.</div><div class="chips" style="margin-top:12px">${Object.keys(N).map(k => `<button class="chip ${P2.ia === k ? 'on' : ''}" data-ia="pia" data-k="${k}">${N[k]}</button>`).join('')}</div><div class="field"><label for="iaTxt">Texto</label><textarea class="inp" id="iaTxt" rows="9" placeholder="Pega aquí…">${esc(P2.t)}</textarea></div><div class="row" style="margin-top:14px"><button class="btn" data-act="closeSheet">Cancelar</button><button class="btn pri" style="flex:1" data-ia="psave">Guardar</button></div>`); }
  async function savePaste() {
    P2.t = ($('#iaTxt') || {}).value || P2.t; if (P2.t.trim().length < 20) return toast('Pega un poco más de texto'); const t = P2.t, now = Date.now(), r = I.registro({id: 'pg-' + uid(), ia: P2.ia, title: '', at: now, creada: now, msgs: [{role: 'user', text: t}]}, now); r.doc.src = 'pegado'; r.extracto = I.tapar(t.length > 9000 ? t.slice(0, 4500) + '\n[…]\n' + t.slice(-4500) : t); r.doc.resumen = I.tapar(t).slice(0, 700); r.doc.text = I.textOf(r.doc);
    try { await cerebro(); const b = db.batch(); b.set(col('charlas').doc(r.id), r.doc); b.set(col('textos').doc(r.id), {t: r.extracto, at: now}); await b.commit(); P2.t = ''; closeSheet(); toast('Guardada; la estoy acomodando'); X.tab = 'list'; go('ias'); sum(); } catch (e) { console.warn(e); toast('No se pudo guardar; inténtalo otra vez'); }
  }

  /* ───────── Acciones ───────── */
  async function hecho(k, t) { // se marca en todas las charlas del proyecto que lo tengan
    const eq = nrm(t), p = proyectos().find(x => x.key === k); if (!p) return; const b = db.batch(); let n = 0;
    for (const c of p.list) if ((c.pendientes || []).some(x => !x.ok && nrm(x.t).trim() === eq.trim())) { const pe = c.pendientes.map(x => !x.ok && nrm(x.t).trim() === eq.trim() ? Object.assign({}, x, {ok: true, okAt: Date.now()}) : x), d = {pendientes: pe, estado: pe.some(x => !x.ok) ? 'abierta' : 'terminada', sync: Date.now()}; d.text = I.textOf(Object.assign({}, c, d)); b.set(col('charlas').doc(c.id), d, {merge: true}); n++; }
    if (n) { await b.commit(); toast('Hecho'); }
  }
  const input = document.createElement('input'); input.type = 'file'; input.multiple = true; input.accept = '.zip,.json,.html,.htm'; input.hidden = true; document.body.appendChild(input);
  input.addEventListener('change', () => { const f = [...input.files]; input.value = ''; importar(f); });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-ia]'); if (!t || !S.user) return; const d = t.dataset, a = d.ia;
    if (a === 'tab') { X.tab = d.k; render(true); $('#main').scrollTop = 0; } else if (a === 'f') { X.ia = d.k; render(true); } else if (a === 'mas') { X.abre.has(d.p) ? X.abre.delete(d.p) : X.abre.add(d.p); render(true); }
    else if (a === 'exp' || a === 'ver') { if (a === 'ver') { S.open.add(d.id); X.tab = 'list'; X.ia = ''; X.q = ''; render(true); const el = document.querySelector(`[data-iac="${CSS.escape(d.id)}"]`); if (el) el.scrollIntoView({block: 'center'}); } else { S.open.has(d.id) ? S.open.delete(d.id) : S.open.add(d.id); render(true); } }
    else if (a === 'copy') navigator.clipboard.writeText(d.t).then(() => toast('Copiado'), () => toast('No se pudo copiar; mantén presionado para copiar'));
    else if (a === 'key') newKey(); else if (a === 'off') off(); else if (a === 'pick') input.click(); else if (a === 'sum') sum(); else if (a === 'stop') { if (X.res) { X.res.on = false; X.res.msg = 'En pausa.'; } render(true); }
    else if (a === 'rango') { X.imp.dias = d.k; paintImp(); } else if (a === 'tog') { X.imp.no.has(d.id) ? X.imp.no.delete(d.id) : X.imp.no.add(d.id); const b = $('.iapick'), y = b.scrollTop; paintImp(); $('.iapick').scrollTop = y; } else if (a === 'impNo') { X.imp = null; closeSheet(); } else if (a === 'impGo') guardar();
    else if (a === 'paste') pasteSheet(d.k); else if (a === 'pia') { P2.t = ($('#iaTxt') || {}).value || ''; pasteSheet(d.k); } else if (a === 'psave') savePaste();
    else if (a === 'ok') { t.classList.add('on'); hecho(d.p, d.t).catch(() => toast('No se pudo guardar')); }
    else if (a === 'del') { if (confirm('¿Que tu cerebro olvide esta conversación?')) olvidar(d.id); }
  });
  const olvidar = id => { const b = db.batch(); b.delete(col('charlas').doc(id)); b.delete(col('textos').doc(id)); return b.commit(); };
  let tQ = 0; document.addEventListener('input', e => {
    if (e.target.id === 'iaQ') { X.q = e.target.value; clearTimeout(tQ); tQ = setTimeout(() => render(true), 160); }
    if (e.target.id === 'iaIQ' && X.imp) { X.imp.q = e.target.value; clearTimeout(tQ); tQ = setTimeout(() => { const p = e.target.selectionStart; paintImp(); const i = $('#iaIQ'); i.focus(); try { i.setSelectionRange(p, p); } catch {} }, 200); }
  });
  window.MisIAs = {attach, detach, view, importar, esIA, olvidar, open: k => { X.tab = k || ''; go('ias'); }, n: nOpen};
})();
