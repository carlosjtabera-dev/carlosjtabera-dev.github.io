/* ===== MI PROGRESO: historial, gráfica, logros y ánimo ===== */
const AUTOR = 'Carlos Tabera';
const EXST = { get: () => { try { return JSON.parse(localStorage.getItem('iaExams') || '[]'); } catch (e) { return []; } }, set: v => localStorage.setItem('iaExams', JSON.stringify(v)) };
const TAGS = {
  sum: ['Dijkstra (suma)', 'dijkstra'], max: ['Dijkstra con max (depósito)', 'variantes'], min: ['Dijkstra con min (camión)', 'variantes'],
  prod: ['Dijkstra con producto (probabilidades)', 'variantes'], hops: ['Menos tramos (cost + 1)', 'variantes'], toll: ['Dijkstra con peajes', 'variantes'],
  astar: ['A*', 'astar'], minimax: ['Minimax', 'minimax'], ab: ['Poda α-β', 'alfabeta'], expecti: ['Expectiminimax (azar)', 'minimax'],
  decision: ['Maximin / Maximax / MEU', 'decision'], bayes: ['Bayes', 'bayes']
};
function saveExam(E, scores, secs) {
  const h = EXST.get();
  h.push({ t: Date.now(), nota: Math.round(100 * scores.reduce((a, b) => a + b, 0) / scores.length) / 10, tema: E.tema, n: E.n, secs, q: E.qs.map((q, i) => [q.tag, Math.round(scores[i] * 100) / 100]) });
  EXST.set(h);
}
const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function activeDays() {
  const s = new Set(); Object.values(DONE).forEach(v => { if (v > 1e12) s.add(dayKey(v)); }); EXST.get().forEach(e => s.add(dayKey(e.t))); return s;
}
function streak() {
  const s = activeDays(); let n = 0, d = new Date();
  if (!s.has(dayKey(d))) d.setDate(d.getDate() - 1);
  while (s.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function gradeChart(h) {
  const W = 600, H = 230, L = 34, R = 16, T = 14, B = 30, n = h.length;
  const x = i => n === 1 ? (L + W - R) / 2 : L + i * (W - L - R) / (n - 1), y = v => T + (10 - v) * (H - T - B) / 10;
  let s = `<svg viewBox="0 0 ${W} ${H}" class="pchart" role="img" aria-label="Nota de cada examen">`;
  for (const v of [0, 5, 10]) s += `<line class="${v === 5 ? 'g5' : 'g'}" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  s += `<text class="ax" x="${W - R}" y="${y(5) - 6}" text-anchor="end">aprobado</text>`;
  if (n > 1) s += `<polyline class="ln" points="${h.map((e, i) => x(i) + ',' + y(e.nota)).join(' ')}"/>`;
  h.forEach((e, i) => { s += `<circle class="pt" cx="${x(i)}" cy="${y(e.nota)}" r="5"/>`; });
  const lst = h[n - 1]; s += `<text class="lbl" x="${x(n - 1)}" y="${y(lst.nota) - 12}" text-anchor="${n > 1 ? 'end' : 'middle'}">${fmt(lst.nota)}</text>`;
  h.forEach((e, i) => { s += `<circle class="hit" data-i="${i}" cx="${x(i)}" cy="${y(e.nota)}" r="16"/>`; });
  s += `<text class="ax" x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">exámenes (del primero al último)</text>`;
  return s + '</svg>';
}

function logros(h, tot, d3, d4, t3, t4, st) {
  const best = Math.max(0, ...h.map(e => e.nota));
  return [
    ['👣', 'Primer paso', 'Haz tu primer ejercicio', tot >= 1],
    ['🔟', 'En marcha', '10 ejercicios hechos', tot >= 10],
    ['🗺️', 'Explorador', 'Todo el Tema 3', d3 >= t3],
    ['🎲', 'Estratega', 'Todo el Tema 4', d4 >= t4],
    ['📝', 'Valiente', 'Haz tu primer examen', h.length >= 1],
    ['✅', 'Aprobado', 'Saca un 5 en un examen', best >= 5],
    ['⭐', 'Notable', 'Saca un 7', best >= 7],
    ['🏆', 'Sobresaliente', 'Saca un 9', best >= 9],
    ['💯', 'Perfecto', 'Saca un 10', best >= 10],
    ['🔁', 'Constante', '5 exámenes hechos', h.length >= 5],
    ['🔥', 'Racha', '3 días seguidos practicando', st >= 3],
    ['📈', 'Mejorando', 'Supera la nota de tu examen anterior', h.some((e, i) => i && e.nota > h[i - 1].nota)]
  ];
}

function progresoPage() {
  document.title = 'Mi progreso · Sé el mejor en IA';
  const h = EXST.get(), tot = ALL_EX.filter(id => DONE[id]).length;
  const p3 = temaProg(3), p4 = temaProg(4), st = streak();
  const best = h.length ? Math.max(...h.map(e => e.nota)) : null;
  const last3 = h.slice(-3), prev3 = h.slice(-6, -3), avg = a => a.reduce((s, e) => s + e.nota, 0) / a.length;
  let trend = '';
  if (last3.length && prev3.length) { const d = avg(last3) - avg(prev3); trend = d > 0.05 ? `Tus 3 últimos exámenes van <b>+${fmt(Math.round(d * 10) / 10)}</b> puntos por encima de los 3 anteriores. 📈` : d < -0.05 ? `Los últimos te han salido algo peor (${fmt(Math.round(d * 10) / 10)}). Repasa lo de abajo y vuelve a intentarlo, que se recupera rápido.` : 'Vas estable: ahora toca subir un escalón.'; }
  const msg = !tot && !h.length ? '¡Bienvenido! Empieza por cualquier lección o lánzate a un examen. Cada ejercicio cuenta. 💪'
    : best >= 9 ? '¡Estás que te sales! Mantén el ritmo y el examen está hecho. 🏆'
      : best >= 5 ? '¡Ya apruebas! Ahora a por la nota: mira abajo qué te cuesta más. ⭐'
        : h.length ? 'Cada examen que haces te deja más preparado. Mira qué fallas y repásalo. 🚀'
          : `Llevas ${tot} ejercicio${tot === 1 ? '' : 's'}. Cuando te veas con fuerzas, prueba el modo examen. 🚀`;
  // puntos fuertes y débiles
  const agg = {}; h.forEach(e => (e.q || []).forEach(([t, s]) => { if (!t) return; (agg[t] = agg[t] || { s: 0, n: 0 }); agg[t].s += s; agg[t].n++; }));
  const rows = Object.entries(agg).map(([t, a]) => ({ t, pct: Math.round(100 * a.s / a.n), n: a.n })).sort((a, b) => a.pct - b.pct);
  const L = logros(h, tot, p3.d, p4.d, p3.tot, p4.tot, st), got = L.filter(x => x[3]).length;
  const bar = (pct, cls = '') => `<span class="pbar ${cls}"><i style="width:${pct}%"></i></span>`;
  $('#app').innerHTML = `<div class="crumb"><a href="#/">← Portada</a></div>
  <h1>📈 Mi progreso</h1>
  <div class="card pmood"><p class="big">${msg}</p>${trend ? `<p>${trend}</p>` : ''}</div>
  <div class="pstats">
    <div class="card"><b>${tot}<small>/${ALL_EX.length}</small></b><span>ejercicios hechos</span></div>
    <div class="card"><b>${h.length}</b><span>exámenes hechos</span></div>
    <div class="card"><b>${best == null ? '—' : fmt(best)}</b><span>mejor nota</span></div>
    <div class="card"><b>${st} ${st >= 2 ? '🔥' : ''}</b><span>día${st === 1 ? '' : 's'} seguido${st === 1 ? '' : 's'} practicando</span></div>
  </div>
  <div class="card pbak"><h3>💾 Copia de seguridad del progreso</h3>
    <p class="mut">Tu progreso se guarda <b>en este navegador</b> (y en este perfil de Chrome). Si abres la web en otro navegador, otro perfil u otro ordenador, empieza de cero. Para llevártelo: pulsa <b>Copiar mi código</b> aquí, y allí pega el código y pulsa <b>Cargar código</b>. No se pierde nada de lo que ya tengas: se juntan los dos.</p>
    <p><button class="pri" onclick="progCopy(this)">📋 Copiar mi código</button></p>
    <textarea id="progcode" rows="3" style="width:100%;font:12px monospace" placeholder="Pega aquí un código de progreso…"></textarea>
    <p><button onclick="progLoad()">📥 Cargar código</button> <span id="progmsg" class="mut"></span></p></div>
  <h2>Notas de tus exámenes</h2>
  ${h.length ? `<div class="card pch"><div class="tw">${gradeChart(h.slice(-20))}</div><div class="ptip" hidden></div>
    <details><summary>Ver como tabla</summary><div class="tw"><table class="t"><tr><th>#</th><th>Fecha</th><th>Temario</th><th>Preguntas</th><th>Tiempo</th><th>Nota</th></tr>
    ${h.map((e, i) => `<tr><td>${i + 1}</td><td>${new Date(e.t).toLocaleDateString('es-ES')}</td><td>${e.tema ? 'Tema ' + e.tema : 'Temas 3 y 4'}</td><td>${e.n}</td><td>${Math.floor(e.secs / 60)}:${String(e.secs % 60).padStart(2, '0')}</td><td><b>${fmt(e.nota)}</b></td></tr>`).reverse().join('')}</table></div></details></div>`
    : `<div class="card"><p>Todavía no has hecho ningún examen. Aquí verás cómo sube tu nota.</p><a href="#/examen"><button class="pri">📝 Hacer mi primer examen</button></a></div>`}
  ${rows.length ? `<h2>Qué se te da mejor y qué repasar</h2><div class="card"><p class="mut">Según tus respuestas en los exámenes.</p>
    ${rows.map(r => `<div class="prow"><span>${TAGS[r.t]?.[0] || r.t} <small class="mut">(${r.n} pregunta${r.n === 1 ? '' : 's'})</small></span>${bar(r.pct, r.pct >= 70 ? 'good' : r.pct < 50 ? 'low' : '')}<b>${r.pct}%</b>${r.pct < 70 && TAGS[r.t] ? `<a href="#/${TAGS[r.t][1]}/teoria">Repasar →</a>` : '<span class="ok">💪</span>'}</div>`).join('')}</div>` : ''}
  <h2>Lecciones</h2>
  <div class="card">${[3, 4].map(n => `<p class="nt t${n}"><b>Tema ${n} · ${TEMAS[n].t}</b> — ${n === 3 ? p3.d : p4.d}/${n === 3 ? p3.tot : p4.tot}</p>` +
    LESSONS.filter(l => l.tema === n).map(l => { const d = doneIn(l), pc = Math.round(100 * d / l.ex.length); return `<div class="prow"><a href="#/${l.id}/ejercicios">${l.t}</a>${bar(pc, pc === 100 ? 'good' : '')}<b>${d}/${l.ex.length}</b>${pc === 100 ? '<span class="ok">✓</span>' : '<span></span>'}</div>`; }).join('')).join('')}</div>
  <h2>Logros <small class="mut">${got}/${L.length}</small></h2>
  <div class="logros">${L.map(([i, t, d, ok]) => `<div class="logro ${ok ? 'on' : ''}"><span class="li">${i}</span><b>${t}</b><small>${d}</small></div>`).join('')}</div>`;
  const ch = $('.pch');
  if (ch) {
    const tip = $('.ptip', ch), H = h.slice(-20), off = h.length - H.length;
    ch.addEventListener('mouseover', e => { const c = e.target.closest('.hit'); if (!c) return; const k = +c.dataset.i, ex = H[k], r = c.getBoundingClientRect(), b = ch.getBoundingClientRect();
      tip.innerHTML = `<b>Examen ${k + off + 1}: ${fmt(ex.nota)}</b><br>${new Date(ex.t).toLocaleDateString('es-ES')} · ${ex.n} preguntas`; tip.hidden = false;
      tip.style.left = (r.left - b.left + r.width / 2) + 'px'; tip.style.top = (r.top - b.top - 8) + 'px'; });
    ch.addEventListener('mouseout', e => { if (e.target.closest('.hit')) tip.hidden = true; });
  }
}

/* copia de seguridad: código con los ejercicios hechos y los exámenes */
function progCode() { return btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, d: DONE, e: EXST.get() })))); }
function progCopy(btn) {
  const c = progCode(), ta = $('#progcode'); ta.value = c; ta.select();
  (navigator.clipboard ? navigator.clipboard.writeText(c) : Promise.reject()).then(() => { btn.textContent = '✓ Copiado'; }, () => { document.execCommand('copy'); btn.textContent = '✓ Copiado'; });
}
function progLoad() {
  const m = $('#progmsg');
  try {
    const o = JSON.parse(decodeURIComponent(escape(atob($('#progcode').value.trim()))));
    if (!o || typeof o.d !== 'object') throw 0;
    let n = 0; for (const k in o.d) if (!DONE[k]) { DONE[k] = o.d[k]; n++; }
    store.set(DONE);
    const h = EXST.get(), ts = new Set(h.map(x => x.t)), add = (o.e || []).filter(x => !ts.has(x.t));
    if (add.length) EXST.set([...h, ...add].sort((a, b) => a.t - b.t));
    m.textContent = `✓ Cargado: ${n} ejercicios y ${add.length} exámenes nuevos.`;
    setTimeout(route, 1200);
  } catch (e) { m.textContent = '✗ Ese código no es válido. Cópialo entero.'; }
}
/* pide al navegador que no borre los datos de la web */
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
