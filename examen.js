/* ===== MODO EXAMEN: ejercicios generados al azar, sin decir qué algoritmo es ===== */
let RND = Math.random;
function seeded(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ri = (a, b) => a + Math.floor(RND() * (b - a + 1));
const pickR = a => a[Math.floor(RND() * a.length)];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RND() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- plantillas de mapas (solo la forma; los pesos se sortean) ---------- */
const LAYOUTS = ['g2', 'g3', 'g4', 'g9', 'g10'].map(k => ({ nodes: GRAPHS[k].nodes, edges: GRAPHS[k].edges.map(([a, b]) => [a, b]), s: 'S', e: 'M' }));
LAYOUTS.push({ nodes: GRAPHS.gEx.nodes, edges: GRAPHS.gEx.edges.map(([a, b]) => [a, b]), s: 'A', e: 'Z' });
LAYOUTS.push({ nodes: GRAPHS.gP.nodes, edges: GRAPHS.gP.edges.map(([a, b]) => [a, b]), s: 'A2', e: 'D2' });

const COMBOS = {
  sum: 'Dijkstra: cost + w, saco el menor', max: 'Dijkstra: max(cost, w), saco el menor', min: 'Dijkstra: min(cost, w), saco el mayor',
  prod: 'Dijkstra: cost · p, saco el mayor', hops: 'Dijkstra (o BFS): cost + 1, saco el menor', toll: 'Dijkstra: cost + w + peaje(n), saco el menor',
  astar: 'A*: f = g + h, saco el menor f', greedy: 'Voraz: f = h, saco el menor h'
};
const STORY = {
  sum: (s, e) => `Un repartidor sale de <b>${s}</b> y tiene que llegar a <b>${e}</b>. Los números son los <b>minutos</b> que se tarda en cada tramo. ¿Cuánto tarda como mínimo y por dónde va?`,
  max: (s, e) => `Vas en moto de <b>${s}</b> a <b>${e}</b>. Los números son los <b>litros</b> que gasta cada tramo y solo puedes repostar (llenar el depósito) en las ciudades. ¿Cuál es el <b>depósito más pequeño</b> con el que puedes hacer el viaje y por dónde?`,
  min: (s, e) => `Un camión va de <b>${s}</b> a <b>${e}</b>. Cada número es el peso máximo, en toneladas, que aguanta el <b>puente</b> de ese tramo. ¿Cuál es la <b>carga máxima</b> que puede llevar y por dónde?`,
  prod: (s, e) => `Un paquete viaja de <b>${s}</b> a <b>${e}</b>. Cada número es la <b>probabilidad</b> de que el paquete pase ese tramo sin perderse (los tramos son independientes). ¿Por qué ruta es <b>más probable</b> que llegue y con qué probabilidad?`,
  hops: (s, e) => `Viajas en tren de <b>${s}</b> a <b>${e}</b>. Los números son los km de cada tramo, pero el billete se paga por <b>cada tramo</b> que coges, sea largo o corto. ¿Cuántos tramos tiene el viaje más barato y por dónde?`,
  toll: (s, e) => `Vas de <b>${s}</b> a <b>${e}</b>. Los números son los minutos de cada tramo y, además, al <b>entrar</b> en algunas ciudades hay un control que te hace esperar (en naranja, minutos). ¿Cuánto tardas como mínimo y por dónde?`,
  astar: (s, e) => `Vas de <b>${s}</b> a <b>${e}</b> (números = km). Debajo de cada ciudad tienes una <b>estimación h</b> de lo que falta hasta ${e}; nunca se pasa de lo real. Usa la estimación para <b>explorar lo menos posible sin perder el camino óptimo</b>. ¿Coste del camino y ruta?`
};
const ASK = { sum: 'Minutos', max: 'Depósito mínimo (litros)', min: 'Carga máxima (t)', prod: 'Probabilidad (4 decimales)', hops: 'Número de tramos', toll: 'Minutos en total', astar: 'Coste del camino' };

let XN = 0;
function genGraph(mode) {
  const L = pickR(LAYOUTS), id = '_x' + (++XN);
  const W = { sum: () => ri(1, 12), toll: () => ri(1, 10), max: () => ri(2, 15), min: () => ri(3, 20), hops: () => ri(2, 30), astar: () => ri(1, 9), prod: () => pickR([0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95]) }[mode];
  const G = { nodes: L.nodes, edges: L.edges.map(([a, b]) => [a, b, W()]) };
  if (mode === 'toll') { G.toll = {}; for (const n of shuf(Object.keys(L.nodes)).slice(0, 4)) if (n !== L.s && n !== L.e) G.toll[n] = ri(1, 6); }
  if (mode === 'astar') {
    const st = simPQ(G, MODES.sum, L.e, '__none__'), d = {}; st.filter(x => x.type === 'pop').forEach(x => d[x.e.node] = x.e.val);
    const r = ri(0, 2); G.h = {}; for (const n in L.nodes) G.h[n] = Math.max(0, (d[n] ?? 0) - r); G.h[L.e] = 0;
  }
  GRAPHS[id] = G;
  const m = MODES[mode], steps = simPQ(G, m, L.s, L.e), last = steps[steps.length - 1];
  const val = m.heur ? last.e.g : last.e.val, path = pathTo(last.snap.T, L.e);
  const opts = shuf([mode, ...shuf(Object.keys(COMBOS).filter(k => k !== mode)).slice(0, 3)]).map(k => COMBOS[k]);
  return {
    html: `<p>${STORY[mode](L.s, L.e)}</p><div class="gx">${graphSVG(G, { showH: mode === 'astar' })}</div>`,
    parts: [
      { type: 'choice', q: '¿Qué algoritmo y qué combinación usas?', opts, ans: COMBOS[mode] },
      { type: 'num', q: ASK[mode], ans: val, tol: mode === 'prod' ? 6e-4 : 1e-6, show: fmt(val) },
      { type: 'path', q: 'Ruta (nodos separados por espacios, p. ej. «' + L.s + ' … ' + L.e + '»)', ans: path, G, mode, s: L.s, e: L.e, best: val }
    ],
    sol: { kind: 'graph', graph: id, mode, start: L.s, end: L.e }, tag: mode
  };
}
function pathOK(p, input) {
  const ns = String(input).toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean);
  if (ns[0] !== p.s || ns[ns.length - 1] !== p.e) return false;
  const m = MODES[p.mode]; let v = p.mode === 'astar' ? 0 : m.start;
  for (let k = 0; k + 1 < ns.length; k++) {
    const ed = p.G.edges.find(([a, b]) => (a === ns[k] && b === ns[k + 1]) || (b === ns[k] && a === ns[k + 1]));
    if (!ed) return false;
    v = p.mode === 'astar' ? v + ed[2] : m.comb(v, ed[2], ns[k + 1], p.G);
  }
  return near(v, p.best, 1e-6);
}

/* ---------- árboles ---------- */
const LET = ['A', 'B', 'C'];
function randGame(depth, turn, kids = () => ri(2, 3)) {
  if (depth === 0) return ri(-5, 15);
  const n = kids(), t = turn;
  return [t, Array.from({ length: n }, () => randGame(depth - 1, t === 'max' ? 'min' : 'max', () => ri(2, 3)))];
}
function genMinimax() {
  let T; do { T = randGame(3, 'max', () => ri(2, 3)); } while (buildTree(T).length > 26);
  T[2] = T[1].map((_, i) => LET[i]);
  const N = buildTree(T), best = N[0].kids.find(k => N[k].v === N[0].v);
  return { html: `<p>Es tu turno (▲) en un juego por turnos contra un rival que <b>siempre juega lo mejor para él</b> (▼). Las hojas son tus puntos al final. ¿Cuántos puntos te aseguras y qué jugada haces?</p><div class="tw">${treeSVG(N, { gap: 44 })}</div>`,
    parts: [{ type: 'num', q: 'Puntos que te aseguras', ans: N[0].v }, { type: 'choice', q: 'Primera jugada', opts: N[0].kids.map(k => N[k].label), ans: N[best].label }],
    sol: { kind: 'tree', tree: T, gap: 44 }, tag: 'minimax' };
}
function genAB() {
  let T, N, pr; do { T = randGame(3, 'max', () => 2); N = buildTree(T); const ev = simAB(N), s = ev[ev.length - 1].snap; pr = N.filter(n => n.t === 'leaf' && s[n.id].pr).length; } while (pr === 0);
  return { html: `<p>Resuelve este árbol recorriendo los hijos de <b>izquierda a derecha</b> y <b>sin evaluar ninguna hoja que no haga falta</b>.</p><div class="tw">${treeSVG(N, { gap: 50 })}</div>`,
    parts: [{ type: 'num', q: 'Valor de la raíz', ans: N[0].v }, { type: 'num', q: '¿Cuántas hojas no hace falta mirar?', ans: pr }],
    sol: { kind: 'ab', tree: T }, tag: 'ab' };
}
function genExpecti() {
  const T = ['max', Array.from({ length: ri(2, 3) }, () => { const p = pickR([[0.5, 0.5], [0.6, 0.4], [0.3, 0.7], [0.8, 0.2]]); return ['chance', [['min', [ri(-4, 12), ri(-4, 12)]], ['min', [ri(-4, 12), ri(-4, 12)]]], p]; })];
  T[2] = T[1].map((_, i) => LET[i]);
  const N = buildTree(T), best = N[0].kids.find(k => N[k].v === N[0].v);
  return { html: `<p>Juego de mesa: eliges jugada (▲); después se <b>tira un dado</b> (● con sus probabilidades) y luego tu rival elige lo peor para ti (▼). ¿Qué valor esperas y qué haces?</p><div class="tw">${treeSVG(N, { gap: 50 })}</div>`,
    parts: [{ type: 'num', q: 'Valor esperado (2 decimales)', ans: N[0].v, tol: 0.006 }, { type: 'choice', q: 'Jugada', opts: N[0].kids.map(k => N[k].label), ans: N[best].label }],
    sol: { kind: 'tree', tree: T, gap: 50 }, tag: 'expecti' };
}
function genDecision() {
  const acts = shuf(['Invertir en bolsa', 'Abrir una tienda', 'Comprar un piso', 'Montar una app', 'Dejar el dinero en el banco']).slice(0, 3);
  const rows = acts.map((a, i) => { if (a === 'Dejar el dinero en el banco') { const v = ri(1, 6); return { a, p: 1, g: v, b: v }; } const p = pickR([0.3, 0.4, 0.5, 0.6, 0.7]); return { a, p, g: ri(8, 40), b: -ri(2, 25) }; });
  const T = ['max', rows.map(r => r.p === 1 ? r.g : ['chance', [r.g, r.b], [r.p, r6(1 - r.p)]]), rows.map(r => r.a)];
  const meu = rows.map(r => r6(r.p * r.g + (1 - r.p) * r.b)), mn = rows.map(r => Math.min(r.g, r.b)), mx = rows.map(r => Math.max(r.g, r.b));
  const arg = v => rows[v.indexOf(Math.max(...v))].a;
  if (new Set(meu).size < 3 || new Set(mn).size < 3 || new Set(mx).size < 3) return genDecision();
  return { html: `<p>Tienes que decidir qué hacer con tus ahorros. Beneficios (miles de €):</p><div class="tw"><table class="t"><tr><th>Opción</th><th>Si sale bien</th><th>Si sale mal</th><th>P(sale bien)</th></tr>${rows.map(r => `<tr><td>${r.a}</td><td>${r.g}</td><td>${r.b}</td><td>${r.p}</td></tr>`).join('')}</table></div>`,
    parts: [
      { type: 'choice', q: 'Un inversor <b>pesimista</b> (se pone en lo peor), ¿qué elige?', opts: acts, ans: arg(mn) },
      { type: 'choice', q: 'Un inversor <b>optimista</b> (se pone en lo mejor), ¿qué elige?', opts: acts, ans: arg(mx) },
      { type: 'choice', q: 'Si quieres <b>maximizar lo que ganas de media</b>, ¿qué eliges?', opts: acts, ans: arg(meu) },
      { type: 'num', q: '¿Cuánto ganas de media con esa opción? (2 decimales)', ans: Math.max(...meu), tol: 0.006 }],
    sol: { kind: 'tree', tree: T, gap: 120 }, tag: 'decision' };
}
function genBayes() {
  const sit = pickR([['una enfermedad', 'el test da positivo', 'estar enfermo'], ['un fallo en una pieza', 'la alarma salta', 'que la pieza tenga fallo'], ['spam', 'el correo contiene «gratis»', 'que sea spam']]);
  const pr = pickR([0.01, 0.02, 0.05, 0.1, 0.2]), se = pickR([0.8, 0.9, 0.95, 0.99]), fp = pickR([0.02, 0.05, 0.1, 0.15]);
  const pE = r6(pr * se + (1 - pr) * fp), post = r6(pr * se / pE);
  return { html: `<p>La probabilidad a priori de ${sit[0]} es <b>${pr}</b>. Si lo hay, ${sit[1]} con probabilidad <b>${se}</b>; si no lo hay, ${sit[1]} con probabilidad <b>${fp}</b>. Sabemos que ${sit[1]}.</p>`,
    parts: [{ type: 'num', q: 'P(' + sit[1] + ') (4 decimales)', ans: pE, tol: 6e-4 }, { type: 'num', q: 'Probabilidad de ' + sit[2] + ' sabiendo que ' + sit[1] + ' (4 decimales)', ans: post, tol: 6e-4 }],
    sol: { kind: 'html', html: `<p>P(E) = ${pr}·${se} + ${r6(1 - pr)}·${fp} = <b>${fmt(pE)}</b></p><p>P(H|E) = ${pr}·${se} / ${fmt(pE)} = <b>${fmt(post)}</b></p>` }, tag: 'bayes' };
}
const GEN3 = ['sum', 'max', 'min', 'prod', 'hops', 'toll', 'astar'].map(m => () => genGraph(m));
const GEN4 = [genMinimax, genAB, genExpecti, genDecision, genBayes];

/* ---------- página ---------- */
let EXAM = null;
function newExam(tema, n, seed) {
  RND = seeded(seed); XN = 0;
  const pool = tema === 3 ? GEN3 : tema === 4 ? GEN4 : [...GEN3, ...GEN4];
  let order = []; while (order.length < n) order.push(...shuf(pool));
  EXAM = { tema, n, seed, qs: order.slice(0, n).map(g => g()), done: false, t0: Date.now() };
  RND = Math.random;
}
function examPage() {
  document.title = 'Modo examen · Sé el mejor en IA';
  const cfg = EXAM || { tema: 0, n: 6 };
  $('#app').innerHTML = `<div class="crumb"><a href="#/">← Portada</a></div>
  <h1>📝 Modo examen</h1>
  <p class="lead">Ejercicios generados al azar: cada examen tiene grafos, árboles y números nuevos. El enunciado <b>no dice qué algoritmo es</b>: reconocerlo es parte del examen. No hay pistas; se corrige al entregar.</p>
  <div class="card excfg"><label>Temario <select id="xt"><option value="0">Temas 3 y 4</option><option value="3">Solo Tema 3</option><option value="4">Solo Tema 4</option></select></label>
    <label>Preguntas <select id="xn">${[4, 6, 8, 10].map(k => `<option>${k}</option>`).join('')}</select></label>
    <button class="pri" id="xnew">🎲 Crear nuevo examen</button><span id="xclock" class="mut"></span></div>
  <div id="xq"></div>`;
  $('#xt').value = cfg.tema; $('#xn').value = cfg.n;
  $('#xnew').onclick = () => { newExam(+$('#xt').value, +$('#xn').value, (Math.random() * 1e9) | 0); drawExam(); };
  if (EXAM) drawExam();
}
function drawExam() {
  const E = EXAM;
  $('#xq').innerHTML = `<p class="mut">Examen nº ${E.seed % 100000} · ${E.n} preguntas · todas valen lo mismo.</p>` + E.qs.map((q, i) => `
    <section class="ex xq" data-q="${i}"><header><h3>Pregunta ${i + 1}</h3><span class="ok"></span></header><div class="body">
      <div class="enun">${q.html}</div>
      ${q.parts.map((p, j) => `<div class="xp" data-p="${j}"><div>${String.fromCharCode(97 + j)}) ${p.q}</div>${p.type === 'choice'
        ? `<div class="xopts">${p.opts.map(o => `<label><input type="radio" name="q${i}p${j}" value="${esc(o)}"> ${o}</label>`).join('')}</div>`
        : `<input class="${p.type === 'path' ? 'xpath' : 'num'}" ${p.type === 'num' ? 'inputmode="decimal"' : ''}>`}<div class="xfb"></div></div>`).join('')}
      <div class="xsol"></div></div></section>`).join('') +
    `<p style="text-align:center;margin:24px 0"><button class="pri big" id="xsend">✅ Entregar examen</button></p><div id="xres"></div>`;
  $('#xsend').onclick = gradeExam;
  clearInterval(window._xclk);
  window._xclk = setInterval(() => { if (!EXAM || EXAM.done || !$('#xclock')) return clearInterval(window._xclk); const s = ((Date.now() - EXAM.t0) / 1000) | 0; $('#xclock').textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
}
function gradeExam() {
  const E = EXAM; let tot = 0; const scores = [];
  E.done = true;
  E.qs.forEach((q, i) => {
    const sec = $(`.xq[data-q="${i}"]`); let ok = 0;
    q.parts.forEach((p, j) => {
      const box = $(`.xp[data-p="${j}"]`, sec);
      let good;
      if (p.type === 'choice') good = $(`input[name="q${i}p${j}"]:checked`, sec)?.value === p.ans;
      else if (p.type === 'num') good = near(parseNum($('input', box).value), p.ans, p.tol || 1e-6);
      else good = pathOK(p, $('input', box).value);
      if (good) ok++;
      box.classList.add(good ? 'good' : 'bad');
      $('.xfb', box).innerHTML = good ? '✓' : `✗ Era: <b>${p.type === 'path' ? p.ans.join(' → ') : p.type === 'num' ? (p.show || fmt(p.ans)) : p.ans}</b>`;
      box.querySelectorAll('input').forEach(x => x.disabled = true);
    });
    const sc = ok / q.parts.length; tot += sc; scores.push(sc);
    $('.ok', sec).textContent = `${ok}/${q.parts.length}`;
    const sb = $('.xsol', sec);
    sb.innerHTML = `<button data-s="1">👀 Ver la solución paso a paso</button><div class="hpanel sol" hidden></div>`;
    $('[data-s]', sb).onclick = () => { const p = $('.hpanel', sb); p.hidden = !p.hidden; if (!p.innerHTML) mountSol(p, { ...q.sol, id: 'xs' + i }); };
  });
  const nota = Math.round(100 * tot / E.qs.length) / 10, s = ((Date.now() - E.t0) / 1000) | 0;
  saveExam(E, scores, s);
  $('#xsend').remove();
  $('#xres').innerHTML = `<div class="card xnota ${nota >= 5 ? 'ok' : 'ko'}"><div class="big">${fmt(nota)}<small>/10</small></div><p>${nota >= 9 ? '¡Sobresaliente! 🎉' : nota >= 7 ? 'Notable, muy bien.' : nota >= 5 ? 'Aprobado. Repasa las que has fallado.' : 'Toca repasar: mira las soluciones de las que has fallado.'} Tiempo: ${Math.floor(s / 60)} min ${s % 60} s.</p>
    <p><a href="#/progreso">📈 Ver cómo vas mejorando</a></p>
    <button class="pri" onclick="newExam(EXAM.tema, EXAM.n, (Math.random()*1e9)|0); drawExam(); scrollTo(0,0)">🎲 Hacer otro examen distinto</button></div>`;
  $('#xres').scrollIntoView({ behavior: 'smooth' });
}
