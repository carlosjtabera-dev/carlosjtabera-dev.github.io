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
<li>Saca de Q el de valor <b>${m.better === 'greater' ? 'mayor' : 'menor'}</b>${m.heur ? ' (por f)' : ''} (empate: orden alfabético). Si ya está en T, tíralo.</li>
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
