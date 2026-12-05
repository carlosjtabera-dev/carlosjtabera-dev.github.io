/* ===== EJERCICIOS DE LA WEB DE LA ASIGNATURA (Temas 3 y 4) ===== */

/* ---------- grafos ---------- */
GRAPHS.gSP = { nodes: { EUR: [45, 60], EGY: [150, 150], PER: [250, 60], ARA: [240, 185], SOM: [300, 280], IND: [370, 130], CHI: [470, 55], JAV: [475, 235] }, hgt: 310,
  edges: [['ARA', 'EGY', 0.9], ['ARA', 'IND', 0.9], ['ARA', 'PER', 0.9], ['ARA', 'SOM', 0.8], ['CHI', 'IND', 0.9], ['CHI', 'JAV', 0.9], ['CHI', 'PER', 0.6],
    ['EGY', 'EUR', 0.9], ['EGY', 'PER', 0.9], ['EGY', 'SOM', 0.6], ['EUR', 'PER', 0.8], ['IND', 'PER', 0.8], ['IND', 'SOM', 0.6]] };
GRAPHS.gEx = { nodes: { C: [70, 45], D: [260, 45], B2: [450, 45], A: [70, 150], F: [260, 150], Z: [450, 150], B1: [70, 255], G: [260, 255], H: [450, 255] },
  edges: [['C', 'D', 5], ['D', 'B2', 9], ['C', 'A', 4], ['C', 'F', 7], ['D', 'F', 3], ['B2', 'Z', 12], ['A', 'F', 8], ['F', 'Z', 8], ['A', 'B1', 5],
    ['F', 'G', 2], ['F', 'H', 7], ['Z', 'H', 2], ['B1', 'G', 18], ['G', 'H', 3]] };
const AD_N = { A: [60, 150], B: [260, 50], C: [260, 150], D: [260, 255], E: [460, 150] };
const AD_E = [['A', 'B', 2], ['A', 'D', 1], ['B', 'C', 1], ['B', 'E', 2], ['C', 'E', 2], ['C', 'D', 4], ['D', 'E', 6]];
GRAPHS.gAd1 = { nodes: AD_N, edges: AD_E, h: { A: 2, B: 1, C: 1, D: 1, E: 0 } };
GRAPHS.gAd2 = { nodes: AD_N, edges: AD_E, h: { A: 4, B: 2, C: 2, D: 4, E: 0 } };
GRAPHS.gAdX = { nodes: AD_N, edges: [...AD_E, ['A', 'C', 'X']] };
GRAPHS.gNeg = { directed: true, nodes: { S: [50, 150], A: [250, 55], B: [250, 250], M: [460, 150] },
  edges: [['S', 'A', 2], ['S', 'B', 3], ['B', 'A', -2], ['A', 'M', 1]] };
GRAPHS.gBN = { directed: true, nodes: { A: [260, 40], B: [140, 150], C: [380, 150], D: [260, 260] },
  edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D']] };

/* ---------- árboles generados a partir de las reglas ---------- */
const pila = a => `<span class="pila">${a.map((m, k) => `<span class="coin">${m}</span>${k === 0 ? '<small>← arriba</small>' : ''}`).join('')}</span>`;
// PCoins: cada uno coge 1 o 2 monedas de arriba. Hoja = monedas de A (MAX). Jugadas forzadas se juntan.
function coinTree(st, order = [1, 2], rival = 'min', i = 0, isMax = true, a = 0) {
  if (i >= st.length) return a;
  const kids = [], labs = [];
  for (const t of order) {
    if (i + t > st.length) continue;
    const g = st.slice(i, i + t).reduce((x, y) => x + y, 0);
    kids.push(coinTree(st, order, rival, i + t, !isMax, a + (isMax ? g : 0))); labs.push(t);
  }
  if (kids.length === 1) return kids[0];
  if (isMax) return ['max', kids, labs.map(t => 'coge ' + t)];
  return rival === 'min' ? ['min', kids, labs.map(t => 'coge ' + t)] : ['chance', kids, labs.map(t => t === 2 ? 0.6 : 0.4)];
}
// 1_3_Stones: se quitan 1, 2 o 3 piedras; gana quien hace la última jugada. +1 gana MAX, −1 gana MIN.
function stoneTree(m, isMax = true) {
  if (m < 1) return isMax ? -1 : 1;
  const kids = []; for (let t = 1; t <= Math.min(3, m); t++) kids.push(stoneTree(m - t, !isMax));
  if (kids.length === 1) return kids[0];
  return [isMax ? 'max' : 'min', kids, kids.map((_, j) => String(j + 1))];
}
const SB = ['T', '¬T'];
const TREE_BAR = ['max', [
  ['chance', [
    ['chance', [['max', [-30, -30], SB], ['max', [60, 40], SB]], [0.7, 0.3]],
    ['chance', [['max', [-50, -30], SB], ['max', [20, 40], SB]], [0.3, 0.7]]
  ], [0.7, 0.3]],
  0
], ['Abrir', 'No abrir']];

/* ================= TEMA 3 ================= */
LESSONS.splice(LESSONS.findIndex(l => l.tema === 4), 0, {
  id: 'curso3', tema: 3, t: 'Ejercicios de clase', sub: 'Los ejercicios de la web de la asignatura (Tema 3), resueltos y para practicar',
  learn: `
<p>Aquí están los ejercicios de la web del profesor del <b>Tema 3</b>, pasados a este formato. Lo primero en todos es <b>reconocer qué algoritmo es</b> y <b>qué cambia</b>:</p>
<div class="tw"><table class="t"><tr><th>Ejercicio</th><th>Qué es en realidad</th><th>Qué cambia</th></tr>
<tr><td>3.e01 SecurePath</td><td>Dijkstra de <b>producto</b></td><td>Probabilidades: <code>cost · p</code>, saco el <b>mayor</b></td></tr>
<tr><td>Camino al examen (pasando por un baño)</td><td>Dijkstra normal, <b>dos veces</b></td><td>Parto el camino: A → baño y baño → Z, y me quedo con el baño mejor</td></tr>
<tr><td>Admisibilidad / La arista X</td><td>Comprobar heurísticas</td><td>Admisible: h(n) ≤ coste real. Consistente: h(u) ≤ w + h(v) en cada arista</td></tr>
<tr><td>Las dos jarras</td><td>Dijkstra sobre <b>estados</b></td><td>Cada nodo es (litros en A, litros en B); cada operación es una arista con su coste</td></tr>
<tr><td>El puente y la linterna</td><td>Dijkstra sobre <b>estados</b></td><td>Nodo = quién está en cada orilla y dónde está la linterna</td></tr>
<tr><td>Pesos negativos</td><td>Contraejemplo</td><td>Dijkstra deja de ser correcto</td></tr></table></div>
<div class="nb">Antes de calcular nada: ¿qué es un nodo?, ¿qué es una arista?, ¿cómo se combina el coste (suma, producto, max, min)?, ¿saco el menor o el mayor? Con eso ya sabes qué Dijkstra aplicar.</div>`,
  ejemplos: [
    { kind: 'graph', title: 'Ejemplo 1 · SecurePath (3.e01): la ruta más segura de EUR a CHI', graph: 'gSP', mode: 'prod', start: 'EUR', end: 'CHI',
      intro: 'Cada arista es la <b>probabilidad de llegar sin problemas</b> por ese tramo. La seguridad de una ruta es el <b>producto</b>. Es Dijkstra con <code>cost · p</code>, empezando en 1 y sacando siempre el <b>mayor</b>.',
      outro: 'Fíjate en que la ruta directa EUR → PER → CHI (0.8 · 0.6 = 0.48) es mucho peor que dar la vuelta por Arabia y la India.' },
    { kind: 'graph', title: 'Ejemplo 2 · Por qué Dijkstra falla con pesos negativos', graph: 'gNeg', mode: 'sum', start: 'S', end: 'M',
      intro: 'Grafo <b>dirigido</b> (flechas) con una arista negativa B → A = −2. Mira qué devuelve Dijkstra.',
      outro: '¡Pero el camino S → B → A → M cuesta 3 − 2 + 1 = <b>2</b>! Dijkstra cerró A con 2 antes de ver que por B se llegaba con 1. Cuando un nodo sale de Q se da por cerrado, y eso solo es seguro si ningún tramo posterior puede <b>bajar</b> el coste.' },
    { kind: 'graph', title: 'Ejemplo 3 · A* con la heurística H2 (ejercicio de admisibilidad)', graph: 'gAd2', mode: 'astar', start: 'A', end: 'E',
      intro: 'El grafo del ejercicio «Admisibilidad y consistencia» con la heurística H2 (debajo de cada nodo). Como H2 es consistente, A* devuelve el camino óptimo.' },
    { kind: 'html', title: 'Ejemplo 4 · Las dos jarras como grafo de estados', html: `
<p><b>Enunciado (resumido):</b> jarra A de 5 L y jarra B de 9 L. Queremos <b>exactamente 7 L en B</b>. Llenar A = 5 min, llenar B = 9 min, vaciar una jarra = 1 min, verter una en otra = 1 min.</p>
<p><b>El truco:</b> no hay mapa, el grafo lo construyes tú. Un <b>nodo</b> es el estado <code>(A, B)</code>; una <b>arista</b> es una operación con su coste. Empiezas en (0, 0) y terminas en cualquier (x, 7). Como los costes son distintos, es <b>Dijkstra de suma</b> (BFS daría el de menos pasos, no el más rápido).</p>
<div class="tw"><table class="t"><tr><th>#</th><th>Operación</th><th>Estado (A, B)</th><th>Coste acumulado</th></tr>
<tr><td>1</td><td>Llenar A</td><td>(5, 0)</td><td>5</td></tr><tr><td>2</td><td>A → B</td><td>(0, 5)</td><td>6</td></tr>
<tr><td>3</td><td>Llenar A</td><td>(5, 5)</td><td>11</td></tr><tr><td>4</td><td>A → B</td><td>(1, 9)</td><td>12</td></tr>
<tr><td>5</td><td>Vaciar B</td><td>(1, 0)</td><td>13</td></tr><tr><td>6</td><td>A → B</td><td>(0, 1)</td><td>14</td></tr>
<tr><td>7</td><td>Llenar A</td><td>(5, 1)</td><td>19</td></tr><tr><td>8</td><td>A → B</td><td>(0, 6)</td><td>20</td></tr>
<tr><td>9</td><td>Llenar A</td><td>(5, 6)</td><td>25</td></tr><tr><td>10</td><td>A → B</td><td>(2, 9)</td><td>26</td></tr>
<tr><td>11</td><td>Vaciar B</td><td>(2, 0)</td><td>27</td></tr><tr><td>12</td><td>A → B</td><td>(0, 2)</td><td>28</td></tr>
<tr><td>13</td><td>Llenar A</td><td>(5, 2)</td><td>33</td></tr><tr><td>14</td><td>A → B</td><td>(0, 7)</td><td><b>34</b></td></tr></table></div>
<p>Lo más rápido son <b>34 minutos</b>. La alternativa «llenando B» (9 − 5 − 5 + …) llega a 7 L en 36 minutos: llenar B cuesta 9 y sale peor aunque se den menos pasos.</p>
<div class="nb">Problema sin mapa → nodo = estado, arista = acción con su coste. Costes distintos → Dijkstra (suma). Para «demostrar que no hay nada más rápido»: Dijkstra saca (x, 7) de Q con 34, y todo lo que queda en Q vale ≥ 34.</div>` },
    { kind: 'html', title: 'Ejemplo 5 · El puente y la linterna', html: `
<p><b>Enunciado:</b> A, B, C y D tardan 1, 2, 5 y 10 min en cruzar un puente. Cruzan como mucho 2 a la vez, al ritmo del más lento, y siempre con la única linterna (alguien tiene que volver con ella).</p>
<p><b>Nodo:</b> quién está en la orilla inicial y dónde está la linterna. <b>Arista:</b> cruzan 1 o 2 personas con la linterna; coste = el más lento. Dijkstra de suma desde «ABCD + linterna» hasta «todos al otro lado».</p>
<div class="tw"><table class="t"><tr><th>#</th><th>Movimiento</th><th>Coste</th><th>Total</th></tr>
<tr><td>1</td><td>Cruzan A y B</td><td>2</td><td>2</td></tr><tr><td>2</td><td>Vuelve A</td><td>1</td><td>3</td></tr>
<tr><td>3</td><td>Cruzan C y D (los lentos, juntos)</td><td>10</td><td>13</td></tr><tr><td>4</td><td>Vuelve B</td><td>2</td><td>15</td></tr>
<tr><td>5</td><td>Cruzan A y B</td><td>2</td><td><b>17</b></td></tr></table></div>
<p>La idea «A acompaña a todos» da 10 + 1 + 5 + 1 + 2 = <b>19</b>. La clave es que <b>C y D crucen juntos</b> para pagar el 10 una sola vez.</p>
<div class="nb">Linterna: nodo = (quién está en cada orilla, dónde está la linterna). Óptimo = 17 (AB →, A ←, CD →, B ←, AB →).</div>` }
  ],
  ex: [
    { id: 'c-sp', kind: 'graph', title: 'Ejercicio 1 · SecurePath: de Java a Europa', graph: 'gSP', mode: 'prod', start: 'JAV', end: 'EUR',
      intro: '<b>3.e01 SecurePath.</b> Cada arista es la probabilidad de que el envío llegue sin problemas por ese tramo. Encuentra la ruta <b>más segura</b> de <b>JAV</b> a <b>EUR</b> (producto de probabilidades). Empates: orden alfabético.' },
    { id: 'c-exam1', kind: 'graph', title: 'Ejercicio 2 · Camino al examen (1/3): de A al baño B2', graph: 'gEx', mode: 'sum', start: 'A', end: 'B2',
      intro: '<b>Camino al examen.</b> Estás en <b>A</b> y tienes que llegar al examen en <b>Z</b> pasando por <b>al menos un baño</b> (B1 o B2). Primero: ¿cuánto se tarda como mínimo de A a <b>B2</b>? (Dijkstra; de paso verás que A → B1 cuesta 5.)' },
    { id: 'c-exam2', kind: 'graph', title: 'Ejercicio 3 · Camino al examen (2/3): del baño B1 a Z', graph: 'gEx', mode: 'sum', start: 'B1', end: 'Z',
      intro: 'Ahora el otro trozo: el camino más corto de <b>B1</b> a <b>Z</b>. (B2 → Z es directo: 12, compruébalo mirando el mapa.)' },
    { id: 'c-exam3', kind: 'qa', title: 'Ejercicio 4 · Camino al examen (3/3): junta los trozos', intro: '__GgEx__<p>Con lo que has calculado: d(A, B1) = 5, d(A, B2) = 18, d(B1, Z) = 20, d(B2, Z) = 12.</p>', steps: [
      { type: 'num', q: 'Pasando por B1: d(A, B1) + d(B1, Z) = ?', ans: 25, why: '5 + 20 = 25' },
      { type: 'num', q: 'Pasando por B2: d(A, B2) + d(B2, Z) = ?', ans: 30, why: '18 + 12 = 30' },
      { type: 'choice', q: '¿Cuál es el camino más corto?', opts: ['A → B1 → A → F → G → H → Z (25)', 'A → C → D → B2 → Z (30)', 'A → F → G → H → Z (15)'], ans: 'A → B1 → A → F → G → H → Z (25)', why: 'Ir a B1 y volver por A sale más barato. A → F → G → H → Z (15) es más corto pero no vale: no pasa por ningún baño.' },
      { type: 'choice', q: '¿Cómo demuestras que es el más corto?', opts: ['Cada trozo es óptimo por Dijkstra y comparo los dos baños', 'Porque tiene menos aristas', 'Con BFS'], ans: 'Cada trozo es óptimo por Dijkstra y comparo los dos baños', why: 'Todo camino válido pasa por B1 o por B2; para cada baño, los dos trozos son mínimos (Dijkstra), así que el mínimo de las dos sumas es el óptimo.' }
    ] },
    { id: 'c-adm', kind: 'qa', title: 'Ejercicio 5 · Admisibilidad y consistencia', intro: `<p>Queremos ir de <b>A</b> a <b>E</b>. Heurísticas:</p>
<div class="tw"><table class="t"><tr><th>Nodo</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr><tr><td>H1</td><td>2</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>H2</td><td>4</td><td>2</td><td>2</td><td>4</td><td>0</td></tr></table></div>__GgAdX__<p class="mut">(De momento ignora la arista X.)</p>`, steps: [
      { type: 'num', q: 'Primero los costes reales hasta E. d*(A) = ?', ans: 4, why: 'A → B → E = 2 + 2 = 4' },
      { type: 'num', q: 'd*(D) = ?', ans: 5, why: 'D → A → B → E = 1 + 2 + 2 = 5 (D → E directo cuesta 6)' },
      { type: 'choice', q: '¿H1 es admisible? (h ≤ coste real en todos)', opts: ['Sí', 'No'], ans: 'Sí', why: '2 ≤ 4, 1 ≤ 2, 1 ≤ 2, 1 ≤ 5.' },
      { type: 'choice', q: '¿H2 es admisible?', opts: ['Sí', 'No'], ans: 'Sí', why: 'A: 4 ≤ 4, B: 2 ≤ 2, C: 2 ≤ 2, D: 4 ≤ 5. Justo en el límite, pero vale.' },
      { type: 'choice', q: 'Consistencia de H2 en la arista A–B: ¿h(A) ≤ w + h(B)?', opts: ['Sí: 4 ≤ 2 + 2', 'No: 4 > 2 + 2'], ans: 'Sí: 4 ≤ 2 + 2' },
      { type: 'choice', q: 'Revisando todas las aristas (en los dos sentidos), ¿H2 es consistente?', opts: ['Sí', 'No'], ans: 'Sí', why: 'A–D: 4 ≤ 1 + 4; C–D: 4 ≤ 4 + 2; B–E: 2 ≤ 2; C–E: 2 ≤ 2; D–E: 4 ≤ 6… se cumple en todas.' },
      { type: 'choice', q: '¿Y H1?', opts: ['Consistente', 'Solo admisible'], ans: 'Consistente', why: 'Sus valores son tan bajos que h(u) − h(v) ≤ 1 y todas las aristas pesan ≥ 1.' }
    ] },
    { id: 'c-aristaX', kind: 'qa', title: 'Ejercicio 6 · La arista X', intro: `<p>Mismo grafo y heurísticas, pero ahora <b>añadimos la arista A–C de peso X</b> (X ≥ 0). ¿Para qué valores de X se cumple cada afirmación?</p>__GgAdX__`, steps: [
      { type: 'choice', q: 'Con la arista X, el coste real de A pasa a ser…', opts: ['min(4, X + 2)', 'X + 2', '4'], ans: 'min(4, X + 2)', why: 'O el camino de antes (4) o A → C → E = X + 2.' },
      { type: 'choice', q: 'H1 admisible', opts: ['Para todo X ≥ 0', 'X ≥ 1', 'X ≥ 2', 'Nunca'], ans: 'Para todo X ≥ 0', why: 'h1(A) = 2 ≤ min(4, X + 2) siempre.' },
      { type: 'choice', q: 'H1 consistente', opts: ['Para todo X ≥ 0', 'X ≥ 1', 'X ≥ 2', 'Nunca'], ans: 'X ≥ 1', why: 'Arista A–C: h1(A) ≤ X + h1(C) → 2 ≤ X + 1 → X ≥ 1.' },
      { type: 'choice', q: 'H2 admisible', opts: ['Para todo X ≥ 0', 'X ≥ 1', 'X ≥ 2', 'Nunca'], ans: 'X ≥ 2', why: 'h2(A) = 4 ≤ X + 2 → X ≥ 2.' },
      { type: 'choice', q: 'H2 consistente', opts: ['Para todo X ≥ 0', 'X ≥ 1', 'X ≥ 2', 'Nunca'], ans: 'X ≥ 2', why: 'Arista A–C: 4 ≤ X + 2 → X ≥ 2 (y C–A: 2 ≤ X + 4 siempre).' }
    ] },
    { id: 'c-jarras', kind: 'qa', title: 'Ejercicio 7 · Las dos jarras', intro: '<p>Jarra A de 5 L y jarra B de 9 L. Queremos <b>exactamente 7 L en B</b>. Llenar A = 5 min, llenar B = 9 min, vaciar = 1 min, verter una en otra = 1 min.</p>', steps: [
      { type: 'choice', q: '¿Qué es un nodo del grafo?', opts: ['El estado (litros en A, litros en B)', 'Cada jarra', 'Cada operación'], ans: 'El estado (litros en A, litros en B)' },
      { type: 'choice', q: '¿Qué algoritmo da la forma más rápida?', opts: ['Dijkstra (suma de minutos)', 'BFS', 'DFS'], ans: 'Dijkstra (suma de minutos)', why: 'Los costes son distintos; BFS solo minimiza el número de operaciones.' },
      { type: 'num', q: 'Desde (0, 0), ¿a qué estado llegas con «llenar A» y luego «A → B»?', ans: 5, show: '(0, 5)', why: '(5, 0) → (0, 5). Escribe los litros de B: 5.' },
      { type: 'num', q: '¿Cuántos minutos tarda la forma más rápida?', ans: 34, why: 'Llenar A y verter en B, vaciando B cuando se llena: 5 veces «llenar A» (25) + 7 veces «A → B» (7) + 2 veces «vaciar B» (2) = 34.' },
      { type: 'choice', q: '¿Por qué no compensa llenar B?', opts: ['Llenar B cuesta 9 y la mejor forma así sale en 36', 'Porque B es más grande', 'Sí compensa'], ans: 'Llenar B cuesta 9 y la mejor forma así sale en 36' }
    ] },
    { id: 'c-linterna', kind: 'qa', title: 'Ejercicio 8 · El puente y la linterna', intro: '<p>A, B, C y D tardan 1, 2, 5 y 10 minutos. Cruzan como mucho 2, al ritmo del más lento, siempre con la linterna.</p>', steps: [
      { type: 'order', q: 'Ordena los movimientos de la solución óptima.', items: ['Ida: A y B (2)', 'Vuelta: A (1)', 'Ida: C y D (10)', 'Vuelta: B (2)', 'Ida final: A y B (2)'] },
      { type: 'num', q: '¿Cuántos minutos en total?', ans: 17, why: '2 + 1 + 10 + 2 + 2 = 17' },
      { type: 'num', q: '¿Y si A acompaña a cada uno y vuelve siempre él?', ans: 19, why: '10 + 1 + 5 + 1 + 2 = 19' }
    ] },
    { id: 'c-neg', kind: 'qa', title: 'Ejercicio 9 · Pesos negativos', intro: '__GgNeg__<p>Grafo dirigido; la arista B → A pesa −2.</p>', steps: [
      { type: 'num', q: '¿Qué coste devuelve Dijkstra de S a M?', ans: 3, why: 'Saca A con 2 (antes que B con 3) y lo cierra: S → A → M = 3.' },
      { type: 'num', q: '¿Cuál es el coste real mínimo?', ans: 2, why: 'S → B → A → M = 3 − 2 + 1 = 2.' },
      { type: 'choice', q: '¿Qué hipótesis de Dijkstra se rompe?', opts: ['Que al sacar un nodo de Q su coste ya no puede mejorar', 'Que el grafo sea conexo', 'Que haya un único camino'], ans: 'Que al sacar un nodo de Q su coste ya no puede mejorar' }
    ] }
  ]
});

/* ================= TEMA 4 ================= */
LESSONS.push({
  id: 'curso4', tema: 4, t: 'Ejercicios de clase', sub: 'Los ejercicios de la web de la asignatura (Tema 4), resueltos y para practicar',
  learn: `
<p>Los ejercicios de la web del profesor del <b>Tema 4</b>:</p>
<div class="tw"><table class="t"><tr><th>Ejercicio</th><th>Qué es</th><th>Cómo se ataca</th></tr>
<tr><td>4.e01 Energía</td><td>Red bayesiana</td><td>Probabilidad total rama a rama, de arriba (A) abajo (D)</td></tr>
<tr><td>4.e02 Bar</td><td>Árbol de decisión</td><td>Hojas = beneficio; azar = media; decisión = el mayor (MEU)</td></tr>
<tr><td>4.e03 NCoins</td><td>Minimax con poda α-β</td><td>Árbol de jugadas; hoja = monedas de MAX</td></tr>
<tr><td>PCoins / PCoins contra el azar</td><td>Minimax / expectimax</td><td>Si el rival es aleatorio, sus nodos son de AZAR</td></tr>
<tr><td>El juego de las piedras</td><td>Minimax ganar/perder</td><td>Hojas +1 (gana MAX) / −1 (gana MIN)</td></tr></table></div>
<div class="nb">Juegos de monedas: hoja = suma de lo que ha cogido MAX. Rival óptimo → MIN; rival aleatorio → AZAR con sus probabilidades.</div>`,
  ejemplos: [
    { kind: 'html', title: 'Ejemplo 1 · Red bayesiana: la energía (4.e01)', html: `
<p><b>A</b> = tiempo del día (Soleado, Nuboso, Tormentoso). <b>B</b> = hace sol, <b>C</b> = hace viento (dependen de A). <b>D</b> = la energía es suficiente (depende de B y C).</p>
<div style="max-width:420px">${graphSVG(GRAPHS.gBN)}</div>
<p>Datos: P(S) = 0.6, P(N) = 0.35 → <b>P(T) = 0.05</b>. P(B|S) = 0.5, P(B|N) = P(B|T) = 0.05. P(C|S) = 0.2, P(C|N) = 0.4, P(C|T) = 0.9. P(D|B) = 1, P(D|¬B,C) = 0.8, P(D|¬B,¬C) = 0.1.</p>
<div class="tw"><table class="t"><tr><th>Paso</th><th>Cálculo</th><th>Valor</th></tr>
<tr><td>P(B)</td><td>0.5·0.6 + 0.05·0.4</td><td>0.32</td></tr>
<tr><td>P(¬B, C)</td><td>0.5·0.2·0.6 + 0.95·0.4·0.35 + 0.95·0.9·0.05</td><td>0.2358</td></tr>
<tr><td>P(C | ¬B)</td><td>0.2358 / 0.68</td><td>0.3467</td></tr>
<tr><td>P(D)</td><td>1·0.32 + 0.68·(0.8·0.3467 + 0.1·0.6533)</td><td><b>0.553</b></td></tr>
<tr><td>P(D | T)</td><td>1·0.05 + 0.95·(0.8·0.9 + 0.1·0.1)</td><td><b>0.7435</b></td></tr></table></div>
<p>Ojo con P(D): B y C <b>no son independientes</b> (los dos dependen de A), por eso hace falta P(C | ¬B) y no vale usar P(C) sin más. En cambio, si sabemos que es tormentoso, B y C sí son independientes dado T.</p>
<div class="nb">Red bayesiana: cada nodo depende solo de sus padres. Para P(hijo) → probabilidad total sobre los padres. Si los padres comparten un antepasado, condiciona en él.</div>` },
    { kind: 'tree', title: 'Ejemplo 2 · El bar (4.e02): árbol de decisión con MEU', tree: TREE_BAR, gap: 62,
      intro: 'Decides <b>abrir</b> (−100 €) o no. Luego el azar decide el tiempo (izquierda Soleado 0.7, derecha Nuboso 0.3), después si abre la competencia (izquierda abre, derecha no) y por último decides poner terraza (T, −20 €) o no. Hojas = beneficio (200 clientes × prob. de entrar × 1 € − costes).',
      outro: 'MEU = 3.6 > 0 → <b>abrir</b>. Con Maximin (lo peor de abrir es −30) no abrirías; con Maximax (lo mejor es 60) sí.' },
    { kind: 'ab', title: 'Ejemplo 3 · NCoins con poda α-β (4.e03)', tree: coinTree([1, 7, 3, 5, 10], [2, 1]),
      intro: `Pila ${pila([1, 7, 3, 5, 10])}. Cada uno coge 1 o 2 monedas de arriba. Hoja = monedas de A (MAX). Como en la solución del profesor, se explora primero «coge 2» (izquierda). Las jugadas forzadas (solo queda 1 moneda) ya están juntadas en la hoja.`,
      outro: 'A debe coger 2 monedas y se asegura 18.' }
  ],
  ex: [
    { id: 'c-bn', kind: 'qa', title: 'Ejercicio 1 · La energía (red bayesiana)', intro: `<p>Mismos datos que el ejemplo 1: P(S) = 0.6, P(N) = 0.35; P(B|S) = 0.5, P(¬B|¬S) = 0.95; P(¬C|S) = 0.8, P(C|N) = 0.4, P(C|T) = 0.9; P(D|B) = 1, P(D|¬B,C) = 0.8, P(D|¬B,¬C) = 0.1.</p><div style="max-width:380px">${graphSVG(GRAPHS.gBN)}</div>`, steps: [
      { type: 'num', q: 'P(T) = ?', ans: 0.05, tol: 1e-4, why: '1 − 0.6 − 0.35' },
      { type: 'num', q: 'P(B) = ?', ans: 0.32, tol: 1e-4, why: 'P(B|S)·P(S) + P(B|¬S)·P(¬S) = 0.5·0.6 + 0.05·0.4' },
      { type: 'num', q: 'P(C) = ?', ans: 0.305, tol: 1e-4, why: '0.2·0.6 + 0.4·0.35 + 0.9·0.05' },
      { type: 'num', q: 'P(¬B, C) = ? (4 decimales)', ans: 0.2358, tol: 2e-4, why: 'Suma sobre S, N, T de P(¬B|x)·P(C|x)·P(x) = 0.06 + 0.133 + 0.04275' },
      { type: 'num', q: 'P(C | ¬B) = ? (4 decimales)', ans: 0.34676, tol: 6e-4, show: '0.3467', why: '0.2358 / 0.68' },
      { type: 'num', q: 'P(D) = ? (3 decimales)', ans: 0.553, tol: 1.5e-3, why: '0.32 + 0.68·(0.8·0.3467 + 0.1·0.6533)' },
      { type: 'num', q: 'Sabemos que hoy es tormentoso. P(D | T) = ?', ans: 0.7435, tol: 2e-4, why: '0.05 + 0.95·(0.8·0.9 + 0.1·0.1)' }
    ] },
    { id: 'c-bar', kind: 'tree', title: 'Ejercicio 2 · El bar: ¿abrimos?', tree: TREE_BAR, gap: 62, rootChoice: true,
      intro: 'Árbol del bar (4.e02): primero decides abrir o no; luego azar del tiempo (izq. Soleado 0.7, der. Nuboso 0.3); luego azar de la competencia (izq. abre, der. no abre); luego decides terraza (T) o no (¬T). Resuelve con <b>MEU</b> de abajo arriba.' },
    { id: 'c-bar-q', kind: 'qa', title: 'Ejercicio 3 · El bar: las otras preguntas', intro: '<p>Abrir cuesta 100 €, la terraza 20 € más, pasan 200 personas y cada cliente deja 1 €. P(S) = 0.7, P(B|S) = 0.7, P(B|¬S) = 0.3, P(C|S,¬B,T) = 0.9, P(C|S,¬B,¬T) = P(C|¬S,¬B) = 0.7; si abre la competencia, la probabilidad de entrar se reduce a la mitad.</p>', steps: [
      { type: 'num', q: 'Abriendo y con terraza, ¿qué P(C) tiene un cliente? (3 decimales)', ans: 0.588, tol: 1e-3, why: '0.7·(0.45·0.7 + 0.9·0.3) + 0.3·(0.35·0.3 + 0.7·0.7)' },
      { type: 'num', q: 'Ingreso medio esperado (€) con bar y terraza', ans: 117.6, tol: 0.05, why: '200 · 0.588' },
      { type: 'choice', q: 'Con Maximin (lo peor de abrir es −30)…', opts: ['No abro', 'Abro'], ans: 'No abro', why: 'max(−30, 0) = 0 → no abrir.' },
      { type: 'choice', q: 'Con Maximax (lo mejor de abrir es 60)…', opts: ['Abro', 'No abro'], ans: 'Abro' },
      { type: 'num', q: 'Si sabemos que hará sol (P(S) = 1), utilidad esperada de abrir', ans: -3, why: 'Competencia: 0.7·(−30) + 0.3·60 = −21 + 18 = −3 → no abrir.' },
      { type: 'num', q: '¿Cuánto (en %) hay que subir los precios para que abrir un día soleado no dé pérdidas? (1 decimal)', ans: 2.6, tol: 0.06, why: '0.7·(90v − 120) + 0.3·(180v − 120) > 0 → 117v > 120 → v > 1.026' }
    ] },
    { id: 'c-pcoins', kind: 'tree', title: 'Ejercicio 4 · PCoins con minimax (escenario A)', tree: coinTree([1, 1, 3, 4, 7]), gap: 60, rootChoice: true,
      intro: `Pila ${pila([1, 1, 3, 4, 7])} (la de la izquierda es la de arriba). Empiezas tú (MAX) y el rival juega de forma óptima (MIN). Cada uno coge 1 o 2 monedas. Hoja = tus monedas. ¿Cuántas te aseguras y qué haces?` },
    { id: 'c-pcoins-ab', kind: 'ab', title: 'Ejercicio 5 · El mismo PCoins con poda α-β', tree: coinTree([1, 1, 3, 4, 7], [2, 1]),
      intro: `Repite el ejercicio anterior con poda α-β explorando primero «coge 2» (izquierda), como hace el profesor. ¿Cuántas hojas te ahorras?` },
    { id: 'c-pcoins-r', kind: 'tree', title: 'Ejercicio 6 · PCoins contra el azar', tree: coinTree([1, 1, 3, 4, 7], [1, 2], 'chance'), gap: 60, rootChoice: true,
      intro: `Misma pila ${pila([1, 1, 3, 4, 7])}, pero el rival es aleatorio: si puede, coge 2 con probabilidad 0.6 y 1 con probabilidad 0.4. Sus nodos son de <b>AZAR</b>. ¿Qué haces y cuál es tu utilidad esperada?` },
    { id: 'c-stones', kind: 'tree', title: 'Ejercicio 7 · El juego de las piedras (M₀ = 5)', tree: stoneTree(5), gap: 50, rootChoice: true,
      intro: '<b>1_3_Stones</b> con 5 piedras: cada turno se quitan 1, 2 o 3; gana quien hace la <b>última jugada</b>. Cada rama dice cuántas piedras se quitan. Hoja +1 = gana el que empieza (MAX), −1 = gana el segundo. ¿Quién gana y qué tiene que hacer?' }
  ]
});

/* Los ejercicios de clase también dentro de la lección de su tema */
(() => {
  const clase = LESSONS.find(l => l.id === 'curso3').ex, L = id => LESSONS.find(l => l.id === id);
  const merge = (lesson, ids, base) => {
    const ex = L(lesson).ex, k = ex.findIndex(e => e.id === ids[0]);
    const parts = ids.map((id, j) => ({ ...ex.find(x => x.id === id), ...(base.parts[j] || {}) }));
    ex.splice(k, ids.length, { ...base, kind: 'multi', parts });
  };
  merge('curso3', ['c-exam1', 'c-exam2', 'c-exam3'], {
    id: 'c-exam', title: 'Ejercicio 2 · Camino al examen',
    intro: '<p><b>Camino al examen.</b> Estás en <b>A</b> y tienes que llegar al examen en <b>Z</b>, pero antes tienes que pasar por <b>al menos un baño</b> (B1 o B2). Las aristas son minutos.</p><p><b>Preguntas:</b> ¿cuál es el camino más corto que cumple la condición? Demuestra que es el más corto.</p><p class="mut">Se resuelve en tres apartados: a) distancias de A a los baños, b) de los baños a Z, c) juntar los trozos.</p>',
    parts: [
      { title: 'a) De A a los baños', intro: 'Calcula con Dijkstra el camino más corto de <b>A</b> a <b>B2</b>. De paso verás que <b>B1</b> sale antes de Q con 5: d(A, B1) = 5.' },
      { title: 'b) De los baños a Z', intro: 'Calcula con Dijkstra el camino más corto de <b>B1</b> a <b>Z</b>. (De B2 a Z hay arista directa de 12, y es lo mínimo: míralo en el mapa.)' },
      { title: 'c) Junta los trozos' }
    ]
  });
  merge('curso4', ['c-bar', 'c-bar-q'], {
    id: 'c-bar', title: 'Ejercicio 2 · El bar: ¿abrimos?',
    intro: '<p><b>4.e02 El bar.</b> Piensas abrir un bar. Abrir cuesta 100 € y poner terraza 20 € más. Pasan 200 personas y cada cliente deja 1 €. Hace sol con P(S) = 0.7. La competencia abre con P(B|S) = 0.7 y P(B|¬S) = 0.3. Un cliente entra con P(C|S,¬B,T) = 0.9 y P(C|S,¬B,¬T) = P(C|¬S,¬B) = 0.7; si abre la competencia, la probabilidad de entrar se reduce a la mitad.</p><p class="mut">Se resuelve en dos apartados: a) el árbol de decisión con MEU, b) las preguntas sobre el resultado.</p>',
    parts: [{ title: 'a) El árbol de decisión' }, { title: 'b) Las otras preguntas', intro: '<p>Con los mismos datos del enunciado, responde:</p>' }]
  });
  ['curso3', 'curso4'].forEach(id => L(id).ex.forEach((e, k) => { e.title = e.title.replace(/^Ejercicio \d+/, 'Ejercicio ' + (k + 1)); }));
  const put = (lesson, ids) => {
    const ex = L(lesson).ex, k = ex.findIndex(e => e.kind === 'qa' && /^Comprueba/.test(e.title));
    const items = ids.map(id => { const e = clase.find(x => x.id === id); return { ...e, id: lesson.slice(0, 4) + '-' + id, title: '📚 De clase · ' + e.title.replace(/^Ejercicio \d+ · /, '') }; });
    ex.splice(k < 0 ? ex.length : k, 0, ...items);
  };
  put('dijkstra', ['c-exam', 'c-jarras', 'c-linterna', 'c-neg']);
  put('practica-variantes', ['c-sp']);
  put('heuristicas', ['c-adm', 'c-aristaX']);
})();
