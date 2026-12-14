const ALL_EX = LESSONS.flatMap(l => l.ex.map(e => e.id));
const doneIn = l => l.ex.filter(e => DONE[e.id]).length;

const TEMAS = {
  3: { t: 'Búsqueda de caminos', sub: 'Cómo encuentra un algoritmo la mejor ruta por un grafo',
    chips: ['BFS', 'DFS', 'Dijkstra', 'Variantes', 'Heurísticas', 'A*'] },
  4: { t: 'Incertidumbre y juegos', sub: 'Decidir cuando no sabes qué va a pasar… o cuando juegas contra alguien',
    chips: ['Bayes', 'Maximin', 'MEU', 'Minimax', 'Alfa-beta'] }
};

/* símbolos dibujados (SVG) */
const ICON3 = `<svg viewBox="0 0 260 150" class="ico" aria-hidden="true">
  <g class="ed"><line x1="30" y1="110" x2="85" y2="40"/><line x1="30" y1="110" x2="100" y2="120"/><line x1="85" y1="40" x2="150" y2="70"/>
  <line x1="100" y1="120" x2="150" y2="70"/><line x1="85" y1="40" x2="170" y2="25"/><line x1="150" y1="70" x2="215" y2="105"/><line x1="170" y1="25" x2="215" y2="105"/><line x1="100" y1="120" x2="215" y2="105"/></g>
  <polyline class="path" points="30,110 100,120 150,70 215,105"/>
  <g class="nd"><circle cx="85" cy="40" r="9"/><circle cx="170" cy="25" r="9"/><circle cx="100" cy="120" r="9" class="on"/><circle cx="150" cy="70" r="9" class="on"/></g>
  <circle cx="30" cy="110" r="12" class="start"/><text x="30" y="115" class="lt">S</text>
  <path class="pin" d="M215 108 c-14 -16 -16 -22 -16 -30 a16 16 0 0 1 32 0 c0 8 -2 14 -16 30z"/><circle cx="215" cy="78" r="6" class="pinh"/>
</svg>`;
const ICON4 = `<svg viewBox="0 0 260 150" class="ico" aria-hidden="true">
  <g class="dice" transform="rotate(-12 55 85)"><rect x="22" y="52" width="62" height="62" rx="12"/>
  <circle cx="38" cy="68" r="5"/><circle cx="68" cy="68" r="5"/><circle cx="53" cy="83" r="5"/><circle cx="38" cy="98" r="5"/><circle cx="68" cy="98" r="5"/></g>
  <g class="tr"><line x1="185" y1="30" x2="145" y2="80"/><line x1="185" y1="30" x2="225" y2="80"/>
  <line x1="145" y1="80" x2="125" y2="125"/><line x1="145" y1="80" x2="160" y2="125"/><line x1="225" y1="80" x2="210" y2="125"/><line x1="225" y1="80" x2="243" y2="125"/></g>
  <polygon class="mx" points="185,14 170,40 200,40"/>
  <polygon class="mn" points="131,70 159,70 145,94"/><polygon class="mn" points="211,70 239,70 225,94"/>
  <g class="lf"><rect x="115" y="117" width="20" height="17" rx="4"/><rect x="150" y="117" width="20" height="17" rx="4"/><rect x="200" y="117" width="20" height="17" rx="4"/><rect x="233" y="117" width="20" height="17" rx="4"/></g>
  <text x="108" y="38" class="pct">%</text><text x="96" y="140" class="q">?</text>
</svg>`;

function updProg() {
  const n = ALL_EX.filter(id => DONE[id]).length;
  $('#progtxt').textContent = `${n}/${ALL_EX.length} ejercicios`;
  $('#progbar').style.width = (100 * n / ALL_EX.length) + '%';
}
window.addEventListener('progreso', () => {
  updProg();
  $$('.jump [data-go]').forEach(b => b.classList.toggle('hecho', !!DONE[b.dataset.go]));
  $$('.ex').forEach(x => { const ok = $('.ok', x); if (ok && DONE[x.dataset.id]) ok.textContent = '✓ hecho'; });
});

function temaProg(n) {
  const ls = LESSONS.filter(l => l.tema === n);
  const tot = ls.reduce((s, l) => s + l.ex.length, 0), d = ls.reduce((s, l) => s + doneIn(l), 0);
  return { tot, d, pct: Math.round(100 * d / tot) };
}

function portada() {
  document.body.classList.add('cover');
  document.title = 'Sé el mejor en IA';
  const card = n => {
    const T = TEMAS[n], p = temaProg(n);
    return `<a class="tcard t${n}" href="#/tema${n}">
      ${n === 3 ? ICON3 : ICON4}
      <span class="tn">Tema ${n}</span>
      <b>${T.t}</b>
      <span class="ts">${T.sub}</span>
      <span class="tchips">${T.chips.map(c => `<i>${c}</i>`).join('')}</span>
      <span class="tp"><span class="tbar"><i style="width:${p.pct}%"></i></span>${p.d}/${p.tot}</span>
      <span class="go">Entrar →</span></a>`;
  };
  $('#app').innerHTML = `<section class="hero">
    <p class="kicker">Sé el mejor en IA · por ${AUTOR}</p>
    <h1 class="title">Inteligencia<br><span>Artificial</span></h1>
    <p class="hsub">Elige un tema para empezar</p>
    <div class="tcards">${card(3)}${card(4)}</div>
    <p class="hsub" style="margin-top:26px">🎮 Teoría en modo juego (Temas 1, 2 y 5)</p>
    <div class="jcards">${[1, 2, 5, 6].map(n => { const T = TEORIA[n], p = jTotal(n); return `<a class="jcard j${n}" href="#/tema${n}"><span class="je">${T.e}</span><span class="tn">${jLbl(n)}</span><b>${T.t}</b><span class="ts">${T.niveles.length} niveles + jefe final</span><span class="tp">⭐ ${p.s}/${p.max}</span></a>`; }).join('')}</div>
    <a class="xcover" href="#/examen">📝 <b>Modo examen</b><span>Ejercicios nuevos cada vez, sin decirte qué algoritmo es</span></a>
    <a class="xcover pcover" href="#/progreso">📈 <b>Mi progreso</b><span>Mira cómo vas mejorando</span></a>
    <p class="firma">Una web de <b>${AUTOR}</b></p>
  </section>`;
}

function lessonCard(l, k) {
  const d = doneIn(l), all = d === l.ex.length;
  return `<a class="lcard ${l.tema === 4 ? 't4' : ''}" href="#/${l.id}">
    <span class="st ${all ? 'all' : ''}">${all ? '✓ ' : ''}${d}/${l.ex.length}</span>
    <span class="n">Lección ${k}</span><b>${l.t}</b><small>${l.sub}</small></a>`;
}

const GUIA = {
  3: `<div class="card"><h3>🧭 ¿Qué algoritmo me están pidiendo?</h3><div class="flow">
      <div><b>"Encuentra un camino" / orden de exploración</b>BFS (cola) o DFS (pila)</div>
      <div><b>"El camino más corto / barato"</b>Dijkstra: <code>cost + w</code></div>
      <div><b>"El tramo más largo lo menor posible"</b>Dijkstra con <code>max</code>, saco el menor</div>
      <div><b>"Carga / caudal máximo"</b>Dijkstra con <code>min</code>, saco el mayor</div>
      <div><b>"Ruta más probable / fiable"</b>Dijkstra con producto, saco el mayor</div>
      <div><b>Te dan una heurística h</b>Greedy (f = h) o A* (f = g + h)</div></div>
      <p class="mut" style="margin:10px 0 0">Siempre hazte la <b>pregunta mágica</b>: "llevo X y cruzo una arista w: ¿cuánto llevo ahora?" → <a href="#/variantes">lección 3</a>.</p></div>`,
  4: `<div class="card"><h3>🧭 ¿Qué me están pidiendo?</h3><div class="flow">
      <div><b>"Sabiendo que…, ¿probabilidad de…?"</b>Bayes + probabilidad total</div>
      <div><b>Varias acciones y estados con probabilidades</b>Maximin, Maximax o MEU</div>
      <div><b>Árbol con nodos de azar</b>Abajo arriba: azar → media, decisión → máximo</div>
      <div><b>Dos jugadores por turnos</b>Minimax</div>
      <div><b>"¿Qué ramas no hace falta mirar?"</b>Poda alfa-beta</div></div></div>`
};

function temaPage(n) {
  const T = TEMAS[n], ls = LESSONS.filter(l => l.tema === n);
  document.title = `Tema ${n} · ${T.t}`;
  $('#app').innerHTML = `
  <div class="crumb"><a href="#/">← Portada</a></div>
  <div class="thero t${n}">${n === 3 ? ICON3 : ICON4}<div><span class="tn">Tema ${n}</span><h1>${T.t}</h1><p class="lead">${T.sub}</p></div></div>
  <p class="mut">Cada lección tiene dos partes: <b>Aprende</b> (la idea, con lo que apuntar en el cuaderno) y <b>Practica</b> (haces tú cada paso y te corrige al momento).</p>
  <div class="grid">${ls.map((l, k) => lessonCard(l, k + 1)).join('')}</div>
  <h2>Chuleta rápida</h2>${GUIA[n]}
  <p class="mut" style="margin-top:24px"><button id="borrar">Borrar mi progreso</button></p>`;
  $('#borrar').onclick = () => { if (confirm('¿Borrar todo el progreso guardado en este navegador?')) { DONE = {}; store.set(DONE); route(); } };
}

function rxWrap(el, que = 'el árbol') {
  el.classList.add('tx'); el.classList.remove('show');
  el.insertAdjacentHTML('beforeend', `<button class="rxb">✍️ Ya lo he dibujado en papel → ver ${que} para comprobar</button>`);
  $('.rxb', el).onclick = () => el.classList.add('show');
}
function mountAny(el, ex) {
  if (ex.kind === 'graph') { mountGraphEx(el, ex); if (ex.papel && !ex.watch) { rxWrap(el, 'el grafo'); el.classList.add('pp'); } }
  else if (ex.kind === 'tree') { mountTreeEx(el, ex); rxWrap(el); }
  else if (ex.kind === 'ab') { mountABEx(el, ex); rxWrap(el); }
  else if (ex.kind === 'html') el.innerHTML = `<div class="learn">${ex.html}</div>`;
  else if (ex.kind === 'multi') mountMulti(el, ex);
  else mountQA(el, ex);
}
const partId = (ex, j) => ex.id + '#' + j;
function mountMulti(el, ex) {
  el.innerHTML = (ex.intro || '') + ex.parts.map((p, j) => `<div class="parte"><h4>${p.title}</h4><div class="pb"></div></div>`).join('');
  ex.parts.forEach((p, j) => {
    const sub = { ...p, id: partId(ex, j), intro: p.intro ? fig(p.intro) : '' };
    if (ex.watch) sub.watch = true;
    if (ex.papel) sub.papel = true;
    mountAny($$('.pb', el)[j], sub);
  });  if (ex.watch) return;
  const check = () => { if (!el.isConnected) { window.removeEventListener('progreso', check); return; } if (!DONE[ex.id] && ex.parts.every((p, j) => DONE[partId(ex, j)])) markDone(ex.id); };
  window.addEventListener('progreso', check);
}
const fig = s => s.replace(/__G(\w+)__/g, (_, g) => `<div style="max-width:520px">${graphSVG(GRAPHS[g], { showH: true })}</div>`);

function lesson(id, part) {
  const k = LESSONS.findIndex(l => l.id === id);
  if (k < 0) return portada();
  const l = LESSONS[k], ls = LESSONS.filter(x => x.tema === l.tema), j = ls.indexOf(l);
  const prev = ls[j - 1], next = ls[j + 1];
  const eg = l.ejemplos || [];
  document.title = `${l.t} · Sé el mejor en IA`;
  const head = `<div class="crumb"><a href="#/tema${l.tema}">← Tema ${l.tema}: ${TEMAS[l.tema].t}</a></div>
  <span class="tag ${l.tema === 4 ? 't4' : ''}">Tema ${l.tema} · Lección ${j + 1}</span>
  <h1>${l.t}</h1><p class="lead">${l.sub}</p>`;
  const sw = part ? `<div class="tabsw"><a href="#/${l.id}/teoria" class="${part === 'teoria' ? 'on' : ''}">📖 Teoría y ejemplos</a><a href="#/${l.id}/ejercicios" class="${part === 'ejercicios' ? 'on' : ''}">✏️ Ejercicios</a></div>` : '';
  const nav = `<div class="navl">${prev ? `<a href="#/${prev.id}"><small>← Lección anterior</small>${prev.t}</a>` : `<a href="#/tema${l.tema}"><small>←</small>Volver al tema</a>`}${next ? `<a class="r" href="#/${next.id}"><small>Siguiente lección →</small>${next.t}</a>` : `<a class="r" href="#/"><small>→</small>Portada</a>`}</div>`;
  const nd = l.ex.filter(e => DONE[e.id]).length;

  if (!part) {
    $('#app').innerHTML = head + `<div class="hub">
      <a class="hcard" href="#/${l.id}/teoria"><span class="big">📖</span><b>Teoría y ejemplos</b>
        <span class="mut">Qué hace, cómo se hace y ${eg.length} ejemplo${eg.length === 1 ? '' : 's'} resuelto${eg.length === 1 ? '' : 's'} paso a paso.</span>
        <ul>${eg.map(e => `<li>${e.title.replace(/^Ejemplo \d+ · /, '')}</li>`).join('')}</ul><span class="go">Empezar a leer →</span></a>
      <a class="hcard" href="#/${l.id}/ejercicios"><span class="big">✏️</span><b>Ejercicios</b>
        <span class="mut">Con enunciado y dibujo; los haces tú y te corrige. Llevas ${nd}/${l.ex.length}.</span>
        <ul>${l.ex.map(e => `<li>${DONE[e.id] ? '✓ ' : ''}${e.title.replace(/^Ejercicio \d+ · /, '')}</li>`).join('')}</ul><span class="go">Ir a practicar →</span></a>
    </div>` + nav;
    return;
  }
  if (part === 'teoria') {
    $('#app').innerHTML = head + sw + `<div class="card learn">${l.learn}</div>
      ${eg.length ? `<h2>Ejemplos resueltos</h2><p class="mut">En los de grafos y árboles pulsa <b>Siguiente paso ▶</b> y mira qué pasa en cada momento.</p>` : ''}
      ${eg.map((e, n) => `<section class="ex eg ${e.variant ? 'var' : ''}" data-eg="${n}"><header><h3>${e.title}</h3></header><div class="body"></div></section>`).join('')}
      <p style="text-align:center;margin:24px 0"><a href="#/${l.id}/ejercicios"><button class="pri">¿Lo tienes? Ir a los ejercicios ✏️</button></a></p>` + nav;
    eg.forEach((e, n) => mountAny($(`.ex[data-eg="${n}"] .body`), { ...e, id: 'eg-' + l.id + n, watch: true, intro: e.intro ? fig(e.intro) : e.intro }));
    return;
  }
  const jump = `<div class="jump"><span class="lbl">Ir al ejercicio:</span>${l.ex.map((e, n) => `<button data-go="${e.id}" class="${DONE[e.id] ? 'hecho' : ''}" title="${esc(e.title.replace(/<[^>]+>/g, ''))}">${n + 1}</button>`).join('')}</div>`;
  const hasTree = l.ex.some(e => e.papel || e.kind === 'tree' || e.kind === 'ab' || (e.parts || []).some(p => p.kind === 'tree' || p.kind === 'ab'));
  const rxOn = localStorage.getItem('ia-realexam') !== '0';
  document.body.classList.toggle('realexam', hasTree && rxOn);
  const rxbar = hasTree ? `<label class="rxbar"><input type="checkbox" id="rxck" ${rxOn ? 'checked' : ''}> <span><b>📝 Como en el examen:</b> ${l.tema === 4 ? 'el árbol no te lo dan' : 'si el examen solo da un plano o un mapa, el grafo no te lo dan'}. Dibújalo tú en papel a partir del enunciado y luego ábrelo para comprobar.</span></label>` : '';
  $('#app').innerHTML = head + sw + rxbar + jump +
    l.ex.map(e => `<section class="ex ${e.variant ? 'var' : ''}" data-id="${e.id}"><header><h3>${e.title}</h3><span class="ok">${DONE[e.id] ? '✓ hecho' : ''}</span></header>
      <div class="help"><button data-h="guia">🧭 Guía: cómo se hace</button><button data-h="sol">✅ Ver la solución</button><button data-h="ia" class="iab">🤖 Preguntar al asistente</button></div><div class="hpanel"></div><div class="body"></div></section>`).join('') + nav;
  $$('.ex[data-id]').forEach(sec => sec.querySelector('.help').addEventListener('click', ev => {
    const b = ev.target.closest('[data-h]'); if (!b) return;
    if (b.dataset.h === 'ia') { window.openAsistente && openAsistente(l.ex.find(x => x.id === sec.dataset.id)); return; }
    const ex = l.ex.find(x => x.id === sec.dataset.id), p = sec.querySelector('.hpanel'), was = p.dataset.k;
    sec.querySelectorAll('[data-h]').forEach(x => x.classList.remove('on'));
    if (was === b.dataset.h) { p.dataset.k = ''; p.innerHTML = ''; return; }
    b.classList.add('on'); p.dataset.k = b.dataset.h; p.className = 'hpanel ' + b.dataset.h;
    if (b.dataset.h === 'guia' && ex.kind === 'multi') {
      p.innerHTML = ex.parts.map(x => `<div class="parte"><h4>${x.title}</h4><div class="pg"></div></div>`).join('');
      ex.parts.forEach((x, j) => { const d = $$('.pg', p)[j]; if (x.kind === 'graph') { d.innerHTML = '<div class="guided"></div>'; mountGuided($('.guided', d), x); } else d.innerHTML = `<div class="learn">${guiaHTML(x, l)}</div>`; });
    }
    else if (b.dataset.h === 'guia' && ex.kind === 'graph') { p.innerHTML = `<div class="guided"></div><details class="metodo"><summary>📋 Resumen del método</summary><div class="learn">${guiaHTML(ex, l)}</div></details>`; mountGuided($('.guided', p), ex); }
    else if (b.dataset.h === 'guia') p.innerHTML = `<div class="learn">${guiaHTML(ex, l)}</div>`;
    else mountSol(p, ex);
  }));
  if (hasTree) $('#rxck').onchange = e => { localStorage.setItem('ia-realexam', e.target.checked ? '1' : '0'); document.body.classList.toggle('realexam', e.target.checked); };
  $('.jump').addEventListener('click', ev => { const id = ev.target.closest('[data-go]')?.dataset.go; if (id) $(`.ex[data-id="${id}"]`).scrollIntoView({ behavior: 'smooth' }); });
  l.ex.forEach(e => {
    const ex = { ...e };
    if (ex.intro) { ex.intro = fig(ex.intro); if (!ex.intro.includes('enun')) ex.intro = `<div class="enun">${ex.intro}</div>`; }
    mountAny($(`.ex[data-id="${e.id}"] .body`), ex);
  });
}

function route() {
  const id = location.hash.replace(/^#\/?/, '');
  document.body.classList.remove('cover');
  if (!id) portada();
  else if (id === 'tema3' || id === 'tema4') temaPage(+id.slice(4));
  else if (/^tema[1256]$/.test(id)) teoriaPage(+id.slice(4));
  else if (/^jt\d-/.test(id)) jugarPage(id);
  else if (id === 'examen') examPage();
  else if (id === 'progreso') progresoPage();
  else { const [a, b] = id.split('/'); lesson(a, b); }
  updProg(); buildNav();
  window.scrollTo(0, 0);
}
function buildNav() {
  const cur = location.hash.replace(/^#\/?/, '').split('/')[0];
  const sec = n => `<div class="ncol"><a class="nt t${n}" href="#/tema${n}">Tema ${n} · ${TEMAS[n].t}</a>${LESSONS.filter(l => l.tema === n).map(l =>
    `<div class="nl ${cur === l.id ? 'on' : ''}"><a href="#/${l.id}">${l.t}</a><span><a href="#/${l.id}/teoria" title="Teoría">📖</a><a href="#/${l.id}/ejercicios" title="Ejercicios">✏️ ${doneIn(l)}/${l.ex.length}</a></span></div>`).join('')}</div>`;
  $('#topnav').innerHTML = `<a href="#/">Portada</a><a href="#/tema1" class="${cur === 'tema1' ? 'on' : ''}">Tema 1</a><a href="#/tema2" class="${cur === 'tema2' ? 'on' : ''}">Tema 2</a><a href="#/tema3" class="${cur === 'tema3' ? 'on' : ''}">Tema 3</a><a href="#/tema4" class="${cur === 'tema4' ? 'on' : ''}">Tema 4</a><a href="#/tema5" class="${cur === 'tema5' ? 'on' : ''}">Tema 5</a><a href="#/tema6" class="${cur === "tema6" ? "on" : ""}">🧪 Test</a><a href="#/examen" class="${cur === 'examen' ? 'on' : ''}">📝 Examen</a><a href="#/progreso" class="${cur === 'progreso' ? 'on' : ''}">📈 Mi progreso</a>`;
  $('#menuPanel').innerHTML = `<div class="mhead"><b>☰ Ir a…</b><button onclick="toggleMenu(false)" title="Cerrar">✕</button></div><div class="ndrop">${sec(3)}${sec(4)}<div class="ncol"><span class="nt">🎮 Teoría en modo juego</span>${[1, 2, 5, 6].map(n => `<div class="nl"><a href="#/tema${n}">${TEORIA[n].e} ${TEORIA[n].lbl ? TEORIA[n].t : "Tema " + n + " · " + TEORIA[n].t}</a><span>⭐ ${jTotal(n).s}/${jTotal(n).max}</span></div>`).join('')}</div><div class="ncol"><span class="nt">Más</span><div class="nl"><a href="#/examen">📝 Modo examen</a></div><div class="nl"><a href="#/progreso">📈 Mi progreso</a></div><div class="nl"><a href="#/">🏠 Portada</a></div></div></div>`;
}
function toggleMenu(v) { const o = v ?? !document.body.classList.contains('menu-open'); document.body.classList.toggle('menu-open', o); }
document.addEventListener('click', e => { if (!document.body.classList.contains('menu-open')) return; if (e.target.closest('#menuPanel a') || (!e.target.closest('#menuPanel') && !e.target.closest('#menuBtn'))) toggleMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
window.addEventListener('scroll', () => $('#arriba')?.classList.toggle('show', scrollY > 600));
window.addEventListener('hashchange', route);
route();
