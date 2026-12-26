'use strict';
/* ═══════════ NEURAL BRAIN 5 · tu segundo cerebro ═══════════
   · Núcleo neural: un cerebro central que se alimenta de todos tus mini cerebros (y estos de tus apps).
   · Cada cerebro: lo que le enseñas, archivos que le sueltas, recuerdos de Nova Hub / VORTEX / InkBot y «Lo que sabe».
   · Los bots de Nova Bot Lab viven juntos en una carpeta.
   · Suelta PDFs, Word, textos o imágenes: se leen aquí, la IA los resume y los guarda en el cerebro que toca.
   Datos en Firebase (proyecto neural-brain-148a4), por cuenta de Google. */
const FB_CFG = {apiKey:"AIzaSyA2DWrIlysRhhzQoBwDWGNmon7uCD6yFMM",authDomain:"neural-brain-148a4.firebaseapp.com",projectId:"neural-brain-148a4",storageBucket:"neural-brain-148a4.firebasestorage.app",messagingSenderId:"150945061630",appId:"1:150945061630:web:75babe8d8b88a1b48023af"};
const L = window.BrainLearn;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ── Iconos (sin emojis) ── */
const P = {
  brain:'<path d="M9.5 4.5A2.5 2.5 0 0 0 7 7a2.5 2.5 0 0 0-2.5 2.5c0 .9.5 1.7 1.2 2.1A2.8 2.8 0 0 0 5 13.5 2.5 2.5 0 0 0 7 16a2.5 2.5 0 0 0 2.5 3.5c1.2 0 2.5-.8 2.5-2.2V6.8c0-1.3-1.2-2.3-2.5-2.3z"/><path d="M14.5 4.5A2.5 2.5 0 0 1 17 7a2.5 2.5 0 0 1 2.5 2.5c0 .9-.5 1.7-1.2 2.1.4.5.7 1.2.7 1.9A2.5 2.5 0 0 1 17 16a2.5 2.5 0 0 1-2.5 3.5c-1.2 0-2.5-.8-2.5-2.2"/>',
  chart:'<path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 14 4-4 3 3 5-6"/><path d="M15 7h4v4"/>',
  ink:'<path d="m14.5 4 5.5 5.5"/><path d="m12 6.5 5.5 5.5-7 7H5v-5.5z"/><path d="M3 21l2-2"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m12 8 1.4 2.6L16 12l-2.6 1.4L12 16l-1.4-2.6L8 12l2.6-1.4z"/>',
  heart:'<path d="M20.8 6.6a5 5 0 0 0-8.8-2.4 5 5 0 0 0-8.8 2.4c0 5.4 8.8 11.4 8.8 11.4s8.8-6 8.8-11.4z"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/>',
  rocket:'<path d="M5 15c-1.5 1.3-2 4-2 4s2.7-.5 4-2"/><path d="M9 12a12 12 0 0 1 11-9c0 4-2 8-9 11z"/><path d="M9 12 7 10l-3 1 3-4h5M12 15l2 2-1 3 4-3v-5"/>',
  planet:'<circle cx="12" cy="12" r="5"/><path d="M4.2 15.5C2.3 17.4 1.7 19 2.4 19.7c1.3 1.3 6.6-1.5 11.8-6.6s7.9-10.5 6.6-11.8c-.7-.7-2.3-.1-4.2 1.8"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
  bot:'<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="14" r="1.3"/><circle cx="15" cy="14" r="1.3"/><path d="M2 13v3M22 13v3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', back:'<path d="M15 18l-6-6 6-6"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>', chev:'<path d="m9 6 6 6-6 6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', send:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>', trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  wand:'<path d="m15 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/><path d="M3 21 14 10"/><path d="m19 13 .7 1.3L21 15l-1.3.7L19 17l-.7-1.3L17 15l1.3-.7z"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  net:'<circle cx="12" cy="12" r="2.6"/><circle cx="4.5" cy="6" r="1.8"/><circle cx="19.5" cy="6" r="1.8"/><circle cx="6" cy="19" r="1.8"/><circle cx="18" cy="18.5" r="1.8"/><path d="M6 7l4 3.4M18 7l-4 3.4M7.3 17.6l3-3.4M16.7 17.2l-2.9-3"/>',
  learn:'<path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>', down:'<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', check:'<path d="m5 12 5 5 9-10"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  upload:'<path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  move:'<path d="M5 12h14M15 8l4 4-4 4"/><path d="M9 4H5v16h4"/>', eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
const ic = (k, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 1.8}" stroke-linecap="round" stroke-linejoin="round">${P[k] || P.brain}</svg>`;
const BRAIN_ICONS = ['brain', 'chart', 'bot', 'ink', 'spark', 'heart', 'book', 'rocket', 'planet', 'bolt', 'target', 'home'];
const COLORS = ['#6d8dff', '#9a7bff', '#2bd4a4', '#f2c46d', '#ff7a8f', '#ff9a5a', '#47c6ff', '#e86bff'];
const KIND = [['nota', 'Nota'], ['regla', 'Regla'], ['estrategia', 'Estrategia'], ['trader', 'Trader'], ['leccion', 'Lección']];
const KIND_NAME = Object.assign(Object.fromEntries(KIND), {archivo: 'Archivo'});
const APP = {novahub: {n: 'Nova Hub', s: 'NH', cls: 'lg-nh', chip: 'c-nh', c: '#ff8a5a'}, vortex: {n: 'VORTEX', s: 'VX', cls: 'lg-vx', chip: 'c-vx', c: '#6d7dff'}, inkbot: {n: 'InkBot', s: 'IB', cls: 'lg-ib', chip: 'c-ib', c: '#e8b64a'}, ias: {n: 'Otras IAs', s: 'IA', cls: 'lg-ia', chip: 'c-ia', c: '#2bd4a4'}};
const DEFAULT_BRAINS = [
  {id: 'trading', name: 'Trading', icon: 'chart', color: '#6d8dff', desc: 'Mis reglas, estrategias de los traders que sigo y cómo opero en VORTEX.', sources: ['vortex'], toVortex: true, order: 0},
  {id: 'vida', name: 'Vida y proyectos', icon: 'rocket', color: '#ff9a5a', desc: 'Todo lo que pasa en Nova Hub: notas, proyectos, tareas, hábitos y diario.', sources: ['novahub'], toVortex: false, order: 1},
  {id: 'tatuaje', name: 'Tatuaje', icon: 'ink', color: '#f2c46d', desc: 'Ideas, estilo, clientes y lo que aprendo del oficio. Aprende de InkBot: lo que te gusta y lo que no de tu contenido.', sources: ['inkbot'], toVortex: false, order: 2},
  {id: 'ia', name: 'IA y tecnología', icon: 'spark', color: '#2bd4a4', desc: 'Lo que aprendo de IA, apps y herramientas.', sources: [], toVortex: false, order: 3}
];
const APP_ICONS = ['Clásico', 'Neón', 'Cristal', 'Galaxia', 'Línea', 'Órbita', 'Aurora', 'Noche', 'Sinapsis', 'Violeta', 'Anillo', 'Constelación', 'Perla', 'Atardecer', 'Prisma', 'Medianoche'];
const curIcon = () => { const n = +localStorage.getItem('nb3_icon') || 1; return n >= 1 && n <= 16 ? n : 1; };
const iconSrc = (n, s) => `icons/app/i${n}-${s || 192}.png`;
function applyIcon(n, save) {
  n = n >= 1 && n <= 16 ? n : 1; try { localStorage.setItem('nb3_icon', String(n)); } catch {}
  $('#lnkManifest').href = n === 1 ? 'manifest.json?v=3' : `manifests/icon-${n}.json?v=3`; $('#lnkTouch').href = n === 1 ? 'apple-touch-icon.png?v=3' : iconSrc(n, 180) + '?v=3'; $('#lnkFav').href = n === 1 ? 'icons/launch/icon-96.png?v=3' : `icons/launch/i${n}-96.png?v=3`;
  if (window.NB_PC) { $('#lnkManifest').href = 'manifest-pc2.json?v=3'; $('#lnkFav').href = 'icon-pc2-96.png?v=3'; }
  if (save && S.user) U().set({appIcon: n}, {merge: true}).catch(() => {});
}

/* ── Estado ── */
const S = {user: null, ready: false, brains: [], notes: {}, events: [], ib: {}, ia: [], evLimit: 600, conn: {novahub: true, vortex: true}, status: {}, chats: {}, chatLoaded: {},
  view: 'home', cur: null, tab: 'graph', f: {kind: 'all', q: '', app: 'all'}, busy: false, open: new Set(), fresh: new Set(), ing: [], gv: null, lgv: null};
let db = null, unsubs = [], noteUnsubs = {}, ibUnsubs = {};

/* ── Utilidades ── */
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2800); }
function ago(ms) {
  if (!ms) return 'nunca'; const s = (Date.now() - ms) / 1000;
  if (s < 60) return 'hace un momento'; if (s < 3600) return `hace ${Math.round(s / 60)} min`; if (s < 86400) return `hace ${Math.round(s / 3600)} h`;
  const d = Math.round(s / 86400); return d === 1 ? 'ayer' : d < 30 ? `hace ${d} días` : new Date(ms).toLocaleDateString('es-MX', {day: 'numeric', month: 'short'});
}
const agoShort = ms => { if (!ms) return '—'; const s = (Date.now() - ms) / 1000; return s < 3600 ? Math.max(1, Math.round(s / 60)) + 'm' : s < 86400 ? Math.round(s / 3600) + 'h' : Math.round(s / 86400) + 'd'; };
const dayLabel = ms => { const d = new Date(ms), t = new Date(); const k = x => x.toDateString(); if (k(d) === k(t)) return 'Hoy'; const y = new Date(t); y.setDate(t.getDate() - 1); if (k(d) === k(y)) return 'Ayer'; return d.toLocaleDateString('es-MX', {weekday: 'long', day: 'numeric', month: 'long', year: d.getFullYear() !== t.getFullYear() ? 'numeric' : undefined}); };
const hhmm = ms => new Date(ms).toLocaleTimeString('es-MX', {hour: '2-digit', minute: '2-digit'});
const capital = s => s ? s[0].toUpperCase() + s.slice(1) : '';
const firstName = () => S.user && S.user.displayName ? S.user.displayName.split(' ')[0] : '';
function md(t) {
  const lines = esc(t).split('\n'), out = []; let ul = false;
  const inl = s => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/(^|\s)\*(\S[^*]*?)\*(?=\s|$|[.,;:])/g, '$1<em>$2</em>');
  for (const raw of lines) {
    const l = raw.trim();
    if (/^[-*•]\s+/.test(l)) { if (!ul) { out.push('<ul>'); ul = true; } out.push('<li>' + inl(l.replace(/^[-*•]\s+/, '')) + '</li>'); continue; }
    if (/^\d+[.)]\s+/.test(l)) { if (!ul) { out.push('<ul>'); ul = true; } out.push('<li>' + inl(l.replace(/^\d+[.)]\s+/, '')) + '</li>'); continue; }
    if (ul) { out.push('</ul>'); ul = false; }
    if (/^#{1,4}\s+/.test(l)) out.push('<h3>' + inl(l.replace(/^#{1,4}\s+/, '')) + '</h3>');
    else if (l) out.push('<p>' + inl(l) + '</p>');
  }
  if (ul) out.push('</ul>'); return '<div class="md">' + out.join('') + '</div>';
}
const isBot = b => !!(b && b.kind === 'bot' && b.bot && b.bot.id);
const botsSeen = () => { const m = new Map(); for (const e of S.events) if (e.app === 'vortex' && e.type === 'bot' && /^b:/.test(e.ref || '') && !m.has(e.ref)) m.set(e.ref, {id: e.ref.slice(2), name: e.title}); return [...m.values()]; };
const brain = id => S.brains.find(b => b.id === (id || S.cur)) || S.brains[0];
const notesOf = id => S.notes[id] || [];
const eventsOf = b => b ? L.brainEvents(b, S.events.concat((S.ib && S.ib[b.id]) || [], (b.sources || []).includes('ias') ? S.ia || [] : [])) : [];
const regular = () => S.brains.filter(b => !isBot(b));
const botBrains = () => S.brains.filter(isBot);
const allEvents = () => S.events.concat(...Object.values(S.ib || {}), S.ia || []);
const loadScript = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('No cargó ' + src)); document.head.appendChild(s); });
const isFile = n => n && n.kind === 'archivo';
const fileSummary = n => String(n.text || '').replace(/^«[^»]*»\s*\n?/, '');

/* ═══════════ Firebase ═══════════ */
async function boot() {
  try {
    const B = 'https://www.gstatic.com/firebasejs/10.12.2/';
    await loadScript(B + 'firebase-app-compat.js');
    await Promise.all([loadScript(B + 'firebase-auth-compat.js'), loadScript(B + 'firebase-firestore-compat.js')]);
    firebase.initializeApp(FB_CFG); db = firebase.firestore();
    try { await db.enablePersistence({synchronizeTabs: true}); } catch {}
    firebase.auth().onAuthStateChanged(u => { S.user = u; S.ready = true; detach(); if (u) attach(); render(); dispatchEvent(new Event('nb-auth')); });
  } catch (e) { S.ready = true; bootDone(true); $('#main').innerHTML = `<div class="empty"><b>No pude conectar</b>Revisa tu internet y vuelve a abrir la app.<br><small>${esc(e.message)}</small></div>`; }
}
const U = () => db.collection('users').doc(S.user.uid);
function detach() { if (window.MisIAs) MisIAs.detach(); Object.values(ibUnsubs).forEach(f => { try { f(); } catch {} }); ibUnsubs = {}; S.ib = {}; unsubs.forEach(f => { try { f(); } catch {} }); unsubs = []; Object.values(noteUnsubs).forEach(f => { try { f(); } catch {} }); noteUnsubs = {}; S.brains = []; S.notes = {}; S.events = []; S.chats = {}; S.chatLoaded = {}; S.evInit = false; S.noteInit = {}; }
const recent = x => (x.at || x.createdAt || x.updatedAt || 0) > Date.now() - 6e5;
function attach() {
  let seeded = false; S.noteInit = {};
  U().set({email: S.user.email || '', name: S.user.displayName || '', seenAt: Date.now()}, {merge: true}).catch(() => {});
  U().get().then(d => { const n = d.exists && d.data().appIcon; if (n && n !== curIcon()) { applyIcon(n); render(true); } }).catch(() => {});
  unsubs.push(U().collection('brains').onSnapshot(async snap => {
    const docs = snap.docs.filter(d => d.id !== '_core'); // «Mi IA» vive en brains/_core: no es un cerebro de la lista
    if (!docs.length) { if (!seeded && !snap.metadata.fromCache) { seeded = true; await seedBrains(); } return; }
    S.brains = docs.map(d => Object.assign({id: d.id, sources: [], toVortex: false}, d.data())).sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || String(a.name).localeCompare(b.name));
    for (const b of S.brains) if (!noteUnsubs[b.id]) noteUnsubs[b.id] = U().collection('brains').doc(b.id).collection('notes').onSnapshot(s => {
      if (S.noteInit[b.id]) { const fresh = s.docChanges().filter(c => c.type === 'added' && recent(c.doc.data())); fresh.slice(0, 4).forEach((c, i) => { S.fresh.add('n:' + c.doc.id); setTimeout(() => vizBurst(b.id), i * 300); }); }
      S.noteInit[b.id] = true; S.notes[b.id] = s.docs.map(d => Object.assign({id: d.id}, d.data())); softRender();
    }, () => {});
    for (const b of S.brains) if ((b.sources || []).includes('inkbot') && !ibUnsubs[b.id]) ibUnsubs[b.id] = U().collection('brains').doc(b.id).collection('inkbot').orderBy('at', 'desc').limit(400).onSnapshot(s => { S.ib[b.id] = s.docs.map(d => Object.assign({id: d.id, app: 'inkbot', _brain: b.id}, d.data())); softRender(); }, () => {});
    for (const id of Object.keys(noteUnsubs)) if (!S.brains.some(b => b.id === id)) { noteUnsubs[id](); delete noteUnsubs[id]; delete S.notes[id]; }
    if (!S.cur || !S.brains.some(b => b.id === S.cur)) S.cur = (S.brains.find(b => b.id === localStorage.getItem('nb3_cur')) || S.brains[0] || {}).id || null;
    migrateLocal(); softRender();
  }, e => console.warn(e)));
  listenEvents(); if (window.MisIAs) MisIAs.attach();
  unsubs.push(U().collection('brains').doc('_core').collection('reports').orderBy('at', 'desc').limit(80).onSnapshot(s => { S.weeks = s.docs.map(d => Object.assign({id: d.id}, d.data())).filter(x => x.kind === 'weekly').sort((a, b) => String(b.week).localeCompare(String(a.week))); softRender(); }, () => {}));
  unsubs.push(U().collection('settings').doc('connections').onSnapshot(s => { S.conn = Object.assign({novahub: true, vortex: true}, s.data() || {}); softRender(); }, () => {}));
  unsubs.push(U().collection('settings').doc('status').onSnapshot(s => { S.status = s.data() || {}; softRender(); }, () => {}));
}
let evUnsub = null;
function listenEvents() {
  if (evUnsub) { evUnsub(); unsubs = unsubs.filter(f => f !== evUnsub); }
  evUnsub = U().collection('events').orderBy('at', 'desc').limit(S.evLimit).onSnapshot(s => {
    if (S.evInit) signal(s.docChanges().filter(c => c.type === 'added' && recent(c.doc.data())).map(c => Object.assign({id: c.doc.id}, c.doc.data())));
    S.evInit = true; S.events = s.docs.map(d => Object.assign({id: d.id}, d.data())); softRender();
  }, () => {});
  unsubs.push(evUnsub);
}
/* Llega algo nuevo de tus apps: la señal viaja de la app → al cerebro → al núcleo */
function signal(items) {
  items.slice(0, 6).forEach((e, i) => setTimeout(() => {
    S.fresh.add(e.id); setTimeout(() => S.fresh.delete(e.id), 5000);
    for (const b of S.brains) if (eventsOf(b).some(x => x.id === e.id)) setTimeout(() => vizBurst(b.id), 1200);
  }, i * 450));
}
function vizBurst(bid) { for (const g of [S.gv, S.lgv]) if (g && g.alive()) g.burst(S.lgv === g ? 'core' : 'b:' + bid); }
async function seedBrains() {
  let old = []; try { old = JSON.parse(localStorage.getItem('nb_brains') || '[]') || []; } catch {}
  const list = DEFAULT_BRAINS.map(b => Object.assign({}, b));
  for (const o of old) if (o && o.id && !list.some(b => b.id === o.id)) list.push({id: o.id, name: o.name || 'Cerebro', icon: 'brain', color: COLORS.includes(o.color) ? o.color : '#9a7bff', desc: '', sources: [], toVortex: false, order: list.length});
  const batch = db.batch(); for (const b of list) batch.set(U().collection('brains').doc(b.id), Object.assign(b, {owner: firstName(), createdAt: Date.now()}), {merge: true}); await batch.commit();
}
async function migrateLocal() {
  if (localStorage.getItem('nb3_migrated_' + S.user.uid)) return; localStorage.setItem('nb3_migrated_' + S.user.uid, '1');
  let n = 0;
  for (const b of S.brains) { let arr = []; try { arr = JSON.parse(localStorage.getItem('nb_notes_' + b.id) || '[]'); } catch {} for (const x of arr) if (x && x.id && x.text) { await U().collection('brains').doc(b.id).collection('notes').doc(String(x.id)).set(Object.assign({kind: 'nota'}, x), {merge: true}); n++; } }
  if (n) toast(`Pasé ${n} notas de la versión anterior a tu cerebro`);
}
const brainRef = id => U().collection('brains').doc(id);
const saveBrain = (id, patch) => brainRef(id).set(Object.assign({}, patch, {owner: firstName()}), {merge: true});

/* ═══════════ Hojas ═══════════ */
const sheetOpen = () => $('#sheet').classList.contains('on');
function openSheet(html) { $('#sheet').innerHTML = '<button class="ibt sx" data-act="closeSheet" aria-label="Cerrar">' + ic('x') + '</button>' + html; $('#back').classList.add('on'); $('#sheet').classList.add('on'); $('#sheet').scrollTop = 0; setTimeout(() => { const t = $('#sheet textarea, #sheet input'); if (t && innerWidth > 720) t.focus(); }, 300); }
function closeSheet() { $('#back').classList.remove('on'); $('#sheet').classList.remove('on'); stopMic(); }
let T = null; // borrador de enseñanza
function teachSheet(note) {
  const b = brain(); T = note ? {id: note.id, bid: b.id, kind: note.kind || 'nota', master: !!note.master, author: note.author || '', text: note.text || '', tags: (note.tags || []).join(', ')} : {bid: S.view === 'brain' || S.view === 'ask' ? b.id : (T && T.bid) || b.id, kind: 'nota', master: false, author: '', text: '', tags: ''};
  paintTeach();
}
function paintTeach() {
  const b = brain(T.bid);
  openSheet(`<h2>${T.id ? 'Editar enseñanza' : 'Enseñar algo'}</h2><div class="sub">Lo que le enseñas lo toma en cuenta al aprender y al responderte.</div>
    ${T.id ? '' : `<div class="lbl">A qué cerebro</div><div class="chips">${S.brains.map(x => `<button class="chip ${x.id === T.bid ? 'on' : ''}" data-tb="${x.id}" style="${x.id === T.bid ? 'border-color:' + x.color : ''}">${ic(x.icon)}${esc(x.name)}</button>`).join('')}</div>`}
    <div class="lbl">Qué es</div><div class="chips">${KIND.map(([k, t]) => `<button class="chip ${T.kind === k ? 'on' : ''}" data-tk="${k}">${t}</button>`).join('')}</div>
    <div class="field" ${T.kind === 'trader' ? '' : 'hidden'} id="authorF"><label for="tAuthor">Trader o fuente</label><input class="inp" id="tAuthor" maxlength="60" placeholder="Nombre del trader, canal o curso" value="${esc(T.author)}"></div>
    <div class="field"><label for="tText">${T.kind === 'trader' ? 'Su estrategia (puedes pegar la transcripción de un video)' : T.kind === 'regla' ? 'Tu regla' : T.kind === 'leccion' ? 'Qué aprendiste' : T.kind === 'estrategia' ? 'Tu estrategia' : 'Texto'}</label>
      <textarea class="inp" id="tText" rows="6" placeholder="${T.kind === 'regla' ? 'Ej.: No abro operación si el precio está debajo de la nube de Nova Nexus.' : T.kind === 'trader' ? 'Pega aquí lo que explica: entradas, salidas, stop, indicadores…' : T.kind === 'leccion' ? 'Ej.: Perdí en SOL por entrar antes del cierre de vela de 4h.' : 'Escribe o dicta…'}">${esc(T.text)}</textarea></div>
    <div class="row" style="margin-top:10px"><button class="chip" data-act="mic" data-target="tText">${ic('mic')}Dictar</button><button class="chip" data-act="distill" id="distillBtn" ${T.text.length > 400 ? '' : 'hidden'}>${ic('wand')}Resumir en reglas con IA</button>${T.id ? '' : `<button class="chip" data-act="pick" data-drop="${T.bid}">${ic('upload')}Mejor subir un archivo</button>`}</div>
    <div class="field"><label for="tTags">Etiquetas (opcional)</label><input class="inp" id="tTags" placeholder="btc, 4h, riesgo" value="${esc(T.tags)}"></div>
    <div style="margin-top:8px"><button class="set" data-act="tmaster"><span class="bd"><b>Regla maestra</b><small>Siempre la toma en cuenta${b.toVortex ? ' (también la IA de VORTEX)' : ''}, y te avisa si algo la rompe.</small></span><span class="toggle sw lg ${T.master ? 'on' : ''}"></span></button></div>
    <div class="row" style="margin-top:18px"><button class="btn" data-act="closeSheet">Cancelar</button><button class="btn pri" style="flex:1" data-act="saveNote">${ic('check', 2.2)}Guardar</button></div>`);
}
function readTeach() { if (!T || !$('#tText')) return; T.text = $('#tText').value; T.tags = $('#tTags').value; if ($('#tAuthor')) T.author = $('#tAuthor').value; }
async function saveNote() {
  readTeach(); const text = T.text.trim(); if (!text) { toast('Escribe algo primero'); return; }
  const now = Date.now(), id = T.id || uid(), ref = U().collection('brains').doc(T.bid).collection('notes').doc(String(id));
  const doc = {id: String(id), text, kind: T.kind, master: T.master, author: T.kind === 'trader' ? T.author.trim() : '', tags: T.tags.split(',').map(s => s.trim()).filter(Boolean).slice(0, 10), updatedAt: now};
  if (!T.id) Object.assign(doc, {createdAt: now, pinned: false});
  ref.set(doc, {merge: true}).catch(() => toast('No se pudo guardar; revisa tu conexión'));
  const bid = T.bid; closeSheet(); toast(T.id ? 'Actualizado' : 'Aprendido. Lo tomará en cuenta'); if (!T.id) vizBurst(bid); T = null;
}
async function distill() {
  readTeach(); const btn = $('#distillBtn'); if (!btn) return; btn.disabled = true; btn.innerHTML = ic('wand') + 'Resumiendo…';
  try { const r = await L.chat(L.distillMessages(T.text, T.author), {maxTokens: 900, temperature: .3}); T.text = r.text; if (T.kind === 'nota') T.kind = 'estrategia'; paintTeach(); toast('Listo: revisa y guarda'); }
  catch { btn.disabled = false; btn.innerHTML = ic('wand') + 'Resumir en reglas con IA'; toast('La IA no respondió; inténtalo de nuevo'); }
}
function newBrainSheet() {
  T = {nb: true, icon: 'brain', color: COLORS[S.brains.length % COLORS.length]};
  const free = botsSeen().filter(x => !S.brains.some(q => isBot(q) && q.bot.id === x.id));
  openSheet(`<h2>Nuevo cerebro</h2><div class="sub">Cada cerebro aprende de lo que tú elijas y se entrena con sus propias enseñanzas y archivos. Todos alimentan al núcleo.</div>
    <div class="field"><label for="nbName">Nombre</label><input class="inp" id="nbName" maxlength="40" placeholder="Ej.: Scalping, Clientes, Salud…"></div>
    <div class="field"><label for="nbDesc">De qué trata (opcional, ayuda a acomodar archivos)</label><input class="inp" id="nbDesc" maxlength="140"></div>
    <div class="lbl">Aprende de</div><div class="chips"><button class="chip" data-nbs="novahub">Nova Hub</button><button class="chip" data-nbs="vortex">VORTEX</button></div>
    ${botsSeen().length ? `<div class="lbl">O hazlo el cerebro de un bot de Nova Bot Lab</div><div class="chips">${free.map(x => `<button class="chip" data-act="botBrain" data-bot="${esc(x.id)}" data-botname="${esc(x.name)}">${ic('bot')}${esc(x.name)}</button>`).join('') || '<span class="hint">Todos tus bots ya tienen cerebro.</span>'}</div><p class="hint">${ic('info')}Los cerebros de bot se guardan juntos en la carpeta «Bots». Aprenden de sus experimentos y lo mejoran solos cada noche.</p>` : ''}
    <div class="row" style="margin-top:20px"><button class="btn" data-act="closeSheet">Cancelar</button><button class="btn pri" style="flex:1" data-act="createBrain">${ic('plus', 2.2)}Crear</button></div>`);
}
async function createBrain() {
  const name = $('#nbName').value.trim(); if (!name) { toast('Ponle un nombre'); return; }
  const id = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) + '-' + Date.now().toString(36).slice(-4);
  const sources = [...document.querySelectorAll('[data-nbs].on')].map(b => b.dataset.nbs);
  await saveBrain(id, {name, desc: $('#nbDesc').value.trim(), icon: T.icon, color: T.color, sources, toVortex: false, order: S.brains.length, createdAt: Date.now()});
  closeSheet(); go('brain', {brain: id}); toast('Cerebro creado: ya aparece en tu grafo');
}
function feedMenu() {
  const tgt = S.view === 'brain' ? S.cur : 'auto';
  openSheet(`<h2>¿Qué le das a tu cerebro?</h2><div class="sub">Todo lo que le das lo hace crecer y lo vuelve más listo.</div>
    <div class="tiles">
      <button class="tile" data-act="teach">${ic('learn')}<div><b>Enseñar algo</b><br><small>Una regla, estrategia, idea o lección</small></div></button>
      <button class="tile" data-act="pick" data-drop="${tgt}">${ic('upload')}<div><b>Subir archivos</b><br><small>PDF, Word, textos o imágenes${tgt === 'auto' ? ': yo los acomodo' : ''}</small></div></button>
      <button class="tile" data-go="ias">${ic('spark')}<div><b>Mis IAs</b><br><small>Lo que avanzas con Claude, ChatGPT y Gemini</small></div></button>
      <button class="tile" data-act="newBrain">${ic('brain')}<div><b>Nuevo cerebro</b><br><small>Para entrenarlo de otra forma</small></div></button>
    </div>`);
}
function moveSheet(nid, from) {
  const n = notesOf(from).find(x => x.id === nid); if (!n) return;
  openSheet(`<h2>Mover a otro cerebro</h2><div class="sub">${isFile(n) ? 'El archivo, su resumen y su texto' : 'Esta enseñanza'} se pasan al cerebro que elijas.</div>
    <div class="chips">${S.brains.filter(b => b.id !== from).map(b => `<button class="chip" data-act="moveTo" data-nid="${esc(nid)}" data-from="${esc(from)}" data-to="${b.id}" style="border-color:${b.color}55">${ic(b.icon)}${esc(b.name)}</button>`).join('')}</div>
    <div class="row" style="margin-top:18px"><button class="btn" data-act="closeSheet">Cancelar</button></div>`);
}
async function moveNote(nid, from, to) {
  const n = notesOf(from).find(x => x.id === nid); if (!n) return;
  const src = U().collection('brains').doc(from), dst = U().collection('brains').doc(to);
  try {
    let fd = null; if (isFile(n)) { const s = await src.collection('files').doc(nid).get(); fd = s.exists ? s.data() : null; }
    const doc = Object.assign({}, n); delete doc.id;
    await dst.collection('notes').doc(nid).set(Object.assign(doc, {id: nid, updatedAt: Date.now()}));
    if (fd) await dst.collection('files').doc(nid).set(fd);
    await src.collection('notes').doc(nid).delete(); if (fd) src.collection('files').doc(nid).delete().catch(() => {});
    for (const j of S.ing) if (j.nid === nid) j.bid = to; paintIngest();
    closeSheet(); toast('Movido a «' + (brain(to) || {}).name + '»'); vizBurst(to);
  } catch { toast('No se pudo mover; revisa tu conexión'); }
}
async function viewFile(nid, bid) {
  const n = notesOf(bid).find(x => x.id === nid); if (!n) return; const f = n.file || {};
  openSheet(`<h2 style="word-break:break-word">${esc(f.name || 'Archivo')}</h2><div class="sub mono">${esc([fileExt(n), f.pages ? f.pages + ' págs' : '', f.size ? Ingest.size(f.size) : '', 'guardado ' + ago(n.createdAt)].filter(Boolean).join(' · '))}</div>
    ${f.thumb ? `<img class="bigthumb" src="${esc(f.thumb)}" alt="">` : ''}
    <div class="lbl">Lo que aprendió</div><div class="panel pad">${md(fileSummary(n))}</div>
    <div class="lbl">Contenido</div><div class="fullfile" id="fullFile"><span class="dots"><i></i><i></i><i></i></span></div>
    <div class="row" style="margin-top:16px"><button class="btn" data-act="closeSheet">Cerrar</button><button class="btn" data-act="dlFile" data-nid="${esc(nid)}" data-bid="${esc(bid)}">${ic('down')}Descargar texto</button></div>`);
  try {
    const s = await U().collection('brains').doc(bid).collection('files').doc(nid).get(), c = s.exists ? s.data().content || '' : '';
    const el = $('#fullFile'); if (el) el.textContent = c ? (c.length > 60000 ? c.slice(0, 60000) + '\n\n… (sigue en «Descargar texto»)' : c) : (f.kind === 'image' ? 'Es una imagen: se guardó su miniatura como referencia.' : 'Este archivo no tenía texto que leer.');
    S.lastFile = {name: f.name, content: c};
  } catch { const el = $('#fullFile'); if (el) el.textContent = 'No pude cargar el contenido.'; }
}

/* ═══════════ Alimentar con archivos ═══════════ */
let pickTarget = 'auto';
function pickFiles(target) { if (!S.user) return toast('Entra con Google primero'); pickTarget = target || 'auto'; const i = $('#fileIn'); i.value = ''; i.click(); }
async function feedFiles(list, target) {
  if (!S.user || !S.brains.length) { toast('Entra con Google primero'); return; }
  const files = [...(list || [])].filter(f => f && f.name); if (!files.length) return;
  if (window.MisIAs && files.some(MisIAs.esIA)) return MisIAs.importar(files.filter(MisIAs.esIA)); // la descarga de ChatGPT, Claude o Gemini
  closeSheet();
  const jobs = files.map(f => ({id: uid(), f, name: f.name, size: f.size, kind: Ingest.kindOf(f), st: 'en fila'}));
  S.ing = S.ing.filter(j => j.st !== 'listo' && j.st !== 'error').concat(jobs); paintIngest();
  for (const j of jobs) await processJob(j, target);
}
async function processJob(j, target) {
  try {
    j.st = 'leyendo'; paintIngest();
    const ex = await Ingest.extract(j.f); j.ex = ex; j.thumb = ex.thumb;
    const forced = target && target !== 'auto' && S.brains.some(b => b.id === target) ? target : null;
    const cands = forced ? S.brains : regular();
    let d = null;
    if (ex.text && ex.text.length > 40) { j.st = 'pensando'; paintIngest(); try { d = await Ingest.digest(L, cands, j.f, ex, forced, firstName()); } catch {} }
    j.d = d;
    const bid = forced || (d && d.brain) || Ingest.guess(cands, j.f.name, ex.text) || null;
    if (!bid) { j.st = 'elegir'; paintIngest(); return; }
    saveJob(j, bid);
  } catch (e) { j.st = 'error'; j.msg = e && e.message ? e.message : 'No pude leerlo'; paintIngest(); }
}
function saveJob(j, bid) {
  const id = uid(), now = Date.now(), ex = j.ex, f = j.f;
  const summary = (j.d && j.d.summary) || Ingest.fallbackSummary(f, ex) || (ex.kind === 'image' ? '- Imagen guardada como referencia visual.' : '- Archivo guardado (sin texto que leer).');
  const note = {id, kind: 'archivo', text: `«${f.name}»\n${summary}`, master: false, author: '', tags: (j.d && j.d.tags) || [], pinned: false, createdAt: now, updatedAt: now,
    file: {name: f.name, size: f.size, type: f.type || '', kind: ex.kind, pages: ex.pages || 0, chars: (ex.text || '').length, thumb: ex.thumb && ex.thumb.length < 160000 ? ex.thumb : ''}};
  const ref = U().collection('brains').doc(bid);
  ref.collection('notes').doc(id).set(note).catch(() => { j.st = 'error'; j.msg = 'No se pudo guardar'; paintIngest(); });
  if (ex.text) ref.collection('files').doc(id).set({id, name: f.name, content: ex.text, at: now}).catch(() => {});
  j.st = 'listo'; j.bid = bid; j.nid = id; j.f = null; j.ex = null; paintIngest(); vizBurst(bid);
}
function paintIngest() {
  const el = $('#ingest'); if (!S.ing.length) { el.classList.remove('on'); return; }
  const busy = S.ing.some(j => ['en fila', 'leyendo', 'pensando'].includes(j.st)), done = S.ing.filter(j => j.st === 'listo').length, pick = S.ing.some(j => j.st === 'elegir');
  const row = j => {
    const b = j.bid && brain(j.bid);
    const st = j.st === 'listo' ? `<span class="ok">${ic('check', 2.4).replace('<svg', '<svg width="12" height="12"')}</span>Guardado en <button class="tobrain" data-act="ingMove" data-job="${j.id}" style="--c:${b ? b.color : '#7c8cff'}"><i></i>${esc(b ? b.name : '')}</button>`
      : j.st === 'elegir' ? '¿A qué cerebro va?' : j.st === 'error' ? `<span class="err">${esc(j.msg || 'Error')}</span>` : `<span class="spin"></span>${j.st === 'leyendo' ? 'Leyendo…' : j.st === 'pensando' ? 'La IA lo resume y elige cerebro…' : 'En fila…'}`;
    return `<div class="ing">${fthumb({thumb: j.thumb, name: j.name}, j.kind)}<div class="bd"><b>${esc(j.name)}</b><small>${st}</small>${j.st === 'elegir' ? `<div class="pick">${S.brains.map(x => `<button class="chip tiny" data-act="ingPick" data-job="${j.id}" data-bid="${x.id}" style="border-color:${x.color}66">${esc(x.name)}</button>`).join('')}</div>` : ''}</div></div>`;
  };
  el.innerHTML = `<div class="ing-h"><span class="tg t-fl">${ic('upload')}</span><b>${busy ? 'Alimentando tu cerebro…' : pick ? 'Falta elegir cerebro' : 'Listo: tu cerebro lo aprendió'}</b><small>${done}/${S.ing.length}</small><button class="mini" data-act="ingClose" aria-label="Cerrar">${ic('x')}</button></div><div class="ing-l">${S.ing.map(row).join('')}</div>`;
  el.classList.add('on');
  clearTimeout(S.ingT); if (!busy && !pick) S.ingT = setTimeout(() => { S.ing = []; paintIngest(); }, 8000);
}

/* ═══════════ Aprender ═══════════ */
async function learnNow() {
  const b = brain(); if (S.busy) return; S.busy = true; render(true);
  try {
    const r = await L.chat(L.learnMessages(b, notesOf(b.id), eventsOf(b), firstName()), {maxTokens: 1500, timeout: 120000});
    await saveBrain(b.id, {learned: {text: r.text, at: Date.now(), by: 'app · ' + r.model, events: eventsOf(b).length, notes: notesOf(b.id).length}});
    toast(b.toVortex ? 'Aprendido. VORTEX lo recibe en la próxima sincronización' : 'Aprendido'); vizBurst(b.id);
  } catch { toast('La IA gratuita no respondió; inténtalo en un momento'); }
  S.busy = false; render(true);
}

/* ═══════════ Dictado por voz ═══════════ */
let rec = null;
function stopMic() { if (rec) { try { rec.stop(); } catch {} rec = null; } document.querySelectorAll('.rec').forEach(x => x.classList.remove('rec')); }
function mic(btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast('Tu navegador no permite dictar'); return; }
  if (rec) { stopMic(); return; }
  const el = $('#' + btn.dataset.target); if (!el) return; const base = el.value ? el.value.replace(/\s*$/, ' ') : '';
  rec = new SR(); rec.lang = 'es-MX'; rec.continuous = true; rec.interimResults = true; btn.classList.add('rec');
  const VL = window.VozLimpia; let said = '';
  rec.onresult = e => { said = VL ? VL.fromResults(e.results) : Array.from(e.results).map(r => r[0].transcript).join(''); el.value = base + said; el.dispatchEvent(new Event('input', {bubbles: true})); };
  rec.onend = () => { if (VL && said) { el.value = base + (VL.clean(said) || said); el.dispatchEvent(new Event('input', {bubbles: true})); } stopMic(); }; rec.onerror = () => stopMic(); rec.start();
}

/* ═══════════ Espacio de trabajo ═══════════
   Ribbon · Explorador (árbol de cerebros y carpeta de bots) · Pestañas · Vista central · Panel derecho · Barra de estado.
   En celular: barra superior, cajones laterales y barra inferior. */
const STAGES = [[1, 'Semilla'], [3, 'Despertando'], [5, 'Conectando'], [8, 'Consciente'], [12, 'Sabio'], [17, 'Trascendente']];
const mobile = () => innerWidth <= 900;
const SUBS = [['resumen', 'Resumen', 'net'], ['teach', 'Enseñanzas', 'learn'], ['files', 'Archivos', 'file'], ['memories', 'Recuerdos', 'clock'], ['learned', 'Lo que sabe', 'wand'], ['ask', 'Chat', 'chat'], ['config', 'Ajustes', 'gear']];
const SUBMAP = {graph: 'resumen', teach: 'teach', files: 'files', memories: 'memories', learned: 'learned', ask: 'ask', config: 'config'};
const VIEWS = {graph: ['Grafo', 'net'], memories: ['Recuerdos', 'clock'], ask: ['Preguntar', 'chat'], settings: ['Ajustes', 'gear'], bots: ['Bots', 'folder'], week: ['Repaso semanal', 'target'], ias: ['Mis IAs', 'spark']};
const UI = (() => { try { return JSON.parse(localStorage.getItem('nb5_ui') || '{}'); } catch { return {}; } })();
UI.tabs = Array.isArray(UI.tabs) && UI.tabs.length ? UI.tabs : [{k: 'graph'}]; UI.ti = Math.min(UI.ti || 0, UI.tabs.length - 1);
UI.open = UI.open || {bots: false}; UI.rp = UI.rp !== false; UI.exp = UI.exp !== false; UI.hide = UI.hide || []; UI.gctl = !!UI.gctl;
const saveUI = () => { try { localStorage.setItem('nb5_ui', JSON.stringify(UI)); } catch {} };
const tab = () => UI.tabs[UI.ti] || UI.tabs[0];
function syncView() { const t = tab(); S.view = t.k === 'brain' ? 'brain' : t.k; if (t.id) S.cur = t.id; S.tab = t.sub || 'resumen'; }
function go(v, opts) {
  opts = opts || {}; if (v === 'home') v = 'graph';
  const id = v === 'brain' ? (opts.brain || S.cur) : null, sub = v === 'brain' ? (SUBMAP[opts.tab] || opts.tab || null) : null;
  let i = UI.tabs.findIndex(t => t.k === v && (v !== 'brain' || t.id === id));
  if (i < 0) { if (mobile()) { UI.tabs[UI.ti] = {k: v, id: id || undefined, sub: sub || 'resumen'}; i = UI.ti; } else { UI.tabs.splice(UI.ti + 1, 0, {k: v, id: id || undefined, sub: sub || 'resumen'}); i = UI.ti + 1; } }
  else if (sub) UI.tabs[i].sub = sub;
  UI.ti = i; if (id) { S.cur = id; localStorage.setItem('nb3_cur', id); }
  S.f = {kind: 'all', q: '', app: 'all', fam: opts.fam || ''}; saveUI(); syncView();
  document.body.classList.remove('d-exp', 'd-rp'); $('#main').scrollTop = 0; render();
}
function closeTab(i) { UI.tabs.splice(i, 1); if (!UI.tabs.length) UI.tabs = [{k: 'graph'}]; if (UI.ti >= i) UI.ti = Math.max(0, UI.ti - 1); saveUI(); syncView(); render(); }
function setSub(sub) { tab().sub = sub; S.f = {kind: 'all', q: '', app: 'all', fam: ''}; saveUI(); syncView(); $('#main').scrollTop = 0; render(); }

/* ── Datos globales ── */
function globalStats() {
  const G = window.BrainGraphs; let xp = 0; const per = {};
  for (const b of S.brains) { const st = G.stats(notesOf(b.id), eventsOf(b), b.learned); per[b.id] = st; xp += st.xp; }
  const level = Math.floor(Math.sqrt(xp / 40)) + 1, lo = (level - 1) ** 2 * 40, hi = level ** 2 * 40;
  let stage = STAGES[0][1]; for (const [l, n] of STAGES) if (level >= l) stage = n;
  const next = (STAGES.find(s => s[0] > level) || [])[1] || '';
  const notes = Object.values(S.notes).flat(), evs = allEvents(), wk = Date.now() - 7 * 864e5, tOf = x => x.at || x.updatedAt || x.createdAt || 0;
  return {xp, level, stage, next, per, progress: Math.min(1, (xp - lo) / Math.max(1, hi - lo)), toNext: Math.max(0, hi - xp), notes, evs,
    neurons: notes.length + evs.length, week: notes.filter(n => tOf(n) >= wk).length + evs.filter(e => tOf(e) >= wk).length, files: notes.filter(isFile).length};
}
const appTag = a => { const x = APP[a] || {s: '?'}; return `<span class="tg ${({novahub: 't-nh', vortex: 't-vx', inkbot: 't-ib', ias: 't-ia'})[a] || 't-nb'}">${x.s}</span>`; };
const ring = (p, c, s) => `<svg viewBox="0 0 54 54" width="${s || 54}" height="${s || 54}"><circle cx="27" cy="27" r="23" fill="none" stroke="#2b2b30" stroke-width="4"/><circle cx="27" cy="27" r="23" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(p * 144.5).toFixed(1)} 144.5" transform="rotate(-90 27 27)"/></svg>`;

/* ── Grafo: datos ── */
const SRC_C = {novahub: '#c9694b', vortex: '#5464d8', inkbot: '#b04b39', ias: '#1f9d7c'};
function graphData(only) {
  const G = window.BrainGraphs, nodes = [], links = [], seen = new Set(), now = Date.now();
  const add = n => { if (seen.has(n.id)) return false; seen.add(n.id); nodes.push(n); return true; };
  const brains = only ? [brain(only)] : S.brains;
  if (!only) add({id: 'core', type: 'core', label: 'Neural Brain', color: '#a99bff'});
  if (!only && brains.some(isBot)) { add({id: 'f:bots', type: 'folder', label: 'Bots', color: '#8b7cf6', parent: 'core'}); links.push({s: 'core', t: 'f:bots', k: 'folder'}); }
  if (!only) for (const a of ['novahub', 'vortex', 'inkbot', 'ias']) { const users = brains.filter(b => !isBot(b) && (b.sources || []).includes(a)); if (!users.length) continue; add({id: 'src:' + a, type: 'src', label: APP[a].n, color: SRC_C[a], ref: {kind: 'src', app: a}}); users.forEach(b => links.push({s: 'src:' + a, t: 'b:' + b.id, k: 'src'})); }
  const tags = new Map();
  for (const b of brains) {
    const bid = only ? 'core' : 'b:' + b.id;
    add({id: bid, type: 'brain', label: b.name, color: b.color, parent: only ? null : isBot(b) ? 'f:bots' : 'core', ref: {kind: 'brain', id: b.id}});
    if (!only) links.push({s: isBot(b) ? 'f:bots' : 'core', t: bid, k: isBot(b) ? 'brain' : 'core'});
    const notes = notesOf(b.id).slice().sort((x, y) => (y.updatedAt || y.createdAt || 0) - (x.updatedAt || x.createdAt || 0)).slice(0, only ? 200 : 120);
    const evs = eventsOf(b).slice().sort((x, y) => (y.at || 0) - (x.at || 0)).slice(0, only ? 120 : isBot(b) ? 18 : 60);
    for (const h of G.hubs(notes, evs)) {
      const hid = 'h:' + b.id + ':' + h.key; add({id: hid, type: 'hub', label: h.name, color: b.color, parent: bid, ref: {kind: 'hub', id: b.id, key: h.key}}); links.push({s: bid, t: hid, k: 'brain'});
      for (const it of h.items) {
        const ev = !!it.app && !it.kind, id = ev ? 'e:' + it.id : 'n:' + it.id, t = it.at || it.createdAt || it.updatedAt || 0;
        const isNew = add({id, leaf: true, type: ev ? 'event' : isFile(it) ? 'file' : 'note', label: ev ? (it.title || it.type) : isFile(it) ? (it.file || {}).name : String(it.text || '').split('\n')[0].slice(0, 60), color: b.color, parent: hid, t, master: !!it.master, fresh: now - t < 2 * 864e5, ref: ev ? {kind: 'event', id: it.id} : {kind: 'note', id: it.id, bid: b.id}});
        links.push({s: hid, t: id, k: isNew ? 'hub' : 'cross'});
        if (!ev) for (const tg of (it.tags || []).slice(0, 4)) { const k = String(tg).toLowerCase(); (tags.get(k) || tags.set(k, []).get(k)).push(id); }
      }
    }
  }
  for (const ids of tags.values()) for (let i = 1; i < Math.min(ids.length, 4); i++) links.push({s: ids[i - 1], t: ids[i], k: 'cross'});
  return {nodes, links};
}
function graphSig() { return S.brains.map(b => b.id + ':' + b.color + ':' + notesOf(b.id).length + ':' + eventsOf(b).length).join('|'); }
function openNode(n) {
  if (!n || !n.ref) { if (n && n.type === 'folder') go('bots'); else if (n && n.type === 'core') S.gv && S.gv.fit(); return; }
  const r = n.ref;
  if (r.kind === 'brain') go('brain', {brain: r.id, tab: 'resumen'});
  else if (r.kind === 'hub') go('brain', {brain: r.id, tab: r.key === 'nt:archivo' ? 'files' : r.key.startsWith('nt:') ? 'teach' : 'memories', fam: r.key.startsWith('ev:') ? r.key.slice(3) : ''});
  else if (r.kind === 'note') notePreview(r.id, r.bid);
  else if (r.kind === 'event') eventPreview(r.id);
  else if (r.kind === 'src') { go('memories'); S.f.app = r.app; render(); }
}
function peek(n, e) {
  const el = $('#peek'); if (!n || mobile()) { el.classList.remove('on'); return; }
  const r = n.ref || {}; let ty = '', title = n.label || '', body = '', foot = '';
  if (n.type === 'core') { const g = globalStats(); ty = 'Núcleo'; body = `Se alimenta de ${S.brains.length} cerebros. Nivel ${g.level} · ${g.stage}.`; foot = `${g.neurons} neuronas`; }
  else if (r.kind === 'brain') { const b = brain(r.id), st = BrainGraphs.stats(notesOf(b.id), eventsOf(b), b.learned); ty = isBot(b) ? 'Cerebro de bot' : 'Cerebro'; body = b.desc || ''; foot = `NV ${st.level} · ${st.neurons} neuronas · +${st.week} esta semana`; }
  else if (n.type === 'folder') { ty = 'Carpeta'; body = botBrains().map(b => b.bot.name).join(', '); foot = botBrains().length + ' bots'; }
  else if (r.kind === 'hub') { ty = 'Grupo · ' + (brain(r.id) || {}).name; foot = 'Clic para abrirlo'; }
  else if (r.kind === 'src') { ty = 'Fuente'; body = 'Manda recuerdos a sus cerebros cada pocas horas.'; foot = S.status[r.app] ? 'Sincronizó ' + ago(S.status[r.app].at) : ''; }
  else if (r.kind === 'note') { const x = notesOf(r.bid).find(q => q.id === r.id) || {}; ty = isFile(x) ? 'Archivo' : (KIND_NAME[x.kind || 'nota'] || 'Nota'); body = isFile(x) ? fileSummary(x) : x.text; foot = (brain(r.bid) || {}).name + ' · ' + ago(x.updatedAt || x.createdAt); }
  else if (r.kind === 'event') { const x = allEvents().find(q => q.id === r.id) || {}; ty = 'Recuerdo · ' + ((APP[x.app] || {}).n || x.app); title = capital(x.act || '') + ' ' + (x.type || ''); body = x.title || ''; foot = x.at ? dayLabel(x.at) + ' · ' + hhmm(x.at) : ''; }
  el.style.setProperty('--c', n.color); el.innerHTML = `<div class="ty"><i></i>${esc(ty)}</div><b>${esc(title)}</b>${body ? `<p>${esc(String(body).slice(0, 320))}</p>` : ''}${foot ? `<small>${esc(foot)}</small>` : ''}`;
  const x = Math.min(innerWidth - 300, e.clientX + 16), y = Math.min(innerHeight - el.offsetHeight - 20, e.clientY + 14); el.style.left = x + 'px'; el.style.top = y + 'px'; el.classList.add('on');
}

/* ═══════════ Render ═══════════ */
let rT = 0;
function softRender() { clearTimeout(rT); rT = setTimeout(() => render(true), 80); }
function render(soft) {
  if (!S.ready) return;
  document.body.classList.toggle('out', !S.user);
  if (!S.user) { welcome(); bootDone(); return; }
  if (!S.brains.length) { $('#main').innerHTML = '<div class="skel">Cargando tus cerebros…</div>'; chrome(); return; }
  bootDone(); syncView(); if (S.view === 'brain' && !S.brains.some(b => b.id === tab().id)) { closeTab(UI.ti); return; }
  chrome();
  const m = $('#main'), keep = m.scrollTop, act = document.activeElement, focus = act && act.id && m.contains(act) ? act.id : null, val = focus && act.value, sel = focus && act.selectionStart;
  if (soft && S.view === 'graph' && S.gv && S.gv.alive()) { if (S.gsig !== graphSig()) { S.gsig = graphSig(); S.gv.setData(graphData()); } const t = $('#gCount'); if (t) t.textContent = gCount(); return; }
  if (soft && S.view === 'brain' && S.tab === 'ask' && $('#chatLog')) { paintChat(); return; }
  if (soft && S.view === 'ask' && $('#chatLog')) { paintChat(); return; }
  if (soft && S.view === 'brain' && S.tab === 'resumen' && S.lgv && S.lgv.alive() && S.lsig === tab().id + graphSig()) return;
  m.innerHTML = `<div class="view">${({graph: graphView, brain: brainView, bots: botsView, memories: memoriesView, ask: askView, settings: settingsView, week: weekView, ias: () => window.MisIAs ? MisIAs.view() : ''})[S.view]()}</div>`;
  if (soft) { m.firstElementChild.style.animation = 'none'; m.scrollTop = keep; }
  if (focus && $('#' + focus)) { const el = $('#' + focus); el.focus(); if (val != null && el.value !== val) el.value = val; try { el.setSelectionRange(sel, sel); } catch {} }
  afterRender();
}
function afterRender() {
  GraphView.sweep(); if (S.gv && !S.gv.alive()) S.gv = null; if (S.lgv && !S.lgv.alive()) S.lgv = null;
  const gb = $('#gBox'); if (gb && !gb.dataset.on) { gb.dataset.on = 1; S.gsig = graphSig(); S.gv = GraphView.mount(gb, graphData(), {hidden: UI.hide, onOpen: openNode, onHover: peek, onTime: t => { const el = $('#gTime'); if (!el) return; el.hidden = !t; if (t) el.textContent = new Date(t).toLocaleDateString('es-MX', {day: 'numeric', month: 'short', year: 'numeric'}); }}); }
  const lb = $('#lBox'); if (lb && !lb.dataset.on) { lb.dataset.on = 1; S.lsig = tab().id + graphSig(); S.lgv = GraphView.mount(lb, graphData(tab().id), {onOpen: openNode, onHover: peek}); }
  if (S.view === 'ask' || (S.view === 'brain' && S.tab === 'ask')) { paintChat(); loadChat(brain().id); }
  const ws = $('#wkSel'); if (ws) ws.onchange = () => { S.wk = ws.value; render(true); };
  if (S.view === 'week') { const w = (S.weeks || []).find(x => x.id === S.wk) || (S.weeks || [])[0]; if (w && !w.read) { w.read = true; U().collection('brains').doc('_core').collection('reports').doc(w.id).set({read: true}, {merge: true}).catch(() => {}); } }
}
function chrome() { ribbon(); explorer(); tabbar(); rpanel(); statusbar(); mobileBars(); document.body.classList.toggle('no-rp', !UI.rp); document.body.classList.toggle('no-exp', !UI.exp); }

/* ── Ribbon ── */
function ribbon() {
  const b = (act, i, tip, on, extra) => `<button class="rb ${on ? 'on' : ''}" ${act} data-tip="${tip}" aria-label="${tip}">${ic(i)}</button>`;
  $('#ribbon').innerHTML = b('data-act="toggleExp"', 'folder', 'Explorador', UI.exp) + b('data-go="graph"', 'net', 'Grafo de conocimiento', S.view === 'graph') + b('data-act="pal"', 'search', 'Buscar y comandos (Ctrl K)') + b('data-go="memories"', 'clock', 'Recuerdos', S.view === 'memories') + b('data-go="ask"', 'chat', 'Preguntar', S.view === 'ask') + b('data-act="pick" data-drop="auto"', 'upload', 'Subir archivos') + b('data-act="teach"', 'learn', 'Enseñar algo')
    + `<span class="sp"></span>` + b('data-go="settings"', 'gear', 'Ajustes', S.view === 'settings') + `<a class="rb" href="../mi-ia/" target="_blank" rel="noopener" data-tip="Mi IA">${ic('link')}</a>` + (S.user && S.user.photoURL ? `<img class="av" src="${esc(S.user.photoURL)}" alt="" referrerpolicy="no-referrer">` : '');
}

/* ── Explorador ── */
function explorer() {
  const per = globalStats().per, t = tab();
  const brainItem = (b, nested) => {
    const open = !!UI.open[b.id], on = S.view === 'brain' && t.id === b.id, n = notesOf(b.id), files = n.filter(isFile).length, ev = eventsOf(b).length;
    const sub = (k, label, ct) => `<button class="ti sub ${on && t.sub === k ? 'on' : ''}" data-brain="${b.id}" data-sub="${k}">${ic(SUBS.find(s => s[0] === k)[2])}<span class="nm">${label}</span>${ct != null ? `<span class="ct">${ct}</span>` : ''}</button>`;
    return `<div class="tgroup ${open ? 'open' : ''}"><button class="ti ${on && !open ? 'on' : ''} ${open ? 'open' : ''}" data-tree="${b.id}" data-drop="${b.id}" style="--c:${b.color}">${ic('chev')}<span class="dot"></span><span class="nm">${esc(isBot(b) ? b.bot.name : b.name)}</span><span class="ct">${per[b.id] ? 'NV' + per[b.id].level : ''}</span></button>
      ${open ? sub('resumen', 'Resumen') + sub('teach', 'Enseñanzas', n.length - files) + sub('files', 'Archivos', files) + sub('memories', 'Recuerdos', ev) + sub('learned', 'Lo que sabe') + sub('ask', 'Chat') : ''}</div>`;
  };
  const bots = botBrains(), bo = !!UI.open.bots;
  $('#explorer').innerHTML = `<div class="exh"><b>${esc(firstName() ? 'Cerebro de ' + firstName() : 'Neural Brain')}</b><button class="ibt" data-act="teach" title="Nueva enseñanza">${ic('edit')}</button><button class="ibt" data-act="newBrain" title="Nuevo cerebro">${ic('plus')}</button><button class="ibt" data-act="pick" data-drop="auto" title="Subir archivos">${ic('upload')}</button><button class="ibt" data-act="collapse" title="Contraer todo">${ic('x')}</button></div>
    <div class="tree">
      <button class="ti ${S.view === 'graph' ? 'on' : ''}" data-go="graph" data-drop="auto">${ic('net')}<span class="nm">Grafo de conocimiento</span></button>
      <button class="ti ${S.view === 'memories' ? 'on' : ''}" data-go="memories">${ic('clock')}<span class="nm">Recuerdos</span><span class="ct">${allEvents().length}</span></button>
      <button class="ti ${S.view === 'week' ? 'on' : ''}" data-go="week">${ic('target')}<span class="nm">Repaso semanal</span>${(S.weeks || []).some(w => !w.read) ? '<span class="ct new">nuevo</span>' : ''}</button>
      <button class="ti ${S.view === 'ias' ? 'on' : ''}" data-go="ias">${ic('spark')}<span class="nm">Mis IAs</span>${window.MisIAs && MisIAs.n() ? `<span class="ct">${MisIAs.n()}</span>` : ''}</button>
      <button class="ti ${S.view === 'ask' ? 'on' : ''}" data-go="ask">${ic('chat')}<span class="nm">Preguntar</span></button>
      <div class="tsec">Cerebros</div>
      ${regular().map(b => brainItem(b)).join('')}
      ${bots.length ? `<div class="tgroup ${bo ? 'open' : ''}"><button class="ti ${bo ? 'open' : ''} ${S.view === 'bots' ? 'on' : ''}" data-tree="bots">${ic('chev')}${ic('folder')}<span class="nm">Bots</span><span class="ct">${bots.length}</span></button>${bo ? bots.map(b => brainItem(b, true)).join('') : ''}</div>` : ''}
      <div class="tsec">Sistema</div>
      <button class="ti ${S.view === 'settings' ? 'on' : ''}" data-go="settings">${ic('gear')}<span class="nm">Ajustes</span></button>
      <a class="ti" href="../mi-ia/" target="_blank" rel="noopener">${ic('link')}<span class="nm">Mi IA</span></a>
    </div>
    <div class="exf"><button class="btn" data-act="pick" data-drop="${S.view === 'brain' ? S.cur : 'auto'}">${ic('upload')}Archivos</button><button class="btn pri" data-act="teach">${ic('plus')}Enseñar</button></div>`;
}

/* ── Pestañas ── */
function tabTitle(t) { if (t.k === 'brain') { const b = brain(t.id); return b ? (isBot(b) ? b.bot.name : b.name) : 'Cerebro'; } return (VIEWS[t.k] || [t.k])[0]; }
function tabbar() {
  $('#tabbar').innerHTML = UI.tabs.map((t, i) => { const b = t.k === 'brain' && brain(t.id); return `<div class="tab ${i === UI.ti ? 'on' : ''}" data-ti="${i}" role="tab">${b ? `<span class="dot" style="--c:${b.color}"></span>` : ic((VIEWS[t.k] || [0, 'file'])[1])}<span class="nm">${esc(tabTitle(t))}</span><button class="x" data-close="${i}" aria-label="Cerrar pestaña">${ic('x')}</button></div>`; }).join('')
    + `<button class="ibt" data-act="newTab" title="Nueva pestaña" style="margin-left:4px">${ic('plus')}</button><span class="sp"></span><button class="ibt ${UI.rp ? 'on' : ''}" data-act="toggleRp" title="Panel de detalles">${ic('info')}</button>`;
}

/* ── Panel derecho ── */
function rpanel() {
  const g = globalStats(), sIdx = STAGES.filter(s => g.level >= s[0]).length;
  const core = `<div class="rps"><h4>Núcleo</h4><div class="lvl"><div class="ring">${ring(g.progress, '#8b7cf6')}<b>${g.level}</b></div><div class="tx"><b>${esc(g.stage)}</b><small>${g.toNext} pts para el nivel ${g.level + 1}${g.next ? ' · luego «' + esc(g.next) + '»' : ''}</small></div></div>
    <div class="stg">${STAGES.map((s, i) => `<i class="${i < sIdx ? 'on' : ''}" title="${s[1]}"></i>`).join('')}</div>
    <div class="kv"><span>Neuronas</span><b>${g.neurons.toLocaleString('es-MX')}</b><span>Esta semana</span><b style="color:var(--ok)">+${g.week}</b><span>Enseñanzas</span><b>${g.notes.length - g.files}</b><span>Archivos</span><b>${g.files}</b></div></div>`;
  const max = Math.max(1, ...S.brains.map(b => (g.per[b.id] || {xp: 0}).xp));
  const list = `<div class="rps"><h4>Cerebros</h4><div class="bl">${S.brains.slice().sort((a, b) => (g.per[b.id] || {}).xp - (g.per[a.id] || {}).xp).slice(0, 9).map(b => `<button class="blr" data-brain="${b.id}" style="--c:${b.color}"><span class="dot"></span><span class="nm">${esc(isBot(b) ? b.bot.name : b.name)}</span><span class="mb"><i style="width:${((g.per[b.id] || {xp: 0}).xp / max * 100).toFixed(0)}%"></i></span><span class="ct">NV${(g.per[b.id] || {}).level || 1}</span></button>`).join('')}</div></div>`;
  const act = `<div class="rps"><h4>Actividad<span class="sp"></span><span class="live"><i></i>en vivo</span></h4><div class="act">${activity(S.view === 'brain' ? brain() : null)}</div></div>`;
  let html;
  if (S.view === 'brain') {
    const b = brain(), st = g.per[b.id] || BrainGraphs.stats(notesOf(b.id), eventsOf(b), b.learned), heads = String((b.learned || {}).text || '').split('\n').filter(l => /^#{1,4}\s/.test(l.trim())).map(l => l.replace(/^#+\s*/, '').trim());
    html = `<div class="rph"><b>${esc(isBot(b) ? b.bot.name : b.name)}</b><button class="ibt" data-act="toggleRp">${ic('x')}</button></div>
      <div class="rps"><h4>Nivel</h4><div class="lvl"><div class="ring">${ring(st.progress, b.color)}<b>${st.level}</b></div><div class="tx"><b>${st.level < 3 ? 'Recién nacido' : st.level < 6 ? 'En crecimiento' : st.level < 10 ? 'Entrenado' : 'Experto'}</b><small>${st.toNext} pts para el nivel ${st.level + 1}</small></div></div><div class="kv"><span>Neuronas</span><b>${st.neurons}</b><span>Conexiones</span><b>${st.links}</b><span>Esta semana</span><b style="color:var(--ok)">+${st.week}</b><span>Reglas maestras</span><b>${st.masters}</b></div></div>
      ${heads.length ? `<div class="rps"><h4>Esquema · Lo que sabe</h4><div class="outline">${heads.map(h => `<button data-sub="learned" data-brain="${b.id}">${esc(h)}</button>`).join('')}</div></div>` : ''}${act}`;
  } else html = `<div class="rph"><b>Detalles</b><button class="ibt" data-act="toggleRp">${ic('x')}</button></div>${core}${list}${act}`;
  $('#rpanel').innerHTML = html;
}
function activity(only) {
  const now = Date.now(), notes = only ? notesOf(only.id) : Object.values(S.notes).flat(), evs = only ? eventsOf(only) : allEvents();
  const items = evs.slice().sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 20).map(e => ({t: e.at || 0, id: e.id, e})).concat(notes.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 12).map(n => ({t: n.createdAt || n.updatedAt || 0, id: 'n:' + n.id, n}))).sort((a, b) => b.t - a.t).slice(0, 8);
  if (!items.length) return `<div class="hint">Aún sin actividad.</div>`;
  return items.map(x => x.e ? `<div class="acr ${S.fresh.has(x.id) ? 'new' : ''}">${appTag(x.e.app)}<div class="bd"><small>${esc(capital(x.e.act || ''))} ${esc(x.e.type || '')}</small><span>${esc(x.e.title || '')}</span></div><time>${agoShort(x.t)}</time></div>`
    : `<div class="acr ${S.fresh.has(x.id) ? 'new' : ''}"><span class="tg ${isFile(x.n) ? 't-fl' : 't-nb'}">${ic(isFile(x.n) ? 'file' : 'learn')}</span><div class="bd"><small>${isFile(x.n) ? 'Archivo leído' : 'Enseñanza · ' + (KIND_NAME[x.n.kind || 'nota'] || 'Nota')}</small><span>${esc(isFile(x.n) ? (x.n.file || {}).name : x.n.text)}</span></div><time>${agoShort(x.t)}</time></div>`).join('');
}

/* ── Barra de estado ── */
function statusbar() {
  const g = globalStats(), st = a => { const s = S.status[a], on = S.conn[a] !== false; return `<span title="${APP[a].n}"><i class="sd ${on && s && Date.now() - s.at < 3 * 3600e3 ? 'ok' : ''}"></i>${APP[a].n} ${on ? (s ? ago(s.at) : 'sin sincronizar') : 'en pausa'}</span>`; };
  const busy = S.ing.some(j => ['en fila', 'leyendo', 'pensando'].includes(j.st)) || S.busy;
  $('#status').innerHTML = `${st('novahub')}${st('vortex')}${busy ? `<span><i class="sd busy"></i>Aprendiendo…</span>` : ''}<span class="sp"></span><span>${g.neurons.toLocaleString('es-MX')} neuronas</span><span>${g.files} archivos</span><span>NV ${g.level} · ${esc(g.stage)}</span><span><i class="sd ok"></i>Sincronizado</span>`;
}

/* ── Celular ── */
function mobileBars() {
  const t = tab();
  $('#mtop').innerHTML = `<button class="ibt" data-act="drawerExp" aria-label="Explorador">${ic('folder')}</button><b>${esc(tabTitle(t))}</b><button class="ibt" data-act="pal" aria-label="Buscar">${ic('search')}</button><button class="ibt" data-act="drawerRp" aria-label="Detalles">${ic('info')}</button>`;
  const mb = (v, i, l) => `<button class="${S.view === v ? 'on' : ''}" data-go="${v}">${ic(i)}${l}</button>`;
  $('#mbar').innerHTML = mb('graph', 'net', 'Grafo') + `<button data-act="drawerExp">${ic('folder')}Cerebros</button><button class="plus" data-act="feedMenu" aria-label="Alimentar">${ic('plus', 2.2)}</button>` + mb('ask', 'chat', 'Preguntar') + mb('memories', 'clock', 'Recuerdos');
}

/* ── Vistas ── */
function gCount() { const g = globalStats(); return `${S.brains.length} cerebros · ${g.neurons.toLocaleString('es-MX')} neuronas · NV ${g.level} ${g.stage}`; }
function graphView() {
  const types = [['note', 'Enseñanzas'], ['file', 'Archivos'], ['event', 'Recuerdos'], ['hub', 'Grupos'], ['src', 'Fuentes de datos']];
  return `<div class="gwrap" id="gBox" data-drop="auto"><canvas aria-label="Grafo de conocimiento: arrastra para moverte, rueda para acercar, toca un nodo para abrirlo"></canvas>
    <div class="gtl"><b>Grafo de conocimiento</b><small id="gCount">${gCount()}</small></div>
    <div class="gtime" id="gTime" hidden></div>
    <div class="gctl ${UI.gctl ? '' : 'min'}"><div class="gh"><b>Vista del grafo</b><button class="ibt" data-act="animate" title="Ver cómo creció">${ic('bolt')}</button><button class="ibt" data-act="gctl" title="Opciones">${ic('gear')}</button></div>
      <div class="gb"><div class="lb">Mostrar</div>${types.map(([k, l]) => `<button class="tg2" data-hide="${k}"><span class="nm">${l}</span><span class="sw ${UI.hide.includes(k) ? '' : 'on'}"></span></button>`).join('')}
        <div class="row"><button class="btn" data-act="animate">${ic('bolt')}Ver cómo creció</button></div></div></div>
    <div class="gleg">${regular().map(b => `<button data-focus="b:${b.id}" style="--c:${b.color}"><i></i>${esc(b.name)}</button>`).join('')}${botBrains().length ? `<button data-focus="f:bots" style="--c:#8b7cf6"><i></i>Bots</button>` : ''}</div>
    <div class="gzoom"><button data-act="zin" aria-label="Acercar">${ic('plus')}</button><button data-act="zout" aria-label="Alejar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14"/></svg></button><button data-act="zfit" aria-label="Ver todo">${ic('target')}</button></div></div>`;
}
function botsView() {
  const per = globalStats().per, bots = botBrains();
  return `<div class="doc"><div class="crumb"><button data-go="graph">Neural Brain</button>${ic('chev')}<span>Bots</span></div>
    <div class="dt" style="--c:#8b7cf6"><span class="ico">${ic('folder')}</span><h1>Bots</h1></div><p class="dsub">Cada bot de Nova Bot Lab con su propio cerebro. Aprende de sus experimentos y lo mejora solo cada noche, siempre a prueba y nunca con dinero real.</p>
    <div class="list">${bots.map(b => { const st = per[b.id], ex = eventsOf(b).filter(e => e.type === 'experimento del bot').length; return `<div class="li" style="--c:${b.color}"><span class="ki" style="color:${b.color}">${ic('bot')}</span><div class="bd" data-brain="${b.id}"><b>${esc(b.bot.name)}</b><p>${ex} noches de prueba · ${eventsOf(b).length} recuerdos · ${b.learned && b.learned.at ? 'aprendió ' + ago(b.learned.at) : 'sin aprender aún'}</p><div class="meta"><span class="pill ${b.bot.auto !== false ? 'ok' : ''}">${b.bot.auto !== false ? 'Mejora automática' : 'En pausa'}</span><span class="pill">NV ${st.level}</span></div></div><div class="rt"><time>${agoShort((eventsOf(b)[0] || {}).at)}</time></div></div>`; }).join('') || `<div class="empty">${ic('bot')}<b>Aún sin bots</b></div>`}</div>
    <div class="row" style="margin-top:14px"><button class="btn" data-act="newBrain">${ic('plus')}Conectar otro bot</button></div></div>`;
}
function brainView() {
  const b = brain(), st = BrainGraphs.stats(notesOf(b.id), eventsOf(b), b.learned), n = notesOf(b.id), files = n.filter(isFile).length, evc = eventsOf(b).length;
  const cnt = {teach: n.length - files, files, memories: evc};
  const srcs = (b.sources || []).map(s => APP[s] ? `<span class="pill">${appTag(s)}${APP[s].n}</span>` : '').join('') || '<span class="pill">Solo lo que le enseñas</span>';
  return `<div class="doc" style="--c:${b.color}">
    <div class="crumb"><button data-go="graph">Neural Brain</button>${ic('chev')}${isBot(b) ? `<button data-go="bots">Bots</button>${ic('chev')}` : '<span>Cerebros</span>' + ic('chev')}<span>${esc(isBot(b) ? b.bot.name : b.name)}</span></div>
    <div class="dt"><span class="ico">${ic(b.icon)}</span><h1>${esc(isBot(b) ? b.bot.name : b.name)}</h1><button class="btn" data-act="pick" data-drop="${b.id}">${ic('upload')}<span>Archivos</span></button><button class="btn pri" data-act="teach">${ic('plus')}<span>Enseñar</span></button></div>
    ${b.desc ? `<p class="dsub">${esc(b.desc)}</p>` : ''}
    <div class="props">
      <div class="pr"><span>${ic('brain')}Tipo</span><div><span class="pill">${isBot(b) ? 'Cerebro de bot · Nova Bot Lab' : 'Cerebro'}</span></div></div>
      <div class="pr"><span>${ic('link')}Aprende de</span><div>${srcs}<span class="pill">Enseñanzas y archivos</span></div></div>
      <div class="pr"><span>${ic('chart')}Nivel</span><div><span class="pill acc">NV ${st.level}</span><span class="mbar"><i style="width:${(st.progress * 100).toFixed(0)}%"></i></span><span style="color:var(--tx3);font-size:12px">${st.toNext} pts para el ${st.level + 1}</span></div></div>
      <div class="pr"><span>${ic('net')}Neuronas</span><div><span class="mono" style="font-size:12.5px">${st.neurons} · +${st.week} esta semana</span></div></div>
      <div class="pr"><span>${ic('wand')}Aprendió</span><div><span class="pill">${b.learned && b.learned.at ? ago(b.learned.at) : 'nunca'}</span><button class="btn ghost" style="height:24px;font-size:12px" data-act="learn" ${S.busy ? 'disabled' : ''}>${S.busy ? 'Aprendiendo…' : 'Aprender ahora'}</button></div></div>
      ${b.toVortex ? `<div class="pr"><span>${ic('bolt')}IA de VORTEX</span><div><span class="pill ok">Le pasa su contexto</span></div></div>` : ''}
    </div>
    <div class="dtabs">${SUBS.map(([k, t]) => `<button class="${S.tab === k ? 'on' : ''}" data-sub="${k}">${t}${cnt[k] != null ? ` <span class="ct">${cnt[k]}</span>` : ''}</button>`).join('')}</div>
    <div id="tabBody">${({resumen: resumenTab, teach: teachTab, files: filesTab, memories: () => timeline(eventsOf(b), true), learned: learnedTab, ask: chatBody, config: configTab})[S.tab](b)}</div></div>`;
}
function resumenTab(b) {
  const G = window.BrainGraphs, notes = notesOf(b.id), evs = eventsOf(b), st = G.stats(notes, evs, b.learned), hs = G.hubs(notes, evs), max = Math.max(1, ...hs.map(h => h.items.length));
  return `<div class="stats4"><div><span>Neuronas</span><b>${st.neurons}</b></div><div><span>Conexiones</span><b>${st.links}</b></div><div><span>Esta semana</span><b style="color:var(--ok)">+${st.week}</b></div><div><span>Reglas maestras</span><b>${st.masters}</b></div></div>
    <div class="h2">Grafo local <small>· arrastra, acerca y toca un nodo</small></div>
    <div class="lgraph"><div class="gwrap" id="lBox"><canvas aria-label="Grafo del cerebro ${esc(b.name)}"></canvas></div></div>
    ${isBot(b) ? botCard(b, evs) : ''}
    <div class="grid2"><div class="panel pad"><div class="h2" style="margin-top:0">Crecimiento · 30 días</div>${G.growthSVG(G.growth(notes, evs, 30), b.color)}<div class="gleg2"><span><i style="background:${b.color}"></i>Total</span><span><i class="dash"></i>Enseñanzas</span></div></div>
      <div class="panel pad"><div class="h2" style="margin-top:0">Con qué lo alimentas</div>${hs.length ? `<div class="diet">${hs.slice(0, 8).map(h => `<div class="drow"><span>${esc(h.name)}</span><div class="dbar"><i style="width:${(h.items.length / max * 100).toFixed(1)}%;background:${h.color}"></i></div><b>${h.items.length}</b></div>`).join('')}</div>` : `<div class="empty" style="padding:16px">${ic('learn')}<b>Sin datos aún</b>Enséñale algo o súbele un archivo.</div>`}</div></div>`;
}
function botCard(b, evs) {
  const ex = evs.filter(e => e.type === 'experimento del bot').sort((p, q) => (q.at || 0) - (p.at || 0)), ver = evs.filter(e => e.type === 'versión del bot').length, won = ex.filter(e => /propuesta:/.test(e.title)).length;
  return `<div class="h2">Experimentos del bot <small>· ${ex.length} noches · ${won} propuestas · ${ver} versiones</small><span class="sp"></span><span class="pill ${b.bot.auto !== false ? 'ok' : ''}">${b.bot.auto !== false ? 'Mejora automática' : 'En pausa'}</span></div>
    ${ex.length ? `<div class="list">${ex.slice(0, 6).map(e => { const lines = String(e.text || '').split('\n').filter(l => /^- /.test(l)), ok = lines.filter(l => /GANA/.test(l)).length; return `<div class="ev ${S.open.has(e.id) ? 'open' : ''}" data-ev="${esc(e.id)}"><time>${new Date(e.at).toLocaleDateString('es-MX', {day: '2-digit', month: 'short'})}</time><span class="tg" style="background:${/propuesta:/.test(e.title) ? 'var(--ok)' : 'var(--bg4)'}">${ic(/propuesta:/.test(e.title) ? 'check' : 'clock')}</span><div class="bd" data-act="expandEv"><small>${lines.length} ideas probadas · ${ok} ganaron</small><span>${esc(e.title.replace(/^.*? · /, ''))}</span><div class="more">${esc(e.text)}</div></div><span></span></div>`; }).join('')}</div>` : `<div class="hint">El reentrenamiento corre cada noche (00:17 de CDMX). Al día siguiente verás aquí qué probó y qué ganó.</div>`}`;
}
function teachTab(b) {
  const all = notesOf(b.id).filter(n => !isFile(n)), q = S.f.q.toLowerCase();
  const f = all.filter(n => (S.f.kind === 'all' || (S.f.kind === 'master' ? n.master : (n.kind || 'nota') === S.f.kind)) && (!q || (n.text + ' ' + (n.author || '') + ' ' + (n.tags || []).join(' ')).toLowerCase().includes(q)))
    .sort((a, c) => (c.master ? 1 : 0) - (a.master ? 1 : 0) || (c.updatedAt || c.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
  const cnt = k => k === 'all' ? all.length : k === 'master' ? all.filter(n => n.master).length : all.filter(n => (n.kind || 'nota') === k).length;
  return `${b.toVortex ? `<div class="callout">${ic('info')}<span><b>Conectado a la IA de VORTEX.</b> Tus reglas maestras, estrategias y lo que aprende de ti se usan en «Analizar gráfico» y en el «Briefing del día».</span></div>` : ''}
    <div class="tb"><label class="srch">${ic('search')}<input id="noteQ" placeholder="Filtrar enseñanzas…" value="${esc(S.f.q)}" autocomplete="off"></label><button class="btn pri" data-act="teach">${ic('plus')}Nueva</button></div>
    <div class="fil">${[['all', 'Todo'], ['master', 'Reglas maestras'], ...KIND].map(([k, t]) => cnt(k) || k === 'all' ? `<button class="fc ${S.f.kind === k ? 'on' : ''}" data-kind="${k}">${t}<span class="ct">${cnt(k)}</span></button>` : '').join('')}</div>
    ${f.length ? `<div class="list">${f.map(noteRow).join('')}</div>` : `<div class="empty">${ic('learn')}<b>${all.length ? 'Nada con ese filtro' : 'Enséñale algo'}</b>${all.length ? '' : 'Una regla, una estrategia, la explicación de un trader o una lección.'}</div>`}`;
}
function noteRow(n) {
  const k = n.kind || 'nota', lines = String(n.text || '').split('\n'), title = lines[0].slice(0, 140), rest = lines.slice(1).join('\n').trim() || (lines[0].length > 140 ? lines[0].slice(140) : '');
  return `<div class="li ${n.master ? 'master' : ''} ${S.open.has(n.id) ? 'open' : ''}" data-note="${esc(n.id)}"><span class="ki">${ic(n.master ? 'star' : 'learn')}</span>
    <div class="bd" data-act="expand"><b>${esc(title)}</b>${rest ? `<p>${esc(rest)}</p>` : ''}<div class="meta">${n.master ? '<span class="kd mst">Maestra</span>' : ''}<span class="kd ${k}">${KIND_NAME[k] || k}</span>${n.author ? `<span class="kd">${esc(n.author)}</span>` : ''}${(n.tags || []).slice(0, 5).map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div></div>
    <div class="rt"><time>${agoShort(n.updatedAt || n.createdAt)}</time><div class="acts"><button class="ibt ${n.master ? 'gold' : ''}" data-act="master" title="Regla maestra">${ic('star')}</button><button class="ibt" data-act="editNote" title="Editar">${ic('edit')}</button><button class="ibt" data-act="moveNote" title="Mover">${ic('move')}</button><button class="ibt" data-act="delNote" title="Olvidar">${ic('trash')}</button></div></div></div>`;
}
function fthumb(f, kind) { f = f || {}; kind = kind || f.kind; return `<span class="fth">${f.thumb ? `<img src="${esc(f.thumb)}" alt="" loading="lazy">` : ic(kind === 'image' ? 'img' : 'file')}<em>${esc((f.name || '').split('.').pop().slice(0, 4).toUpperCase())}</em></span>`; }
const fileExt = n => ((n.file || {}).name || '').split('.').pop().slice(0, 4).toUpperCase();
function filesTab(b) {
  const all = notesOf(b.id).filter(isFile).sort((a, c) => (c.createdAt || 0) - (a.createdAt || 0)), q = S.f.q.toLowerCase();
  const f = all.filter(n => !q || (n.text + ' ' + ((n.file || {}).name || '') + ' ' + (n.tags || []).join(' ')).toLowerCase().includes(q));
  return `<button class="dropz" data-act="pick" data-drop="${b.id}">${ic('upload')}<span><b>Añadir archivos a «${esc(b.name)}»</b><small>PDF, Word, textos, CSV o imágenes. Se leen en tu dispositivo, la IA saca lo importante y quedan en este cerebro. ${mobile() ? 'Toca para elegir.' : 'Arrástralos aquí o haz clic.'}</small></span></button>
    ${all.length ? `<div class="tb"><label class="srch">${ic('search')}<input id="noteQ" placeholder="Filtrar archivos…" value="${esc(S.f.q)}" autocomplete="off"></label></div>` : ''}
    ${f.length ? `<div class="list">${f.map(n => { const fl = n.file || {}; return `<div class="li ${S.open.has(n.id) ? 'open' : ''}" data-note="${esc(n.id)}">${fthumb(fl)}<div class="bd" data-act="viewFile"><b>${esc(fl.name || 'Archivo')}</b><p>${esc(fileSummary(n))}</p><div class="meta"><span class="kd archivo">${esc(fileExt(n) || 'Archivo')}</span><span class="mono" style="font-size:11px;color:var(--tx3)">${[fl.pages ? fl.pages + ' págs' : '', fl.size ? Ingest.size(fl.size) : ''].filter(Boolean).join(' · ')}</span>${(n.tags || []).slice(0, 4).map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div></div>
      <div class="rt"><time>${agoShort(n.createdAt)}</time><div class="acts"><button class="ibt" data-act="viewFile" title="Ver contenido">${ic('eye')}</button><button class="ibt" data-act="moveNote" title="Mover">${ic('move')}</button><button class="ibt" data-act="delNote" title="Olvidar">${ic('trash')}</button></div></div></div>`; }).join('')}</div>` : all.length ? `<div class="empty"><b>Nada con ese filtro</b></div>` : ''}`;
}
function timeline(evs, inBrain) {
  const app = S.f.app, q = S.f.q.toLowerCase(), fam = S.f.fam;
  const f = evs.filter(e => (!fam || BrainGraphs.family(e).n === fam) && (app === 'all' || e.app === app) && (!q || (e.title + ' ' + e.text + ' ' + e.type + ' ' + e.act).toLowerCase().includes(q)));
  const apps = [...new Set(evs.map(e => e.app))];
  let html = `<div class="tb"><label class="srch">${ic('search')}<input id="evQ" placeholder="Filtrar recuerdos…" value="${esc(S.f.q)}" autocomplete="off"></label></div><div class="fil">`;
  if (fam) html += `<button class="fc on" data-act="clearFam">${ic('x')}${esc(fam)}</button>`;
  if (apps.length > 1) html += `<button class="fc ${app === 'all' ? 'on' : ''}" data-app="all">Todo<span class="ct">${evs.length}</span></button>${apps.map(a => `<button class="fc ${app === a ? 'on' : ''}" data-app="${a}">${APP[a] ? APP[a].n : a}<span class="ct">${evs.filter(e => e.app === a).length}</span></button>`).join('')}`;
  html += '</div>';
  if (!f.length) return html + `<div class="empty">${ic('clock')}<b>${evs.length ? 'Nada con ese filtro' : 'Todavía no hay recuerdos'}</b>${evs.length ? '' : inBrain && !(brain().sources || []).length ? 'Este cerebro aprende solo de lo que le enseñas y de tus archivos.' : 'Llegan solos de tus apps cada pocas horas.'}</div>`;
  let day = '', open = false;
  for (const e of f.slice(0, 400)) {
    const d = dayLabel(e.at || 0);
    if (d !== day) { if (open) html += '</div>'; html += `<div class="day">${esc(capital(d))}</div><div class="list">`; day = d; open = true; }
    html += `<div class="ev ${S.open.has(e.id) ? 'open' : ''}" data-ev="${esc(e.id)}"><time>${hhmm(e.at)}</time>${appTag(e.app)}<div class="bd" data-act="expandEv"><small>${esc(capital(e.act || ''))} ${esc(e.type || '')}</small><span>${esc(e.title || '')}</span>${e.text && e.text !== e.title ? `<div class="more">${esc(e.text)}</div>` : ''}</div><button class="ibt" data-act="forget" title="Que lo olvide">${ic('x')}</button></div>`;
  }
  if (open) html += '</div>';
  if (S.events.length >= S.evLimit) html += `<div class="row" style="justify-content:center;margin-top:14px"><button class="btn" data-act="moreEv">Cargar recuerdos más viejos</button></div>`;
  return html;
}
function learnedTab(b) {
  const l = b.learned || {}, ev = eventsOf(b).length, nn = notesOf(b.id).length;
  return `<div class="row" style="justify-content:space-between;margin-bottom:14px"><span class="hint" style="margin:0">${ic('clock')}${l.at ? 'Aprendió ' + ago(l.at) + (l.events != null ? ` con ${l.events} recuerdos y ${l.notes} enseñanzas` : '') : 'Sin aprendizaje todavía'}${l.by ? ' · ' + esc(l.by) : ''}</span><button class="btn pri" data-act="learn" ${S.busy || (!ev && !nn) ? 'disabled' : ''}>${ic('wand')}${S.busy ? 'Aprendiendo…' : 'Aprender ahora'}</button></div>
    ${l.text ? md(l.text) : `<div class="empty">${ic('wand')}<b>Todavía no ha aprendido</b>Cuando tenga enseñanzas, archivos o recuerdos, pulsa «Aprender ahora». También aprende solo cada noche.</div>`}
    <div class="field" style="margin-top:28px"><label for="instr">Cómo quieres que te ayude este cerebro</label><textarea class="inp" id="instr" rows="4" maxlength="1500" placeholder="${b.toVortex ? 'Ej.: Sé directo. Recuérdame que no opere antes de noticias fuertes. Opero 1h y 4h con máximo 2% de riesgo.' : 'Ej.: Ayúdame a no dejar proyectos a medias y a priorizar lo importante.'}">${esc(b.instructions || '')}</textarea><span class="hint">Se guarda al salir del cuadro. Lo usa al aprender, al responderte${b.toVortex ? ' y en la IA de VORTEX' : ''}.</span></div>`;
}
function configTab(b) {
  const tg = (act, title, desc, on, extra) => `<button class="set" data-act="${act}" ${extra || ''}><span class="bd"><b>${title}</b><small>${desc}</small></span><span class="sw lg ${on ? 'on' : ''}"></span></button>`;
  return `<div class="field" style="margin-top:0"><label for="bName">Nombre</label><input class="inp" id="bName" maxlength="40" value="${esc(b.name)}"></div>
    <div class="field"><label for="bDesc">De qué trata (ayuda a acomodar tus archivos aquí)</label><input class="inp" id="bDesc" maxlength="140" value="${esc(b.desc || '')}"></div>
    <div class="lbl">Icono</div><div class="icons" style="--c:${b.color}">${BRAIN_ICONS.map(k => `<button class="${b.icon === k ? 'on' : ''}" data-icon="${k}" aria-label="${k}">${ic(k)}</button>`).join('')}</div>
    <div class="lbl">Color</div><div class="colors">${COLORS.map(c => `<button class="${b.color === c ? 'on' : ''}" style="--sw:${c}" data-color="${c}" aria-label="Color ${c}"></button>`).join('')}</div>
    <div class="sgrp"><h3>${isBot(b) ? 'Bot conectado' : 'De dónde aprende'}</h3>
    ${isBot(b) ? tg('botAuto', 'Mejorarlo solo cada noche', 'Prueba ideas con velas reales; si una versión gana fuera de muestra sin romper tus reglas maestras, se aplica a prueba en la simulación en vivo y, si rinde peor, regresa sola. Nunca opera con dinero real.', b.bot.auto !== false) + `<button class="set" data-act="botUnlink"><span class="bd"><b>Desconectar el bot</b><small>El cerebro conserva lo que aprendió.</small></span>${ic('x')}</button>`
      : ['novahub', 'vortex', 'inkbot', 'ias'].map(s => tg('src', 'Recuerdos de ' + APP[s].n, s === 'ias' ? 'Lo que avanzas con Claude, ChatGPT y Gemini.' : s === 'inkbot' ? 'Historias y reels, lo que te gusta y lo que no, cambios pedidos y vistas.' : s === 'novahub' ? 'Notas, proyectos, tareas, hábitos, recordatorios y diario.' : 'Seguimiento, alertas, ideas Long/Short, indicadores, bots y operaciones.', (b.sources || []).includes(s), `data-src="${s}"`)).join('')}</div>
    <div class="sgrp"><h3>Qué hace con lo que aprende</h3>${tg('toVortex', 'Pasárselo a la IA de VORTEX', 'Sus reglas maestras, estrategias y lo aprendido se usan en «Analizar gráfico» y el «Briefing del día». Nexus Pixel no lo toca.', b.toVortex)}${tg('autoLearn', 'Aprender solo cada noche', 'Si hubo cosas nuevas, actualiza «Lo que sabe» a las 3:20 a. m.', b.autoLearn !== false)}</div>
    <div class="row" style="margin-top:24px"><button class="btn danger" data-act="delBrain">${ic('trash')}Borrar este cerebro</button></div>`;
}
function memoriesView() {
  return `<div class="doc"><div class="crumb"><button data-go="graph">Neural Brain</button>${ic('chev')}<span>Recuerdos</span></div><div class="dt" style="--c:#8b7cf6"><span class="ico">${ic('clock')}</span><h1>Recuerdos</h1></div><p class="dsub">Lo que haces en Nova Hub, VORTEX, InkBot y tus otras IAs llega aquí solo. Toca uno para ver el detalle; con la × el cerebro lo olvida.</p>${timeline(allEvents().sort((a, b) => (b.at || 0) - (a.at || 0)), false)}</div>`;
}
/* ── Repaso semanal: 3 hallazgos que cruzan tus apps (week-review.js). Se escribe solo cada lunes. ── */
function weekView() {
  const ws = S.weeks || [], w = ws.find(x => x.id === S.wk) || ws[0], appN = a => (APP[a] || {n: 'Agenda'}).n, appC = a => (APP[a] || {c: '#3ecf8e'}).c;
  const hallazgo = h => `<article class="wk"><div class="wa">${(h.apps || []).map(a => `<span style="--c:${appC(a)}">${esc(appN(a))}</span>`).join('')}</div><h3>${esc(h.titulo)}</h3><p>${esc(h.texto)}</p>${h.accion ? `<p class="wn">${ic('check')}${esc(h.accion)}</p>` : ''}<details><summary>En qué datos se basa</summary><ul>${(h.datos || []).map(d => `<li><b>${esc(appN(d.app))}</b> ${esc(d.texto)}</li>`).join('')}</ul></details></article>`;
  return `<div class="doc"><div class="crumb"><button data-go="graph">Neural Brain</button>${ic('chev')}<span>Repaso semanal</span></div>
    <div class="dt" style="--c:#8b7cf6"><span class="ico">${ic('target')}</span><h1>Repaso semanal</h1></div><p class="dsub">Cada lunes, hasta 3 hallazgos que cruzan lo que hiciste en Nova Hub, VORTEX e InkBot.</p>
    <div class="row wkh">${ws.length ? `<select class="inp" id="wkSel" aria-label="Semana">${ws.map(x => `<option value="${esc(x.id)}" ${w && x.id === w.id ? 'selected' : ''}>${esc(String(x.title || '').replace('Repaso semanal · ', ''))}${x.partial ? ' (en curso)' : ''}</option>`).join('')}</select>` : ''}<button class="btn" data-act="weekNow" ${S.wkBusy ? 'disabled' : ''}>${ic('wand')}${S.wkBusy ? 'Revisando…' : 'Ver cómo va esta semana'}</button></div>
    ${w ? `${w.resumen ? `<p class="wr">${esc(w.resumen)}</p>` : ''}${(w.hallazgos || []).length ? w.hallazgos.map(hallazgo).join('') : `<div class="empty">${ic('target')}<b>Sin hallazgos esta semana</b>No hubo suficiente en dos apps para cruzar datos.</div>`}` : `<div class="empty">${ic('target')}<b>Tu primer repaso llega el lunes</b>Si quieres verlo ya, pulsa «Ver cómo va esta semana».</div>`}</div>`;
}
async function weekNow() {
  if (S.wkBusy) return; S.wkBusy = true; render(true);
  try {
    const now = Date.now(), from = now - 15 * 864e5, evs = (await U().collection('events').where('at', '>=', from).orderBy('at', 'desc').limit(1500).get()).docs.map(d => Object.assign({id: d.id}, d.data()));
    const core = await U().collection('brains').doc('_core').get(), g = core.exists && core.data().gcal;
    const x = await WeekReview.makeReview({events: evs.concat(...Object.values(S.ib)), now, current: true, name: firstName(), chat: L.chat, agenda: g && g.events, masters: S.brains.flatMap(b => notesOf(b.id).filter(n => n.master).map(n => n.text))});
    if (!x) toast('Esta semana todavía no hay actividad para revisar');
    else { await U().collection('brains').doc('_core').collection('reports').doc(x.id).set(Object.assign({watch: 'Repaso semanal', by: 'app', read: true, at: now}, x)); S.wk = x.id; }
  } catch (e) { console.warn(e); toast('No se pudo hacer el repaso; inténtalo en un momento'); }
  S.wkBusy = false; render(true);
}
function askView() { return `<div class="chatw">${chatInner(brain(), true)}</div>`; }
function chatBody(b) { return chatInner(b, false); }
function chatInner(b, pick) {
  const sug = b.toVortex || (b.sources || []).includes('vortex') ? ['¿Qué errores repito al operar?', '¿Estoy respetando mis reglas?', '¿En qué temporalidad me va mejor?', 'Resume mi estrategia en 5 reglas'] : (b.sources || []).includes('novahub') ? ['¿En qué he estado trabajando esta semana?', '¿Qué proyectos tengo abandonados?', '¿Qué hábitos estoy cumpliendo?', '¿Qué debería priorizar?'] : ['¿Qué sabes de mí?', 'Resume lo que te he enseñado', '¿Qué dicen mis archivos?', '¿Qué me falta enseñarte?'];
  return `<div class="chat" id="chatLog" data-b="${b.id}"></div><div class="sugg" id="sugg">${sug.map(q => `<button data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    <form class="askbar" id="askForm"><textarea id="askIn" rows="1" placeholder="Pregúntale a «${esc(b.name)}»…"></textarea><div class="row"><div class="bsel">${pick ? S.brains.map(x => `<button type="button" class="chip sm ${x.id === b.id ? 'on' : ''}" data-askbrain="${x.id}" style="--c:${x.color}"><span class="dot"></span>${esc(isBot(x) ? x.bot.name : x.name)}</button>`).join('') : `<span class="chip sm on" style="--c:${b.color}"><span class="dot"></span>${esc(b.name)}</span>`}</div><div class="row" style="flex-wrap:nowrap"><button type="button" class="ibt" data-act="mic" data-target="askIn" aria-label="Dictar">${ic('mic')}</button><button class="ibt send" aria-label="Enviar">${ic('send', 2.2)}</button></div></div></form>`;
}
async function loadChat(bid) { if (S.chatLoaded[bid]) return; S.chatLoaded[bid] = true; try { const s = await U().collection('brains').doc(bid).collection('chatHistory').orderBy('ts', 'desc').limit(40).get(); S.chats[bid] = s.docs.map(d => d.data()).reverse(); paintChat(); } catch {} }
function paintChat() {
  const log = $('#chatLog'); if (!log) return; const b = brain(log.dataset.b), arr = S.chats[b.id] || [];
  const sg = $('#sugg'); if (sg) sg.hidden = arr.length > 0;
  log.innerHTML = arr.length ? arr.map(m => m.role === 'user' ? `<div class="msg user">${esc(m.content)}</div>` : `<div class="msg ai"><span class="av">${ic('brain')}</span><div>${m.typing ? '<span class="dots"><i></i><i></i><i></i></span>' : md(m.content)}</div></div>`).join('') + `<div class="row" style="justify-content:center"><button class="btn ghost" data-act="clearChat">${ic('trash')}Borrar conversación</button></div>`
    : `<div class="chathero"><svg class="lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${P.brain}</svg><h2>Pregúntale a «${esc(b.name)}»</h2><p>Responde con lo que le enseñaste, tus archivos y tus recuerdos.</p></div>`;
}
async function ask(q) {
  q = String(q || '').trim(); if (!q || S.busy) return; const b = brain($('#chatLog') ? $('#chatLog').dataset.b : null);
  const arr = S.chats[b.id] = S.chats[b.id] || []; const um = {id: uid(), role: 'user', content: q, ts: Date.now()}; arr.push(um);
  const tm = {role: 'assistant', typing: true, content: ''}; arr.push(tm); S.busy = true; paintChat(); scrollEnd(); statusbar();
  U().collection('brains').doc(b.id).collection('chatHistory').doc(um.id).set(um).catch(() => {});
  try {
    const hist = arr.filter(m => !m.typing).slice(-9, -1).map(m => ({role: m.role, content: m.content}));
    const r = await L.chat([{role: 'system', content: L.askSystem(b, notesOf(b.id), eventsOf(b), q, firstName()) + (window.VozLimpia ? VozLimpia.HINT : '')}, ...hist, {role: 'user', content: q}], {maxTokens: 1200});
    Object.assign(tm, {id: uid(), content: r.text, ts: Date.now(), typing: false}); delete tm.typing;
    U().collection('brains').doc(b.id).collection('chatHistory').doc(tm.id).set({id: tm.id, role: 'assistant', content: tm.content, ts: tm.ts}).catch(() => {});
  } catch { Object.assign(tm, {content: '**No pude pensar ahora mismo.** La IA gratuita no respondió; inténtalo en un momento.', typing: false}); delete tm.typing; }
  S.busy = false; paintChat(); scrollEnd(); statusbar();
}
const scrollEnd = () => setTimeout(() => { const m = $('#main'); m.scrollTo({top: m.scrollHeight, behavior: 'smooth'}); }, 30);
function settingsView() {
  const u = S.user, conn = a => { const st = S.status[a], on = S.conn[a] !== false; return `<button class="set" data-act="conn" data-app="${a}">${appTag(a)}<span class="bd"><b>${APP[a].n}</b><small>${on ? (st ? `Última sincronización ${ago(st.at)} · ${st.items || 0} cosas vigiladas` : 'Conectado · esperando la primera sincronización') : 'En pausa: no se guarda nada nuevo de esta app'}</small></span><span class="sw lg ${on ? 'on' : ''}"></span></button>`; };
  return `<div class="doc"><div class="crumb"><button data-go="graph">Neural Brain</button>${ic('chev')}<span>Ajustes</span></div><div class="dt" style="--c:#8b7cf6"><span class="ico">${ic('gear')}</span><h1>Ajustes</h1></div>
    <div class="sgrp"><h3>Cuenta</h3><div class="set">${u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" width="36" height="36" style="border-radius:50%" referrerpolicy="no-referrer">` : ''}<span class="bd"><b>${esc(u.displayName || 'Tu cuenta')}</b><small>${esc(u.email || '')}</small></span><button class="btn" data-act="logout">${ic('logout')}Salir</button></div></div>
    <div class="sgrp"><h3>Fuentes de datos</h3>${conn('novahub')}${conn('vortex')}<button class="set" data-go="ias">${appTag('ias')}<span class="bd"><b>Claude, ChatGPT y Gemini</b><small>${(S.ia || []).length ? `${S.ia.length} conversaciones · última ${ago(S.ia[0].at)}` : 'Conéctalas para que guarden aquí en qué vas y qué te falta.'}</small></span>${ic('chev')}</button><p class="hint">El conector corre en el servidor cada pocas horas aunque tengas todo cerrado y busca tu cuenta por este mismo correo de Google. No cambia nada en esas apps.</p></div>
    <div class="sgrp"><h3>Archivos</h3><button class="set" data-act="pick" data-drop="auto"><span class="bd"><b>Subir archivos</b><small>PDF, Word (.docx), textos, CSV, código e imágenes de hasta 40 MB. Se leen en tu dispositivo; se guardan el texto, un resumen y una miniatura en el cerebro que toca (el archivo original no se sube).</small></span>${ic('upload')}</button></div>
    <div class="sgrp"><h3>Atajos</h3><div class="set"><span class="bd"><b>Buscar y comandos</b><small>Abre cualquier cerebro, enseñanza, archivo o recuerdo, o ejecuta una acción.</small></span><span class="pill mono">Ctrl K</span></div><div class="set"><span class="bd"><b>Enseñar algo</b><small>Nueva enseñanza en el cerebro abierto.</small></span><span class="pill mono">Ctrl N</span></div></div>
    <div class="sgrp"><h3>Tu IA personal y tu guía</h3><a class="set" href="../mi-ia/" target="_blank" rel="noopener" style="color:inherit"><span class="bd"><b>Mi IA</b><small>Su propia app: platica con tu IA personal, que usa todos tus cerebros, tus apps, tu agenda y tus bots.</small></span>${ic('link')}</a>
      <div class="set"><span class="bd"><b>Zelda</b><small>Tu agente personal: te explica cada cosa y hace un recorrido guiado.</small></span><button class="btn" data-act="neuraOpen">Hablar</button></div>
      <button class="set" data-act="neuraOn"><span class="bd"><b>Mostrar a Zelda</b><small>Se asoma en la orilla de la pantalla.</small></span><span class="sw lg ${!window.Neura || Neura.cfg().on ? 'on' : ''}"></span></button>
      <button class="set" data-act="neuraTips"><span class="bd"><b>Consejos de vez en cuando</b><small>Se asoma con un tip según dónde estés.</small></span><span class="sw lg ${!window.Neura || Neura.cfg().tips ? 'on' : ''}"></span></button></div>
    <div class="sgrp"><h3>Icono de la app</h3><div class="appicons">${APP_ICONS.map((nm, i) => `<button class="aic ${curIcon() === i + 1 ? 'on' : ''}" data-appicon="${i + 1}" aria-label="Icono ${nm}"><img src="${iconSrc(i + 1, 192)}" alt="" loading="lazy"><span>${nm}</span></button>`).join('')}</div><p class="hint">Si ya la instalaste en tu celular, desinstálala y vuelve a instalarla para ver el icono nuevo.</p></div>
    <div class="sgrp"><h3>Tus datos</h3><button class="set" data-act="export"><span class="bd"><b>Descargar todo mi cerebro</b><small>Un archivo con tus cerebros, enseñanzas, resúmenes de archivos, lo aprendido y tus recuerdos recientes.</small></span>${ic('down')}</button><a class="set" href="legacy.html" style="color:inherit"><span class="bd"><b>Versión anterior</b><small>La interfaz vieja, por si necesitas algo de ahí.</small></span>${ic('back')}</a></div>
    <p class="hint mono" style="text-align:center;margin-top:30px">Neural Brain 5.0</p></div>`;
}

/* ── Bienvenida ── */
function welcome() {
  const w = $('#welcome'); if (w.dataset.on) return; w.dataset.on = 1;
  const demo = {nodes: [{id: 'core', type: 'core', label: 'Neural Brain', color: '#a99bff'}], links: []}, cols = ['#6d8dff', '#ff9a5a', '#f2c46d', '#2bd4a4', '#9a7bff'], names = ['Trading', 'Vida y proyectos', 'Tatuaje', 'IA y tecnología', 'Bots'];
  names.forEach((nm, i) => { demo.nodes.push({id: 'b' + i, type: 'brain', label: nm, color: cols[i], parent: 'core'}); demo.links.push({s: 'core', t: 'b' + i, k: 'core'}); for (let h = 0; h < 3; h++) { demo.nodes.push({id: `h${i}${h}`, type: 'hub', color: cols[i], parent: 'b' + i}); demo.links.push({s: 'b' + i, t: `h${i}${h}`}); for (let k = 0; k < 6 + (i * 3 + h) % 7; k++) { demo.nodes.push({id: `l${i}${h}${k}`, type: 'note', leaf: true, color: cols[i], parent: `h${i}${h}`}); demo.links.push({s: `h${i}${h}`, t: `l${i}${h}${k}`}); } } });
  w.innerHTML = `<div class="gwrap" id="wBox"><canvas></canvas></div><div class="wcard"><svg class="lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${P.net}</svg><h1>Neural Brain</h1><p>Tu segundo cerebro. Un grafo de conocimiento que aprende de lo que le enseñas, de tus archivos y de lo que haces en Nova Hub, VORTEX e InkBot.</p>
    <button class="gbtn" data-act="login"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Entrar con Google</button><small>Usa la misma cuenta de Nova Hub y VORTEX: así se conectan solas.</small></div>`;
  GraphView.mount($('#wBox'), demo, {});
}

/* ── Previsualizaciones ── */
function notePreview(nid, bid) {
  const n = notesOf(bid).find(x => x.id === nid); if (!n) return; if (isFile(n)) return viewFile(nid, bid);
  const b = brain(bid);
  openSheet(`<div class="crumb" style="margin-bottom:8px"><span style="color:${b.color}">●</span>${esc(b.name)}${ic('chev')}${KIND_NAME[n.kind || 'nota'] || 'Nota'}</div><h2>${esc(String(n.text || '').split('\n')[0].slice(0, 120))}</h2>
    <div class="sub">${n.master ? 'Regla maestra · ' : ''}${ago(n.updatedAt || n.createdAt)}${(n.tags || []).length ? ' · ' + n.tags.map(t => '#' + esc(t)).join(' ') : ''}</div><div class="md" style="white-space:pre-wrap">${esc(n.text)}</div>
    <div class="row" style="margin-top:18px"><button class="btn" data-act="closeSheet">Cerrar</button><span style="flex:1"></span><button class="btn" data-brain="${bid}">${ic('brain')}Abrir cerebro</button><button class="btn pri" data-act="editFromPreview" data-nid="${esc(nid)}" data-bid="${esc(bid)}">${ic('edit')}Editar</button></div>`);
}
function eventPreview(id) {
  const e = allEvents().find(x => x.id === id); if (!e) return;
  openSheet(`<div class="crumb" style="margin-bottom:8px">${appTag(e.app)} ${esc((APP[e.app] || {}).n || e.app)}${ic('chev')}${esc(capital(e.act || ''))} ${esc(e.type || '')}</div><h2>${esc(e.title || '')}</h2><div class="sub">${esc(dayLabel(e.at))} · ${hhmm(e.at)}</div>${e.text && e.text !== e.title ? `<div class="md" style="white-space:pre-wrap">${esc(e.text)}</div>` : ''}<div class="row" style="margin-top:18px"><button class="btn" data-act="closeSheet">Cerrar</button></div>`);
}

/* ── Paleta de comandos ── */
let PAL = {q: '', i: 0, items: []};
const nrm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function palItems(q) {
  const cmds = [['Enseñar algo', 'learn', () => teachSheet(), 'Ctrl N'], ['Subir archivos', 'upload', () => pickFiles(S.view === 'brain' ? S.cur : 'auto')], ['Nuevo cerebro', 'plus', () => newBrainSheet()], ['Abrir grafo de conocimiento', 'net', () => go('graph')], ['Ver cómo creció el cerebro', 'bolt', () => { go('graph'); setTimeout(() => S.gv && S.gv.animate(), 300); }], ['Preguntar', 'chat', () => go('ask')], ['Recuerdos', 'clock', () => go('memories')], ['Repaso semanal', 'target', () => go('week')], ['Mis IAs: Claude, ChatGPT y Gemini', 'spark', () => go('ias')], ['Ajustes', 'gear', () => go('settings')], ['Aprender ahora (cerebro abierto)', 'wand', () => learnNow()]].map(([t, i, f, hk]) => ({g: 'Comandos', t, i, f, hk}));
  const brs = S.brains.map(b => ({g: 'Cerebros', t: isBot(b) ? b.bot.name : b.name, sub: isBot(b) ? 'Bot' : '', c: b.color, f: () => go('brain', {brain: b.id})}));
  let all = cmds.concat(brs);
  if (q) {
    for (const b of S.brains) for (const n of notesOf(b.id)) all.push({g: isFile(n) ? 'Archivos' : 'Enseñanzas', t: isFile(n) ? (n.file || {}).name : String(n.text || '').split('\n')[0].slice(0, 90), sub: b.name, i: isFile(n) ? 'file' : 'learn', s: n.text, f: () => notePreview(n.id, b.id)});
    for (const e of allEvents().slice(0, 600)) all.push({g: 'Recuerdos', t: e.title || e.type, sub: (APP[e.app] || {}).n, i: 'clock', s: e.text, f: () => eventPreview(e.id)});
    const w = nrm(q).split(/\s+/).filter(Boolean);
    all = all.map(x => { const h = nrm(x.t), hs = nrm(x.s || ''); let sc = 0; for (const k of w) { const p = h.indexOf(k); if (p >= 0) sc += 10 - Math.min(8, p / 4); else if (hs.includes(k)) sc += 2; else return null; } return Object.assign(x, {sc: sc + (x.g === 'Comandos' || x.g === 'Cerebros' ? 3 : 0)}); }).filter(Boolean).sort((a, b) => b.sc - a.sc);
  }
  return all.slice(0, 40);
}
function openPal() { const p = $('#pal'); p.hidden = false; p.innerHTML = `<div class="pin">${ic('search')}<input id="palIn" placeholder="Busca un cerebro, enseñanza, archivo, recuerdo o comando…" autocomplete="off"><kbd>Esc</kbd></div><div class="pl" id="palL"></div><div class="pf"><span><kbd>↑↓</kbd>moverse</span><span><kbd>↵</kbd>abrir</span><span><kbd>Esc</kbd>cerrar</span></div>`; $('#back').classList.add('on'); PAL = {q: '', i: 0, items: []}; paintPal(); setTimeout(() => $('#palIn').focus(), 20); }
function closePal() { $('#pal').hidden = true; if (!sheetOpen()) $('#back').classList.remove('on'); }
function paintPal() {
  PAL.items = palItems(PAL.q); let g = '';
  $('#palL').innerHTML = PAL.items.map((x, i) => { const h = x.g !== g ? `<div class="pg">${x.g}</div>` : ''; g = x.g; return h + `<button class="po ${i === PAL.i ? 'on' : ''}" data-pi="${i}">${x.c ? `<span class="dot" style="--c:${x.c}"></span>` : ic(x.i || 'file')}<span class="nm">${esc(x.t)}${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span>${x.hk ? `<span class="hk">${x.hk}</span>` : ''}</button>`; }).join('') || `<div class="empty">Sin resultados</div>`;
  const on = $('#palL .po.on'); if (on) on.scrollIntoView({block: 'nearest'});
}
function runPal(i) { const x = PAL.items[i]; if (!x) return; closePal(); x.f(); }
/* ═══════════ Eventos ═══════════ */
document.addEventListener('click', async e => {
  if (e.target.id === 'back') { if (!$('#pal').hidden) closePal(); else closeSheet(); return; }
  if ((document.body.classList.contains('d-exp') || document.body.classList.contains('d-rp')) && e.target.id === 'center') { document.body.classList.remove('d-exp', 'd-rp'); return; }
  const t = e.target.closest('[data-close],[data-ti],[data-pi],[data-tree],[data-hide],[data-focus],[data-sub],[data-appicon],[data-go],[data-brain],[data-act],[data-kind],[data-app],[data-q],[data-askbrain],[data-tb],[data-tk],[data-icon],[data-color],[data-nbs]');
  if (!t) return;
  if (t.tagName === 'A') return;
  const d = t.dataset;
  if (d.close != null) { e.stopPropagation(); closeTab(+d.close); return; }
  if (d.ti != null) { UI.ti = +d.ti; saveUI(); syncView(); render(); return; }
  if (d.pi != null) { runPal(+d.pi); return; }
  if (d.tree) { const k = d.tree; UI.open[k] = !UI.open[k]; saveUI(); if (k === 'bots') { if (UI.open[k]) go('bots'); else explorer(); } else if (UI.open[k] || !(S.view === 'brain' && S.cur === k)) go('brain', {brain: k}); else explorer(); return; }
  if (d.hide) { UI.hide = UI.hide.includes(d.hide) ? UI.hide.filter(x => x !== d.hide) : UI.hide.concat(d.hide); saveUI(); t.querySelector('.sw').classList.toggle('on'); if (S.gv) S.gv.setHidden(UI.hide); return; }
  if (d.focus) { if (S.gv) S.gv.focus(d.focus); return; }
  if (d.brain && d.sub) { if (sheetOpen()) closeSheet(); return go('brain', {brain: d.brain, tab: d.sub}); }
  if (d.sub) { setSub(d.sub); return; }
  if (d.go) { if (sheetOpen()) closeSheet(); return go(d.go); }
  if (d.brain) { if (sheetOpen()) closeSheet(); return go('brain', {brain: d.brain}); }
  if (d.appicon) { applyIcon(+d.appicon, true); toast('Icono «' + APP_ICONS[+d.appicon - 1] + '» listo'); render(true); return; }
  if (d.kind) { S.f.kind = d.kind; render(true); return; }
  if (d.app && !d.act) { S.f.app = d.app; render(true); return; }
  if (d.q) return ask(d.q);
  if (d.askbrain) { S.cur = d.askbrain; localStorage.setItem('nb3_cur', S.cur); render(); return; }
  if (d.tb) { readTeach(); T.bid = d.tb; paintTeach(); return; }
  if (d.tk) { readTeach(); T.kind = d.tk; paintTeach(); return; }
  if (d.nbs) { t.classList.toggle('on'); return; }
  if (d.icon) { saveBrain(S.cur, {icon: d.icon}); return; }
  if (d.color) { saveBrain(S.cur, {color: d.color}); return; }
  const note = t.closest('[data-note]'), nid = note && note.dataset.note, b = brain();
  switch (d.act) {
    case 'login': {
      if (window.self !== window.top) { toast('Abre Neural Brain en una pestaña nueva para iniciar sesión'); break; }
      const pr = new firebase.auth.GoogleAuthProvider(); pr.setCustomParameters({prompt: 'select_account'});
      try { await firebase.auth().signInWithPopup(pr); }
      catch (er) { const c = er && er.code; toast(c === 'auth/popup-blocked' ? 'El navegador bloqueó la ventana: permite ventanas emergentes para este sitio' : c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request' ? 'Inicio de sesión cancelado' : c === 'auth/unauthorized-domain' ? 'Este dominio no está autorizado en Firebase' : 'No se pudo iniciar sesión (' + (c || 'error') + ')'); }
      break; }
    case 'logout': if (confirm('¿Cerrar sesión en Neural Brain?')) { await firebase.auth().signOut(); } break;
    case 'teach': if (!S.user || !S.brains.length) return; teachSheet(); break;
    case 'feedMenu': if (!S.user || !S.brains.length) return; feedMenu(); break;
    case 'weekNow': weekNow(); break;
    case 'pick': pickFiles(d.drop || (S.view === 'brain' ? S.cur : 'auto')); break;
    case 'pal': document.body.classList.remove('d-exp', 'd-rp'); openPal(); break;
    case 'toggleExp': UI.exp = !UI.exp; saveUI(); chrome(); break;
    case 'toggleRp': if (mobile()) document.body.classList.remove('d-rp'); else { UI.rp = !UI.rp; saveUI(); chrome(); } break;
    case 'drawerExp': document.body.classList.toggle('d-exp'); document.body.classList.remove('d-rp'); break;
    case 'drawerRp': document.body.classList.toggle('d-rp'); document.body.classList.remove('d-exp'); break;
    case 'collapse': UI.open = {}; saveUI(); explorer(); break;
    case 'newTab': go('graph'); break;
    case 'gctl': UI.gctl = !UI.gctl; saveUI(); t.closest('.gctl').classList.toggle('min', !UI.gctl); break;
    case 'animate': if (S.gv) S.gv.animate(7000); break;
    case 'zin': if (S.gv) S.gv.zoom(1.25); break;
    case 'zout': if (S.gv) S.gv.zoom(.8); break;
    case 'zfit': if (S.gv) S.gv.fit(); break;
    case 'closeSheet': closeSheet(); break;
    case 'saveNote': saveNote(); break;
    case 'distill': distill(); break;
    case 'tmaster': readTeach(); T.master = !T.master; t.querySelector('.toggle').classList.toggle('on', T.master); break;
    case 'mic': mic(t); break;
    case 'expand': note.classList.toggle('open'); S.open.has(nid) ? S.open.delete(nid) : S.open.add(nid); break;
    case 'master': { const n = notesOf(b.id).find(x => x.id === nid); if (n) U().collection('brains').doc(b.id).collection('notes').doc(nid).set({master: !n.master, updatedAt: Date.now()}, {merge: true}); break; }
    case 'editNote': { const n = notesOf(b.id).find(x => x.id === nid); if (n) teachSheet(n); break; }
    case 'editFromPreview': { S.cur = d.bid; const n = notesOf(d.bid).find(x => x.id === d.nid); if (n) teachSheet(n); break; }
    case 'moveNote': moveSheet(nid, b.id); break;
    case 'moveTo': moveNote(d.nid, d.from, d.to); break;
    case 'viewFile': viewFile(nid, b.id); break;
    case 'dlFile': { const f = S.lastFile || {}; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([f.content || ''], {type: 'text/plain;charset=utf-8'})); a.download = (f.name || 'archivo').replace(/\.[^.]+$/, '') + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); break; }
    case 'delNote': { const n = notesOf(b.id).find(x => x.id === nid); if (confirm(isFile(n) ? '¿Que este cerebro olvide este archivo?' : '¿Que este cerebro olvide esta enseñanza?')) { U().collection('brains').doc(b.id).collection('notes').doc(nid).delete(); if (isFile(n)) U().collection('brains').doc(b.id).collection('files').doc(nid).delete().catch(() => {}); } break; }
    case 'expandEv': { const ev = t.closest('[data-ev]'), id = ev.dataset.ev; ev.classList.toggle('open'); S.open.has(id) ? S.open.delete(id) : S.open.add(id); break; }
    case 'forget': { const id = t.closest('[data-ev]').dataset.ev; if (!confirm('¿Que tu cerebro olvide este recuerdo?')) break; if ((S.ia || []).some(x => x.id === id)) { MisIAs.olvidar(id); break; } const ibb = Object.keys(S.ib || {}).find(k => S.ib[k].some(x => x.id === id)); (ibb ? U().collection('brains').doc(ibb).collection('inkbot') : U().collection('events')).doc(id).delete(); break; }
    case 'moreEv': S.evLimit += 600; listenEvents(); toast('Cargando más recuerdos…'); break;
    case 'learn': learnNow(); break;
    case 'src': { const s = d.src, cur = new Set(b.sources || []); cur.has(s) ? cur.delete(s) : cur.add(s); saveBrain(b.id, {sources: [...cur]}); break; }
    case 'toVortex': saveBrain(b.id, {toVortex: !b.toVortex}); toast(!b.toVortex ? 'VORTEX lo recibe en la próxima sincronización (en unas horas)' : 'Ya no se le pasa a VORTEX'); break;
    case 'botAuto': saveBrain(b.id, {bot: Object.assign({}, b.bot, {auto: b.bot.auto === false})}); toast(b.bot.auto === false ? 'Lo mejorará cada noche' : 'Mejora automática en pausa'); break;
    case 'botUnlink': if (confirm('¿Desconectar el bot de este cerebro? Lo aprendido se conserva.')) saveBrain(b.id, {kind: 'normal', bot: null}); break;
    case 'autoLearn': saveBrain(b.id, {autoLearn: b.autoLearn === false}); break;
    case 'delBrain': if (confirm(`¿Borrar el cerebro «${b.name}» y todo lo que le enseñaste (incluidos sus archivos)? Tus recuerdos de las apps no se borran.`)) { const ns = await U().collection('brains').doc(b.id).collection('notes').get(), fs = await U().collection('brains').doc(b.id).collection('files').get().catch(() => ({docs: []})); const batch = db.batch(); ns.docs.concat(fs.docs).slice(0, 480).forEach(x => batch.delete(x.ref)); batch.delete(U().collection('brains').doc(b.id)); await batch.commit(); closeTab(UI.ti); toast('Cerebro borrado'); } break;
    case 'newBrain': newBrainSheet(); break;
    case 'createBrain': createBrain(); break;
    case 'botBrain': { const id = 'bot-' + d.bot; await saveBrain(id, {name: 'Bot · ' + d.botname, kind: 'bot', bot: {id: d.bot, name: d.botname, auto: true}, icon: 'bot', color: '#9a7bff', desc: `Cerebro del bot «${d.botname}»: aprende de cada experimento y lo mejora solo cada noche.`, sources: ['vortex'], toVortex: false, autoLearn: true, order: S.brains.length, createdAt: Date.now()}); closeSheet(); go('brain', {brain: id}); toast('Cerebro del bot creado en la carpeta «Bots»'); break; }
    case 'conn': { const a = d.app; U().collection('settings').doc('connections').set({[a]: S.conn[a] === false}, {merge: true}); break; }
    case 'clearChat': { if (!confirm('¿Borrar esta conversación?')) break; const bid = $('#chatLog').dataset.b, s = await U().collection('brains').doc(bid).collection('chatHistory').get(); const batch = db.batch(); s.docs.forEach(x => batch.delete(x.ref)); await batch.commit(); S.chats[bid] = []; paintChat(); break; }
    case 'export': exportAll(); break;
    case 'neuraOpen': if (window.Neura) Neura.open(); break;
    case 'neuraOn': if (window.Neura) { Neura.set({on: !Neura.cfg().on}); render(true); } break;
    case 'neuraTips': if (window.Neura) { Neura.set({tips: !Neura.cfg().tips}); render(true); } break;
    case 'clearFam': S.f.fam = ''; render(true); break;
    case 'ingPick': { const j = S.ing.find(x => x.id === d.job); if (j && j.ex) saveJob(j, d.bid); break; }
    case 'ingMove': { const j = S.ing.find(x => x.id === d.job); if (j && j.nid) moveSheet(j.nid, j.bid); break; }
    case 'ingClose': S.ing = S.ing.filter(j => ['en fila', 'leyendo', 'pensando'].includes(j.st)); paintIngest(); break;
  }
});
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'noteQ' || id === 'evQ') { S.f.q = e.target.value; clearTimeout(S.qT); S.qT = setTimeout(() => render(true), 160); }
  if (id === 'palIn') { PAL.q = e.target.value; PAL.i = 0; paintPal(); }
  if (id === 'tText') { const btn = $('#distillBtn'); if (btn) btn.hidden = e.target.value.length < 400; }
  if (id === 'askIn') { e.target.style.height = 'auto'; e.target.style.height = Math.min(160, e.target.scrollHeight) + 'px'; }
});
document.addEventListener('change', e => {
  if (e.target.id === 'fileIn') { feedFiles(e.target.files, pickTarget); return; }
  const id = e.target.id, b = S.brains.find(x => x.id === S.cur); if (!b) return;
  if (id === 'instr') { saveBrain(b.id, {instructions: e.target.value.trim()}); toast('Guardado'); }
  if (id === 'bName' && e.target.value.trim()) saveBrain(b.id, {name: e.target.value.trim()});
  if (id === 'bDesc') saveBrain(b.id, {desc: e.target.value.trim()});
});
document.addEventListener('submit', e => { if (e.target.id === 'askForm') { e.preventDefault(); const i = $('#askIn'); const q = i.value; i.value = ''; i.style.height = 'auto'; stopMic(); ask(q); } });
document.addEventListener('keydown', e => {
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'k' && S.user) { e.preventDefault(); $('#pal').hidden ? openPal() : closePal(); return; }
  if (mod && e.key.toLowerCase() === 'n' && S.user && S.brains.length) { e.preventDefault(); teachSheet(); return; }
  if (!$('#pal').hidden) {
    if (e.key === 'Escape') closePal();
    else if (e.key === 'ArrowDown') { e.preventDefault(); PAL.i = Math.min(PAL.items.length - 1, PAL.i + 1); paintPal(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); PAL.i = Math.max(0, PAL.i - 1); paintPal(); }
    else if (e.key === 'Enter') { e.preventDefault(); runPal(PAL.i); }
    return;
  }
  if (e.key === 'Escape') { if (sheetOpen()) closeSheet(); document.body.classList.remove('d-exp', 'd-rp'); }
  if (e.target.id === 'askIn' && e.key === 'Enter' && !e.shiftKey && !mobile()) { e.preventDefault(); $('#askForm').requestSubmit(); }
});
let rzW = innerWidth; addEventListener('resize', () => { clearTimeout(S.rz); S.rz = setTimeout(() => { if ((rzW <= 900) !== (innerWidth <= 900)) render(); rzW = innerWidth; }, 150); });

/* ── Arrastrar y soltar archivos (sobre un cerebro del árbol o del grafo va directo a él) ── */
(function dnd() {
  let depth = 0, over = null, gTarget = null;
  const hasFiles = e => e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files');
  const label = id => { const w = $('#dzWhere'); if (!w) return; const b = id && id !== 'auto' && S.brains.find(x => x.id === id); w.textContent = b ? `a «${b.name}»` : S.view === 'brain' && !id ? `a «${brain().name}»` : '· se acomoda solo en el cerebro que toca'; };
  const setOver = (el, gid) => { if (over !== el) { if (over) over.classList.remove('drop-on'); over = el; if (el && !gid) el.classList.add('drop-on'); } gTarget = gid || null; if (S.gv) S.gv.drop(gid ? 'b:' + gid : null); label(gid || (el ? el.dataset.drop : null)); };
  const end = () => { depth = 0; document.body.classList.remove('dragging'); setOver(null); };
  addEventListener('dragenter', e => { if (!hasFiles(e) || !S.user) return; e.preventDefault(); depth++; document.body.classList.add('dragging'); });
  addEventListener('dragleave', e => { if (!hasFiles(e)) return; depth = Math.max(0, depth - 1); if (!depth) end(); });
  addEventListener('dragover', e => {
    if (!hasFiles(e) || !S.user) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy';
    const el = e.target.closest && e.target.closest('[data-drop]');
    if (el && el.id === 'gBox' && S.gv) { const n = S.gv.nodeAt(e.clientX, e.clientY), r = n && n.ref; const id = r && (r.kind === 'brain' || r.kind === 'hub') ? r.id : r && r.kind === 'note' ? r.bid : null; setOver(el, id); return; }
    setOver(el);
  });
  addEventListener('drop', e => { if (!hasFiles(e)) return; e.preventDefault(); const el = e.target.closest && e.target.closest('[data-drop]'); const tgt = gTarget || (el ? el.dataset.drop : (S.view === 'brain' ? S.cur : 'auto')); end(); if (S.user) feedFiles(e.dataTransfer.files, tgt); });
  addEventListener('paste', e => { const fs = e.clipboardData && e.clipboardData.files; if (!fs || !fs.length || !S.user) return; if (/^(INPUT|TEXTAREA)$/.test(document.activeElement && document.activeElement.tagName) && ![...fs].some(f => f.type.startsWith('image/'))) return; e.preventDefault(); feedFiles(fs, S.view === 'brain' ? S.cur : 'auto'); });
})();

async function exportAll() {
  const out = {exportado: new Date().toISOString(), cuenta: S.user.email, cerebros: S.brains.map(b => Object.assign({}, b, {enseñanzas: notesOf(b.id)})), recuerdos: S.events, misIAs: S.ia};
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], {type: 'application/json'})); a.download = 'neural-brain-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ── Carga ── */
let BOOTED = false;
function bootDone() { if (BOOTED) return; BOOTED = true; setTimeout(() => $('#boot').classList.add('off'), 150); }
setTimeout(bootDone, 7000);

/* ═══════════ Puente para Neura (neura.js) ═══════════ */
const TABS = SUBS;
window.NB = {
  signedIn: () => !!S.user,
  md, toast,
  go(v, o) { if (v === 'brain') { o = o || {}; if (!o.brain) o.brain = S.cur; } go(v, o); },
  teach() { if (S.user && S.brains.length) teachSheet(); },
  learn() { learnNow(); },
  pick() { pickFiles(S.view === 'brain' ? S.cur : 'auto'); },
  snapshot() {
    const G = window.BrainGraphs, TN = Object.fromEntries(TABS.map(t => [t[0], t[1]]));
    const where = S.view === 'brain' ? `cerebro «${(brain() || {}).name}» · ${TN[S.tab] || S.tab}` : ({graph: 'Grafo de conocimiento (inicio)', bots: 'Carpeta de bots', memories: 'Recuerdos', ask: 'Preguntar', settings: 'Ajustes', week: 'Repaso semanal', ias: 'Mis IAs (Claude, ChatGPT y Gemini)'})[S.view] || S.view;
    const st = a => a === false ? 'pausado' : 'conectado';
    return {view: S.view === 'graph' ? 'home' : S.view, tab: S.tab, where, name: firstName(), conn: {novahub: st(S.conn.novahub) + (S.status.novahub ? ', última sincronización ' + ago(S.status.novahub.at) : ', sin sincronizar aún'), vortex: st(S.conn.vortex) + (S.status.vortex ? ', última sincronización ' + ago(S.status.vortex.at) : ', sin sincronizar aún')},
      brains: S.brains.map(b => { const n = notesOf(b.id), e = eventsOf(b), x = G.stats(n, e, b.learned), h = G.hubs(n, e); return {id: b.id, name: b.name, level: x.level, notes: n.length, files: n.filter(isFile).length, masters: x.masters, events: e.length, week: x.week, sources: (b.sources || []).map(q => (APP[q] || {n: q}).n).join(' y '), toVortex: !!b.toVortex, learnedAgo: b.learned && b.learned.at ? ago(b.learned.at) : 'nunca', learned: b.learned && b.learned.text ? b.learned.text.replace(/\s+/g, ' ').slice(0, 450) : '', top: h.slice(0, 3).map(q => q.name + ' (' + q.items.length + ')').join(', ')}; })};
  }
};

try { const v = new URLSearchParams(location.search).get('view'); if (v === 'ai') location.replace('../mi-ia/'); else if (['memories', 'ask', 'settings', 'bots', 'ias'].includes(v)) { UI.tabs = [{k: 'graph'}, {k: v}]; UI.ti = 1; } } catch {}
syncView();
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
boot();
