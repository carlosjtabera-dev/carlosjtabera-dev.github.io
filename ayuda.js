/* ===== AYUDA: guía para cada ejercicio y solución completa ===== */
const MODE_TIP = {
  sum: 'Coste normal de un camino: se <b>suman</b> los pesos. Q empieza con el origen a 0 y sacas siempre el <b>menor</b>.',
  max: 'El valor de un camino es su <b>tramo más grande</b> (ej. el depósito que necesitas). Q empieza a 0, combinas con <code>max(cost, w)</code> y sacas el <b>menor</b>.',
  min: 'El valor de un camino es su <b>tramo más pequeño</b> (ej. el puente más débil). Q empieza a +∞, combinas con <code>min(cost, w)</code> y sacas el <b>mayor</b>.',
  prod: 'Probabilidades: el valor de un camino es el <b>producto</b>. Q empieza a 1, combinas con <code>cost · p</code> y sacas el <b>mayor</b>.',
  toll: 'Como el Dijkstra normal, pero al entrar en una ciudad pagas su peaje: <code>cost + w + peaje(n)</code>. Sacas el <b>menor</b>.',
  hops: 'Solo cuentan las aristas: cada tramo suma 1 (<code>cost + 1</code>) pese a lo que ponga. Sacas el <b>menor</b>.',
  astar: 'A*: guarda dos números. <b>g</b> = coste real (g del padre + w) y <b>f = g + h(n)</b>. Ordenas Q por <b>f</b> (el menor), pero el coste que apuntas es <b>g</b>.',
  wastar: 'Como A*, pero <b>f = g + 2·h(n)</b>. Ordenas Q por esa f (la menor).',
  greedy: 'Voraz: Q se ordena <b>solo por h(n)</b> (la menor). Lo que cuesta ir no importa para elegir.'
};

function guiaHTML(ex, l) {
  let h = '';
  if (ex.guia) h += `<p>${ex.guia}</p>`;
  if (ex.kind === 'graph') {
    const m = MODES[ex.mode], s = [].concat(ex.start).join(' y '), e = [].concat(ex.end).join(' / ');
    if (m.kind === 'list') {
      const fifo = m.fifo;
      h += `<p><b>Es ${m.name}</b>: usa una <b>${fifo ? 'cola (sale el primero que entró)' : 'pila (sale el último que entró)'}</b>. No mires los pesos.</p>
<ol><li>Mete <b>${s}</b> en la ${fifo ? 'cola' : 'pila'}.</li>
<li>Saca ${fifo ? 'el de la <b>izquierda</b>' : 'el de la <b>derecha</b>'}. Si ya está en el árbol, tíralo y saca otro.</li>
<li>Apúntalo en el árbol con «viene de».</li><li>¿Es <b>${e}</b>? Entonces para.</li>
<li>Mete sus vecinos que no estén en el árbol, en orden alfabético${ex.desc ? ' <b>INVERSO</b>' : ''}.</li>
<li>Al final, sigue los «viene de» hacia atrás desde ${e} y tienes el camino.</li></ol>`;
    } else {
      const ini = m.heur ? `f = h(${s})` : fmt(m.start);
      h += `<p>${MODE_TIP[ex.mode] || ''}</p>
<ol><li>Q = [${s}: ${ini}], T vacío.</li>
<li>Saca de Q el de valor <b>${m.better === 'greater' ? 'mayor' : 'menor'}</b>${m.heur ? ' (por f)' : ''} (empate: ${ex.tieDesc ? 'gana la letra <b>mayor</b>' : 'orden alfabético'}). Si ya está en T, tíralo.</li>
<li>Pásalo a T con su valor y de dónde viene. ¿Es <b>${e}</b>? Para.</li>
<li>Para cada vecino n que no esté en T${ex.blocked ? ` (y que no sea ${ex.blocked.join(', ')}, que está cerrada)` : ''}: <code>Q.add(n, ${m.qadd})</code>.</li>
<li>Vuelve al paso 2.</li><li>La ruta sale siguiendo «viene de» hacia atrás desde ${e}.</li></ol>`;
    }
    h += `<p class="mut">En el ejercicio: «💡 Pista» te dice qué toca en este paso, y «👀 Ver este paso» te lo hace para que sigas tú.</p>`;
  } else if (ex.kind === 'tree') {
    const N = buildTree(ex.tree), has = t => N.some(n => n.t === t);
    h += `<p>Se resuelve <b>de abajo arriba</b>: las hojas ya tienen valor y cada nodo se calcula cuando ya tienes todos sus hijos.</p><ul>
${has('max') ? '<li>▲ <b>MAX</b> (tú / decisión): el <b>mayor</b> de sus hijos.</li>' : ''}
${has('min') ? '<li>▼ <b>MIN</b> (rival / lo peor): el <b>menor</b> de sus hijos.</li>' : ''}
${has('chance') ? '<li>● <b>AZAR</b>: media ponderada = Σ probabilidad · valor del hijo (las probabilidades están en las ramas).</li>' : ''}</ul>
<p>Te irá preguntando el nodo azul en orden. ${ex.rootChoice ? 'Al final eliges en la raíz la rama con mayor valor.' : ''}</p>`;
  } else if (ex.kind === 'ab') {
    h += `<p><b>Poda α-β</b> = minimax recorriendo de izquierda a derecha, con dos números en cada nodo:</p><ul>
<li><b>α</b>: lo mejor que MAX ya tiene asegurado (empieza en −∞). Se actualiza en los nodos <b>MAX</b>: α = max(α, hijo).</li>
<li><b>β</b>: lo mejor que MIN ya tiene asegurado (empieza en +∞). Se actualiza en los nodos <b>MIN</b>: β = min(β, hijo).</li>
<li>Cada hijo hereda el α y β actuales de su padre.</li>
<li>Después de cada hijo: si <b>α ≥ β</b> → se <b>podan</b> los hermanos que quedan.</li></ul>`;
  } else {
    const plan = (ex.steps || []).map(s => `<li>${s.q}${s.hint ? ` <span class="mut">— ${s.hint}</span>` : ''}</li>`).join('');
    h += `<p>Vete pregunta a pregunta; cada una usa lo que sacaste en la anterior:</p><ol>${plan}</ol>
<p class="mut">Si fallas te sale una pista, y a los dos fallos puedes ver esa respuesta.</p>`;
  }
  const nb = l && (l.learn.match(/<div class="nb">([\s\S]*?)<\/div>/) || [])[1];
  if (nb) h += `<div class="nb">${nb}</div>`;
  return h;
}

function mountSol(el, ex) {
  if (ex.kind === 'multi') {
    el.innerHTML = ex.parts.map(x => `<div class="parte"><h4>${x.title}</h4><div class="ps2"></div></div>`).join('');
    ex.parts.forEach((x, j) => mountSol($$('.ps2', el)[j], { ...x, id: ex.id + '-' + j }));
    return;
  }
  el.innerHTML = `<p class="mut">Solución completa. Usa ◀ / ▶ para repasar cada paso y comparar con lo que has hecho.</p><div class="solb"></div>`;
  const b = $('.solb', el);
  if (ex.kind === 'graph' || ex.kind === 'tree' || ex.kind === 'ab') {
    mountAny(b, { ...ex, id: 'sol-' + ex.id, intro: '', watch: true });
    $('[data-w=end]', b)?.click();
    if (ex.kind === 'tree' && ex.rootChoice) {
      const N = buildTree(ex.tree), r = N[0], k = r.kids.find(k => N[k].v === r.v);
      b.insertAdjacentHTML('afterbegin', `<div class="fb ok">En la raíz se elige <b>${esc(N[k].label)}</b> (vale ${fmt(r.v)}).</div>`);
    }
  } else if (ex.kind === 'html') {
    b.innerHTML = `<div class="learn">${ex.html}</div>`;
  } else if (ex.kind === 'qa') {
    b.innerHTML = `<ol class="sol">${ex.steps.map(s => {
      const a = s.type === 'order' ? `<ol>${s.items.map(x => `<li>${x}</li>`).join('')}</ol>` : `<b>${s.type === 'num' ? (s.show || fmt(s.ans)) : s.ans}</b>`;
      return `<li>${s.q}<div class="ans">→ ${a}</div>${s.why ? `<div class="why">${s.why}</div>` : ''}</li>`;
    }).join('')}</ol>`;
  }
}

/* ===== MODO AYUDA: el ejercicio de grafo paso a paso, eligiendo entre opciones ===== */
function mountGuided(el, ex) {
  const G = ex.blocked ? { ...GRAPHS[ex.graph], blocked: ex.blocked } : GRAPHS[ex.graph], m = MODES[ex.mode], isList = m.kind === 'list';
  const steps = isList ? simList(G, m, ex.start, ex.end, ex) : simPQ(G, m, ex.start, ex.end, ex);
  const pick = m.better === 'greater' ? 'mayor' : 'menor', starts = [].concat(ex.start);
  const tol = ex.mode === 'prod' ? 0.0011 : 1e-6, same = (a, b) => a === b || Math.abs(a - b) <= tol;
  const Qs = [];
  for (const st of steps) {
    if (st.type === 'pop') Qs.push({ t: 'pop', st });
    else if (st.type === 'push') st.items.forEach(it => Qs.push({ t: 'push', st, it }));
    else { if (!isList) Qs.push({ t: 'cost', st }); Qs.push({ t: 'path', st }); }
  }
  const valOf = st => m.heur ? st.e.g : st.e.val;
  const best = st => pathTo(st.snap.T, st.e.node);
  const pathVal = p => {
    let c = m.heur ? 0 : m.start;
    for (let j = 0; j + 1 < p.length; j++) { const w = nbrs(G, p[j], ex).find(x => x.n === p[j + 1]).w; c = m.heur ? c + w : m.comb(c, w, p[j + 1], G); }
    return c;
  };
  const allPaths = end => {
    const out = []; let calls = 0;
    const go = p => {
      if (out.length > 300 || ++calls > 20000) return;
      const n = p[p.length - 1];
      if (n === end) { out.push(p.slice()); return; }
      for (const x of nbrs(G, n, ex)) if (!p.includes(x.n)) { p.push(x.n); go(p); p.pop(); }
    };
    starts.forEach(s0 => go([s0]));
    return out;
  };
  const shuffle = (a, seed) => a.map((x, j) => [x, Math.sin(seed * 99 + j * 7.3)]).sort((p, q) => p[1] - q[1]).map(x => x[0]);
  let k = 0, solved = false, msg = '';

  function options(q, idx) {
    const st = q.st;
    if (q.t === 'pop') {
      if (isList) return [...new Set(st.snap.L.map(x => x.node))].map(n => ({ label: n, ok: n === st.ans, v: n }));
      const bv = {};
      st.snap.Q.forEach(e => { if (bv[e.node] == null || (m.better === 'less' ? e.val < bv[e.node] : e.val > bv[e.node])) bv[e.node] = e.val; });
      return Object.keys(bv).sort().map(n => ({ label: `${n} (${m.heur ? 'f=' : ''}${fmt(bv[n])})`, ok: n === st.ans, v: n }));
    }
    if (q.t === 'push') {
      const it = q.it;
      const cand = m.heur ? [it.g, it.g + it.h, it.h, it.cg + it.h, it.g + 2 * it.h, it.w + it.h]
        : [it.c + it.w, Math.max(it.c, it.w), Math.min(it.c, it.w), it.w, it.c, r6(it.c * it.w), it.c + it.w + 1];
      const wrong = [...new Set(cand.filter(v => !Number.isNaN(v)).map(v => fmt(v)))].filter(v => v !== fmt(it.v)).slice(0, 2);
      return shuffle([{ label: fmt(it.v), ok: true }, ...wrong.map(v => ({ label: v, ok: false }))], idx);
    }
    if (q.t === 'cost') {
      const v = valOf(st), alt = new Set();
      if (m.heur) alt.add(fmt(st.e.val));
      allPaths(st.e.node).map(pathVal).forEach(x => alt.add(fmt(x)));
      const wrong = [...alt].filter(x => x !== fmt(v)).slice(0, 2);
      return shuffle([{ label: fmt(v), ok: true }, ...wrong.map(x => ({ label: x, ok: false }))], idx);
    }
    const good = best(st), gs = good.join(' → ');
    const others = allPaths(st.e.node)
      .filter(p => p.join(' → ') !== gs && (isList || ex.mode === 'greedy' || ex.mode === 'wastar' || !same(pathVal(p), valOf(st))))
      .sort((a, b) => a.length - b.length).slice(0, 2);
    return shuffle([{ label: gs, ok: true }, ...others.map(p => ({ label: p.join(' → '), ok: false }))], idx);
  }

  function question(q) {
    const st = q.st;
    if (q.t === 'pop') return isList ? `¿Qué nodo sale ahora de ${m.fifo ? 'la cola' : 'la pila'}?` : '¿Qué nodo sale ahora de Q?';
    if (q.t === 'push') return `Exploras <b>${st.node}</b>${m.heur ? ` (lleva g = ${q.it.cg})` : ` (lleva ${fmt(q.it.c)})`}. ${G.enter ? `Entrar en su vecino <b>${q.it.n}</b> cuesta <b>${q.it.w}</b>` : `Su vecino <b>${q.it.n}</b> está a una arista de <b>${q.it.w}</b>`}${m.heur ? ` y h(${q.it.n}) = ${q.it.h}` : ''}. ¿Qué valor metes en Q para ${q.it.n}?`;
    if (q.t === 'cost') return `<b>${st.e.node}</b> ha salido de Q: ya es definitivo. ¿Cuál es el resultado (${(FIN_LBL[ex.mode] || 'coste final').toLowerCase()})?`;
    return '¿Cuál es el camino final?';
  }
  function why(q, ok, choice) {
    const st = q.st;
    if (q.t === 'pop') {
      if (isList) return ok
        ? `${m.fifo ? 'La cola saca el que entró primero (el de la izquierda)' : 'La pila saca el último que entró (el de la derecha)'}${st.skipped.length ? `; antes se tiran ${st.skipped.join(', ')} porque ya estaban en el árbol` : ''}.${st.pushed.length ? ` Ahora se meten sus vecinos que no están en el árbol: ${st.pushed.join(', ')}.` : ''}`
        : `${m.fifo ? 'En la cola sale el de la IZQUIERDA (el que lleva más tiempo dentro).' : 'En la pila sale el de la DERECHA (el último que metiste).'} Si ya está en el árbol, se tira y se mira el siguiente.`;
      if (ok) return `Es el de valor <b>${pick}</b> en Q${st.tie.length ? ` (hay empate: gana ${ex.tieDesc ? 'la letra mayor' : 'el primero en orden alfabético'})` : ''}. Pasa a T: ya es definitivo${st.e.from ? `, y viene de ${st.e.from}` : ''}.`;
      return st.tie.includes(choice) ? `Hay empate de valor: por convenio sale ${ex.tieDesc ? 'la letra mayor' : 'el primero en orden alfabético'}.` : `No: hay que sacar el de valor <b>${pick}</b>${m.heur ? ' de f' : ''}.`;
    }
    if (q.t === 'push') {
      const it = q.it;
      const calc = m.heur
        ? (ex.mode === 'greedy' ? `f = h(${it.n}) = ${it.h}` : `g = ${it.cg} + ${it.w} = ${it.g}; f = ${it.g} + ${ex.mode === 'wastar' ? '2·' : ''}${it.h} = ${fmt(it.v)}`)
        : `${m.fx(it.c, it.w, it.n, G)} = ${fmt(it.v)}`;
      const prev = it.prev != null
        ? ((m.better === 'less' ? it.v < it.prev : it.v > it.prev) ? ` Mejora el ${fmt(it.prev)} que ya había en Q.` : ` Ya había ${fmt(it.prev)} en Q, que es mejor: esta entrada no servirá.`) : '';
      return ok ? `Bien: <code>${m.qadd}</code> → ${calc}.${prev}` : `No. Aquí se usa <code>${m.qadd}</code>.`;
    }
    if (q.t === 'cost') return ok ? `Es el valor con el que ${st.e.node} salió de Q${m.heur ? ' (su g real, no f)' : ''}.` : `Mira en T el número de <b>${st.e.node}</b>${m.heur ? ' (el g, no el f)' : ''}.`;
    return ok ? `Se saca siguiendo «viene de» desde ${st.e.node} hacia atrás y dándole la vuelta.` : `Sigue en T de dónde viene ${st.e.node}, luego de dónde viene ese… hasta ${starts.join(' o ')}.`;
  }

  function draw() {
    const q = Qs[k], st = q.st, s = st.snap, state = {}, badge = {}, tree = new Set();
    if (isList) {
      s.T.forEach((x, j) => { state[x.node] = 'T'; badge[x.node] = '#' + (j + 1); if (x.from) tree.add(ekey(x.node, x.from)); });
      s.L.forEach(x => { if (!state[x.node]) state[x.node] = 'Q'; });
    } else {
      s.T.forEach(x => { state[x.node] = 'T'; badge[x.node] = fmt(x.val); if (x.from) tree.add(ekey(x.node, x.from)); });
      const bq = {};
      s.Q.forEach(e => { if (bq[e.node] == null || (m.better === 'less' ? e.val < bq[e.node] : e.val > bq[e.node])) bq[e.node] = e.val; });
      for (const n in bq) { state[n] = 'Q'; badge[n] = fmt(bq[n]); }
    }
    if (q.t === 'push') state[st.node] = 'cur';
    const route = solved && q.t === 'path' ? routeSet(best(st)) : null;
    const chips = isList
      ? `<div class="lbl">${m.fifo ? 'Cola (sale por la izquierda)' : 'Pila (sale por la derecha)'}</div><div class="chips">${s.L.map(x => `<span class="chip ${x.dead ? 'dead' : ''}">${x.node}</span>`).join('') || '<span class="mut">vacía</span>'}</div>
         <div class="lbl">Árbol</div><div class="chips">${s.T.map(x => `<span class="chip T">${x.node}</span>`).join('') || '<span class="mut">vacío</span>'}</div>`
      : `<div class="lbl">Q (saco el ${pick})</div><div class="chips">${s.Q.map(e => `<span class="chip">${e.node}:${fmt(e.val)}</span>`).join('') || '<span class="mut">vacía</span>'}</div>
         <div class="lbl">T (definitivos)</div><div class="chips">${s.T.map(x => `<span class="chip T">${x.node}:${fmt(m.heur ? x.g : x.val)}${x.from ? ` <small>←${x.from}</small>` : ''}</span>`).join('') || '<span class="mut">vacío</span>'}</div>`;
    const ops = options(q, k);
    el.innerHTML = `<p class="gtit">🧭 <b>Modo ayuda</b>: hacemos el ejercicio juntos. En cada paso elige la respuesta; si fallas, te explico por qué.</p>
      <div class="stp"><div class="gw">${graphSVG(G, { state, badge, tree, route, showH: m.heur })}</div>
      <div class="side"><div class="qbox ${solved && k === Qs.length - 1 ? 'done' : ''}"><p class="qq">Paso ${k + 1} de ${Qs.length}</p><p>${question(q)}</p>
        <div class="gops">${ops.map((o, j) => `<button class="gop" data-j="${j}" ${solved ? 'disabled' : ''}>${o.label}</button>`).join('')}</div>${msg}
        <div class="gnav">${k ? '<button data-g="back">◀ Atrás</button>' : ''}${solved && k < Qs.length - 1 ? '<button class="pri" data-g="next">Siguiente ▶</button>' : ''}<button data-g="reset">↺ Empezar de nuevo</button></div></div>
        <div class="tabs">${chips}</div></div></div>`;
    el._ops = ops;
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('.gop'), g = e.target.closest('[data-g]')?.dataset.g;
    if (b && !solved) {
      const o = el._ops[+b.dataset.j], q = Qs[k];
      if (o.ok) { solved = true; msg = `<div class="fb ok">✓ ${why(q, true)}${k === Qs.length - 1 ? '<br>🎉 ¡Terminado! Ahora prueba a hacer el ejercicio tú solo abajo.' : ''}</div>`; }
      else msg = `<div class="fb bad">✗ ${why(q, false, o.v)}</div>`;
      draw(); if (!o.ok) shake($('.qbox', el));
      return;
    }
    if (g === 'next') { k++; solved = false; msg = ''; draw(); }
    if (g === 'back') { k--; solved = true; msg = ''; draw(); }
    if (g === 'reset') { k = 0; solved = false; msg = ''; draw(); }
  });
  draw();
}
