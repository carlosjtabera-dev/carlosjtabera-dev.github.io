(() => {
/* ===== ASISTENTE: chat con Claude en un panel a la derecha =====
   La clave de la API la pone cada usuario y se guarda SOLO en su navegador (localStorage). */
const MODEL = 'claude-opus-5-5';
const KEY_ST = 'iaKeyAnthropic';
let client = null, history = [], ctxEx = null, busy = false;

const SYSTEM = `Eres el asistente de estudio de una web para practicar Inteligencia Artificial (universidad, en español).
Temas: Tema 3 (búsqueda de caminos: BFS, DFS con backtracking, Dijkstra y sus variantes —suma, max, min, producto, peajes, nº de paradas, nodos cerrados, varios orígenes/destinos—, heurísticas admisibles/consistentes, voraz, A*) y Tema 4 (probabilidad, Bayes, redes bayesianas, árboles de decisión con Maximin/Maximax/MEU, minimax, expectiminimax y poda alfa-beta).
Convenciones de la web (respétalas siempre):
- Dijkstra con Q (por explorar) y T (definitivos). Se saca de Q el mejor; si ya está en T se descarta; se pasa a T y solo se meten en Q los vecinos que NO están en T, con «Q.add(n, combinación)». Empates: orden alfabético.
- «Pregunta mágica»: llevo cost, cruzo w → ¿cuánto llevo? Suma → saco el menor, empieza en 0. max → menor, 0. min → mayor, +∞. Producto → mayor, 1.
- BFS = cola, DFS = pila; vecinos en orden alfabético salvo que se diga otra cosa.
- A*: g = coste real, f = g + h; Q se ordena por f.
- Árboles: se resuelven de abajo arriba; MAX el mayor, MIN el menor, AZAR la media ponderada. α-β: α en MAX, β en MIN, se poda cuando α ≥ β.
Cómo ayudar:
- Eres un tutor: si el alumno está atascado, guíale con preguntas y pistas paso a paso antes de dar la solución completa; si pide la solución, dásela clara y paso a paso.
- Respuestas cortas y claras, en español de España, con tablas o listas cuando ayuden. Usa **negrita** y \`código\` con moderación.
- Si te pasan un ejercicio con su solución, la solución es correcta: úsala para comprobar lo que diga el alumno, pero no la sueltes de golpe si no la pide.
- Si algo no es de estos temas, responde brevemente igualmente.`;

/* ---------- texto de un ejercicio para dárselo al asistente ---------- */
const plain = h => String(h || '').replace(/__G(\w+)__/g, '').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/\s+\n/g, '\n').trim();
function treeTxt(s, d = 0) {
  if (typeof s === 'number') return String(s);
  const name = { max: 'MAX', min: 'MIN', chance: 'AZAR' }[s[0]];
  return `${name}(` + s[1].map((k, i) => `${s[2] ? (s[0] === 'chance' ? 'p=' : '') + s[2][i] + ': ' : ''}${treeTxt(k, d + 1)}`).join(', ') + ')';
}
function exText(ex) {
  if (ex.kind === 'multi') return `EJERCICIO: ${plain(ex.title)}\nENUNCIADO: ${plain(ex.intro)}\n` + ex.parts.map(p => exText({ ...p, title: p.title })).join('\n');
  let t = `EJERCICIO: ${plain(ex.title)}\nENUNCIADO: ${plain(ex.intro)}\n`;
  if (ex.kind === 'graph') {
    const G = GRAPHS[ex.graph], m = MODES[ex.mode];
    t += `GRAFO ${G.directed ? 'DIRIGIDO' : 'no dirigido'}. Aristas: ${G.edges.map(([a, b, w]) => `${a}${G.directed ? '→' : '–'}${b}${w != null ? ' (' + w + ')' : ''}`).join(', ')}.\n`;
    if (G.h) t += `Heurística h: ${Object.entries(G.h).map(([k, v]) => k + '=' + v).join(', ')}.\n`;
    if (G.toll) t += `Peajes: ${Object.entries(G.toll).map(([k, v]) => k + '=' + v).join(', ')}.\n`;
    if (ex.blocked) t += `Nodos cerrados: ${ex.blocked.join(', ')}.\n`;
    t += `Algoritmo: ${m.name || 'Dijkstra / ' + ex.mode} (${m.qadd || ''}), de ${[].concat(ex.start).join(' y ')} a ${[].concat(ex.end).join(' / ')}${ex.desc ? ', vecinos en orden alfabético inverso' : ''}.\n`;
    const Gx = ex.blocked ? { ...G, blocked: ex.blocked } : G;
    const st = m.kind === 'list' ? simList(Gx, m, ex.start, ex.end, ex) : simPQ(Gx, m, ex.start, ex.end, ex), last = st[st.length - 1];
    const p = pathTo(last.snap.T, last.e.node).join(' → ');
    t += `SOLUCIÓN (correcta, no la reveles si no la pide): ${m.kind === 'list' ? 'orden de entrada al árbol ' + last.snap.T.map(x => x.node).join(', ') + '; ' : 'valor ' + fmt(m.heur ? last.e.g : last.e.val) + '; '}camino ${p}.\n`;
  } else if (ex.kind === 'tree' || ex.kind === 'ab') {
    const N = buildTree(ex.tree);
    t += `ÁRBOL (hijos de izquierda a derecha): ${treeTxt(ex.tree)}\nSOLUCIÓN: la raíz vale ${fmt(N[0].v)}.`;
    if (ex.kind === 'ab') { const ev = simAB(N), s = ev[ev.length - 1].snap; t += ` Con poda α-β se podan ${N.filter(n => n.t === 'leaf' && s[n.id].pr).length} hojas.`; }
    t += '\n';
  } else if (ex.steps) {
    t += 'PREGUNTAS Y SOLUCIONES:\n' + ex.steps.map((s, i) => `${i + 1}. ${plain(s.q)} → ${s.type === 'order' ? s.items.join(' · ') : s.type === 'num' ? (s.show || fmt(s.ans)) : s.ans}${s.why ? ' (' + plain(s.why) + ')' : ''}`).join('\n');
  } else if (ex.html) t += plain(ex.html);
  return t;
}

/* ---------- markdown mínimo ---------- */
function md(s) {
  const lines = esc(s).split('\n'); let out = '', list = null, table = [];
  const inl = x => x.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/(^|[^*])\*([^*]+)\*/g, '$1<i>$2</i>');
  const flushT = () => { if (!table.length) return; const rows = table.filter(r => !/^\|?\s*:?-{2,}/.test(r)); out += '<div class="tw"><table class="t">' + rows.map((r, i) => '<tr>' + r.replace(/^\||\|$/g, '').split('|').map(c => `<${i ? 'td' : 'th'}>${inl(c.trim())}</${i ? 'td' : 'th'}>`).join('') + '</tr>').join('') + '</table></div>'; table = []; };
  const flushL = () => { if (list) { out += `</${list}>`; list = null; } };
  for (const l of lines) {
    if (/^\s*\|/.test(l)) { flushL(); table.push(l.trim()); continue; } flushT();
    let m;
    if ((m = l.match(/^\s*[-*•]\s+(.*)/))) { if (list !== 'ul') { flushL(); out += '<ul>'; list = 'ul'; } out += `<li>${inl(m[1])}</li>`; }
    else if ((m = l.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== 'ol') { flushL(); out += '<ol>'; list = 'ol'; } out += `<li>${inl(m[1])}</li>`; }
    else if ((m = l.match(/^#{1,4}\s+(.*)/))) { flushL(); out += `<p><b>${inl(m[1])}</b></p>`; }
    else if (l.trim()) { flushL(); out += `<p>${inl(l)}</p>`; }
    else flushL();
  }
  flushT(); flushL(); return out;
}

/* ---------- panel ---------- */
document.body.insertAdjacentHTML('beforeend', `
<aside id="asis" aria-label="Asistente">
  <header><b>🤖 Asistente</b><span class="mut">Claude</span>
    <button data-x="new" title="Nueva conversación">↺</button><button data-x="cfg" title="Clave de la API">⚙️</button><button data-x="close" title="Cerrar">✕</button></header>
  <div class="cfg"></div>
  <div class="msgs"></div>
  <div class="ctx"></div>
  <form class="inp"><textarea rows="2" placeholder="Escribe tu duda… (Enter envía, Mayús+Enter salto de línea)"></textarea><button class="pri">➤</button></form>
</aside>`);
const P = $('#asis'), MS = $('.msgs', P), TA = $('textarea', P);
if (!/^sk-ant-/.test(localStorage.getItem(KEY_ST) || 'sk-ant-')) localStorage.removeItem(KEY_ST); // descarta claves mal escritas

function cfgView(force) {
  const k = localStorage.getItem(KEY_ST), box = $('.cfg', P);
  if (k && !force) { box.innerHTML = ''; return; }
  box.innerHTML = `<p><b>Conecta el asistente.</b> Usa la API de Claude con <b>tu propia clave</b> (empieza por <code>sk-ant-</code>; se crea en <a href="https://console.anthropic.com/" target="_blank" rel="noopener">console.anthropic.com</a> → API Keys).</p>
    <p class="mut">💶 La API es de pago por uso, aparte de la suscripción de Claude: cargas saldo en la consola y cada pregunta descuenta unos céntimos.</p>
    <p class="mut">La clave se guarda solo en este navegador y se envía únicamente a la API de Anthropic. No la pongas en un ordenador compartido.</p>
    <div class="pushrow"><input type="password" class="key" placeholder="sk-ant-…" autocomplete="off"><button class="pri" data-x="save">Guardar</button></div><p class="kerr" hidden></p>
    ${k ? '<p><button data-x="del">Borrar mi clave de este navegador</button></p>' : ''}`;
}
function bubble(role, html) { MS.insertAdjacentHTML('beforeend', `<div class="m ${role}">${html}</div>`); MS.scrollTop = MS.scrollHeight; return MS.lastElementChild; }
function hello() {
  MS.innerHTML = '';
  bubble('a', md('¡Hola! Pregúntame lo que no entiendas de los temas 3 y 4: un paso de Dijkstra, por qué se poda una rama, cómo plantear un árbol de decisión…\n\nSi abres el asistente desde el botón **🤖 Preguntar** de un ejercicio, ya sabré de qué ejercicio hablas.'));
}
function ctxView() { $('.ctx', P).innerHTML = ctxEx ? `<span class="chip">📎 ${esc(plain(ctxEx.title))} <button data-x="unctx" title="Quitar">✕</button></span>` : ''; }

window.openAsistente = (ex) => {
  P.classList.add('open'); document.body.classList.add('asis-open');
  if (ex) { ctxEx = ex; ctxView(); }
  cfgView(); if (!MS.children.length) hello();
  setTimeout(() => (localStorage.getItem(KEY_ST) ? TA : $('.key', P))?.focus(), 50);
};

async function send(text) {
  const key = localStorage.getItem(KEY_ST);
  if (!key) { cfgView(true); return; }
  if (busy || !text.trim()) return;
  busy = true; TA.value = '';
  let content = text;
  if (ctxEx) { content = `[Ejercicio que estoy mirando en la web]\n${exText(ctxEx)}\n\n[Mi duda]\n${text}`; ctxEx = null; ctxView(); }
  bubble('u', md(text));
  history.push({ role: 'user', content });
  const out = bubble('a', '<span class="mut typing">Pensando…</span>');
  let acc = '';
  try {
    if (!client) {
      const { default: Anthropic } = await import('https://esm.sh/@anthropic-ai/sdk');
      client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
    }
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      cache_control: { type: 'ephemeral' },
      system: SYSTEM,
      messages: history
    });
    stream.on('text', d => { acc += d; out.innerHTML = md(acc); MS.scrollTop = MS.scrollHeight; });
    const msg = await stream.finalMessage();
    if (msg.stop_reason === 'refusal') out.innerHTML = md(acc || 'No puedo responder a eso. Prueba a preguntarlo de otra forma.');
    else if (!acc) out.innerHTML = md(msg.content.filter(b => b.type === 'text').map(b => b.text).join('\n') || '(sin respuesta)');
    history.push({ role: 'assistant', content: msg.content });
  } catch (e) {
    history.pop();
    const st = e && e.status;
    out.classList.add('err');
    out.innerHTML = st === 401 ? 'La clave no es válida. Revísala en ⚙️.' : st === 429 ? 'Demasiadas preguntas seguidas o sin saldo. Espera un poco y vuelve a probar.'
      : st === 400 && /credit|balance/i.test(e.message) ? 'Tu cuenta de la API no tiene saldo.' : 'No he podido responder: ' + esc((e && e.message) || e);
    if (st === 401) { client = null; cfgView(true); }
    TA.value = text;
  } finally { busy = false; }
}

P.addEventListener('click', e => {
  const x = e.target.closest('[data-x]')?.dataset.x; if (!x) return;
  if (x === 'close') { P.classList.remove('open'); document.body.classList.remove('asis-open'); }
  if (x === 'new') { history = []; hello(); }
  if (x === 'cfg') cfgView(!!$('.cfg', P).innerHTML === false);
  if (x === 'save') { const v = $('.key', P).value.trim(), er = $('.kerr', P);
    if (!/^sk-ant-\S{20,}$/.test(v)) { er.hidden = false; er.textContent = v ? 'Eso no parece una clave: debe empezar por «sk-ant-» y ser larga. No es tu nombre ni tu contraseña; cópiala de console.anthropic.com → API Keys.' : 'Pega aquí tu clave (sk-ant-…).'; return; }
    if (v) { localStorage.setItem(KEY_ST, v); client = null; cfgView(); TA.focus(); } }
  if (x === 'del') { localStorage.removeItem(KEY_ST); client = null; cfgView(true); }
  if (x === 'unctx') { ctxEx = null; ctxView(); }
});
$('form', P).addEventListener('submit', e => { e.preventDefault(); send(TA.value); });
TA.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(TA.value); } });
window._exText = exText; // para depurar
})();
