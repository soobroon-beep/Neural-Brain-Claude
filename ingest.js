/* NEURAL BRAIN · alimentar con archivos.
   Lee PDF, Word (.docx), texto (txt, md, csv, json, html, código) e imágenes en el propio navegador:
   saca el texto, hace una miniatura y propone a qué cerebro va (IA; si no responde, por palabras clave).
   Las librerías de PDF y Word se cargan solo cuando hacen falta. */
(function (root) {
  'use strict';
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  const PDFW = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const MAMMOTH = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js';
  const MAX_TEXT = 180000, MAX_MB = 40;
  const TEXT_EXT = /\.(txt|md|markdown|csv|tsv|json|html?|xml|js|ts|py|pine|pinescript|log|yml|yaml|ini|rtf|srt|vtt)$/i;
  const loaded = {};
  const load = src => loaded[src] || (loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error('No cargó el lector')); }; document.head.appendChild(s); }));

  function kindOf(f) {
    const n = f.name.toLowerCase(), t = f.type || '';
    if (t === 'application/pdf' || n.endsWith('.pdf')) return 'pdf';
    if (n.endsWith('.docx')) return 'docx';
    if (t.startsWith('image/')) return 'image';
    if (t.startsWith('text/') || TEXT_EXT.test(n) || t === 'application/json') return 'text';
    if (t.startsWith('video/')) return 'video';
    if (t.startsWith('audio/')) return 'audio';
    return 'other';
  }
  const clean = s => String(s || '').replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  async function thumbFromCanvas(src, w, h, max) {
    max = max || 420; const k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .72);
  }
  async function imageThumb(f) {
    try { const bm = await createImageBitmap(f); const u = await thumbFromCanvas(bm, bm.width, bm.height); bm.close && bm.close(); return u; }
    catch { return new Promise(res => { const img = new Image(); img.onload = async () => { res(await thumbFromCanvas(img, img.naturalWidth, img.naturalHeight)); URL.revokeObjectURL(img.src); }; img.onerror = () => res(''); img.src = URL.createObjectURL(f); }); }
  }
  async function readPdf(f) {
    await load(PDFJS); const pdfjs = root.pdfjsLib; pdfjs.GlobalWorkerOptions.workerSrc = PDFW;
    const doc = await pdfjs.getDocument({data: await f.arrayBuffer()}).promise; let text = '', thumb = '';
    try { const p = await doc.getPage(1), vp0 = p.getViewport({scale: 1}), vp = p.getViewport({scale: 420 / Math.max(vp0.width, vp0.height)}), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; await p.render({canvasContext: c.getContext('2d'), viewport: vp}).promise; thumb = c.toDataURL('image/jpeg', .72); } catch {}
    for (let i = 1; i <= Math.min(doc.numPages, 250) && text.length < MAX_TEXT; i++) {
      const pg = await doc.getPage(i), tc = await pg.getTextContent(); let line = '', out = [];
      for (const it of tc.items) { line += it.str; if (it.hasEOL) { out.push(line); line = ''; } else line += ' '; }
      if (line) out.push(line); text += out.join('\n') + '\n\n';
    }
    return {text: clean(text), thumb, pages: doc.numPages};
  }
  async function readDocx(f) { await load(MAMMOTH); const r = await root.mammoth.extractRawText({arrayBuffer: await f.arrayBuffer()}); return {text: clean(r.value)}; }
  async function readText(f) {
    let t = await f.text();
    if (/\.html?$/i.test(f.name)) { const d = new DOMParser().parseFromString(t, 'text/html'); d.querySelectorAll('script,style').forEach(x => x.remove()); t = d.body ? d.body.innerText || d.body.textContent : t; }
    if (/\.rtf$/i.test(f.name)) t = t.replace(/\\[a-z]+-?\d* ?|[{}]/g, '');
    return {text: clean(t)};
  }

  /* Lee un archivo → {kind, text, thumb, pages} */
  async function extract(f) {
    const kind = kindOf(f);
    if (f.size > MAX_MB * 1048576) throw new Error(`Pesa más de ${MAX_MB} MB`);
    let r = {};
    if (kind === 'pdf') r = await readPdf(f);
    else if (kind === 'docx') r = await readDocx(f);
    else if (kind === 'text') r = await readText(f);
    else if (kind === 'image') r = {thumb: await imageThumb(f)};
    return Object.assign({kind, text: '', thumb: '', pages: 0}, r, {text: (r.text || '').slice(0, MAX_TEXT)});
  }

  /* Palabras clave por tema: respaldo cuando la IA no responde */
  const TOPICS = [
    [/tatu|tattoo|ink|tinta|cliente|cita|flash|boceto|sketch|aguja|maquina|estencil|stencil|piel|irezumi|neo ?japon|new ?school|koi|dragon|oni|hannya|sesion/i, ['tatuaje', 'tatu', 'ink', 'tattoo']],
    [/trad|btc|bitcoin|crypto|cripto|long|short|vela|fibonacci|indicador|soporte|resistencia|apalanc|bingx|binance|scalp|swing|stop ?loss|take ?profit|rsi|ema|volumen|liquidez|chart|grafic|vortex|backtest|estrategia de/i, ['trading', 'trade', 'cripto', 'mercado']],
    [/bot|nova bot|senal|señal|algoritm|automat|pine ?script|webhook/i, ['bot', 'trading']],
    [/\bia\b|\bai\b|gpt|claude|gemini|llm|modelo|prompt|agente|machine|neural|codigo|código|javascript|python|api|firebase|app|pwa|github|software|programa/i, ['ia', 'tecnolog', 'tech', 'ai']],
    [/proyecto|tarea|habito|hábito|diario|meta|objetivo|rutina|nova hub|agenda|productiv|personal|salud|familia/i, ['vida', 'proyecto', 'personal']]
  ];
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function guess(brains, name, text) {
    const hay = norm(name + ' ' + String(text || '').slice(0, 6000));
    const score = new Map(brains.map(b => [b.id, 0]));
    for (const b of brains) { // el nombre y la descripción del propio cerebro cuentan
      for (const w of norm(b.name + ' ' + (b.desc || '')).split(/[^a-z0-9]+/).filter(w => w.length > 3)) if (hay.includes(w)) score.set(b.id, score.get(b.id) + 2);
    }
    for (const [re, keys] of TOPICS) {
      const m = hay.match(new RegExp(re.source, 'gi')); if (!m) continue;
      for (const b of brains) { const k = norm(b.id + ' ' + b.name); if (keys.some(x => k.includes(x))) score.set(b.id, score.get(b.id) + m.length * 3); }
    }
    const best = [...score.entries()].sort((a, b) => b[1] - a[1])[0];
    return best && best[1] > 0 ? best[0] : null;
  }

  /* IA: resume y elige cerebro. Devuelve {brain, summary, tags} */
  async function digest(L, brains, file, ex, forced, who) {
    const list = brains.map(b => `- ${b.id}: ${b.name}${b.desc ? ' — ' + b.desc : ''}`).join('\n');
    const body = ex.text ? ex.text.slice(0, 9000) : '(sin texto: es ' + (ex.kind === 'image' ? 'una imagen' : 'un archivo ' + ex.kind) + ')';
    const sys = `Eres el clasificador del «segundo cerebro» de ${who || 'el usuario'} (tatuador profesional y trader de cripto que también crea apps). Respondes SIEMPRE en español y SOLO con JSON válido, sin texto extra.
Te paso un archivo. Tareas:
1) ${forced ? `Ya va al cerebro «${forced}»; pon ese id en "cerebro".` : 'Elige a qué cerebro pertenece (usa el id exacto de la lista).'}
2) Escribe "resumen": lo que el cerebro debe aprender de este archivo, en 3 a 8 viñetas cortas que empiecen con «- » (ideas, reglas, datos concretos). Nada de relleno.
3) "etiquetas": 2 a 5 palabras clave en minúsculas.
Cerebros:
${list}
Formato exacto: {"cerebro":"id","resumen":"- ...\\n- ...","etiquetas":["a","b"]}`;
    const r = await L.chat([{role: 'system', content: sys}, {role: 'user', content: `Archivo: ${file.name}\n\n${body}`}], {maxTokens: 700, temperature: .2, timeout: 60000});
    const m = String(r.text || '').match(/\{[\s\S]*\}/); if (!m) throw new Error('Sin JSON');
    const j = JSON.parse(m[0]);
    const id = brains.some(b => b.id === j.cerebro) ? j.cerebro : null;
    return {brain: forced || id, summary: String(j.resumen || '').trim().slice(0, 2400), tags: (Array.isArray(j.etiquetas) ? j.etiquetas : []).map(x => String(x).toLowerCase().trim()).filter(Boolean).slice(0, 6)};
  }
  function fallbackSummary(file, ex) {
    if (!ex.text) return '';
    const lines = ex.text.split('\n').map(s => s.trim()).filter(s => s.length > 25).slice(0, 6);
    return lines.map(l => '- ' + (l.length > 220 ? l.slice(0, 219) + '…' : l)).join('\n');
  }
  const size = n => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(0) + ' KB' : (n / 1048576).toFixed(1) + ' MB';

  const api = {extract, kindOf, guess, digest, fallbackSummary, size};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Ingest = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
