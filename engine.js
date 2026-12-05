/* ===== utilidades ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = v => v === Infinity ? '∞' : v === -Infinity ? '−∞' : v == null ? '' : (Number.isInteger(v) ? String(v) : String(+(+v).toFixed(4)));
const parseNum = s => {
  s = String(s).trim().replace(/\s/g, '').replace(',', '.').replace('−', '-');
  if (/^\+?(inf|∞|infinito)$/i.test(s)) return Infinity;
  if (/^-(inf|∞|infinito)$/i.test(s)) return -Infinity;
  if (s === '') return NaN;
  return Number(s);
};
const near = (a, b, tol = 1e-6) => a === b || Math.abs(a - b) <= tol;
const r6 = v => Number.isFinite(v) ? +v.toFixed(6) : v;
const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const store = {
  get() { try { return JSON.parse(localStorage.getItem('iaPract') || '{}'); } catch (e) { return {}; } },
  set(o) { try { localStorage.setItem('iaPract', JSON.stringify(o)); } catch (e) {} }
};
let DONE = store.get();
function markDone(id) {
  if (!DONE[id]) { DONE[id] = Date.now(); store.set(DONE); }
  window.dispatchEvent(new CustomEvent('progreso'));
}

/* ===== grafos ===== */
const ekey = (a, b) => a < b ? a + '|' + b : b + '|' + a;
function nbrs(G, n, opt = {}) {
  const out = [];
  for (const [a, b, w] of G.edges) {
    if (a === n) out.push({ n: b, w: G.enter ? G.enter[b] : w });
    else if (b === n && !G.directed) out.push({ n: a, w: G.enter ? G.enter[a] : w });
  }
  return out.filter(x => !(opt.blocked || []).includes(x.n)).sort((x, y) => (x.n < y.n ? -1 : 1) * (opt.desc ? -1 : 1));
}

function graphSVG(G, o = {}) {
  const st = o.state || {}, badge = o.badge || {}, tree = o.tree || new Set();
  let s = `<svg viewBox="0 0 ${G.w || 520} ${G.hgt || 300}" class="gsvg" role="img">`;
  if (G.directed && !G.twoWay) s += `<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path class="arrh" d="M0,0 L10,5 L0,10 z"/></marker></defs>`;
  const seen = new Set();
  for (const [a, b, w] of G.edges) {
    const [x1, y1] = G.nodes[a];
    let [x2, y2] = G.nodes[b];
    if (G.twoWay) {
      if (seen.has(ekey(a, b))) continue; seen.add(ekey(a, b));
      s += `<line class="e ${o.route && o.route.has(ekey(a, b)) ? 'route' : tree.has(ekey(a, b)) ? 'tree' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      continue;
    }
    if (G.directed) { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); x2 -= dx / L * 21; y2 -= dy / L * 21; }
    s += `<line class="e ${o.route && o.route.has(ekey(a, b)) ? 'route' : tree.has(ekey(a, b)) ? 'tree' : ''}"x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${G.directed ? ' marker-end="url(#arr)"' : ''}/>`;
  }
  for (const [a, b, w] of G.edges) {
    if (w == null) continue;
    const [x1, y1] = G.nodes[a], [x2, y2] = G.nodes[b];
    const k = G.twoWay ? (G.lblAt || 0.3) : 0.5, mx = x1 + (x2 - x1) * k, my = y1 + (y2 - y1) * k, t = String(w), wd = 10 + t.length * 7.5;
    s += `<g class="wl${G.twoWay ? ' tw2' : ''}"><rect x="${mx - wd / 2}" y="${my - 10}" width="${wd}" height="20" rx="5"/><text x="${mx}" y="${my + 5}">${t}</text></g>`;
  }
  for (const n in G.nodes) {
    const [x, y] = G.nodes[n], k = st[n] || '';
    s += `<g class="n ${k} ${o.clickable ? 'clk' : ''}" data-n="${n}"><circle cx="${x}" cy="${y}" r="18"/><text class="nm" x="${x}" y="${y + 5}">${n}</text>`;
    if (badge[n] != null) {
      const t = String(badge[n]), wd = 12 + t.length * 7.2;
      s += `<g class="badge ${k}"><rect x="${x - wd / 2}" y="${y - 44}" width="${wd}" height="19" rx="9"/><text x="${x}" y="${y - 30}">${esc(t)}</text></g>`;
    }
    if (G.enter) s += `<text class="hv" x="${x}" y="${y + 35}">c=${G.enter[n]}${o.showH && G.h ? ` · h=${G.h[n]}` : ''}</text>`;
    else if (o.showH && G.h) s += `<text class="hv" x="${x}" y="${y + 35}">h=${G.h[n]}</text>`;
    if (G.toll && G.toll[n]) s += `<text class="hv toll" x="${x}" y="${y + 35}">peaje ${G.toll[n]}</text>`;
    if (G.blocked && G.blocked.includes(n)) s += `<g class="blk"><line x1="${x - 21}" y1="${y - 21}" x2="${x + 21}" y2="${y + 21}"/><line x1="${x + 21}" y1="${y - 21}" x2="${x - 21}" y2="${y + 21}"/></g>`;
    s += `</g>`;
  }
  return s + '</svg>';
}

const MODES = {
  bfs: { kind: 'list', fifo: true, name: 'BFS' },
  dfs: { kind: 'list', fifo: false, name: 'DFS con backtracking' },
  sum: { kind: 'pq', start: 0, better: 'less', comb: (c, w) => c + w, fx: (c, w) => `${fmt(c)} + ${w}`, qadd: 'cost + w' },
  max: { kind: 'pq', start: 0, better: 'less', comb: (c, w) => Math.max(c, w), fx: (c, w) => `max(${fmt(c)}, ${w})`, qadd: 'max(cost, w)' },
  min: { kind: 'pq', start: Infinity, better: 'greater', comb: (c, w) => Math.min(c, w), fx: (c, w) => `min(${fmt(c)}, ${w})`, qadd: 'min(cost, w)' },
  prod: { kind: 'pq', start: 1, better: 'greater', comb: (c, w) => r6(c * w), fx: (c, w) => `${fmt(c)} × ${w}`, qadd: 'cost · p' },
  toll: { kind: 'pq', start: 0, better: 'less', comb: (c, w, n, G) => c + w + ((G.toll || {})[n] || 0), fx: (c, w, n, G) => `${fmt(c)} + ${w} + peaje ${((G.toll || {})[n] || 0)}`, qadd: 'cost + w + peaje(n)' },
  hops: { kind: 'pq', start: 0, better: 'less', comb: c => c + 1, fx: c => `${fmt(c)} + 1`, qadd: 'cost + 1' },
  wastar: { kind: 'pq', heur: true, better: 'less', f: (g, h) => g + 2 * h, qadd: 'f = g + 2·h(n)' },
  greedy: { kind: 'pq', heur: true, better: 'less', f: (g, h) => h, qadd: 'f = h(n)' },
  astar: { kind: 'pq', heur: true, better: 'less', f: (g, h) => g + h, qadd: 'f = g + h(n)' }
};

function simPQ(G, m, start, end, opt = {}) {
  const starts = [].concat(start), ends = [].concat(end);
  const steps = [], T = [], inT = new Set(), H = n => G.h ? G.h[n] : 0;
  let Q = [], id = 0;
  const better = (a, b) => m.better === 'less' ? a < b : a > b;
  const cmp = (a, b) => a.val !== b.val ? (better(a.val, b.val) ? -1 : 1) : a.node !== b.node ? (a.node < b.node ? -1 : 1) * (opt.tieDesc ? -1 : 1) : a.id - b.id;
  const snap = () => ({ T: T.map(x => ({ ...x })), Q: Q.map(e => ({ ...e })) });
  starts.forEach(s0 => Q.push({ node: s0, val: m.heur ? m.f(0, H(s0)) : m.start, g: 0, from: null, id: id++ }));
  while (Q.length) {
    const best = [...Q].sort(cmp)[0];
    const tie = Q.filter(e => e.val === best.val && e.node !== best.node).map(e => e.node);
    steps.push({ type: 'pop', snap: snap(), ans: best.node, e: { ...best }, tie });
    T.push({ node: best.node, val: best.val, g: best.g, from: best.from }); inT.add(best.node);
    Q = Q.filter(e => !inT.has(e.node));
    if (ends.includes(best.node)) { steps.push({ type: 'done', snap: snap(), e: { ...best } }); break; }
    const items = nbrs(G, best.node, opt).filter(x => !inT.has(x.n)).map(({ n, w }) => {
      const g = best.g + w;
      const v = m.heur ? m.f(g, H(n)) : m.comb(best.val, w, n, G);
      const prev = Q.filter(e => e.node === n).sort(cmp)[0];
      return { n, w, g, h: H(n), v, c: best.val, cg: best.g, prev: prev ? prev.val : null };
    });
    if (items.length) steps.push({ type: 'push', snap: snap(), node: best.node, e: { ...best }, items });
    for (const it of items) Q.push({ node: it.n, val: it.v, g: it.g, from: best.node, id: id++ });
  }
  return steps;
}

function simList(G, m, start, end, opt = {}) {
  const steps = [], tree = [], inT = new Set();
  let L = [{ node: start, from: null }];
  while (L.length) {
    const before = L.map(e => ({ ...e, dead: inT.has(e.node) }));
    const treeBefore = tree.map(x => ({ ...x }));
    let e = null; const skipped = [];
    while (L.length) {
      const x = m.fifo ? L.shift() : L.pop();
      if (inT.has(x.node)) { skipped.push(x.node); continue; }
      e = x; break;
    }
    if (!e) break;
    tree.push({ node: e.node, from: e.from }); inT.add(e.node);
    const pushed = e.node === end ? [] : nbrs(G, e.node, opt).filter(x => !inT.has(x.n)).map(x => x.n);
    steps.push({ type: 'pop', snap: { T: treeBefore, L: before }, ans: e.node, e, skipped, pushed });
    if (e.node === end) { steps.push({ type: 'done', snap: { T: tree.map(x => ({ ...x })), L: L.map(x => ({ ...x })) }, e }); break; }
    for (const n of pushed) L.push({ node: n, from: e.node });
  }
  return steps;
}

function routeSet(p) { const s = new Set(); for (let k = 0; k + 1 < p.length; k++) s.add(ekey(p[k], p[k + 1])); return s; }
const WCTRL = `<button data-w="first">⏮ Inicio</button><button data-w="prev">◀ Anterior</button><button class="pri" data-w="next">Siguiente paso ▶</button><button data-w="end">Ver el final ⏭</button>`;
function watchNav(el, get, set, last) {
  el.addEventListener('click', e => {
    const w = e.target.closest('[data-w]')?.dataset.w; if (!w) return;
    set(w === 'first' ? 0 : w === 'prev' ? get() - 1 : w === 'next' ? get() + 1 : last);
  });
}

function pathTo(T, end) {
  const by = {}; T.forEach(x => by[x.node] = x);
  const p = []; let c = end;
  while (c) { p.unshift(c); c = by[c] ? by[c].from : null; }
  return p;
}

const FIN_LBL = { max: 'Valor final (tramo más largo)', min: 'Valor final (tramo más débil)', prod: 'Probabilidad final', hops: 'Número de tramos', astar: 'Coste final (g)', wastar: 'Coste final (g)', greedy: 'Coste final (g)' };
/* ===== ejercicio de grafo paso a paso ===== */
function mountGraphEx(el, ex) {
  const G = ex.blocked ? { ...GRAPHS[ex.graph], blocked: ex.blocked } : GRAPHS[ex.graph], m = MODES[ex.mode], isList = m.kind === 'list';
  const steps = isList ? simList(G, m, ex.start, ex.end, ex) : simPQ(G, m, ex.start, ex.end, ex);
  let i = 0, log = [], fails = 0, finalOK = isList;
  const qname = isList ? (m.fifo ? 'la cola' : 'la pila') : 'Q';
  const pick = m.better === 'greater' ? 'mayor' : 'menor';

  el.innerHTML = `<div class="intro">${ex.intro || ''}</div>
    <div class="stp"><div class="gw"></div><div class="side"><div class="qbox"></div><div class="tabs"></div></div></div>
    <div class="ctrl"><button data-a="hint">💡 Pista</button><button data-a="show">👀 Ver este paso</button><button data-a="all">⏩ Ver todo resuelto</button><button data-a="reset">↺ Reiniciar</button></div>
    <div class="log"></div>`;

  function graphState(s, curNode) {
    const state = {}, badge = {}, tree = new Set();
    if (isList) {
      s.T.forEach((x, k) => { state[x.node] = 'T'; badge[x.node] = '#' + (k + 1); if (x.from) tree.add(ekey(x.node, x.from)); });
      s.L.forEach(x => { if (!state[x.node]) state[x.node] = 'Q'; });
    } else {
      s.T.forEach(x => { state[x.node] = 'T'; badge[x.node] = fmt(x.val); if (x.from) tree.add(ekey(x.node, x.from)); });
      const bestQ = {};
      s.Q.forEach(e => { if (bestQ[e.node] == null || (m.better === 'less' ? e.val < bestQ[e.node] : e.val > bestQ[e.node])) bestQ[e.node] = e.val; });
      for (const n in bestQ) { state[n] = 'Q'; badge[n] = fmt(bestQ[n]); }
    }
    if (curNode) state[curNode] = 'cur';
    return { state, badge, tree };
  }

  function tables(s) {
    if (isList) {
      const L = s.L.map(x => `<span class="chip ${x.dead ? 'dead' : ''}">${x.node}</span>`).join('') || '<span class="mut">vacía</span>';
      const T = s.T.map(x => `<span class="chip T">${x.node}</span>`).join('') || '<span class="mut">vacío</span>';
      return `<div><div class="lbl">${m.fifo ? 'Cola · sale por la IZQUIERDA ←' : 'Pila · sale por la DERECHA →'}</div><div class="chips">${L}</div></div>
              <div><div class="lbl">Árbol de búsqueda (en orden)</div><div class="chips">${T}</div></div>`;
    }
    const best = {};
    s.Q.forEach(e => { const b = best[e.node]; if (!b || (m.better === 'less' ? e.val < b.val : e.val > b.val)) best[e.node] = e; });
    const Q = s.Q.map(e => `<span class="chip ${best[e.node] === e ? 'best' : 'dead'}">${e.node}:${fmt(e.val)}${m.heur ? ` <small>g=${e.g}</small>` : ''}</span>`).join('') || '<span class="mut">vacía</span>';
    const T = s.T.map(x => `<span class="chip T">${x.node}:${fmt(m.heur ? x.g : x.val)}${x.from ? ` <small>←${x.from}</small>` : ''}</span>`).join('') || '<span class="mut">vacío</span>';
    return `<div><div class="lbl">Q · por explorar (saco el ${pick}${m.heur ? ' f' : ''})</div><div class="chips">${Q}</div></div>
            <div><div class="lbl">T · definitivos${m.heur ? ' (g real)' : ''}</div><div class="chips">${T}</div></div>`;
  }

  function popText(st) {
    const e = st.e;
    if (isList) {
      let t = '';
      if (st.skipped.length) t += `Sale ${st.skipped.join(', ')} pero ya está en el árbol → se descarta. `;
      t += `Sale <b>${e.node}</b> de ${qname} (${m.fifo ? 'el primero que entró' : 'el último que entró'}) → al árbol.`;
      if (st.pushed.length) t += ` Mete sus vecinos que no están en el árbol: ${st.pushed.join(', ')}.`;
      return t;
    }
    return `Sale <b>${e.node}</b> con ${m.heur ? 'f=' : ''}${fmt(e.val)}: es el ${pick} de Q → pasa a T (definitivo)${e.from ? `, viene de ${e.from}` : ''}.`;
  }
  function itemExpr(it) {
    if (m.mode === 'greedy' || ex.mode === 'greedy') return `g = ${it.cg} + ${it.w} = ${it.g} · f = h(${it.n}) = ${it.h}`;
    if (ex.mode === 'astar' || ex.mode === 'wastar') { const k = ex.mode === 'wastar' ? '2·' : ''; return `g = ${it.cg} + ${it.w} = ${it.g} · f = g + ${k}h = ${it.g} + ${k}${it.h} = ${fmt(it.v)}`; }
    return `${m.fx(it.c, it.w, it.n, G)} = ${fmt(it.v)}`;
  }
  function pushText(st) {
    return `Desde ${st.node}: ` + st.items.map(it => {
      let t = `${it.n} → ${itemExpr(it)}`;
      if (it.prev != null) {
        const better = m.better === 'less' ? it.v < it.prev : it.v > it.prev;
        t += better ? ` (mejora el ${fmt(it.prev)} que había)` : ` (ya había ${fmt(it.prev)}, que es mejor; esta entrada no sirve)`;
      }
      return t;
    }).join('; ') + '.';
  }

  const finalText = st => {
    const p = pathTo(st.snap.T, st.e.node);
    return (isList
      ? `<p>Orden en que entran al árbol: <b>${st.snap.T.map(x => x.node).join(', ')}</b>.<br>Camino (en azul, siguiendo de dónde vino cada uno): <b>${p.join(' → ')}</b>.</p>`
      : `<p><b>${st.e.node}</b> sale de Q con <b>${fmt(m.heur ? st.e.g : st.e.val)}</b>${m.heur ? ' (coste real g)' : ''}.<br>Ruta (en azul): <b>${p.join(' → ')}</b>.</p>`) + (ex.outro ? `<p>${ex.outro}</p>` : '');
  };
  const routeOf = st => st.type === 'done' ? routeSet(pathTo(st.snap.T, st.e.node)) : null;

  if (ex.watch) {
    let p = 0;
    const texts = steps.map(s => s.type === 'pop' ? popText(s) : s.type === 'push' ? pushText(s) : '');
    $('.ctrl', el).innerHTML = WCTRL;
    const draw = () => {
      const st = steps[p], done = st.type === 'done';
      $('.gw', el).innerHTML = graphSVG(G, { ...graphState(st.snap, st.type === 'push' ? st.node : null), route: routeOf(st), showH: m.heur });
      $('.tabs', el).innerHTML = tables(st.snap);
      const q = $('.qbox', el); q.classList.toggle('done', done);
      const ini = isList ? `Metemos ${ex.start} en ${qname}. El árbol está vacío.` : `Q = [${steps[0].snap.Q.map(e => e.node + ': ' + fmt(e.val)).join(', ')}] y T vacío.`;
      q.innerHTML = `<p class="qq">${p === 0 ? 'Situación inicial' : `Paso ${p} de ${steps.length - 1}`}</p><p>${p === 0 ? ini : texts[p - 1]}</p>` +
        (done ? finalText(st) : `<p class="mut">Lo siguiente: ${st.type === 'pop' ? `sacar ${isList ? (m.fifo ? 'el primero de la cola' : 'el último de la pila') : `el ${pick} de Q`}` : `meter en Q los vecinos de ${st.node}`}.</p>`);
      $('.log', el).innerHTML = p ? `<div class="lbl">Resumen hasta aquí</div><ol>${texts.slice(0, p).map(x => `<li>${x}</li>`).join('')}</ol>` : '';
    };
    watchNav(el, () => p, v => { p = Math.max(0, Math.min(steps.length - 1, v)); draw(); }, steps.length - 1);
    draw(); return;
  }

  function render(msg = '') {
    const st = steps[i];
    const cur = st.type === 'push' ? st.node : null;
    const gs = graphState(st.snap, cur);
    $('.gw', el).innerHTML = graphSVG(G, { ...gs, route: finalOK ? routeOf(st) : null, clickable: st.type === 'pop', showH: m.heur });
    $('.tabs', el).innerHTML = tables(st.snap);
    const q = $('.qbox', el); q.classList.toggle('done', st.type === 'done');
    if (st.type === 'pop') {
      const cand = isList ? [...new Set(st.snap.L.filter(x => !x.dead).map(x => x.node))] : [...new Set(st.snap.Q.map(x => x.node))].sort();
      q.innerHTML = `<p class="qq">Paso ${log.length + 1}: ¿qué nodo sale ahora de ${qname}?</p>
        <p class="mut">Haz clic en el nodo del grafo o en un botón.</p>
        <div>${cand.map(n => `<button class="nodebtn" data-n="${n}">${n}</button>`).join('')}</div>${msg}`;
    } else if (st.type === 'push') {
      q.innerHTML = `<p class="qq">Paso ${log.length + 1}: exploras <b>${st.node}</b>. ¿Qué valor metes en Q para cada vecino?</p>
        <p class="mut">${m.heur ? `Lo que metes es <code>${m.qadd}</code>. Lleva ${st.e.g} gastado (g).` : `Pregunta mágica: llevo <b>${fmt(st.e.val)}</b> y cruzo la arista w → ¿cuánto llevo? <code>Q.add(n, ${m.qadd})</code>`}</p>
        ${st.items.map((it, k) => `<div class="pushrow"><b>${it.n}</b><span class="mut">arista ${it.w}${m.heur ? `, h(${it.n})=${it.h}` : ''}</span> → <input class="num" data-k="${k}" inputmode="decimal" aria-label="valor de ${it.n}"></div>`).join('')}
        <button class="pri" data-a="check">Comprobar</button>${msg}`;
      const f = $('input', q); if (f && !msg) f.focus({ preventScroll: true });
    } else if (!finalOK) {
      q.classList.remove('done');
      q.innerHTML = `<p class="qq">Último paso: <b>${st.e.node}</b> ha salido de Q. Escribe el resultado.</p>
        <div class="pushrow"><b>${FIN_LBL[ex.mode] || 'Coste final'}</b><input class="num fin" data-f="cost" inputmode="decimal" aria-label="coste final"></div>
        <div class="pushrow"><b>Camino final</b><input class="fin path" data-f="path" placeholder="${[].concat(ex.start)[0]} → … → ${st.e.node}" aria-label="camino final" autocomplete="off"></div>
        <p class="mut">Escribe los nodos en orden, separados por espacios, comas o flechas (por ejemplo <code>${[].concat(ex.start)[0]} A B ${st.e.node}</code>).</p>
        <button class="pri" data-a="final">Comprobar</button>${msg}`;
      if (!msg) $('input', q)?.focus({ preventScroll: true });
    } else {
      markDone(ex.id);
      q.innerHTML = `<p class="qq">🎉 ¡Terminado!</p>${finalText(st)}`;
    }
    $('.log', el).innerHTML = log.length ? `<div class="lbl">Lo que llevas (cópialo así en el cuaderno)</div><ol>${log.map(x => `<li>${x}</li>`).join('')}</ol>` : '';
  }

  function answerPop(n) {
    const st = steps[i];
    if (n === st.ans) { log.push(popText(st)); i++; fails = 0; render(`<div class="fb ok">✓ Bien.</div>`); return; }
    fails++;
    let why;
    if (isList) why = `No. ${m.fifo ? 'La cola saca el que lleva MÁS tiempo dentro (el de la izquierda).' : 'La pila saca el ÚLTIMO que entró (el de la derecha).'} Los tachados ya están en el árbol: se descartan.`;
    else if (st.tie.includes(n)) why = `Empate de valor: por convenio se coge en ${ex.tieDesc ? 'orden alfabético <b>inverso</b> (la letra mayor)' : 'orden alfabético'}.`;
    else why = `No. Busca en Q el valor <b>${pick}</b> (los tachados no cuentan: hay otra entrada mejor del mismo nodo).`;
    render(`<div class="fb bad">✗ ${why}</div>`); shake($('.qbox', el));
  }
  function checkPush(reveal) {
    const st = steps[i]; let ok = true;
    $$('input.num', el).forEach(inp => {
      const it = st.items[+inp.dataset.k];
      if (reveal) inp.value = fmt(it.v);
      const v = parseNum(inp.value), good = near(v, it.v, ex.mode === 'prod' ? 0.0011 : 1e-6);
      inp.classList.toggle('good', good); inp.classList.toggle('bad', !good);
      if (!good) ok = false;
    });
    if (ok) { log.push(pushText(st)); i++; fails = 0; render(`<div class="fb ok">✓ Correcto. ${pushText(st)}</div>`); }
    else { fails++; const fb = document.createElement('div'); fb.className = 'fb bad'; fb.innerHTML = `✗ Revisa los rojos. ${fails > 1 ? 'Pulsa 💡 Pista si te atascas.' : ''}`; $('.qbox .fb', el)?.remove(); $('.qbox', el).appendChild(fb); shake($('.qbox', el)); }
  }
  function finalCheck(reveal) {
    const st = steps[i], val = m.heur ? st.e.g : st.e.val, best = pathTo(st.snap.T, st.e.node);
    const ci = $('[data-f=cost]', el), pi = $('[data-f=path]', el);
    if (reveal) { ci.value = fmt(val); pi.value = best.join(' → '); }
    const tol = ex.mode === 'prod' ? 0.0011 : 1e-6;
    const okC = near(parseNum(ci.value), val, tol);
    const byU = {}; Object.keys(G.nodes).forEach(n => byU[n.toUpperCase()] = n);
    const path = pi.value.toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean).map(t => byU[t]);
    let okP = path.length > 1 && path.every(Boolean) && [].concat(ex.start).includes(path[0]) && path[path.length - 1] === st.e.node && new Set(path).size === path.length;
    if (okP) {
      let c = m.heur ? 0 : m.start, g = 0;
      for (let k = 0; k + 1 < path.length && okP; k++) {
        const nb = nbrs(G, path[k], ex).find(x => x.n === path[k + 1]);
        if (!nb) { okP = false; break; }
        g += nb.w; if (!m.heur) c = m.comb(c, nb.w, path[k + 1], G);
      }
      if (okP) okP = ex.mode === 'astar' ? near(g, val) : m.heur ? path.join() === best.join() : near(c, val, tol);
    }
    ci.classList.toggle('good', okC); ci.classList.toggle('bad', !okC);
    pi.classList.toggle('good', okP); pi.classList.toggle('bad', !okP);
    if (okC && okP) { finalOK = true; fails = 0; render(`<div class="fb ok">✓ Correcto: ${best.join(' → ')} con ${fmt(val)}.</div>`); return; }
    fails++;
    const why = [];
    if (!okC) why.push(`El ${(FIN_LBL[ex.mode] || 'coste final').toLowerCase()} es el valor con el que <b>${st.e.node}</b> ha salido de Q${m.heur ? ' (el <b>g</b>, no el f)' : ''}: míralo en T.`);
    if (!okP) why.push(`Para el camino, mira en T de dónde viene <b>${st.e.node}</b> («←»), luego de dónde viene ese, y así hasta el inicio. Después dale la vuelta.`);
    $('.qbox .fb', el)?.remove();
    const fb = document.createElement('div'); fb.className = 'fb bad'; fb.innerHTML = '✗ ' + why.join('<br>'); $('.qbox', el).appendChild(fb); shake($('.qbox', el));
  }
  function hint() {
    const st = steps[i]; let t;
    if (st.type === 'done' && !finalOK) {
      t = `Coste: el número que tiene <b>${st.e.node}</b> en T${m.heur ? ' (su g)' : ''}. Camino: empieza en ${st.e.node}, mira «← de dónde viene» en T y ve hacia atrás hasta ${[].concat(ex.start).join(' o ')}.`;
      $('.qbox .fb', el)?.remove();
      const fb = document.createElement('div'); fb.className = 'fb hint'; fb.innerHTML = '💡 ' + t; $('.qbox', el).appendChild(fb); return;
    }
    if (st.type === 'pop') {
      if (isList) t = m.fifo ? 'Cola (FIFO): sale el de la izquierda, el que lleva más tiempo. Si ya está en el árbol, se tira y miras el siguiente.' : 'Pila (LIFO): sale el de la derecha, el último que metiste. Si ya está en el árbol, se tira y miras el siguiente.';
      else t = `Mira las entradas amarillas de Q (las tachadas no cuentan). Saca la de valor <b>${pick}</b>${m.heur ? ' de f' : ''}. Empate → ${ex.tieDesc ? 'la letra MAYOR' : 'orden alfabético'}.`;
    } else if (st.type === 'push') {
      t = st.items.map(it => `${it.n}: ${ex.mode === 'astar' || ex.mode === 'wastar' ? `g = ${it.cg}+${it.w} = ${it.g}; f = ${it.g} + ${ex.mode === 'wastar' ? '2·' : ''}${it.h} = ?` : ex.mode === 'greedy' ? `f = h(${it.n}) = ?` : m.fx(it.c, it.w, it.n, G) + ' = ?'}`).join('<br>');
    } else return;
    $('.qbox .fb', el)?.remove();
    const fb = document.createElement('div'); fb.className = 'fb hint'; fb.innerHTML = '💡 ' + t; $('.qbox', el).appendChild(fb);
  }
  el.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a, n = e.target.closest('[data-n]')?.dataset.n;
    const st = steps[i];
    if (n && st.type === 'pop') return answerPop(n);
    if (a === 'check') return checkPush(false);
    if (a === 'hint') return hint();
    if (a === 'final') return finalCheck(false);
    if (a === 'show') { if (st.type === 'pop') answerPop(st.ans); else if (st.type === 'push') checkPush(true); else if (!finalOK) finalCheck(true); return; }
    if (a === 'all') { while (steps[i].type !== 'done') { const s = steps[i]; log.push(s.type === 'pop' ? popText(s) : pushText(s)); i++; } render(); return; }
    if (a === 'reset') { i = 0; log = []; fails = 0; finalOK = isList; render(); }
  });
  el.addEventListener('keydown', e => { if (e.key !== 'Enter') return; if (e.target.matches('input.fin')) finalCheck(false); else if (e.target.matches('input.num')) checkPush(false); });
  render();
}

/* ===== árboles (minimax, decisión, alfa-beta) ===== */
function buildTree(spec) {
  const nodes = [];
  (function rec(s, depth, parent, label) {
    const nd = { id: nodes.length, depth, parent, label, kids: [] }; nodes.push(nd);
    if (typeof s === 'number') { nd.t = 'leaf'; nd.v = s; return nd.id; }
    nd.t = s[0];
    if (nd.t === 'chance') nd.p = s[2];
    nd.kids = s[1].map((k, i) => rec(k, depth + 1, nd.id, s[2] ? s[2][i] : null));
    return nd.id;
  })(spec, 0, null, null);
  let slot = 0;
  const place = id => { const n = nodes[id]; if (!n.kids.length) { n.x = slot++; return n.x; } const xs = n.kids.map(place); n.x = (xs[0] + xs[xs.length - 1]) / 2; return n.x; };
  place(0);
  nodes.slots = slot; nodes.depth = Math.max(...nodes.map(n => n.depth));
  const val = id => { const n = nodes[id]; if (n.t === 'leaf') return n.v; const v = n.kids.map(val); n.v = n.t === 'max' ? Math.max(...v) : n.t === 'min' ? Math.min(...v) : r6(v.reduce((s, x, i) => s + x * n.p[i], 0)); return n.v; };
  val(0);
  return nodes;
}
function treeSVG(N, o = {}) {
  const gap = o.gap || 56, W = Math.max(480, N.slots * gap + 40), dy = o.dy || 92, H = N.depth * dy + 80;
  const X = n => 20 + gap / 2 + n.x * gap, Y = n => 34 + n.depth * dy;
  const S = o.state || {};
  let s = `<svg viewBox="0 0 ${W} ${H}" class="tsvg" style="max-width:${W}px">`;
  for (const n of N) for (const k of n.kids) {
    const c = N[k];
    s += `<line class="te ${S[k]?.pr ? 'pr' : ''}" x1="${X(n)}" y1="${Y(n) + 14}" x2="${X(c)}" y2="${Y(c) - 14}"/>`;
    if (c.label != null) {
      const t = String(c.label), mx = (X(n) + X(c)) / 2, my = (Y(n) + Y(c)) / 2, wd = 10 + t.length * 7;
      s += `<g class="wl"><rect x="${mx - wd / 2}" y="${my - 10}" width="${wd}" height="19" rx="5"/><text x="${mx}" y="${my + 4}">${esc(t)}</text></g>`;
    }
  }
  for (const n of N) {
    const x = X(n), y = Y(n), ss = S[n.id] || {};
    const cls = `tn ${n.t} ${o.cur === n.id ? 'cur' : ''} ${o.child === n.id ? 'child' : ''} ${ss.pr ? 'pr' : ''} ${n.t === 'leaf' && o.ab && !ss.vis ? 'unv' : ''}`;
    s += `<g class="${cls}">`;
    if (n.t === 'leaf') s += `<rect x="${x - 17}" y="${y - 13}" width="34" height="26" rx="5"/><text x="${x}" y="${y + 5}">${fmt(n.v)}</text>`;
    else {
      if (n.t === 'max') s += `<polygon points="${x},${y - 17} ${x - 19},${y + 14} ${x + 19},${y + 14}"/>`;
      else if (n.t === 'min') s += `<polygon points="${x},${y + 17} ${x - 19},${y - 14} ${x + 19},${y - 14}"/>`;
      else s += `<circle cx="${x}" cy="${y}" r="17"/>`;
      const v = o.shown ? o.shown[n.id] : null;
      s += `<text x="${x}" y="${y + (n.t === 'max' ? 9 : n.t === 'min' ? -1 : 5)}">${v != null ? fmt(v) : '?'}</text>`;
      if (o.ab && ss.vis) s += `<text class="ab" x="${x + 23}" y="${y - 14}">α=${fmt(ss.a)} β=${fmt(ss.b)}</text>`;
    }
    s += `</g>`;
  }
  return s + '</svg>';
}
const TNAME = { max: 'MAX', min: 'MIN', chance: 'AZAR' };
const LEGEND = `<div class="legend">▲ MAX (elige el mayor) · ▼ MIN (elige el menor) · ● AZAR (media ponderada) · ▭ hoja</div>`;

function mountTreeEx(el, ex) {
  const N = buildTree(ex.tree);
  const order = []; (function po(id) { N[id].kids.forEach(po); if (N[id].t !== 'leaf') order.push(id); })(0);
  let i = 0; const shown = {}; let log = [];
  el.innerHTML = `<div class="intro">${ex.intro || ''}</div><div class="tw2"></div>${LEGEND}<div class="qbox" style="margin-top:12px"></div>
    <div class="ctrl"><button data-a="hint">💡 Pista</button><button data-a="show">👀 Ver este paso</button><button data-a="reset">↺ Reiniciar</button></div><div class="log"></div>`;
  const kidsTxt = n => n.kids.map(k => fmt(N[k].v)).join(', ');
  const why = n => n.t === 'max' ? `MAX elige el mayor de {${kidsTxt(n)}} = ${fmt(n.v)}`
    : n.t === 'min' ? `MIN elige el menor de {${kidsTxt(n)}} = ${fmt(n.v)}`
      : `media: ${n.kids.map((k, j) => `${n.p[j]}·${fmt(N[k].v)}`).join(' + ')} = ${fmt(n.v)}`;
  if (ex.watch) {
    let p = 0; $('.ctrl', el).innerHTML = WCTRL;
    const draw = () => {
      const sh = {}; order.slice(0, p).forEach(id => sh[id] = N[id].v);
      const done = p === order.length;
      $('.tw2', el).innerHTML = `<div class="tw">${treeSVG(N, { shown: sh, cur: done ? null : order[p], gap: ex.gap })}</div>`;
      const q = $('.qbox', el); q.classList.toggle('done', done);
      q.innerHTML = `<p class="qq">${p === 0 ? 'Situación inicial' : `Paso ${p} de ${order.length}`}</p><p>${p === 0 ? 'Las hojas ya tienen valor. Se resuelve de abajo arriba; el nodo azul es el siguiente.' : why(N[order[p - 1]])}</p>${done ? `<p>La raíz vale <b>${fmt(N[0].v)}</b>.${ex.outro ? ' ' + ex.outro : ''}</p>` : ''}`;
      $('.log', el).innerHTML = p ? `<div class="lbl">Resumen hasta aquí</div><ol>${order.slice(0, p).map(id => `<li>${why(N[id])}</li>`).join('')}</ol>` : '';
    };
    watchNav(el, () => p, v => { p = Math.max(0, Math.min(order.length, v)); draw(); }, order.length);
    draw(); return;
  }
  function render(msg = '') {
    const done = i >= order.length, cur = done ? null : order[i];
    $('.tw2', el).innerHTML = `<div class="tw">${treeSVG(N, { shown, cur, gap: ex.gap })}</div>`;
    const q = $('.qbox', el); q.classList.toggle('done', done && !ex.rootChoice);
    if (!done) {
      const n = N[cur];
      q.innerHTML = `<p class="qq">Nodo resaltado (${TNAME[n.t]}): ¿qué valor tiene?</p>
        <div class="pushrow"><input class="num" inputmode="decimal"><button class="pri" data-a="check">Comprobar</button></div>${msg}`;
      if (!msg) $('input', q).focus({ preventScroll: true });
    } else if (ex.rootChoice && !el._rc) {
      const r = N[0], bestK = r.kids.find(k => N[k].v === r.v);
      q.innerHTML = `<p class="qq">Última: en la raíz, ¿qué acción eliges?</p>${r.kids.map(k => `<button class="opt" data-c="${esc(N[k].label)}">${esc(N[k].label)} (vale ${fmt(N[k].v)})</button>`).join('')}${msg}`;
      el._best = N[bestK].label;
    } else {
      markDone(ex.id);
      q.innerHTML = `<p class="qq">🎉 ¡Terminado! La raíz vale <b>${fmt(N[0].v)}</b>.</p>${ex.outro ? `<p>${ex.outro}</p>` : ''}${msg}`;
    }
    $('.log', el).innerHTML = log.length ? `<div class="lbl">Lo que llevas</div><ol>${log.map(x => `<li>${x}</li>`).join('')}</ol>` : '';
  }
  function check(reveal) {
    const n = N[order[i]], inp = $('input', el);
    if (reveal) inp.value = fmt(n.v);
    if (near(parseNum(inp.value), n.v, 0.011)) { shown[n.id] = n.v; log.push(why(n)); i++; render(`<div class="fb ok">✓ ${why(n)}</div>`); }
    else { inp.classList.add('bad'); shake($('.qbox', el)); $('.qbox .fb', el)?.remove(); $('.qbox', el).insertAdjacentHTML('beforeend', `<div class="fb bad">✗ No. ${n.t === 'chance' ? 'Multiplica cada hijo por su probabilidad y suma.' : n.t === 'max' ? 'Es MAX: el MAYOR de sus hijos.' : 'Es MIN: el MENOR de sus hijos.'}</div>`); }
  }
  el.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a, c = e.target.closest('[data-c]')?.dataset.c;
    if (c != null) { if (c === el._best) { el._rc = 1; render(`<div class="fb ok">✓ La que tiene mayor valor.</div>`); } else { e.target.classList.add('wrong'); } return; }
    if (a === 'check') check(false);
    if (a === 'show' && i < order.length) check(true);
    if (a === 'hint' && i < order.length) { const n = N[order[i]]; $('.qbox .fb', el)?.remove(); $('.qbox', el).insertAdjacentHTML('beforeend', `<div class="fb hint">💡 ${n.t === 'chance' ? `Media: ${n.kids.map((k, j) => `${n.p[j]}·${fmt(N[k].v)}`).join(' + ')}` : `${TNAME[n.t]} de {${kidsTxt(n)}}`}</div>`); }
    if (a === 'reset') { i = 0; log = []; el._rc = 0; for (const k in shown) delete shown[k]; render(); }
  });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input.num')) check(false); });
  render();
}

function simAB(N) {
  const st = {}; N.forEach(n => st[n.id] = { a: null, b: null, val: null, vis: false, pr: false });
  const ev = [], cl = () => structuredClone(st);
  const markPr = id => { st[id].pr = true; N[id].kids.forEach(markPr); };
  function ab(id, a, b) {
    const n = N[id]; st[id].vis = true; st[id].a = a; st[id].b = b;
    if (n.t === 'leaf') { st[id].val = n.v; return n.v; }
    const scores = [];
    for (let k = 0; k < n.kids.length; k++) {
      const c = n.kids[k], v = ab(c, st[id].a, st[id].b); scores.push(v);
      const isMax = n.t === 'max', old = isMax ? st[id].a : st[id].b, nw = isMax ? Math.max(old, v) : Math.min(old, v);
      ev.push({ type: 'upd', snap: cl(), node: id, child: c, v, isMax, old, ans: nw });
      if (isMax) st[id].a = nw; else st[id].b = nw;
      if (k < n.kids.length - 1) {
        const pr = st[id].a >= st[id].b;
        ev.push({ type: 'prune', snap: cl(), node: id, ans: pr, a: st[id].a, b: st[id].b, isMax, rest: n.kids.length - k - 1 });
        if (pr) { n.kids.slice(k + 1).forEach(markPr); break; }
      }
    }
    st[id].val = n.t === 'max' ? Math.max(...scores) : Math.min(...scores);
    return st[id].val;
  }
  ab(0, -Infinity, Infinity);
  ev.push({ type: 'done', snap: cl() });
  return ev;
}

function mountABEx(el, ex) {
  const N = buildTree(ex.tree), ev = simAB(N);
  let i = 0, log = [];
  el.innerHTML = `<div class="intro">${ex.intro || ''}</div><div class="tw2"></div>${LEGEND}<div class="qbox" style="margin-top:12px"></div>
    <div class="ctrl"><button data-a="hint">💡 Pista</button><button data-a="show">👀 Ver este paso</button><button data-a="reset">↺ Reiniciar</button></div><div class="log"></div>`;
  const shownFrom = s => { const o = {}; for (const id in s) if (s[id].val != null && N[id].t !== 'leaf') o[id] = s[id].val; return o; };
  const L = s => s.isMax ? 'α' : 'β';
  function txt(s) {
    if (s.type === 'upd') return `${TNAME[N[s.node].t]} recibe ${fmt(s.v)} → ${L(s)} = ${s.isMax ? 'max' : 'min'}(${fmt(s.old)}, ${fmt(s.v)}) = ${fmt(s.ans)}`;
    return s.ans ? `α=${fmt(s.a)} ≥ β=${fmt(s.b)} → PODA (${s.rest} hijo${s.rest > 1 ? 's' : ''} sin mirar)` : `α=${fmt(s.a)} < β=${fmt(s.b)} → no se poda, sigo`;
  }
  if (ex.watch) {
    let p = 0; $('.ctrl', el).innerHTML = WCTRL;
    const last = ev.length - 1;
    const draw = () => {
      const s = ev[p], done = s.type === 'done';
      $('.tw2', el).innerHTML = `<div class="tw">${treeSVG(N, { ab: true, state: s.snap, shown: shownFrom(s.snap), cur: s.node, child: s.child })}</div>`;
      const q = $('.qbox', el); q.classList.toggle('done', done);
      const pr = N.filter(n => n.t === 'leaf' && s.snap[n.id].pr).length;
      q.innerHTML = `<p class="qq">${p === 0 ? 'Situación inicial' : `Paso ${p} de ${last}`}</p><p>${p === 0 ? 'La raíz empieza con α = −∞ y β = +∞. Bajamos por la izquierda pasando α y β a cada hijo hasta la primera hoja.' : txt(ev[p - 1])}</p>` +
        (done ? `<p>La raíz vale <b>${fmt(s.snap[0].val)}</b>, igual que con minimax, y nos ahorramos <b>${pr}</b> hoja${pr === 1 ? '' : 's'} (en rojo).</p>` : `<p class="mut">Lo siguiente: ${s.type === 'upd' ? `el nodo azul recibe ${fmt(s.v)} y actualiza su ${L(s)}` : '¿α ≥ β? → decidir si se poda'}.</p>`);
      $('.log', el).innerHTML = p ? `<div class="lbl">Resumen hasta aquí</div><ol>${ev.slice(0, p).map(x => `<li>${txt(x)}</li>`).join('')}</ol>` : '';
    };
    watchNav(el, () => p, v => { p = Math.max(0, Math.min(last, v)); draw(); }, last);
    draw(); return;
  }
  function render(msg = '') {
    const s = ev[i];
    $('.tw2', el).innerHTML = `<div class="tw">${treeSVG(N, { ab: true, state: s.snap, shown: shownFrom(s.snap), cur: s.node, child: s.child })}</div>`;
    const q = $('.qbox', el); q.classList.toggle('done', s.type === 'done');
    if (s.type === 'upd') {
      q.innerHTML = `<p class="qq">El hijo marcado devuelve <b>${fmt(s.v)}</b> al nodo azul (${TNAME[N[s.node].t]}). ¿Cuál es su nuevo <b>${L(s)}</b>?</p>
        <div class="pushrow">${L(s)} = <input class="num" inputmode="decimal"><button class="pri" data-a="check">Comprobar</button></div>${msg}`;
      if (!msg) $('input', q).focus({ preventScroll: true });
    } else if (s.type === 'prune') {
      q.innerHTML = `<p class="qq">En el nodo azul: α = ${fmt(s.a)}, β = ${fmt(s.b)}. Le quedan ${s.rest} hijo${s.rest > 1 ? 's' : ''}. ¿Se podan?</p>
        <button class="opt" data-c="1">Sí, poda</button><button class="opt" data-c="0">No, sigo mirando</button>${msg}`;
    } else {
      markDone(ex.id);
      const pr = N.filter(n => n.t === 'leaf' && s.snap[n.id].pr).length;
      q.innerHTML = `<p class="qq">🎉 ¡Terminado! La raíz vale <b>${fmt(s.snap[0].val)}</b> (igual que sin poda) y nos hemos ahorrado <b>${pr}</b> hoja${pr === 1 ? '' : 's'} (en rojo).</p>${msg}`;
    }
    $('.log', el).innerHTML = log.length ? `<div class="lbl">Lo que llevas</div><ol>${log.map(x => `<li>${x}</li>`).join('')}</ol>` : '';
  }
  function ok(s) { log.push(txt(s)); i++; render(`<div class="fb ok">✓ ${txt(s)}</div>`); }
  function bad(t) { $('.qbox .fb', el)?.remove(); $('.qbox', el).insertAdjacentHTML('beforeend', `<div class="fb bad">✗ ${t}</div>`); shake($('.qbox', el)); }
  el.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a, c = e.target.closest('[data-c]')?.dataset.c, s = ev[i];
    if (c != null && s.type === 'prune') { if ((c === '1') === s.ans) ok(s); else bad(`Mira si α ≥ β: ${fmt(s.a)} ${s.a >= s.b ? '≥' : '<'} ${fmt(s.b)}.`); return; }
    if (a === 'check' && s.type === 'upd') { if (near(parseNum($('input', el).value), s.ans)) ok(s); else bad(s.isMax ? 'Nodo MAX: α = max(α que tenía, valor del hijo).' : 'Nodo MIN: β = min(β que tenía, valor del hijo).'); }
    if (a === 'show' && s.type !== 'done') ok(s);
    if (a === 'hint' && s.type !== 'done') { $('.qbox .fb', el)?.remove(); $('.qbox', el).insertAdjacentHTML('beforeend', `<div class="fb hint">💡 ${s.type === 'upd' ? `${L(s)} = ${s.isMax ? 'max' : 'min'}(${fmt(s.old)}, ${fmt(s.v)})` : 'Se poda cuando α ≥ β: el de arriba ya tiene algo mejor y nunca elegirá este camino.'}</div>`); }
    if (a === 'reset') { i = 0; log = []; render(); }
  });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input.num') && ev[i].type === 'upd') e.target.closest('.qbox').querySelector('[data-a=check]').click(); });
  render();
}

/* ===== preguntas guiadas ===== */
function mountQA(el, ex) {
  const S = ex.steps; let i = 0;
  const state = S.map(() => ({ tries: 0, picked: [], done: false }));
  el.innerHTML = `${ex.intro ? `<div class="intro">${ex.intro}</div>` : ''}<div class="qa"></div><div class="ctrl"><button data-a="reset">↺ Reiniciar</button></div>`;
  const perm = n => { const a = [...Array(n).keys()]; return a.map((x, k) => ({ x, r: (k * 7 + 3) % n })).sort((p, q) => p.r - q.r).map(p => p.x); };
  function block(s, k) {
    const z = state[k], cur = k === i && !z.done;
    let h = `<div class="step ${cur ? 'cur' : 'fin'}" data-k="${k}"><div><b>${k + 1}.</b> ${s.q}</div>`;
    if (s.type === 'num') {
      h += z.done ? `<p>✓ <b>${s.show || fmt(s.ans)}</b></p>` : `<div class="pushrow"><input class="num" inputmode="decimal"><button class="pri" data-a="check">Comprobar</button></div>`;
    } else if (s.type === 'choice') {
      h += s.opts.map((o, j) => `<button class="opt ${z.done && o === s.ans ? 'right' : ''} ${z.picked.includes(o) && o !== s.ans ? 'wrong' : ''}" data-o="${j}" ${z.done ? 'disabled' : ''}>${o}</button>`).join('');
    } else if (s.type === 'order') {
      const p = s._p || (s._p = perm(s.items.length));
      h += `<p class="mut">Pulsa los pasos en el orden correcto.</p><div class="ordout"><ol>${z.picked.map(j => `<li>${s.items[j]}</li>`).join('')}</ol></div>`;
      if (!z.done) h += `<div class="ordlist">${p.map(j => `<button data-j="${j}" class="${z.picked.includes(j) ? 'used' : ''}">${s.items[j]}</button>`).join('')}</div>`;
    }
    if (!z.done && z.tries) h += `<div class="fb hint">💡 ${s.hint || 'Vuelve a intentarlo.'}</div>${z.tries > 1 ? '<button data-a="reveal">👀 Ver respuesta</button>' : ''}`;
    if (z.done && s.why) h += `<div class="why">${s.why}</div>`;
    return h + '</div>';
  }
  function render() {
    let h = '';
    for (let k = 0; k <= Math.min(i, S.length - 1); k++) h += block(S[k], k);
    if (i >= S.length) { h += `<div class="fb ok">🎉 ¡Ejercicio completado!</div>`; markDone(ex.id); }
    $('.qa', el).innerHTML = h;
    const inp = $('.step.cur input', el); if (inp && state[i].tries === 0) inp.focus({ preventScroll: true });
  }
  const win = () => { state[i].done = true; i++; render(); };
  const fail = () => { state[i].tries++; render(); shake($('.step.cur', el)); };
  el.addEventListener('click', e => {
    const s = S[i]; if (!s) { if (e.target.closest('[data-a=reset]')) reset(); return; }
    const t = e.target;
    if (t.closest('[data-a=reset]')) return reset();
    if (!t.closest('.step.cur')) return;
    if (t.closest('[data-a=reveal]')) { if (s.type === 'order') state[i].picked = s.items.map((_, j) => j); return win(); }
    if (s.type === 'num' && t.closest('[data-a=check]')) { const v = parseNum($('.step.cur input', el).value); return near(v, s.ans, s.tol || 1e-6) ? win() : fail(); }
    if (s.type === 'choice' && t.dataset.o != null) { const o = s.opts[+t.dataset.o]; if (o === s.ans) return win(); state[i].picked.push(o); return fail(); }
    if (s.type === 'order' && t.dataset.j != null) {
      const j = +t.dataset.j, z = state[i];
      if (j === z.picked.length) { z.picked.push(j); if (z.picked.length === s.items.length) return win(); render(); }
      else fail();
    }
  });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input.num')) $('.step.cur [data-a=check]', el)?.click(); });
  function reset() { i = 0; state.forEach(z => { z.tries = 0; z.picked = []; z.done = false; }); render(); }
  render();
}
