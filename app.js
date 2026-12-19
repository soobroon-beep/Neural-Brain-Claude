'use strict';
/* ═══════════ NEURAL BRAIN 4 · tu segundo cerebro ═══════════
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
const APP = {novahub: {n: 'Nova Hub', s: 'NH', cls: 'lg-nh', chip: 'c-nh', c: '#ff8a5a'}, vortex: {n: 'VORTEX', s: 'VX', cls: 'lg-vx', chip: 'c-vx', c: '#6d7dff'}, inkbot: {n: 'InkBot', s: 'IB', cls: 'lg-ib', chip: 'c-ib', c: '#e8b64a'}};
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
const S = {user: null, ready: false, brains: [], notes: {}, events: [], ib: {}, evLimit: 600, conn: {novahub: true, vortex: true}, status: {}, chats: {}, chatLoaded: {},
  view: 'home', cur: null, tab: 'graph', f: {kind: 'all', q: '', app: 'all'}, busy: false, open: new Set(), fresh: new Set(), ing: [], sideBots: false, viz: null};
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
const eventsOf = b => b ? L.brainEvents(b, (S.ib && S.ib[b.id] ? S.events.concat(S.ib[b.id]) : S.events)) : [];
const regular = () => S.brains.filter(b => !isBot(b));
const botBrains = () => S.brains.filter(isBot);
const allEvents = () => S.events.concat(...Object.values(S.ib || {}));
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
function detach() { Object.values(ibUnsubs).forEach(f => { try { f(); } catch {} }); ibUnsubs = {}; S.ib = {}; unsubs.forEach(f => { try { f(); } catch {} }); unsubs = []; Object.values(noteUnsubs).forEach(f => { try { f(); } catch {} }); noteUnsubs = {}; S.brains = []; S.notes = {}; S.events = []; S.chats = {}; S.chatLoaded = {}; S.evInit = false; S.noteInit = {}; }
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
  listenEvents();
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
    if (S.viz) S.viz.srcBurst(e.app);
    for (const b of S.brains) if (eventsOf(b).some(x => x.id === e.id)) setTimeout(() => vizBurst(b.id), 1200);
  }, i * 450));
}
function vizBurst(bid) { if (!S.viz) return; const b = S.brains.find(x => x.id === bid); S.viz.burst(b && isBot(b) ? 'bots' : bid, 4); }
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

/* ═══════════ Render ═══════════ */
let rT = 0;
function softRender() { clearTimeout(rT); rT = setTimeout(() => render(true), 60); }
function render(soft) {
  const m = $('#main'), dock = $('#dock');
  if (!S.ready) return;
  if (!S.user) { dock.hidden = true; $('#side').innerHTML = ''; m.innerHTML = welcome(); afterRender(); bootDone(); return; }
  dock.hidden = false;
  document.querySelectorAll('#dock [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === S.view || ((S.view === 'brain' || S.view === 'bots') && b.dataset.go === 'home')));
  side();
  if (!S.brains.length) { m.innerHTML = '<div class="skel"></div>'; return; }
  bootDone();
  if (S.view === 'home' && soft && $('#nexus') && S.homeSig === homeSig()) { patchHome(); return; } // el núcleo sigue latiendo: solo se actualizan los datos
  const keepScroll = soft ? window.scrollY : 0, focus = document.activeElement && document.activeElement.id, val = focus && document.activeElement.value, sel = focus && document.activeElement.selectionStart;
  if (S.view === 'ask' && soft && $('#chatLog')) { paintChat(); return; }
  if (soft && S.view === 'brain' && S.tab === 'graph' && $('#netCv') && S.graphSig === graphSig()) return;
  m.innerHTML = `<div class="view">${({home, brain: brainView, bots: botsView, memories: memoriesView, ask: askView, settings: settingsView})[S.view]()}</div>`;
  if (soft) { m.firstElementChild.style.animation = 'none'; m.querySelectorAll('.stagger').forEach(x => x.classList.remove('stagger')); window.scrollTo(0, keepScroll); }
  if (focus && $('#' + focus)) { const el = $('#' + focus); el.focus(); if (val != null && el.value !== val) el.value = val; try { el.setSelectionRange(sel, sel); } catch {} }
  afterRender();
}
function afterRender() {
  if (window.CoreViz) CoreViz.sweep(); if (!S.viz || !S.viz.alive()) S.viz = null;
  if (window.BrainGraphs) { BrainGraphs.sweep(); mountGraphs(); }
  mountNexus();
  const seg = $('.seg'); if (seg) movePill(seg);
  if (S.view === 'ask' || (S.view === 'brain' && S.tab === 'ask')) { paintChat(); loadChat(brain().id); }
}
function movePill(seg) { const on = seg.querySelector('button.on'), pill = seg.querySelector('.pill'); if (on && pill) { pill.style.left = on.offsetLeft + 'px'; pill.style.width = on.offsetWidth + 'px'; } }
function go(v, opts) { S.view = v; if (opts && opts.brain) { S.cur = opts.brain; localStorage.setItem('nb3_cur', S.cur); } if (opts && opts.tab) S.tab = opts.tab; S.f.q = ''; window.scrollTo({top: 0}); render(); }

/* ── Barra lateral (PC) ── */
function side() {
  const s = $('#side'); if (innerWidth < 980) { s.innerHTML = ''; return; }
  const nav = (v, i, t) => `<button class="side-nav ${S.view === v || (v === 'home' && S.view === 'brain' && !isBot(brain())) ? 'on' : ''}" data-go="${v}">${ic(i)}${t}</button>`;
  const per = brainLevels(), bots = botBrains();
  const item = b => `<button class="side-nav side-brain ${S.view === 'brain' && S.cur === b.id ? 'on' : ''}" style="--c:${b.color}" data-brain="${b.id}" data-drop="${b.id}"><span class="dot"></span>${esc(b.name)}<span class="lv">NV ${per[b.id] ? per[b.id].level : 1}</span></button>`;
  s.innerHTML = `<div class="side-brand"><img class="brandimg" src="${iconSrc(curIcon(), 96)}" alt="" width="44" height="44"><div><b>Neural Brain</b><small>NÚCLEO EN LÍNEA</small></div></div>
    ${nav('home', 'net', 'Núcleo')}${nav('memories', 'clock', 'Recuerdos')}${nav('ask', 'chat', 'Preguntar')}${nav('settings', 'gear', 'Ajustes')}
    <a class="side-nav" href="../mi-ia/" target="_blank" rel="noopener"><img src="../mi-ia/icons/icon-96.png" alt="" width="20" height="20">Mi IA<span style="margin-left:auto;opacity:.5">${ic('link')}</span></a>
    <div class="side-sep">Cerebros</div>
    ${regular().map(item).join('')}
    ${bots.length ? `<button class="side-nav side-folder ${S.sideBots ? 'open' : ''} ${S.view === 'bots' ? 'on' : ''}" data-act="sideBots" style="--c:#9a7bff">${ic('folder')}Bots <span class="lv" style="margin-left:6px">${bots.length}</span><span class="chev">${ic('chev')}</span></button>
      ${S.sideBots ? `<div class="side-sub">${bots.map(item).join('')}</div>` : ''}` : ''}
    <div class="side-bottom"><button class="btn cy" data-act="pick" data-drop="${S.view === 'brain' ? S.cur : 'auto'}">${ic('upload')}Archivos</button><button class="btn pri" data-act="teach">${ic('plus', 2.2)}Enseñar</button></div>`;
}

/* ── Piezas visuales ── */
const BRAIN_ART = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M30 13c-4-4-11-3-13 2-5 0-8 5-6 9-4 3-4 9 0 12-1 5 3 9 8 9 2 4 7 5 11 2z"/><path d="M34 13c4-4 11-3 13 2 5 0 8 5 6 9 4 3 4 9 0 12 1 5-3 9-8 9-2 4-7 5-11 2z"/><path d="M22 21c3 1 5 4 4 7M17 33c4-1 7 1 8 4M42 21c-3 1-5 4-4 7M47 33c-4-1-7 1-8 4M32 15v34" opacity=".7"/><circle class="syn" cx="24" cy="27" r="1.8" fill="currentColor"/><circle class="syn" cx="40" cy="27" r="1.8" fill="currentColor"/><circle class="syn" cx="21" cy="39" r="1.8" fill="currentColor"/><circle class="syn" cx="43" cy="39" r="1.8" fill="currentColor"/><circle class="syn" cx="32" cy="32" r="2.2" fill="currentColor"/></svg>`;
let hudN = 0;
function coreNode(gs, tag) {
  const k = 'h' + (++hudN), C = 527.8;
  return `<button class="core-node" data-act="core" data-drop="auto" aria-label="Cerebro central · nivel ${gs.level}">
    <svg class="core-hud" viewBox="0 0 200 200" fill="none" aria-hidden="true"><defs><linearGradient id="cg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#39d0ff"/><stop offset=".6" stop-color="#7c6bff"/><stop offset="1" stop-color="#d45cff"/></linearGradient></defs>
      <g class="r1"><circle cx="100" cy="100" r="97" stroke="rgba(157,180,255,.4)" stroke-width="4" stroke-dasharray=".7 4.4"/></g>
      <g class="r2" stroke-linecap="round"><path d="M100 8a92 92 0 0 1 92 92" stroke="rgba(57,208,255,.75)" stroke-width="1.5"/><path d="M100 192a92 92 0 0 1-92-92" stroke="rgba(154,123,255,.75)" stroke-width="1.5"/><circle cx="100" cy="8" r="2.6" fill="#39d0ff"/><circle cx="100" cy="192" r="2.6" fill="#9a7bff"/></g>
      <circle cx="100" cy="100" r="84" stroke="rgba(255,255,255,.07)" stroke-width="3"/>
      <circle class="prog" cx="100" cy="100" r="84" stroke="url(#cg${k})" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="${(gs.progress * C).toFixed(1)} ${C}" transform="rotate(-90 100 100)" style="filter:drop-shadow(0 0 4px #39d0ff)"/>
      <g class="r3"><circle cx="100" cy="100" r="74" stroke="rgba(124,140,255,.4)" stroke-width="1" stroke-dasharray="12 6 2 6"/></g></svg>
    <span class="core-orb"><span class="core-brain">${BRAIN_ART}</span></span>
    <span class="core-tag" id="coreTag">${tag || `<b>NV ${gs.level}</b> · ${esc(gs.stage)}`}</span></button>`;
}
function brainLevels() { const G = window.BrainGraphs, o = {}; for (const b of S.brains) o[b.id] = G.stats(notesOf(b.id), eventsOf(b), b.learned); return o; }
function homeData() {
  const G = window.BrainGraphs; for (const b of S.brains) b._ev = eventsOf(b);
  const notes = Object.values(S.notes).flat(), evs = allEvents();
  const gs = CoreViz.globalStats(G, S.brains, notesOf, evs, notes);
  return {G, gs, notes, evs, nb: regular(), bots: botBrains()};
}
function homeSig() { return [S.brains.map(b => [b.id, b.name, b.color, b.icon, b.kind || '', (b.sources || []).join('+')].join(':')).join('|'), S.conn.novahub, S.conn.vortex].join('#'); }
function satNode(b, st) {
  const w = Math.min(1, (st.week || 0) / 25);
  return `<button class="sat" data-brain="${b.id}" data-drop="${b.id}" data-c="${b.color}" data-w="${w.toFixed(2)}" data-src="${(b.sources || []).join(',')}" style="--c:${b.color};--p:${st.progress.toFixed(3)}" aria-label="Cerebro ${esc(b.name)}, nivel ${st.level}">
    <span class="sat-disc">${ic(b.icon)}</span><span class="sat-lv">${st.level}</span><span class="sat-name">${esc(b.name)}<small>${st.neurons} neuronas</small></span></button>`;
}
function folderSat(bots, per) {
  const lv = Math.max(1, ...bots.map(b => per[b.id] ? per[b.id].level : 1)), wk = bots.reduce((a, b) => a + (per[b.id] ? per[b.id].week : 0), 0);
  return `<button class="sat folder" data-go="bots" data-c="#9a7bff" data-w="${Math.min(1, wk / 25).toFixed(2)}" data-src="vortex" style="--c:#9a7bff;--p:1" aria-label="Carpeta de bots: ${bots.length}">
    <span class="stack2"></span><span class="sat-disc">${ic('bot')}</span><span class="sat-lv">${bots.length}</span><span class="sat-name">Bots<small>NV ${lv} máx.</small></span></button>`;
}
function srcNode(app) {
  const a = APP[app], st = (S.status || {})[app], on = app === 'inkbot' || S.conn[app] !== false, ok = app === 'inkbot' ? (S.ib && Object.values(S.ib).some(x => x.length)) : on && st && Date.now() - st.at < 3 * 3600e3;
  return `<span class="src ${on ? '' : 'off'}" data-src="${app}" data-c="${a.c}"><span class="lg ${a.cls}">${a.s}</span>${a.n}<span class="pulse ${ok ? 'ok' : ''}"></span></span>`;
}
const clockHtml = () => { const d = new Date(); return `<b>${d.toLocaleTimeString('es-MX', {hour: '2-digit', minute: '2-digit'})}</b>${d.toLocaleDateString('es-MX', {weekday: 'short', day: 'numeric', month: 'short'}).toUpperCase()}`; };

/* ── Inicio: el núcleo ── */
function welcome() {
  return `<div class="welcome view"><div class="wcore">${coreNode({level: 1, stage: 'Semilla', progress: .35}, '<b>EN ESPERA</b>')}</div><h1>Neural Brain</h1>
    <p>Tu segundo cerebro. Un núcleo central que aprende de todos tus cerebros: lo que le enseñas, los archivos que le das y lo que haces en tus apps.</p>
    <div class="steps"><div class="glass"><span class="lg lg-nh">NH</span><span><b>Nova Hub</b> · tus notas, proyectos, tareas y diario</span></div>
    <div class="glass"><span class="lg lg-vx">VX</span><span><b>VORTEX</b> · cómo operas, tus bots, alertas e ideas</span></div>
    <div class="glass"><span class="lg lg-fl">${ic('upload')}</span><span><b>Tus archivos</b> · PDFs, documentos e imágenes que le sueltas</span></div></div>
    <button class="gbtn" data-act="login"><svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Entrar con Google</button>
    <p style="font-size:12px">Usa la misma cuenta de Google de Nova Hub y VORTEX: así se conectan solas.</p></div>`;
}
function greetLine(gs) {
  const last = Math.max(0, ...S.brains.map(b => (b.learned && b.learned.at) || 0));
  return `Tu cerebro central está en etapa <b style="color:var(--text)">${esc(gs.stage)}</b>${last ? ' · aprendió ' + ago(last) : ''}`;
}
function home() {
  const d = homeData(), {gs, nb, bots} = d, per = gs.per;
  S.homeSig = homeSig();
  const srcs = ['novahub', 'vortex'].concat(S.brains.some(b => (b.sources || []).includes('inkbot')) ? ['inkbot'] : []);
  return `<div class="greet"><div><div class="kick"><i></i>Sistema en línea</div><h1><span>${firstName() ? 'Hola, ' + esc(firstName()) : 'Tu segundo cerebro'}</span></h1><p id="greetP">${greetLine(gs)}</p></div><div class="clock" id="hClock">${clockHtml()}</div></div>
    <section class="glass nexus hero" id="nexus" data-drop="auto" aria-label="Núcleo neural: tu cerebro central y tus cerebros">
      <canvas aria-hidden="true"></canvas>
      ${srcs.map(srcNode).join('')}
      ${coreNode(gs)}
      ${nb.map(b => satNode(b, per[b.id])).join('')}${bots.length ? folderSat(bots, per) : ''}
      <div class="nx-lab nx-bl">Señales <b id="nxHits">0</b> · ${nb.length} cerebros${bots.length ? ' · ' + bots.length + ' bots' : ''}</div>
      <div class="nx-lab nx-br">Arrastra archivos aquí</div>
    </section>
    <div id="homeRest" class="stagger">${homeRest(d)}</div>`;
}
function homeRest(d) {
  const {G, gs, notes, evs, nb, bots} = d, per = gs.per, files = notes.filter(isFile).length;
  const stIdx = CoreViz.STAGES.filter(s => gs.level >= s[0]).length;
  return `<div class="hstats">
      <div class="glass stile evo"><div class="ring">${G.ring(gs.progress, '#7c8cff', 74)}<span>${gs.level}</span></div><div class="tx"><span class="k">Evolución del núcleo</span><b>${esc(gs.stage)}</b><small>${gs.next ? `${gs.toNext} pts para el nivel ${gs.level + 1} · siguiente etapa: ${esc(gs.next)}` : `${gs.toNext} pts para el nivel ${gs.level + 1}`}</small>
        <div class="stages">${CoreViz.STAGES.map((s, i) => `<i class="${i < stIdx ? 'on' : ''}" title="${esc(s[1])}"></i>`).join('')}</div></div></div>
      <div class="glass stile"><span class="k">Neuronas</span><b>${gs.neurons.toLocaleString('es-MX')}</b><small>${notes.length} enseñanzas</small></div>
      <div class="glass stile"><span class="k">Esta semana</span><b style="color:#7fe3c4">+${gs.week}</b><small>cosas nuevas</small></div>
      <div class="glass stile"><span class="k">Archivos</span><b>${files}</b><small>leídos y guardados</small></div>
    </div>
    <div class="hcols">
      <div class="glass card"><div class="chead"><div><b>Flujo en vivo</b><small>Lo último que le llegó a tu cerebro.</small></div><span class="chip tiny live"><i></i>en vivo</span></div><div class="feed" id="feed">${feedRows(evs, notes)}</div></div>
      <div class="glass card"><div class="chead"><div><b>Cómo crece · 30 días</b><small>Todo lo que ha aprendido, acumulado día con día.</small></div></div>${G.growthSVG(G.growth(notes, evs, 30), '#7c8cff')}
        <div class="gleg"><span><i style="background:#7c8cff"></i>Total</span><span><i class="dash"></i>Enseñanzas y archivos</span><span><i style="background:#7c8cff;opacity:.55;height:8px"></i>Actividad del día</span></div></div>
    </div>
    <div class="eyebrow">Mis cerebros<button class="act" data-act="newBrain">+ Nuevo</button></div>
    <div class="brains">${nb.map(b => brainCard(b, per[b.id])).join('')}${bots.length || botsSeen().length ? folderCard(bots, per) : ''}<button class="glass bcard newcard" data-act="newBrain">${ic('plus')}<b>Nuevo cerebro</b><small>Para entrenarlo de otra forma</small></button></div>
    <div class="eyebrow">Fuentes</div>
    <div class="conns">${connCard('novahub')}${connCard('vortex')}<button class="glass conn" data-act="pick" data-drop="auto" style="text-align:left"><span class="lg lg-fl">${ic('upload')}</span><div style="min-width:0"><b>Tus archivos</b><small>PDF, Word, textos e imágenes</small></div><span class="pulse ok"></span></button></div>`;
}
function feedRows(evs, notes) {
  const items = evs.slice().sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 40).map(e => ({t: e.at || 0, id: e.id, e}))
    .concat(notes.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 20).map(n => ({t: n.createdAt || n.updatedAt || 0, id: 'n:' + n.id, n})))
    .sort((a, b) => b.t - a.t).slice(0, 7);
  if (!items.length) return `<div class="empty" style="padding:22px 8px">${ic('clock')}<b>Esperando señales</b>En cuanto tus apps sincronicen o le enseñes algo, aparece aquí.</div>`;
  return items.map(x => {
    let lg, top, title, to = [];
    if (x.e) { const a = APP[x.e.app] || {s: '?', cls: 'lg-nb', n: x.e.app}; lg = `<span class="lg ${a.cls}">${a.s}</span>`; top = `${a.n} · ${capital(x.e.act || '')} ${x.e.type || ''}`; title = x.e.title || x.e.text || ''; to = S.brains.filter(b => !isBot(b) && (b._ev || []).some(y => y.id === x.e.id)); }
    else { const b = S.brains.find(q => notesOf(q.id).some(y => y.id === x.n.id)); lg = isFile(x.n) ? `<span class="lg lg-fl">${ic(x.n.file && x.n.file.kind === 'image' ? 'img' : 'file')}</span>` : `<span class="lg lg-nb">${ic('learn')}</span>`; top = isFile(x.n) ? 'Archivo leído' : 'Le enseñaste · ' + (KIND_NAME[x.n.kind || 'nota'] || 'Nota'); title = isFile(x.n) ? (x.n.file || {}).name : x.n.text; if (b) to = [b]; }
    return `<div class="fd ${S.fresh.has(x.id) ? 'new' : ''}">${lg}<div class="bd"><small>${esc(top)}</small><span>${esc(String(title || '').slice(0, 140))}</span></div><span class="to">${to.slice(0, 3).map(b => `<i style="--c:${b.color}" title="${esc(b.name)}"></i>`).join('')}</span><time>${agoShort(x.t)}</time></div>`;
  }).join('');
}
function patchHome() {
  const d = homeData(), gs = d.gs, r = $('#homeRest');
  if (r) { r.classList.remove('stagger'); r.innerHTML = homeRest(d); }
  const tg = $('#coreTag'); if (tg) tg.innerHTML = `<b>NV ${gs.level}</b> · ${esc(gs.stage)}`;
  const pr = document.querySelector('#nexus .prog'); if (pr) pr.setAttribute('stroke-dasharray', `${(gs.progress * 527.8).toFixed(1)} 527.8`);
  const gp = $('#greetP'); if (gp) gp.innerHTML = greetLine(gs);
  document.querySelectorAll('#nexus .sat[data-brain]').forEach(el => { const st = gs.per[el.dataset.brain]; if (!st) return; el.style.setProperty('--p', st.progress.toFixed(3)); el.querySelector('.sat-lv').textContent = st.level; el.querySelector('.sat-name small').textContent = st.neurons + ' neuronas'; });
}
function mountNexus() {
  const box = $('#nexus'); if (!box || box.dataset.on) return; box.dataset.on = '1';
  S.viz = CoreViz.mount(box, {color: '#7c8cff', accent: '#39d0ff',
    sats: [...box.querySelectorAll('.sat')].map(el => ({id: el.dataset.brain || 'bots', el, color: el.dataset.c, w: +el.dataset.w || 0, sources: (el.dataset.src || '').split(',').filter(Boolean)})),
    srcs: [...box.querySelectorAll('.src')].map(el => ({key: el.dataset.src, el, color: el.dataset.c, on: !el.classList.contains('off')})),
    onHit: n => { const h = $('#nxHits'); if (h) h.textContent = n.toLocaleString('es-MX'); }});
}
function connCard(app) {
  const st = (S.status || {})[app], on = S.conn[app] !== false, a = APP[app];
  const line = !on ? 'Desconectado' : st ? `${ago(st.at)} · ${st.items || 0} cosas vigiladas` : 'Esperando la primera sincronización';
  return `<div class="glass conn"><span class="lg ${a.cls}">${a.s}</span><div style="min-width:0"><b>${a.n}</b><small>${line}</small></div><span class="pulse ${on && st && Date.now() - st.at < 3 * 3600e3 ? 'ok' : ''}"></span></div>`;
}
function brainCard(b, st) {
  st = st || window.BrainGraphs.stats(notesOf(b.id), eventsOf(b), b.learned);
  const ev = eventsOf(b), last = ev[0];
  return `<button class="glass bcard" style="--c:${b.color}" data-brain="${b.id}" data-drop="${b.id}">
    <div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><span class="bicon lvl" style="--p:${st.progress.toFixed(3)}">${ic(b.icon)}</span><span class="chips" style="justify-content:flex-end"><span class="lvpill">NV ${st.level}</span>${(b.sources || []).map(s => APP[s] ? `<span class="chip tiny ${APP[s].chip}">${APP[s].n}</span>` : '').join('')}${b.toVortex ? `<span class="chip tiny c-vx">${ic('link')}IA VORTEX</span>` : ''}</span></div>
    <div><h3>${esc(b.name)}</h3><div class="desc">${esc(b.desc || (last ? 'Último recuerdo: ' + capital(last.act) + ' ' + last.type : 'Enséñale algo o suéltale un archivo para empezar'))}</div></div>
    <div class="bstats"><span><b>${notesOf(b.id).length}</b>enseñanzas</span><span><b>${ev.length}</b>recuerdos</span><span><b>${b.learned && b.learned.at ? agoShort(b.learned.at) : '—'}</b>aprendió</span><span class="sparkw">${window.BrainGraphs ? BrainGraphs.spark(notesOf(b.id), ev, b.color) : ''}</span></div></button>`;
}
function folderCard(bots, per) {
  return `<button class="glass bcard folder" data-go="bots"><span class="layer l1"></span><span class="layer l2"></span>
    <div class="row" style="justify-content:space-between;align-items:flex-start"><span class="bicon">${ic('bot')}</span><span class="lvpill">${bots.length} ${bots.length === 1 ? 'BOT' : 'BOTS'}</span></div>
    <div><h3>Bots</h3><div class="desc">${bots.length ? 'Tus bots de Nova Bot Lab, juntos: cada uno con su cerebro, sus experimentos y versiones.' : 'Conecta un bot de Nova Bot Lab para que su cerebro lo mejore cada noche.'}</div></div>
    <div class="botnames">${bots.slice(0, 3).map(b => `<span><i class="${b.bot.auto !== false ? '' : 'off'}"></i>${esc(b.bot.name)} · NV ${per[b.id] ? per[b.id].level : 1}</span>`).join('')}${bots.length > 3 ? `<span style="opacity:.7">y ${bots.length - 3} más…</span>` : ''}</div></button>`;
}

/* ── Carpeta de bots ── */
function botsView() {
  const bots = botBrains(), per = brainLevels();
  return `<div class="top"><button class="ib" data-go="home" aria-label="Volver">${ic('back', 2.2)}</button><div class="grow"><div class="kick" style="color:#c6a8ff"><i></i>Carpeta</div><h1>Bots</h1><p>Cada bot de Nova Bot Lab con su propio cerebro: aprende de sus experimentos y lo mejora solo cada noche (siempre a prueba, nunca con dinero real).</p></div></div>
    <div class="brains stagger">${bots.map(b => brainCard(b, per[b.id])).join('')}<button class="glass bcard newcard" data-act="newBrain">${ic('bot')}<b>Conectar otro bot</b><small>Elige un bot de VORTEX para darle cerebro</small></button></div>`;
}

/* ── Un cerebro ── */
const TABS = [['graph', 'Evolución', 'net'], ['teach', 'Enseñanzas', 'learn'], ['files', 'Archivos', 'file'], ['memories', 'Recuerdos', 'clock'], ['learned', 'Lo que sabe', 'wand'], ['ask', 'Preguntar', 'chat'], ['config', 'Ajustes', 'gear']];
function brainView() {
  const b = brain(), G = window.BrainGraphs, st = G.stats(notesOf(b.id), eventsOf(b), b.learned);
  const sub = isBot(b) ? `Cerebro del bot «${esc(b.bot.name)}» de Nova Bot Lab · ${b.bot.auto !== false ? 'lo mejora solo cada noche' : 'mejora automática en pausa'}` : (b.sources || []).length ? 'Aprende de ' + b.sources.map(s => (APP[s] || {n: s}).n).join(' y ') + ', de lo que le enseñas y de tus archivos' : 'Aprende de lo que le enseñas y de los archivos que le sueltas';
  return `<div class="glass bhero" style="--c:${b.color}" data-drop="${b.id}">
      <div class="mini"><svg class="rg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="48" stroke="${b.color}" stroke-opacity=".4" stroke-dasharray="1 5"/></svg>${G.ring(st.progress, b.color, 96)}<span class="bicon">${ic(b.icon)}</span><span class="lvb">NV ${st.level}</span></div>
      <div class="grow"><div class="kick" style="color:${b.color}"><i></i>${isBot(b) ? 'Cerebro de bot' : 'Mini cerebro'} · ${st.neurons} neuronas</div><h1>${esc(b.name)}</h1><p>${sub}${b.toVortex ? ' · le pasa su contexto a la IA de VORTEX' : ''}</p>
        <div class="acts"><button class="btn pri" data-act="teach">${ic('plus', 2.2)}Enseñar</button><button class="btn cy" data-act="pick" data-drop="${b.id}">${ic('upload')}Archivos</button><button class="btn" data-act="learn" ${S.busy ? 'disabled' : ''}>${ic('wand')}${S.busy ? 'Aprendiendo…' : 'Aprender'}</button></div></div>
      <button class="ib bback" data-go="${isBot(b) ? 'bots' : 'home'}" aria-label="Volver">${ic('x', 2)}</button></div>
    <div class="glass seg" style="--c:${b.color}"><span class="pill"></span>${TABS.map(([k, t, i]) => `<button class="${S.tab === k ? 'on' : ''}" data-tab="${k}" aria-label="${t}">${ic(i)}<span>${t}</span></button>`).join('')}</div>
    <div id="tabBody" style="--c:${b.color}">${({graph: graphTab, teach: teachTab, files: filesTab, memories: () => timeline(eventsOf(b), true), learned: learnedTab, ask: () => chatBody(b), config: configTab})[S.tab](b)}</div>`;
}
function graphTab(b) {
  const G = window.BrainGraphs, notes = notesOf(b.id), evs = eventsOf(b), st = G.stats(notes, evs, b.learned), hs = G.hubs(notes, evs), gr = G.growth(notes, evs, 30), max = Math.max(1, ...hs.map(h => h.items.length));
  const tile = (v, l, i) => `<div class="glass gtile"><span class="gti">${ic(i)}</span><b>${v}</b><small>${l}</small></div>`;
  return `<div class="ggrid stagger">
    <div class="glass glevel"><div class="lvwrap">${G.ring(st.progress, b.color, 104)}<div class="lvnum"><b>${st.level}</b><small>nivel</small></div></div>
      <div class="lvtx"><b>${st.level < 3 ? 'Cerebro recién nacido' : st.level < 6 ? 'Cerebro en crecimiento' : st.level < 10 ? 'Cerebro entrenado' : 'Cerebro experto'}</b><small>${st.toNext === 1 ? '1 punto' : st.toNext + ' puntos'} para el nivel ${st.level + 1}. Cada enseñanza o archivo suma 8, cada regla maestra 12 más, cada recuerdo 1 y aprender 40.</small>
      <div class="lvbar"><i style="width:${(st.progress * 100).toFixed(0)}%;background:${b.color};box-shadow:0 0 10px ${b.color}"></i></div></div></div>
    ${tile(st.neurons, 'neuronas', 'brain')}${tile(st.links, 'conexiones', 'net')}${tile('+' + st.week, 'esta semana', 'bolt')}
  </div>
  <div class="glass netcard"><div class="nethead"><div><b>Red neuronal</b><small>Cada punto es algo que le diste. Los destellos viajan al núcleo: así lo estás alimentando.</small></div><span class="chip tiny live"><i></i>en vivo</span></div>
    <div class="netbox"><canvas id="netCv" aria-label="Red neuronal del cerebro ${esc(b.name)}"></canvas><div class="nettip" id="netTip" hidden></div></div>
    <div class="chips netleg">${hs.slice(0, 9).map(h => `<button class="chip" data-hub="${esc(h.key)}"><span class="dotc" style="background:${h.color};box-shadow:0 0 8px ${h.color}"></span>${esc(h.name)} <span style="opacity:.6">${h.items.length}</span></button>`).join('')}</div></div>
  ${isBot(b) ? botCard(b, evs) : ''}
  <div class="g2">
    <div class="glass gcard"><div class="nethead"><div><b>Crecimiento · 30 días</b><small>Todo lo que ha aprendido, acumulado día con día.</small></div></div>${G.growthSVG(gr, b.color)}
      <div class="gleg"><span><i style="background:${b.color}"></i>Total</span><span><i class="dash"></i>Enseñanzas</span><span><i style="background:${b.color};opacity:.55;height:8px"></i>Actividad del día</span></div></div>
    <div class="glass gcard"><div class="nethead"><div><b>Con qué lo alimentas</b><small>De dónde viene lo que sabe.</small></div></div>
      ${hs.length ? `<div class="diet">${hs.slice(0, 8).map((h, i) => `<div class="drow"><span>${esc(h.name)}</span><div class="dbar"><i style="width:${(h.items.length / max * 100).toFixed(1)}%;background:linear-gradient(90deg,${h.color},${h.color}88);animation-delay:${i * 70}ms"></i></div><b>${h.items.length}</b></div>`).join('')}</div>` : `<div class="empty" style="padding:24px 8px">${ic('learn')}<b>Todavía sin datos</b>Enséñale algo o suéltale un archivo${(b.sources || []).length ? ', o espera los recuerdos de tus apps' : ''}.</div>`}
    </div></div>`;
}
function graphSig() { const b = brain(); return b ? [b.id, b.color, notesOf(b.id).length, eventsOf(b).length, !!(b.learned && b.learned.text), (b.learned || {}).at, S.busy].join('|') : ''; }
function botCard(b, evs) {
  const ex = evs.filter(e => e.type === 'experimento del bot').sort((p, q) => (q.at || 0) - (p.at || 0)), ver = evs.filter(e => e.type === 'versión del bot').sort((p, q) => (q.at || 0) - (p.at || 0));
  const won = ex.filter(e => /propuesta:/.test(e.title)).length;
  const rows = ex.slice(0, 6).map(e => { const lines = String(e.text || '').split('\n').filter(l => /^- /.test(l)); const ok = lines.filter(l => /GANA/.test(l)).length; return `<div class="ev ${S.open.has(e.id) ? 'open' : ''}" data-ev="${esc(e.id)}"><span class="lg" style="background:${/propuesta:/.test(e.title) ? 'rgba(43,212,164,.16);color:#7fe3c4' : 'rgba(255,255,255,.05);color:var(--muted)'}">${ic(/propuesta:/.test(e.title) ? 'check' : 'clock')}</span><div class="bd" data-act="expandEv"><div class="what"><b>${esc(dayLabel(e.at))}</b> · ${lines.length} ideas probadas · ${ok} ganaron</div><div class="ttl">${esc(e.title.replace(/^.*? · /, ''))}</div><div class="more">${esc(e.text)}</div></div></div>`; }).join('');
  return `<div class="glass gcard" style="margin-bottom:12px"><div class="nethead"><div><b>Experimentos del bot</b><small>Prueba ideas con velas reales; si una versión gana fuera de muestra se aplica sola A PRUEBA en la simulación en vivo, y si rinde peor que la anterior regresa sola y prueba otra variante.</small></div><span class="chip tiny ${b.bot.auto !== false ? 'live' : ''}">${b.bot.auto !== false ? '<i></i>mejora automática' : 'en pausa'}</span></div>
    <div class="row" style="gap:18px;margin:4px 0 10px;font-size:12.5px;color:var(--muted)"><span><b style="color:var(--text);font-size:18px">${ex.length}</b> noches de prueba</span><span><b style="color:#7fe3c4;font-size:18px">${won}</b> propuestas</span><span><b style="color:var(--text);font-size:18px">${ver.length}</b> versiones</span></div>
    ${rows ? `<div class="tl" style="border:1px solid var(--line)">${rows}</div>` : `<div class="empty" style="padding:18px 8px">${ic('bot')}<b>Esperando la primera noche</b>El reentrenamiento corre cada noche (00:17 de CDMX). Al día siguiente verás aquí qué probó y qué ganó.</div>`}</div>`;
}
function mountGraphs() { S.graphSig = graphSig();
  const cv = $('#netCv'); if (!cv || cv.dataset.on) return; cv.dataset.on = '1'; const b = brain(), G = window.BrainGraphs, notes = notesOf(b.id), evs = eventsOf(b), st = G.stats(notes, evs, b.learned);
  G.mountNet(cv, {name: b.name, color: b.color, hubs: G.hubs(notes, evs), learned: !!(b.learned && b.learned.text), total: st.neurons, level: st.level}, {tip: $('#netTip'), onHub: n => hubGo(n.key)});
}
function hubGo(key) { const isNote = key.startsWith('nt:'); if (key === 'nt:archivo') { S.tab = 'files'; render(); return; } S.tab = isNote ? 'teach' : 'memories'; S.f.kind = isNote ? (key === 'nt:master' ? 'master' : key.slice(3)) : 'all'; S.f.q = ''; S.f.app = 'all'; if (!isNote) S.f.fam = key.slice(3); render(); }
function teachTab(b) {
  const all = notesOf(b.id).filter(n => !isFile(n)), q = S.f.q.toLowerCase();
  const f = all.filter(n => (S.f.kind === 'all' || (S.f.kind === 'master' ? n.master : (n.kind || 'nota') === S.f.kind)) && (!q || (n.text + ' ' + (n.author || '') + ' ' + (n.tags || []).join(' ')).toLowerCase().includes(q)))
    .sort((a, c) => (c.master ? 1 : 0) - (a.master ? 1 : 0) || (c.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (c.updatedAt || c.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
  const cnt = k => k === 'all' ? all.length : k === 'master' ? all.filter(n => n.master).length : all.filter(n => (n.kind || 'nota') === k).length;
  const kinds = [['all', 'Todo'], ['master', 'Reglas maestras'], ...KIND];
  return `${b.toVortex ? `<div class="glass vxbanner"><span class="lg lg-vx" style="width:30px;height:30px;border-radius:10px;font-size:11px;flex:0 0 30px">VX</span><span><b>Conectado a la IA de VORTEX.</b> Tus reglas maestras, estrategias y lo que aprende de ti se usan en «Analizar gráfico» y en el «Briefing del día».</span></div>` : ''}
    <div class="toolbar"><div class="glass search">${ic('search')}<input id="noteQ" placeholder="Buscar en lo que le enseñaste…" value="${esc(S.f.q)}" autocomplete="off"></div><button class="btn pri teachbtn" data-act="teach">${ic('plus', 2.2)}<span>Enseñar</span></button></div>
    <div class="chips">${kinds.map(([k, t]) => cnt(k) || k === 'all' ? `<button class="chip ${S.f.kind === k ? 'on' : ''}" data-kind="${k}">${t} <span style="opacity:.6">${cnt(k)}</span></button>` : '').join('')}</div>
    ${f.length ? `<div class="notes">${f.map(noteCard).join('')}</div>` : `<div class="empty">${ic('learn')}<b>${all.length ? 'Nada con ese filtro' : 'Enséñale algo'}</b>${all.length ? 'Prueba otra búsqueda.' : b.id === 'trading' || b.toVortex ? 'Tus reglas de trading, la estrategia de un trader que sigues (pega su explicación y la resumo) o una lección de una operación.' : 'Una idea, una regla, algo que aprendiste. Todo cuenta.'}</div>`}`;
}
function filesTab(b) {
  const all = notesOf(b.id).filter(isFile).sort((a, c) => (c.createdAt || 0) - (a.createdAt || 0)), q = S.f.q.toLowerCase();
  const f = all.filter(n => !q || (n.text + ' ' + ((n.file || {}).name || '') + ' ' + (n.tags || []).join(' ')).toLowerCase().includes(q));
  return `<div class="toolbar"><div class="glass search">${ic('search')}<input id="noteQ" placeholder="Buscar en tus archivos…" value="${esc(S.f.q)}" autocomplete="off"></div></div>
    <button class="dropcard" data-act="pick" data-drop="${b.id}"><span class="lg lg-fl">${ic('upload')}</span><span><b>Suéltale archivos a «${esc(b.name)}»</b>PDF, Word, textos, CSV o imágenes. Los leo aquí mismo, la IA saca lo importante y se guardan en este cerebro. ${innerWidth > 720 ? 'Arrástralos aquí o haz clic.' : 'Toca para elegirlos.'}</span></button>
    ${f.length ? `<div class="notes">${f.map(fileCard).join('')}</div>` : `<div class="empty">${ic('file')}<b>${all.length ? 'Nada con esa búsqueda' : 'Aún sin archivos'}</b>${all.length ? '' : 'Lo que le sueltes aparece aquí con su resumen.'}</div>`}`;
}
function noteCard(n) {
  if (isFile(n)) return fileCard(n);
  const k = n.kind || 'nota', open = S.open.has(n.id);
  return `<article class="glass note ${n.master ? 'master' : ''} ${open ? 'open' : ''}" data-note="${esc(n.id)}">
    <div class="meta">${n.master ? `<span class="kind mst">Regla maestra</span>` : ''}${k !== 'nota' || !n.master ? `<span class="kind ${k}">${KIND_NAME[k] || k}</span>` : ''}${n.author ? `<span class="kind">${esc(n.author)}</span>` : ''}${(n.tags || []).slice(0, 4).map(t => `<span class="kind">#${esc(t)}</span>`).join('')}</div>
    <div class="txt" data-act="expand">${esc(n.text)}</div>
    <div class="foot"><span>${ago(n.updatedAt || n.createdAt)}</span><span class="sp"></span>
      <button class="mini ${n.master ? 'gold' : ''}" data-act="master" title="${n.master ? 'Quitar de reglas maestras' : 'Hacer regla maestra (siempre la toma en cuenta)'}">${ic('star')}</button>
      <button class="mini" data-act="editNote" title="Editar">${ic('edit')}</button><button class="mini" data-act="moveNote" title="Mover a otro cerebro">${ic('move')}</button><button class="mini" data-act="delNote" title="Olvidar">${ic('trash')}</button></div></article>`;
}
const fileExt = n => ((n.file || {}).name || '').split('.').pop().slice(0, 4).toUpperCase();
function fthumb(f, kind) {
  f = f || {}; kind = kind || f.kind;
  return `<span class="fthumb">${f.thumb ? `<img src="${esc(f.thumb)}" alt="" loading="lazy">` : ic(kind === 'image' ? 'img' : 'file')}<em>${esc((f.name || '').split('.').pop().slice(0, 4).toUpperCase())}</em></span>`;
}
function fileCard(n) {
  const f = n.file || {}, open = S.open.has(n.id);
  const meta = [fileExt(n) || 'ARCHIVO', f.pages ? f.pages + ' págs' : '', f.size ? Ingest.size(f.size) : '', f.chars ? Math.round(f.chars / 1000) + 'k letras' : ''].filter(Boolean).join(' · ');
  return `<article class="glass note file ${n.master ? 'master' : ''} ${open ? 'open' : ''}" data-note="${esc(n.id)}">
    <div class="fhead">${fthumb(f)}<div style="min-width:0"><b>${esc(f.name || 'Archivo')}</b><small>${esc(meta)}</small></div></div>
    <div class="meta"><span class="kind archivo">Archivo</span>${(n.tags || []).slice(0, 4).map(t => `<span class="kind">#${esc(t)}</span>`).join('')}</div>
    <div class="txt" data-act="expand">${esc(fileSummary(n))}</div>
    <div class="foot"><span>${ago(n.createdAt)}</span><span class="sp"></span>
      <button class="mini" data-act="viewFile" title="Ver todo el contenido">${ic('eye')}</button>
      <button class="mini ${n.master ? 'gold' : ''}" data-act="master" title="${n.master ? 'Quitar de reglas maestras' : 'Hacer regla maestra'}">${ic('star')}</button>
      <button class="mini" data-act="moveNote" title="Mover a otro cerebro">${ic('move')}</button><button class="mini" data-act="delNote" title="Olvidar">${ic('trash')}</button></div></article>`;
}
function timeline(evs, inBrain) {
  const app = S.f.app, q = S.f.q.toLowerCase();
  const fam = S.f.fam, f = evs.filter(e => (!fam || window.BrainGraphs.family(e).n === fam) && (app === 'all' || e.app === app) && (!q || (e.title + ' ' + e.text + ' ' + e.type + ' ' + e.act).toLowerCase().includes(q)));
  const apps = [...new Set(evs.map(e => e.app))];
  let html = `<div class="toolbar"><div class="glass search">${ic('search')}<input id="evQ" placeholder="Buscar en tus recuerdos…" value="${esc(S.f.q)}" autocomplete="off"></div></div>`;
  if (S.f.fam) html += `<div class="chips" style="margin-bottom:6px"><button class="chip on" data-act="clearFam">${ic('x')}${esc(S.f.fam)}</button></div>`;
  if (apps.length > 1) html += `<div class="chips" style="margin-bottom:6px"><button class="chip ${app === 'all' ? 'on' : ''}" data-app="all">Todo</button>${apps.map(a => `<button class="chip ${APP[a] ? APP[a].chip : ''} ${app === a ? 'on' : ''}" data-app="${a}">${APP[a] ? APP[a].n : a}</button>`).join('')}</div>`;
  if (!f.length) {
    const b = inBrain && brain();
    return html + `<div class="empty">${ic('clock')}<b>${evs.length ? 'Nada con ese filtro' : 'Todavía no hay recuerdos'}</b>${evs.length ? '' : b && !(b.sources || []).length ? 'Este cerebro solo aprende de lo que le enseñas y de tus archivos. En «Ajustes» puedes conectarle Nova Hub o VORTEX.' : 'En cuanto el conector sincronice (cada pocas horas), aquí aparece lo que haces en tus apps.'}</div>`;
  }
  let day = '', open = false;
  for (const e of f) {
    const d = dayLabel(e.at || 0);
    if (d !== day) { if (open) html += '</div>'; html += `<div class="day">${esc(d)}</div><div class="glass tl">`; day = d; open = true; }
    const a = APP[e.app] || {n: e.app, s: '?', cls: 'lg-nb'};
    html += `<div class="ev ${S.open.has(e.id) ? 'open' : ''}" data-ev="${esc(e.id)}"><span class="lg ${a.cls}">${a.s}</span><div class="bd" data-act="expandEv"><div class="what"><b>${esc(capital(e.act))}</b> ${esc(e.type)}</div><div class="ttl">${esc(e.title || '')}</div>${e.text && e.text !== e.title ? `<div class="more">${esc(e.text)}</div>` : ''}</div><time>${hhmm(e.at)}</time><button class="mini" data-act="forget" title="Que lo olvide">${ic('x')}</button></div>`;
  }
  if (open) html += '</div>';
  if (S.events.length >= S.evLimit) html += `<div class="row" style="justify-content:center;margin-top:16px"><button class="btn" data-act="moreEv">Cargar recuerdos más viejos</button></div>`;
  return html;
}
function learnedTab(b) {
  const l = b.learned || {}, ev = eventsOf(b).length, nn = notesOf(b.id).length;
  return `<div class="glass learn hud">${l.text ? md(l.text) : `<div class="empty" style="padding:20px 10px">${ic('learn')}<b>Todavía no ha aprendido</b>Cuando tenga enseñanzas, archivos o recuerdos, pulsa «Aprender ahora». También aprende solo cada noche.</div>`}
      <div class="lmeta">${ic('clock')}<span>${l.at ? 'Aprendió ' + ago(l.at) + (l.events != null ? ` con ${l.events} recuerdos y ${l.notes} enseñanzas` : '') : 'Sin aprendizaje todavía'}</span>${l.by ? `<span class="chip tiny">${esc(l.by)}</span>` : ''}</div>
      <div class="row" style="margin-top:14px"><button class="btn pri" data-act="learn" ${S.busy || (!ev && !nn) ? 'disabled' : ''}>${ic('wand')}${S.busy ? 'Aprendiendo…' : 'Aprender ahora'}</button></div></div>
    <div class="field"><label for="instr">Cómo quieres que te ayude este cerebro</label><textarea class="inp" id="instr" rows="4" maxlength="1500" placeholder="${b.toVortex ? 'Ej.: Sé directo. Recuérdame que no opere antes de noticias fuertes. Si veo una entrada fuera de mis reglas, dímelo. Opero 1h y 4h con máximo 2% de riesgo.' : 'Ej.: Ayúdame a no dejar proyectos a medias y a priorizar lo importante.'}">${esc(b.instructions || '')}</textarea>
    <span class="hint">${ic('info')}Se guarda solo al salir del cuadro. Lo usa al aprender, al responderte${b.toVortex ? ' y en la IA de VORTEX' : ''}.</span></div>`;
}
function configTab(b) {
  const src = s => `<button class="set" data-act="src" data-src="${s}"><span class="lg ${APP[s].cls}">${APP[s].s}</span><span class="bd"><b>Recuerdos de ${APP[s].n}</b><small>${s === 'inkbot' ? 'Historias y reels que creas, lo que te gusta y lo que no, los cambios que pides y sus vistas.' : s === 'novahub' ? 'Notas, proyectos, tareas, hábitos, recordatorios y diario.' : 'Seguimiento, alertas, ideas Long/Short, indicadores, scripts, bots y sus resultados, operaciones del diario y actualizaciones de la app.'}</small></span><span class="toggle ${(b.sources || []).includes(s) ? 'on' : ''}"></span></button>`;
  return `<div class="field"><label for="bName">Nombre</label><input class="inp" id="bName" maxlength="40" value="${esc(b.name)}"></div>
    <div class="field"><label for="bDesc">De qué trata <span style="font-weight:400;opacity:.7">(ayuda a acomodar tus archivos aquí)</span></label><input class="inp" id="bDesc" maxlength="140" value="${esc(b.desc || '')}"></div>
    <div class="lbl">Icono</div><div class="icons">${BRAIN_ICONS.map(k => `<button class="${b.icon === k ? 'on' : ''}" data-icon="${k}" aria-label="${k}">${ic(k)}</button>`).join('')}</div>
    <div class="lbl">Color</div><div class="colors">${COLORS.map(c => `<button class="${b.color === c ? 'on' : ''}" style="--sw:${c}" data-color="${c}" aria-label="Color ${c}"></button>`).join('')}</div>
    ${isBot(b) ? `<div class="lbl">Bot conectado</div><div class="glass list"><div class="set"><span class="bicon" style="width:38px;height:38px;flex-basis:38px">${ic('bot')}</span><span class="bd"><b>${esc(b.bot.name)}</b><small>Nova Bot Lab · aprende de sus versiones, resultados, experimentos y paper trading.</small></span></div>
      <button class="set" data-act="botAuto"><span class="bd"><b>Mejorarlo solo cada noche</b><small>El servidor prueba ideas (del entrenador, de este cerebro y del optimizador) con velas reales. Si una versión gana fuera de muestra sin más caída y sin romper tus reglas maestras, se aplica sola a prueba en la simulación en vivo; si ahí rinde peor que la anterior, regresa sola y prueba otra variante. Nunca opera con dinero real.</small></span><span class="toggle ${b.bot.auto !== false ? 'on' : ''}"></span></button>
      <button class="set" data-act="botUnlink"><span class="bd"><b>Desconectar el bot</b><small>El cerebro conserva lo que aprendió.</small></span>${ic('x')}</button></div>`
    : `<div class="lbl">De dónde aprende</div><div class="glass list">${src('novahub')}${src('vortex')}${src('inkbot')}</div>`}
    <div class="lbl">Qué hace con lo que aprende</div><div class="glass list">
      <button class="set" data-act="toVortex"><span class="bd"><b>Pasárselo a la IA de VORTEX</b><small>Sus reglas maestras, estrategias y lo que aprende de ti se usan en «Analizar gráfico» y el «Briefing del día». Nexus Pixel no lo toca.</small></span><span class="toggle ${b.toVortex ? 'on' : ''}"></span></button>
      <button class="set" data-act="autoLearn"><span class="bd"><b>Aprender solo cada noche</b><small>Si hubo recuerdos o enseñanzas nuevas, actualiza «Lo que sabe» a las 3:20 a. m.</small></span><span class="toggle ${b.autoLearn !== false ? 'on' : ''}"></span></button></div>
    <div class="row" style="margin-top:22px"><button class="btn danger" data-act="delBrain">${ic('trash')}Borrar este cerebro</button></div>`;
}

/* ── Recuerdos (todos) ── */
function memoriesView() {
  return `<div class="top"><div class="grow"><div class="kick"><i></i>Memoria</div><h1>Recuerdos</h1><p>Lo que haces en Nova Hub, VORTEX e InkBot llega aquí solo. Toca uno para ver el detalle; con la × el cerebro lo olvida.</p></div></div>${timeline(allEvents().sort((a, b) => (b.at || 0) - (a.at || 0)), false)}`;
}

/* ── Preguntar ── */
function askView() {
  const b = brain();
  return `<div class="askhead"><span class="askorb ${S.busy ? 'think' : ''}" id="askOrb" style="--c:${b.color}"></span><div class="grow"><div class="kick"><i></i>Canal directo</div><h1 style="margin:4px 0 0;font-size:24px;letter-spacing:-.6px">Preguntar</h1><p style="margin:3px 0 0;color:var(--muted);font-size:13px">Platica con el cerebro que elijas: responde con lo que sabe de ti.</p></div></div>
    <div class="chips" style="margin-bottom:14px">${S.brains.map(x => `<button class="chip ${x.id === b.id ? 'on' : ''}" data-askbrain="${x.id}" style="${x.id === b.id ? 'border-color:' + x.color + ';box-shadow:0 0 14px -4px ' + x.color : ''}">${ic(x.icon)}${esc(x.name)}</button>`).join('')}</div>${chatBody(b)}`;
}
function chatBody(b) {
  const sug = b.toVortex || (b.sources || []).includes('vortex') ? ['¿Qué errores repito al operar?', '¿Estoy respetando mis reglas?', '¿En qué temporalidad y monedas me va mejor?', 'Resume mi estrategia en 5 reglas'] : (b.sources || []).includes('novahub') ? ['¿En qué he estado trabajando esta semana?', '¿Qué proyectos tengo abandonados?', '¿Qué hábitos estoy cumpliendo?', '¿Qué debería priorizar?'] : ['¿Qué sabes de mí?', 'Resume lo que te he enseñado', '¿Qué dicen mis archivos?', '¿Qué me falta enseñarte?'];
  return `<div class="chat" id="chatLog" data-b="${b.id}"></div><div class="sugg" id="sugg">${sug.map(q => `<button class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    <form class="askbar" id="askForm"><button type="button" class="ib" data-act="mic" data-target="askIn" aria-label="Dictar">${ic('mic')}</button><textarea id="askIn" rows="1" placeholder="Pregúntale a «${esc(b.name)}»…"></textarea><button class="ib send" aria-label="Enviar">${ic('send', 2.2)}</button></form>`;
}
async function loadChat(bid) {
  if (S.chatLoaded[bid]) return; S.chatLoaded[bid] = true;
  try { const s = await U().collection('brains').doc(bid).collection('chatHistory').orderBy('ts', 'desc').limit(40).get(); S.chats[bid] = s.docs.map(d => d.data()).reverse(); paintChat(); } catch {}
}
function paintChat() {
  const log = $('#chatLog'); if (!log) return; const b = brain(log.dataset.b), arr = S.chats[b.id] || [];
  const sg = $('#sugg'); if (sg) sg.hidden = arr.length > 0;
  const orb = $('#askOrb'); if (orb) orb.classList.toggle('think', S.busy);
  log.innerHTML = arr.length ? arr.map(m => m.role === 'user' ? `<div class="msg user">${esc(m.content)}</div>` : `<div class="glass msg ai ${m.typing ? 'typing' : ''}">${m.typing ? '<span class="dots"><i></i><i></i><i></i></span>' : md(m.content)}</div>`).join('') + `<div class="row" style="justify-content:center"><button class="chip" data-act="clearChat">${ic('trash')}Borrar conversación</button></div>`
    : `<div class="empty">${ic('chat')}<b>Pregúntale lo que quieras</b>Responde con lo que le enseñaste, tus archivos, lo que sabe de ti y tus recuerdos de ${(b.sources || []).map(s => (APP[s] || {n: s}).n).join(' y ') || 'este cerebro'}.</div>`;
}
async function ask(q) {
  q = String(q || '').trim(); if (!q || S.busy) return; const b = brain($('#chatLog') ? $('#chatLog').dataset.b : null);
  const arr = S.chats[b.id] = S.chats[b.id] || []; const um = {id: uid(), role: 'user', content: q, ts: Date.now()}; arr.push(um);
  const tm = {role: 'assistant', typing: true, content: ''}; arr.push(tm); S.busy = true; paintChat(); scrollEnd();
  U().collection('brains').doc(b.id).collection('chatHistory').doc(um.id).set(um).catch(() => {});
  try {
    const hist = arr.filter(m => !m.typing).slice(-9, -1).map(m => ({role: m.role, content: m.content}));
    const r = await L.chat([{role: 'system', content: L.askSystem(b, notesOf(b.id), eventsOf(b), q, firstName()) + (window.VozLimpia ? VozLimpia.HINT : '')}, ...hist, {role: 'user', content: q}], {maxTokens: 1200});
    Object.assign(tm, {id: uid(), content: r.text, ts: Date.now(), typing: false}); delete tm.typing;
    U().collection('brains').doc(b.id).collection('chatHistory').doc(tm.id).set({id: tm.id, role: 'assistant', content: tm.content, ts: tm.ts}).catch(() => {});
  } catch (e) { Object.assign(tm, {content: '**No pude pensar ahora mismo.** La IA gratuita no respondió; inténtalo en un momento.', typing: false}); delete tm.typing; }
  S.busy = false; paintChat(); scrollEnd();
}
const scrollEnd = () => setTimeout(() => window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'}), 30);

/* ── Ajustes generales ── */
function settingsView() {
  const u = S.user, row = (app) => { const st = S.status[app], on = S.conn[app] !== false; return `<button class="set" data-act="conn" data-app="${app}"><span class="lg ${APP[app].cls}">${APP[app].s}</span><span class="bd"><b>${APP[app].n}</b><small>${on ? (st ? `Última sincronización ${ago(st.at)} · ${st.items || 0} cosas vigiladas` : 'Conectado · esperando la primera sincronización') : 'Pausado: no se guarda nada nuevo de esta app'}</small></span><span class="toggle ${on ? 'on' : ''}"></span></button>`; };
  return `<div class="top"><div class="grow"><div class="kick"><i></i>Configuración</div><h1>Ajustes</h1><p>Tu cuenta y qué alimenta a tu cerebro.</p></div></div>
    <div class="glass list"><div class="set"><img src="${esc(u.photoURL || 'icon-96.png')}" alt="" width="42" height="42" style="border-radius:14px"><span class="bd"><b>${esc(u.displayName || 'Tu cuenta')}</b><small>${esc(u.email || '')}</small></span><button class="btn" data-act="logout">${ic('logout')}Salir</button></div></div>
    <div class="eyebrow">Conexiones</div><div class="glass list">${row('novahub')}${row('vortex')}</div>
    <p class="hint">${ic('info')}El conector corre en el servidor cada pocas horas aunque tengas todo cerrado. Busca tu cuenta de Nova Hub y VORTEX por este mismo correo de Google. No agrega nada a esas apps: solo mira y te lo trae aquí.</p>
    <div class="eyebrow">Archivos</div>
    <div class="glass list"><button class="set" data-act="pick" data-drop="auto"><span class="lg lg-fl">${ic('upload')}</span><span class="bd"><b>Alimentar con archivos</b><small>PDF, Word (.docx), textos, CSV, código e imágenes de hasta 40 MB. Se leen en tu dispositivo; se guardan el texto, un resumen y una miniatura en el cerebro que toca (el archivo original no se sube).</small></span>${ic('chev')}</button></div>
    <div class="eyebrow">Tu IA personal</div>
    <div class="glass list"><a class="set" href="../mi-ia/" target="_blank" rel="noopener" style="text-decoration:none"><img src="../mi-ia/icons/icon-192.png" alt="" width="46" height="46" style="border-radius:14px"><span class="bd"><b>Mi IA</b><small>Su propia app: platica con tu IA personal, que usa todos tus cerebros, tus apps, tu agenda y tus bots. Instálala en tu celular desde ahí.</small></span>${ic('link')}</a></div>
    <div class="eyebrow">Tu guía</div>
    <div class="glass list"><div class="set"><span class="nrset">${window.NeuraFace ? NeuraFace(54) : ''}</span><span class="bd"><b>Neura</b><small>Te explica cada cosa, cómo se conecta todo y cómo va cada cerebro. Te lleva a donde quieras y hace un recorrido guiado.</small></span><button class="btn" data-act="neuraOpen">Hablar</button></div>
      <button class="set" data-act="neuraOn"><span class="bd"><b>Mostrar a Neura</b><small>Se asoma en la orilla de la pantalla.</small></span><span class="toggle ${!window.Neura || Neura.cfg().on ? 'on' : ''}"></span></button>
      <button class="set" data-act="neuraTips"><span class="bd"><b>Consejos de vez en cuando</b><small>Se asoma con un tip según dónde estés.</small></span><span class="toggle ${!window.Neura || Neura.cfg().tips ? 'on' : ''}"></span></button></div>
    <div class="eyebrow">Icono de la app</div>
    <div class="glass appicons">${APP_ICONS.map((nm, i) => `<button class="aic ${curIcon() === i + 1 ? 'on' : ''}" data-appicon="${i + 1}" aria-label="Icono ${nm}"><img src="${iconSrc(i + 1, 192)}" alt="" loading="lazy"><span>${nm}${i === 0 ? ' · principal' : ''}</span></button>`).join('')}</div>
    <p class="hint">${ic('info')}En el navegador cambia al instante. Si ya instalaste Neural Brain en tu celular, desinstálala y vuelve a instalarla para ver el icono nuevo en tu pantalla de inicio.</p>
    <div class="eyebrow">Tus datos</div><div class="glass list">
      <button class="set" data-act="export"><span class="bd"><b>Descargar todo mi cerebro</b><small>Un archivo con tus cerebros, enseñanzas, resúmenes de archivos, lo aprendido y tus recuerdos recientes.</small></span>${ic('down')}</button>
      <a class="set" href="legacy.html" style="text-decoration:none"><span class="bd"><b>Versión anterior</b><small>La interfaz vieja de Neural Brain, por si necesitas algo de ahí.</small></span>${ic('back')}</a></div>
    <p class="hint mono" style="text-align:center;margin-top:26px;font-size:10.5px;letter-spacing:.14em">NEURAL BRAIN 4.0 · NÚCLEO NEURAL · IA GRATUITA DE MODELOS ABIERTOS</p>`;
}

/* ═══════════ Hojas ═══════════ */
const sheetOpen = () => $('#sheet').classList.contains('on');
function openSheet(html) { $('#sheet').innerHTML = '<div class="grab"></div>' + html; $('#back').classList.add('on'); $('#sheet').classList.add('on'); $('#sheet').scrollTop = 0; setTimeout(() => { const t = $('#sheet textarea, #sheet input'); if (t && innerWidth > 720) t.focus(); }, 300); }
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
    <div class="glass list" style="margin-top:14px"><button class="set" data-act="tmaster"><span class="bd"><b>Regla maestra</b><small>Siempre la toma en cuenta${b.toVortex ? ' (también la IA de VORTEX)' : ''}, y te avisa si algo la rompe.</small></span><span class="toggle ${T.master ? 'on' : ''}"></span></button></div>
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
  closeSheet(); go('brain', {brain: id, tab: 'graph'}); toast('Cerebro creado: ya está conectado al núcleo');
}
function feedMenu() {
  const tgt = S.view === 'brain' ? S.cur : 'auto';
  openSheet(`<div class="kick"><i></i>Alimentar</div><h2 style="margin-top:6px">¿Qué le das a tu cerebro?</h2><div class="sub">Todo lo que le das lo hace crecer y lo vuelve más listo.</div>
    <div class="tiles">
      <button class="tile" data-act="teach"><span class="lg lg-nb">${ic('learn')}</span><div><b>Enseñar algo</b><br><small>Una regla, estrategia, idea o lección</small></div></button>
      <button class="tile" data-act="pick" data-drop="${tgt}"><span class="lg lg-fl">${ic('upload')}</span><div><b>Subir archivos</b><br><small>PDF, Word, textos o imágenes${tgt === 'auto' ? ': yo los acomodo' : ''}</small></div></button>
      <button class="tile" data-act="newBrain"><span class="lg lg-vx">${ic('brain')}</span><div><b>Nuevo cerebro</b><br><small>Para entrenarlo de otra forma</small></div></button>
    </div>`);
}
function coreSheet() {
  const d = homeData(), gs = d.gs, tot = Math.max(1, gs.xp);
  const rows = S.brains.slice().sort((a, b) => (gs.per[b.id] || {xp: 0}).xp - (gs.per[a.id] || {xp: 0}).xp).slice(0, 10);
  openSheet(`<div class="kick"><i></i>Núcleo neural</div><h2 style="margin-top:6px">Tu cerebro central · ${esc(gs.stage)}</h2><div class="sub">Se alimenta de todos tus cerebros. Cada enseñanza, archivo y recuerdo lo hace crecer. Nivel ${gs.level} · ${gs.xp.toLocaleString('es-MX')} pts.</div>
    <div class="bar" style="height:8px"><i style="width:${(gs.progress * 100).toFixed(0)}%"></i></div>
    <div class="lbl">Etapas</div><div class="chips">${CoreViz.STAGES.map(s => `<span class="chip tiny ${gs.level >= s[0] ? 'on' : ''}">${gs.level >= s[0] ? ic('check') : ''}${esc(s[1])} · NV ${s[0]}</span>`).join('')}</div>
    <div class="lbl">Quién lo alimenta más</div>
    <div class="diet">${rows.map(b => { const x = (gs.per[b.id] || {xp: 0}).xp; return `<div class="drow"><span style="color:var(--text)">${esc(b.name)}</span><div class="dbar"><i style="width:${(x / tot * 100).toFixed(1)}%;background:linear-gradient(90deg,${b.color},${b.color}88)"></i></div><b>${Math.round(x / tot * 100)}%</b></div>`; }).join('')}</div>
    <div class="row" style="margin-top:20px"><button class="btn pri" style="flex:1" data-go="ask">${ic('chat')}Preguntar</button><button class="btn cy" style="flex:1" data-act="pick" data-drop="auto">${ic('upload')}Archivos</button><a class="btn" style="flex:1" href="../mi-ia/" target="_blank" rel="noopener">${ic('link')}Mi IA</a></div>`);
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
    <div class="lbl">Lo que aprendió</div><div class="glass" style="padding:14px 16px;border-radius:16px">${md(fileSummary(n))}</div>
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
  closeSheet();
  const jobs = files.map(f => ({id: uid(), f, name: f.name, size: f.size, kind: Ingest.kindOf(f), st: 'en fila'}));
  S.ing = S.ing.filter(j => j.st !== 'listo' && j.st !== 'error').concat(jobs); paintIngest();
  if (S.viz) S.viz.drop(null);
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
  el.innerHTML = `<div class="ing-h"><span class="lg lg-fl" style="width:30px;height:30px;flex-basis:30px;border-radius:10px">${ic('upload')}</span><b>${busy ? 'Alimentando tu cerebro…' : pick ? 'Falta elegir cerebro' : 'Listo: tu cerebro lo aprendió'}</b><small>${done}/${S.ing.length}</small><button class="mini" data-act="ingClose" aria-label="Cerrar">${ic('x')}</button></div><div class="ing-l">${S.ing.map(row).join('')}</div>`;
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

/* ═══════════ Eventos ═══════════ */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-hub],[data-appicon],[data-go],[data-brain],[data-tab],[data-act],[data-kind],[data-app],[data-q],[data-askbrain],[data-tb],[data-tk],[data-icon],[data-color],[data-nbs]');
  if (!t) { if (e.target.id === 'back') closeSheet(); return; }
  if (t.tagName === 'A') return;
  const d = t.dataset;
  if (d.go) { if (sheetOpen()) closeSheet(); return go(d.go); }
  if (d.brain) return go('brain', {brain: d.brain, tab: S.view === 'brain' && S.cur !== d.brain ? S.tab : 'graph'});
  if (d.tab) { S.tab = d.tab; S.f.q = ''; S.f.kind = 'all'; S.f.app = 'all'; S.f.fam = ''; render(); return; }
  if (d.hub) { hubGo(d.hub); return; }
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
    case 'core': if (!S.user) return; coreSheet(); break;
    case 'pick': pickFiles(d.drop || (S.view === 'brain' ? S.cur : 'auto')); break;
    case 'closeSheet': closeSheet(); break;
    case 'saveNote': saveNote(); break;
    case 'distill': distill(); break;
    case 'tmaster': readTeach(); T.master = !T.master; t.querySelector('.toggle').classList.toggle('on', T.master); break;
    case 'mic': mic(t); break;
    case 'expand': note.classList.toggle('open'); S.open.has(nid) ? S.open.delete(nid) : S.open.add(nid); break;
    case 'master': { const n = notesOf(b.id).find(x => x.id === nid); if (n) U().collection('brains').doc(b.id).collection('notes').doc(nid).set({master: !n.master, updatedAt: Date.now()}, {merge: true}); break; }
    case 'editNote': { const n = notesOf(b.id).find(x => x.id === nid); if (n) teachSheet(n); break; }
    case 'moveNote': moveSheet(nid, b.id); break;
    case 'moveTo': moveNote(d.nid, d.from, d.to); break;
    case 'viewFile': viewFile(nid, b.id); break;
    case 'dlFile': { const f = S.lastFile || {}; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([f.content || ''], {type: 'text/plain;charset=utf-8'})); a.download = (f.name || 'archivo').replace(/\.[^.]+$/, '') + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); break; }
    case 'delNote': { const n = notesOf(b.id).find(x => x.id === nid); if (confirm(isFile(n) ? '¿Que este cerebro olvide este archivo?' : '¿Que este cerebro olvide esta enseñanza?')) { U().collection('brains').doc(b.id).collection('notes').doc(nid).delete(); if (isFile(n)) U().collection('brains').doc(b.id).collection('files').doc(nid).delete().catch(() => {}); } break; }
    case 'expandEv': { const ev = t.closest('[data-ev]'), id = ev.dataset.ev; ev.classList.toggle('open'); S.open.has(id) ? S.open.delete(id) : S.open.add(id); break; }
    case 'forget': { const id = t.closest('[data-ev]').dataset.ev; if (!confirm('¿Que tu cerebro olvide este recuerdo?')) break; const ibb = Object.keys(S.ib || {}).find(k => S.ib[k].some(e => e.id === id)); (ibb ? U().collection('brains').doc(ibb).collection('inkbot') : U().collection('events')).doc(id).delete(); break; }
    case 'moreEv': S.evLimit += 600; listenEvents(); toast('Cargando más recuerdos…'); break;
    case 'learn': learnNow(); break;
    case 'src': { const s = d.src, cur = new Set(b.sources || []); cur.has(s) ? cur.delete(s) : cur.add(s); saveBrain(b.id, {sources: [...cur]}); break; }
    case 'toVortex': saveBrain(b.id, {toVortex: !b.toVortex}); toast(!b.toVortex ? 'VORTEX lo recibe en la próxima sincronización (en unas horas)' : 'Ya no se le pasa a VORTEX'); break;
    case 'botAuto': saveBrain(b.id, {bot: Object.assign({}, b.bot, {auto: b.bot.auto === false})}); toast(b.bot.auto === false ? 'Lo mejorará cada noche' : 'Mejora automática en pausa'); break;
    case 'botUnlink': if (confirm('¿Desconectar el bot de este cerebro? Lo aprendido se conserva.')) saveBrain(b.id, {kind: 'normal', bot: null}); break;
    case 'autoLearn': saveBrain(b.id, {autoLearn: b.autoLearn === false}); break;
    case 'delBrain': if (confirm(`¿Borrar el cerebro «${b.name}» y todo lo que le enseñaste (incluidos sus archivos)? Tus recuerdos de las apps no se borran.`)) { const ns = await U().collection('brains').doc(b.id).collection('notes').get(), fs = await U().collection('brains').doc(b.id).collection('files').get().catch(() => ({docs: []})); const batch = db.batch(); ns.docs.concat(fs.docs).slice(0, 480).forEach(x => batch.delete(x.ref)); batch.delete(U().collection('brains').doc(b.id)); await batch.commit(); go(isBot(b) ? 'bots' : 'home'); toast('Cerebro borrado'); } break;
    case 'newBrain': newBrainSheet(); break;
    case 'createBrain': createBrain(); break;
    case 'botBrain': { const id = 'bot-' + d.bot; await saveBrain(id, {name: 'Bot · ' + d.botname, kind: 'bot', bot: {id: d.bot, name: d.botname, auto: true}, icon: 'bot', color: '#9a7bff', desc: `Cerebro del bot «${d.botname}»: aprende de cada experimento y lo mejora solo cada noche.`, sources: ['vortex'], toVortex: false, autoLearn: true, order: S.brains.length, createdAt: Date.now()}); closeSheet(); go('brain', {brain: id, tab: 'graph'}); toast('Cerebro del bot creado y guardado en la carpeta «Bots»'); break; }
    case 'conn': { const a = d.app; U().collection('settings').doc('connections').set({[a]: S.conn[a] === false}, {merge: true}); break; }
    case 'clearChat': { if (!confirm('¿Borrar esta conversación?')) break; const bid = $('#chatLog').dataset.b, s = await U().collection('brains').doc(bid).collection('chatHistory').get(); const batch = db.batch(); s.docs.forEach(x => batch.delete(x.ref)); await batch.commit(); S.chats[bid] = []; paintChat(); break; }
    case 'export': exportAll(); break;
    case 'neuraOpen': if (window.Neura) Neura.open(); break;
    case 'neuraOn': if (window.Neura) { Neura.set({on: !Neura.cfg().on}); render(true); } break;
    case 'neuraTips': if (window.Neura) { Neura.set({tips: !Neura.cfg().tips}); render(true); } break;
    case 'clearFam': S.f.fam = ''; render(true); break;
    case 'sideBots': S.sideBots = !S.sideBots; if (S.sideBots && S.view !== 'bots') go('bots'); else side(); break;
    case 'ingPick': { const j = S.ing.find(x => x.id === d.job); if (j && j.ex) saveJob(j, d.bid); break; }
    case 'ingMove': { const j = S.ing.find(x => x.id === d.job); if (j && j.nid) moveSheet(j.nid, j.bid); break; }
    case 'ingClose': S.ing = S.ing.filter(j => ['en fila', 'leyendo', 'pensando'].includes(j.st)); paintIngest(); break;
  }
});
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'noteQ' || id === 'evQ') { S.f.q = e.target.value; clearTimeout(S.qT); S.qT = setTimeout(() => render(true), 160); }
  if (id === 'tText') { const btn = $('#distillBtn'); if (btn) btn.hidden = e.target.value.length < 400; }
  if (id === 'askIn') { e.target.style.height = 'auto'; e.target.style.height = Math.min(140, e.target.scrollHeight) + 'px'; }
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
  if (e.key === 'Escape' && sheetOpen()) closeSheet();
  if (e.target.id === 'askIn' && e.key === 'Enter' && !e.shiftKey && innerWidth > 720) { e.preventDefault(); $('#askForm').requestSubmit(); }
});
addEventListener('resize', () => { clearTimeout(S.rz); S.rz = setTimeout(() => { side(); const seg = $('.seg'); if (seg) movePill(seg); }, 120); });

/* ── Arrastrar y soltar archivos (en cualquier parte; sobre un cerebro va directo a él) ── */
(function dnd() {
  let depth = 0, over = null;
  const hasFiles = e => e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files');
  const setOver = el => { if (over === el) return; if (over) over.classList.remove('drop-on'); over = el; if (el) el.classList.add('drop-on'); const id = el ? el.dataset.drop : null; if (S.viz) S.viz.drop(id || (S.view === 'home' ? 'auto' : null)); const w = $('#dzWhere'); if (w) { const b = id && id !== 'auto' && brain(id); w.textContent = b && b.id === id ? `→ «${b.name}»` : S.view === 'brain' && !id ? `→ «${brain().name}»` : 'o en el núcleo y yo lo acomodo'; } };
  const end = () => { depth = 0; document.body.classList.remove('dragging'); setOver(null); if (S.viz) S.viz.drop(null); };
  addEventListener('dragenter', e => { if (!hasFiles(e) || !S.user) return; e.preventDefault(); depth++; document.body.classList.add('dragging'); });
  addEventListener('dragleave', e => { if (!hasFiles(e)) return; depth = Math.max(0, depth - 1); if (!depth) end(); });
  addEventListener('dragover', e => { if (!hasFiles(e) || !S.user) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; setOver(e.target.closest && e.target.closest('[data-drop]')); });
  addEventListener('drop', e => { if (!hasFiles(e)) return; e.preventDefault(); const el = e.target.closest && e.target.closest('[data-drop]'); const tgt = el ? el.dataset.drop : (S.view === 'brain' ? S.cur : 'auto'); end(); if (S.user) feedFiles(e.dataTransfer.files, tgt); });
  addEventListener('paste', e => { const fs = e.clipboardData && e.clipboardData.files; if (!fs || !fs.length || !S.user) return; if (/^(INPUT|TEXTAREA)$/.test(document.activeElement && document.activeElement.tagName) && ![...fs].some(f => f.type.startsWith('image/'))) return; e.preventDefault(); feedFiles(fs, S.view === 'brain' ? S.cur : 'auto'); });
})();

async function exportAll() {
  const out = {exportado: new Date().toISOString(), cuenta: S.user.email, cerebros: S.brains.map(b => Object.assign({}, b, {_ev: undefined, enseñanzas: notesOf(b.id)})), recuerdos: S.events};
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], {type: 'application/json'})); a.download = 'neural-brain-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ═══════════ Arranque (intro) ═══════════ */
const BOOT = {t0: performance.now(), done: false, i: 0};
(function bootText() { const L = ['INICIALIZANDO NÚCLEO', 'CONECTANDO CEREBROS', 'SINCRONIZANDO RECUERDOS', 'CARGANDO RED NEURONAL']; BOOT.iv = setInterval(() => { const el = $('#bootTxt'); if (el) el.textContent = L[++BOOT.i % L.length]; }, 420); })();
function bootDone(now) {
  if (BOOT.done) return; BOOT.done = true;
  let seen = false; try { seen = !!sessionStorage.getItem('nb4_boot'); sessionStorage.setItem('nb4_boot', '1'); } catch {}
  const wait = now ? 0 : Math.max(0, (seen ? 200 : 1500) - (performance.now() - BOOT.t0));
  setTimeout(() => { clearInterval(BOOT.iv); const t = $('#bootTxt'); if (t) t.textContent = 'EN LÍNEA'; setTimeout(() => $('#boot').classList.add('off'), seen ? 0 : 260); }, wait);
}
setTimeout(() => bootDone(true), 7000);
$('#boot').addEventListener('click', () => bootDone(true));
setInterval(() => { const c = $('#hClock'); if (c) c.innerHTML = clockHtml(); }, 15000);

/* ═══════════ Red neuronal de fondo (ligera; se pausa si no se ve) ═══════════ */
(function net() {
  const c = $('#net'), x = c.getContext('2d'); let W, H, pts = [], raf = 0, last = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); const n = Math.round(Math.min(48, W * H / 30000)); pts = Array.from({length: n}, () => ({x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16})); }
  function frame(t) {
    raf = requestAnimationFrame(frame); if (t - last < 40) return; last = t; x.clearRect(0, 0, W, H);
    for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 150) { x.strokeStyle = `rgba(130,150,255,${(1 - d / 150) * .14})`; x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } }
    x.fillStyle = 'rgba(170,185,255,.45)'; for (const p of pts) { x.beginPath(); x.arc(p.x, p.y, 1.2, 0, 7); x.fill(); }
  }
  size(); addEventListener('resize', size);
  if (!reduce) { raf = requestAnimationFrame(frame); document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(frame); }); }
})();

/* ═══════════ Puente para Neura (neura.js) ═══════════ */
window.NB = {
  signedIn: () => !!S.user,
  md, toast,
  go(v, o) { if (v === 'brain') { o = o || {}; if (!o.brain) o.brain = S.cur; } go(v, o); },
  teach() { if (S.user && S.brains.length) teachSheet(); },
  learn() { learnNow(); },
  pick() { pickFiles(S.view === 'brain' ? S.cur : 'auto'); },
  snapshot() {
    const G = window.BrainGraphs, TN = Object.fromEntries(TABS.map(t => [t[0], t[1]]));
    const where = S.view === 'brain' ? `cerebro «${(brain() || {}).name}» · pestaña ${TN[S.tab] || S.tab}` : ({home: 'Núcleo (inicio)', bots: 'Carpeta de bots', memories: 'Recuerdos', ask: 'Preguntar', settings: 'Ajustes'})[S.view] || S.view;
    const st = a => a === false ? 'pausado' : 'conectado';
    return {view: S.view, tab: S.tab, where, name: firstName(), conn: {novahub: st(S.conn.novahub) + (S.status.novahub ? ', última sincronización ' + ago(S.status.novahub.at) : ', sin sincronizar aún'), vortex: st(S.conn.vortex) + (S.status.vortex ? ', última sincronización ' + ago(S.status.vortex.at) : ', sin sincronizar aún')},
      brains: S.brains.map(b => { const n = notesOf(b.id), e = eventsOf(b), x = G.stats(n, e, b.learned), h = G.hubs(n, e); return {id: b.id, name: b.name, level: x.level, notes: n.length, files: n.filter(isFile).length, masters: x.masters, events: e.length, week: x.week, sources: (b.sources || []).map(q => (APP[q] || {n: q}).n).join(' y '), toVortex: !!b.toVortex, learnedAgo: b.learned && b.learned.at ? ago(b.learned.at) : 'nunca', learned: b.learned && b.learned.text ? b.learned.text.replace(/\s+/g, ' ').slice(0, 450) : '', top: h.slice(0, 3).map(q => q.name + ' (' + q.items.length + ')').join(', ')}; })};
  }
};

try { const v = new URLSearchParams(location.search).get('view'); if (v === 'ai') location.replace('../mi-ia/'); else if (['home', 'memories', 'ask', 'settings', 'bots'].includes(v)) S.view = v; } catch {}
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
boot();
