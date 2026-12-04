/* ===== grafos de los ejercicios (todos inventados) ===== */
const GRAPHS = {
  g1: { nodes: { S: [45, 150], A: [175, 70], B: [175, 230], C: [305, 45], D: [305, 150], E: [305, 255], M: [450, 150] },
    edges: [['S', 'A'], ['S', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'D'], ['B', 'E'], ['C', 'M'], ['D', 'M'], ['E', 'M']] },
  g2: { nodes: { S: [45, 150], A: [180, 60], B: [180, 240], C: [330, 60], D: [330, 240], M: [470, 150] },
    edges: [['S', 'A', 4], ['S', 'B', 2], ['A', 'B', 1], ['A', 'C', 5], ['B', 'C', 8], ['B', 'D', 10], ['C', 'D', 2], ['C', 'M', 6], ['D', 'M', 3]] },
  g3: { nodes: { S: [45, 150], A: [175, 55], B: [160, 245], C: [335, 50], D: [295, 185], E: [425, 260], M: [480, 120] },
    edges: [['S', 'A', 7], ['S', 'B', 4], ['A', 'C', 3], ['B', 'C', 9], ['B', 'D', 5], ['A', 'D', 6], ['C', 'M', 6], ['D', 'E', 8], ['E', 'M', 2]] },
  g4: { nodes: { S: [40, 150], A: [150, 60], B: [150, 240], C: [280, 60], D: [280, 240], E: [400, 60], F: [400, 240], M: [490, 150] },
    edges: [['S', 'A', 9], ['S', 'B', 6], ['A', 'C', 4], ['A', 'B', 7], ['B', 'D', 8], ['C', 'D', 9], ['C', 'E', 10], ['D', 'F', 5], ['E', 'F', 3], ['E', 'M', 8], ['F', 'M', 9]] },
  g5: { nodes: { S: [45, 150], A: [185, 55], B: [185, 245], C: [320, 150], D: [345, 265], M: [475, 150] },
    edges: [['S', 'A', 0.9], ['S', 'B', 0.8], ['A', 'C', 0.7], ['B', 'C', 0.95], ['A', 'M', 0.5], ['C', 'M', 0.9], ['B', 'D', 0.6], ['D', 'M', 0.99]] },
  g6: { nodes: { S: [45, 165], A: [185, 60], B: [185, 255], C: [330, 215], M: [470, 110] }, hgt: 300,
    edges: [['S', 'A', 1], ['S', 'B', 4], ['A', 'C', 7], ['B', 'C', 1], ['C', 'M', 3], ['A', 'M', 10]],
    h: { S: 4, A: 3, B: 4, C: 3, M: 0 } },
  g7: { nodes: { S: [40, 150], A: [150, 60], C: [150, 240], B: [280, 40], D: [280, 150], E: [280, 260], F: [400, 205], M: [480, 90] },
    edges: [['S', 'A'], ['S', 'C'], ['A', 'B'], ['A', 'D'], ['C', 'D'], ['C', 'E'], ['B', 'M'], ['D', 'F'], ['E', 'F'], ['F', 'M']] },
  g9: { nodes: { S: [40, 150], A: [165, 60], C: [165, 240], B: [310, 45], D: [310, 165], E: [330, 270], M: [475, 150] },
    edges: [['S', 'A', 3], ['S', 'C', 7], ['A', 'B', 4], ['A', 'C', 2], ['B', 'D', 1], ['C', 'D', 6], ['C', 'E', 8], ['D', 'M', 5], ['E', 'M', 2], ['B', 'M', 11]] },
  gAmb: { nodes: { HOS: [40, 150], CUA: [165, 60], MON: [165, 240], NUE: [310, 45], COL: [310, 165], PRI: [330, 270], SOL: [475, 150] },
    edges: [['HOS', 'CUA', 3], ['HOS', 'MON', 7], ['CUA', 'NUE', 4], ['CUA', 'MON', 2], ['NUE', 'COL', 1], ['MON', 'COL', 6], ['MON', 'PRI', 8], ['COL', 'SOL', 5], ['PRI', 'SOL', 2], ['NUE', 'SOL', 11]] },
  g10: { nodes: { S: [40, 150], A: [170, 60], B: [170, 240], C: [310, 150], D: [330, 262], M: [470, 150] },
    edges: [['S', 'A', 2], ['S', 'B', 3], ['A', 'C', 4], ['B', 'C', 2], ['B', 'D', 6], ['C', 'M', 5], ['D', 'M', 1]],
    h: { S: 8, A: 7, B: 5, C: 4, D: 1, M: 0 } },
  /* el grafo del parcial (gasolineras) */
  gP: { nodes: { A1: [60, 45], A2: [60, 150], A3: [60, 255], B1: [190, 45], B2: [190, 150], B3: [190, 255], C1: [320, 45], C2: [320, 150], C3: [320, 255], D1: [455, 45], D2: [455, 150], D3: [455, 255] },
    edges: [['A1', 'A2', 5], ['A1', 'B1', 4], ['B1', 'C1', 6], ['C1', 'D1', 7], ['D1', 'D2', 4], ['A2', 'B2', 11], ['B1', 'B2', 3], ['B2', 'C2', 9], ['C1', 'C2', 7],
      ['C2', 'D2', 3], ['A2', 'A3', 8], ['B2', 'B3', 5], ['A3', 'B3', 8], ['B3', 'C3', 4], ['C2', 'C3', 6], ['C3', 'D3', 10], ['D2', 'D3', 7]] }
};
const TREE_MM2 = ['max', [
  ['min', [['max', [2, 7]], ['max', [4, 1]]]],
  ['min', [['max', [5, 3]], ['max', [9, 6]]]]
]];
const TREE_AB3 = ['max', [['min', [5, 8]], ['min', [2, 9]], ['min', [6, 7]]]];
const TREE_DEC2 = ['max', [['chance', [40, -20], [0.6, 0.4]], ['chance', [15, 5], [0.5, 0.5]], 8], ['Excursión', 'Cine', 'Casa']];

/* ===== árboles ===== */
const TREE_MM = ['max', [
  ['min', [['max', [3, 5]], ['max', [6, 9]]]],
  ['min', [['max', [1, 2]], ['max', [0, -1]]]],
  ['min', [['max', [8, 4]], ['max', [7, 2]]]]
]];
const TREE_AB2 = ['max', [
  ['min', [4, 6, 5]],
  ['min', [3, 8, 9]],
  ['min', [7, 2, 10]]
]];
const TREE_DEC = ['max', [
  ['chance', [['max', [['chance', [50, -10], [0.7, 0.3]], 20], ['Publicidad', 'Sin publi']], -15], [0.5, 0.5]],
  0
], ['Lanzar', 'No lanzar']];

const DIJ_OPTS = ['Suma: cost + w', 'Max: max(cost, w)', 'Min: min(cost, w)', 'Producto: cost · p', 'No vale Dijkstra'];

/* ===== lecciones ===== */
const LESSONS = [
/* ---------------- TEMA 3 ---------------- */
{ id: 'busqueda', tema: 3, t: 'BFS y DFS', sub: 'Cola vs pila: el orden de exploración',
  learn: `
<p>BFS y DFS construyen un <b>árbol de búsqueda</b> desde el inicio hasta que aparece el final. <b>No miran los pesos.</b> Lo único que cambia entre ellos es <b>dónde guardan</b> los nodos pendientes:</p>
<div class="tw"><table class="t"><tr><th></th><th>BFS (anchura)</th><th>DFS con backtracking (profundidad)</th></tr>
<tr><td>Estructura</td><td><b>Cola</b> (FIFO): sale el que <b>entró primero</b></td><td><b>Pila</b> (LIFO): sale el que <b>entró el último</b></td></tr>
<tr><td>Cómo avanza</td><td>Por capas: todo lo que está a 1 arista, luego a 2…</td><td>Se mete al fondo por una rama y vuelve atrás si no sale</td></tr>
<tr><td>¿Qué garantiza?</td><td>El camino con <b>menos aristas</b></td><td>Nada: encuentra <i>un</i> camino</td></tr></table></div>
<p><b>El bucle (los dos iguales):</b></p>
<ol><li>Saca un nodo de la cola/pila.</li><li>Si <b>ya está en el árbol</b> → se descarta y sacas otro.</li><li>Si no, entra en el árbol (anota de quién viene).</li><li>Mete sus vecinos que no estén en el árbol, <b>en orden alfabético</b>.</li></ol>
<p><b>Pseudocódigo:</b></p>
<pre class="ps">bfs(graph, start, end) -> path
  T = {}; Q = <span class="hl">Queue</span>([start])         # cola FIFO
  parent[start] = None
  while not Q.empty:
    node = Q.<span class="hl">pop_first</span>              # sale el que entró PRIMERO
    if node in T: continue           # ya está en el árbol → tira
    T.add(node)
    if node == end: return build_path(parent, end)
    for n in sorted(node.neighbors):  # orden alfabético
      if n not in T:
        if n not in parent: parent[n] = node
        Q.push(n)
  return None                        # no hay camino</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>bfs(graph, start, end) -&gt; path</code></td><td>Búsqueda en anchura: devuelve un camino (la lista de nodos) de start a end.</td></tr><tr><td><code>T = {}; Q = Queue([start])</code></td><td>T = nodos que ya están en el árbol. Q es una COLA con el inicio dentro.</td></tr><tr><td><code>parent[start] = None</code></td><td>El inicio no viene de nadie.</td></tr><tr><td><code>while not Q.empty:</code></td><td>Repetimos mientras queden nodos en la cola.</td></tr><tr><td><code>node = Q.pop_first</code></td><td>Sacamos el de la IZQUIERDA: el que entró primero (FIFO).</td></tr><tr><td><code>if node in T: continue</code></td><td>Si ya está en el árbol, lo tiramos y sacamos otro.</td></tr><tr><td><code>T.add(node)</code></td><td>Si no, lo añadimos al árbol.</td></tr><tr><td><code>if node == end: return build_path(…)</code></td><td>Si es el final, paramos y reconstruimos el camino hacia atrás.</td></tr><tr><td><code>for n in sorted(node.neighbors):</code></td><td>Recorremos sus vecinos en orden alfabético.</td></tr><tr><td><code>if n not in T:</code></td><td>Solo los que aún no están en el árbol.</td></tr><tr><td><code>if n not in parent: parent[n] = node</code></td><td>Apuntamos de quién viene, solo la primera vez: en una cola, la primera entrada es la que sale antes.</td></tr><tr><td><code>Q.push(n)</code></td><td>Lo metemos al FINAL de la cola.</td></tr><tr><td><code>return None</code></td><td>Si la cola se vacía sin llegar al final, no hay camino.</td></tr></table></details>
<pre class="ps">dfs(graph, start, end) -> path
  T = {}; S = <span class="hl">Stack</span>([start])         # pila LIFO
  parent[start] = None
  while not S.empty:
    node = S.<span class="hl">pop_last</span>               # sale el que entró el ÚLTIMO
    if node in T: continue
    T.add(node)
    if node == end: return build_path(parent, end)
    for n in sorted(node.neighbors):  # orden alfabético
      if n not in T:
        parent[n] = node             # en la pila manda el último que lo mete
        S.push(n)
  return None</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>dfs(graph, start, end) -&gt; path</code></td><td>Búsqueda en profundidad: igual que BFS pero con una pila.</td></tr><tr><td><code>T = {}; S = Stack([start])</code></td><td>T vacío. S es una PILA con el inicio dentro.</td></tr><tr><td><code>parent[start] = None</code></td><td>El inicio no viene de nadie.</td></tr><tr><td><code>while not S.empty:</code></td><td>Repetimos mientras queden nodos en la pila.</td></tr><tr><td><code>node = S.pop_last</code></td><td>Sacamos el de la DERECHA: el último que entró (LIFO).</td></tr><tr><td><code>if node in T: continue</code></td><td>Si ya está en el árbol, lo tiramos.</td></tr><tr><td><code>T.add(node)</code></td><td>Lo añadimos al árbol.</td></tr><tr><td><code>if node == end: return build_path(…)</code></td><td>Si es el final, paramos y reconstruimos el camino.</td></tr><tr><td><code>for n in sorted(node.neighbors):</code></td><td>Vecinos en orden alfabético (o inverso, si el ejercicio lo pide).</td></tr><tr><td><code>if n not in T:</code></td><td>Solo los que aún no están en el árbol.</td></tr><tr><td><code>parent[n] = node</code></td><td>Apuntamos de quién viene. Aquí SÍ se sobrescribe: en una pila sale antes la última entrada que se metió.</td></tr><tr><td><code>S.push(n)</code></td><td>Lo metemos arriba de la pila.</td></tr><tr><td><code>return None</code></td><td>Pila vacía sin llegar: no hay camino.</td></tr></table></details>
<pre class="ps">build_path(parent, end) -> path
  path = []; node = end
  while node != None:
    path.insert_first(node)          # ir hacia atrás con «viene de»
    node = parent[node]
  return path</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>path = []; node = end</code></td><td>Empezamos con un camino vacío y nos ponemos en el final.</td></tr><tr><td><code>while node != None:</code></td><td>Vamos hacia atrás hasta pasar el inicio (que no viene de nadie).</td></tr><tr><td><code>path.insert_first(node)</code></td><td>Ponemos el nodo al PRINCIPIO del camino.</td></tr><tr><td><code>node = parent[node]</code></td><td>Saltamos al nodo del que venía («viene de»).</td></tr><tr><td><code>return path</code></td><td>El camino queda en orden: de start a end.</td></tr></table></details>
<p><b>Truco de la pila:</b> si metes A, B, C en ese orden, sale primero <b>C</b>. Por eso DFS explora "al revés" del orden alfabético.</p>
<div class="nb">BFS = cola (sale el primero que entró) → capas → menos aristas.<br>DFS = pila (sale el último que entró) → al fondo.<br>Nodo repetido al sacar → se descarta.</div>`,
  ejemplos: [
    { kind: 'graph', title: 'Ejemplo 1 · BFS de S a M', graph: 'g1', mode: 'bfs', start: 'S', end: 'M',
      intro: 'Pulsa <b>Siguiente paso</b> y mira cómo se mueve la cola. Fíjate en que D entra dos veces en la cola: la segunda vez que sale, ya está en el árbol y se tira.' },
    { kind: 'graph', title: 'Ejemplo 2 · DFS con backtracking, mismo grafo', graph: 'g1', mode: 'dfs', start: 'S', end: 'M',
      intro: 'Mismo grafo, pero con pila. Como se meten A y B en orden, sale primero <b>B</b> (el último que entró).',
      outro: 'DFS llegó en 4 pasos por S → B → E → M; BFS encontró S → A → C → M. Los dos tienen 3 aristas aquí, pero DFS no lo garantiza.' }
  ],
  ex: [
    { id: 'bfs1', kind: 'graph', title: 'Ejercicio 1 · BFS', graph: 'g7', mode: 'bfs', start: 'S', end: 'M',
      intro: '<b>La red de metro.</b> Estás en la estación <b>S</b> y quieres llegar a la estación <b>M</b> haciendo el <b>menor número de paradas</b>: lo que tarde cada tramo da igual. Aplica <b>búsqueda en anchura (BFS)</b>, metiendo los vecinos en orden alfabético. Indica en qué orden entran las estaciones al árbol de búsqueda y qué camino devuelve.' },
    { id: 'dfs1', kind: 'graph', title: 'Ejercicio 2 · DFS con backtracking', graph: 'g7', mode: 'dfs', start: 'S', end: 'M',
      intro: '<b>El robot en el laberinto.</b> Ahora el mismo mapa es un laberinto: cada nodo es una sala y cada arista un pasillo. Un robot sale de <b>S</b> y busca la salida <b>M</b> metiéndose por un pasillo hasta el fondo y volviendo atrás cuando no sale: <b>DFS con backtracking</b> (pila; vecinos en orden alfabético). ¿En qué orden visita las salas y qué camino encuentra? ¿Es el mismo que con BFS?' },
    { id: 'busq-q', kind: 'qa', title: 'Comprueba que lo tienes', steps: [
      { type: 'choice', q: 'Meto en la pila A, después B, después C. ¿Cuál sale primero?', opts: ['A', 'B', 'C'], ans: 'C', why: 'Pila = LIFO: sale el último que entró.' },
      { type: 'choice', q: 'En un grafo con pesos, BFS encuentra…', opts: ['El camino más barato', 'El camino con menos aristas', 'Siempre el peor camino'], ans: 'El camino con menos aristas', why: 'BFS va por capas y no mira los pesos. Para el más barato necesitas Dijkstra.' },
      { type: 'choice', q: 'Saco un nodo de la cola y resulta que ya está en el árbol. ¿Qué hago?', opts: ['Lo añado otra vez', 'Lo descarto y saco el siguiente', 'Termino la búsqueda'], ans: 'Lo descarto y saco el siguiente', why: 'Es el <code>if node not in search_tree</code> del pseudocódigo.' },
      { type: 'choice', q: '¿Qué cambia entre el pseudocódigo de BFS y el de DFS con backtracking?', opts: ['Solo la estructura: cola ↔ pila', 'Todo el bucle', 'DFS usa los pesos'], ans: 'Solo la estructura: cola ↔ pila', why: 'Mismo bucle; cambias <code>Queue</code> por <code>Stack</code>.' }
    ] }
  ] },

{ id: 'dijkstra', tema: 3, t: 'Dijkstra', sub: 'T, Q y la pregunta mágica',
  learn: `
<p>Dijkstra busca el camino <b>más barato</b>. Usa dos cosas:</p>
<ul><li><b>T</b> = definitivos: nodos cuyo coste ya no va a cambiar.</li><li><b>Q</b> = por explorar: entradas <code>nodo: coste</code> candidatas.</li></ul>
<pre class="ps">dijkstra(graph, start, end) -> cost
  T = {}; Q = [start: 0]
  while not Q.empty:
    node, cost = Q.pop_less_cost        <span class="hl"># saca el MENOR</span>
    if node in T: continue              # ya era definitivo → tira
    T[node] = cost
    if node == end: return cost
    for n in node.neighbors:
      Q.add(n, <span class="hl">cost + node.distance(n)</span>)   # ← la pregunta mágica</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>dijkstra(graph, start, end) -&gt; cost</code></td><td>Recibe el grafo, el nodo de inicio y el de llegada. Devuelve el coste del camino más barato.</td></tr><tr><td><code>T = {}; Q = [start: 0]</code></td><td>T (definitivos) empieza vacío. En Q (por explorar) metemos el inicio con coste 0.</td></tr><tr><td><code>while not Q.empty:</code></td><td>Repetimos mientras quede algo en Q.</td></tr><tr><td><code>node, cost = Q.pop_less_cost</code></td><td>Sacamos de Q la entrada con el coste MÁS PEQUEÑO (si empatan, por orden alfabético).</td></tr><tr><td><code>if node in T: continue</code></td><td>Si ese nodo ya era definitivo, esta entrada es una repetida peor: la tiramos y volvemos arriba.</td></tr><tr><td><code>T[node] = cost</code></td><td>Si no, el nodo pasa a T con ese coste: ya no va a cambiar.</td></tr><tr><td><code>if node == end: return cost</code></td><td>Si es el nodo final, hemos terminado: ese es el coste mínimo.</td></tr><tr><td><code>for n in node.neighbors:</code></td><td>Recorremos todos los vecinos del nodo que acabamos de fijar.</td></tr><tr><td><code>Q.add(n, cost + node.distance(n))</code></td><td>Metemos cada vecino en Q con el coste acumulado + el peso de la arista («la pregunta mágica»).</td></tr></table></details>
<p><b>La pregunta mágica</b> (la usarás en todas las variantes): <i>"llevo <code>cost</code> y cruzo una arista <code>w</code>: ¿cuánto llevo ahora?"</i> En el normal: <code>cost + w</code>.</p>
<p><b>¿Por qué lo que sale es definitivo?</b> Porque todo lo que queda en Q vale igual o más, y <b>alargar un camino nunca lo abarata</b>. Nadie puede llegar después con algo mejor.</p>
<p><b>Entradas repetidas:</b> un nodo puede estar varias veces en Q (C:13 y C:8). Vale la mejor; las otras se quedan tachadas y, cuando salgan, se descartan.</p>
<p><b>El camino:</b> el pseudocódigo solo da el coste. Para el camino, apunta <b>de dónde viene</b> cada nodo al meterlo en T y luego ve hacia atrás desde el final.</p>
<div class="nb">Bucle: saca el menor de Q → si ya está en T, fuera → a T → ¿es el final? → mete vecinos con cost + w.<br>Lo que sale de Q ya es definitivo porque alargar nunca abarata.</div>`,
  ejemplos: [
    { kind: 'graph', title: 'Ejemplo 1 · Dijkstra de S a M', graph: 'g2', mode: 'sum', start: 'S', end: 'M',
      intro: 'Mira el paso 3: A ya estaba en Q con 4 (directo desde S), pero llega una entrada mejor, 3 (S→B→A). La de 4 se queda tachada. Y en el paso de C, D mejora de 12 a 10.',
      outro: 'El camino directo S–A (4) no era el bueno: S → B → A (2+1 = 3) es más barato.' },
    { kind: 'html', title: 'Ejemplo 2 · Cómo se escribe en el examen', html: `
<p>Con el grafo del ejemplo 1, la tabla que tienes que dejar en el examen es esta (una fila por cada nodo que <b>sale</b> de Q):</p>
<div class="tw"><table class="t"><tr><th>Sale</th><th>Valor</th><th>Viene de</th><th>Meto en Q</th></tr>
<tr><td>S</td><td>0</td><td>—</td><td>A: 0+4 = 4 · B: 0+2 = 2</td></tr>
<tr><td>B</td><td>2</td><td>S</td><td>A: 2+1 = <b>3</b> (mejora 4) · C: 2+8 = 10 · D: 2+10 = 12</td></tr>
<tr><td>A</td><td>3</td><td>B</td><td>C: 3+5 = <b>8</b> (mejora 10)</td></tr>
<tr><td>C</td><td>8</td><td>A</td><td>D: 8+2 = <b>10</b> (mejora 12) · M: 8+6 = 14</td></tr>
<tr><td>D</td><td>10</td><td>C</td><td>M: 10+3 = <b>13</b> (mejora 14)</td></tr>
<tr><td>M</td><td>13</td><td>D</td><td>¡Fin!</td></tr></table></div>
<p><b>Ruta:</b> lee «viene de» hacia atrás desde M: M ← D ← C ← A ← B ← S → <b>S → B → A → C → D → M</b>, coste 13.</p>` }
  ],
  ex: [
    { id: 'dijk1', kind: 'graph', title: 'Ejercicio 1 · Ambulancia en Madrid', graph: 'gAmb', mode: 'sum', start: 'HOS', end: 'SOL',
      intro: '<p><b>Ambulancia en Madrid.</b> Una ambulancia del SAMUR sale del <b>Hospital</b> y tiene que llegar lo antes posible a un aviso en <b>Sol</b>. Para llegar tiene que pasar por varios puntos de la ciudad, porque no hay una calle directa del Hospital a Sol. La siguiente tabla muestra los <b>minutos</b> que tarda entre cada par de puntos conectados por una calle (- = no hay calle directa). El tiempo de una ruta es la <b>suma</b> de los minutos de sus calles.</p><div class="tw"><table class="t"><tr><th></th><th>COL</th><th>CUA</th><th>HOS</th><th>MON</th><th>NUE</th><th>PRI</th><th>SOL</th></tr><tr><th>COL</th><td>0</td><td>-</td><td>-</td><td>6</td><td>1</td><td>-</td><td>5</td></tr><tr><th>CUA</th><td>-</td><td>0</td><td>3</td><td>2</td><td>4</td><td>-</td><td>-</td></tr><tr><th>HOS</th><td>-</td><td>3</td><td>0</td><td>7</td><td>-</td><td>-</td><td>-</td></tr><tr><th>MON</th><td>6</td><td>2</td><td>7</td><td>0</td><td>-</td><td>8</td><td>-</td></tr><tr><th>NUE</th><td>1</td><td>4</td><td>-</td><td>-</td><td>0</td><td>-</td><td>11</td></tr><tr><th>PRI</th><td>-</td><td>-</td><td>-</td><td>8</td><td>-</td><td>0</td><td>2</td></tr><tr><th>SOL</th><td>5</td><td>-</td><td>-</td><td>-</td><td>11</td><td>2</td><td>0</td></tr></table></div><p class="mut"><b>HOS</b> = Hospital · <b>CUA</b> = Cuatro Caminos · <b>MON</b> = Moncloa · <b>NUE</b> = Nuevos Ministerios · <b>COL</b> = Colón · <b>PRI</b> = Príncipe Pío · <b>SOL</b> = Sol</p><p><b>Preguntas</b></p><ol><li>Representa el problema como un grafo: ¿qué son los nodos, las aristas y los pesos?</li><li>¿Qué algoritmo usarías para encontrar la ruta más rápida y por qué sirve aquí?</li><li>Aplica el algoritmo de <b>HOS</b> a <b>SOL</b> mostrando Q y T en cada paso (empates: orden alfabético).</li><li>¿Cuál es la ruta más rápida y cuántos minutos tarda?</li></ol><p class="mut">Los apartados 3 y 4 los haces abajo, paso a paso, con el grafo ya dibujado.</p><details><summary>Ver respuestas de los apartados 1 y 2</summary><p><b>1.</b> Grafo no dirigido: nodos = puntos de la ciudad, aristas = calles directas, peso = minutos de esa calle.</p><p><b>2.</b> Dijkstra: buscamos el camino de menor <b>suma</b> y todos los pesos son <b>positivos</b>, así que lo que sale de Q ya es definitivo.</p></details>' },
    { id: 'dijkP', kind: 'graph', title: 'Ejercicio 2 · El grafo del parcial, con Dijkstra normal', graph: 'gP', mode: 'sum', start: 'A2', end: 'D2',
      intro: 'Es el mapa de gasolineras de tu parcial: aristas = litros entre gasolineras, de <b>A2</b> a <b>D2</b>. Aquí haz lo que hiciste en el examen, Dijkstra <b>normal</b> (suma). Luego, en «Variantes paso a paso», harás el que se pedía de verdad.',
      outro: 'Esto da el viaje con menos litros en total (23), pero pasa por A2–B2 = 11: necesitarías un depósito de 11. El parcial pedía otra cosa.' },
    { id: 'dijk-q', kind: 'qa', title: 'Comprueba que lo tienes', steps: [
      { type: 'num', q: 'Llevo 7 hasta B y la arista B–D vale 4. ¿Qué meto en Q para D?', ans: 11, why: 'cost + w = 7 + 4 = 11.' },
      { type: 'choice', q: 'En Q hay dos entradas de C: <code>C:13</code> y <code>C:8</code>. ¿Cuál cuenta?', opts: ['C:13', 'C:8', 'Se suman: C:21'], ans: 'C:8', why: 'La menor. C:13 se queda tachada: cuando salga, C ya estará en T y se descarta.' },
      { type: 'choice', q: '¿Por qué cuando un nodo sale de Q su coste ya es definitivo?', opts: ['Porque todo lo que queda en Q vale igual o más y alargar un camino nunca lo abarata', 'Porque es vecino del último que salió', 'Porque va en orden alfabético'], ans: 'Porque todo lo que queda en Q vale igual o más y alargar un camino nunca lo abarata', why: 'Esta frase es la idea de la demostración. Apúntala.' },
      { type: 'choice', q: '¿Cuándo termina Dijkstra?', opts: ['Cuando el nodo final SALE de Q', 'Cuando el nodo final ENTRA en Q', 'Cuando Q tiene un solo elemento'], ans: 'Cuando el nodo final SALE de Q', why: 'Al entrar en Q todavía podría mejorar. Solo al salir es definitivo.' }
    ] }
  ] },

{ id: 'variantes', tema: 3, t: '¿Qué Dijkstra me piden?', sub: 'Suma, max, min o producto',
  learn: `
<p>Casi todos los ejercicios de examen son Dijkstra <b>con una línea cambiada</b>: la de <code>Q.add</code>. Para saber cuál, hazte la <b>pregunta mágica</b>:</p>
<p style="font-size:18px;text-align:center"><b>"Llevo <code>cost</code> y cruzo una arista <code>w</code>. ¿Cuánto llevo ahora?"</b></p>
<div class="tw"><table class="t"><tr><th>Si el enunciado habla de…</th><th>Q.add(n, …)</th><th>Saco de Q</th><th>Empieza S en</th></tr>
<tr><td>distancia, tiempo, coste <b>total</b></td><td><code>cost + w</code></td><td>el menor</td><td>0</td></tr>
<tr><td>el <b>tramo más largo</b> lo menor posible (depósito, autonomía, el peor tramo)</td><td><code>max(cost, w)</code></td><td>el menor</td><td>0</td></tr>
<tr><td>la <b>carga máxima</b>, el puente más débil, el cable más lento (cuello de botella)</td><td><code>min(cost, w)</code></td><td>el <b>mayor</b></td><td>+∞</td></tr>
<tr><td><b>probabilidad</b> de llegar, fiabilidad, ruta más segura</td><td><code>cost · p</code></td><td>el <b>mayor</b></td><td>1</td></tr></table></div>
<p><b>¿Maximizar también es Dijkstra?</b> Sí. Dijkstra solo necesita una cosa: <b>al alargar un camino, nunca mejora</b>. Con <code>min</code> la carga solo puede bajar; con probabilidades (≤ 1) el producto solo puede bajar → saco el mayor y es definitivo.</p>
<p><b>Cuándo NO vale:</b> si alargar puede mejorar: aristas negativas, o "el camino más largo" (maximizar una suma).</p>
<p><b>Pistas en el enunciado:</b> (1) la frase de qué se quiere, (2) si te dan la fórmula del coste de un camino con <code>max</code>, <code>min</code> o un producto, (3) un ejemplo en el que el camino más corto NO es el bueno. Si ves alguna, no es el normal.</p>
<div class="nb">Pregunta mágica: llevo cost, cruzo w → ¿cuánto llevo?<br>+ → menor, 0 · max → menor, 0 · min → mayor, +∞ · producto → mayor, 1.<br>Vale Dijkstra si alargar NUNCA mejora.</div>`,
  ejemplos: [
    { kind: 'html', title: 'Ejemplo 1 · El parcial: cómo se sabía que era max', html: `
<p><b>Enunciado (resumido):</b> un coche va de A2 a D2 por gasolineras; cada arista son los litros de ese tramo. Solo reposta en gasolineras. ¿Cuál es el <b>depósito mínimo</b> para hacer el viaje?</p>
<p><b>Las tres pistas que había:</b></p>
<ol><li><b>La frase:</b> no pide gastar poco en total, sino que el depósito aguante <b>el tramo más largo</b> del viaje.</li>
<li><b>La fórmula:</b> el enunciado definía el depósito de una ruta con un <code>max</code> de las aristas. Si ves un max o un min, no es suma.</li>
<li><b>El ejemplo:</b> la ruta con menos litros en total (23) necesitaba depósito 11. Otra ruta más larga necesitaba solo 6. Si el camino más corto no es la respuesta, no es el Dijkstra normal.</li></ol>
<p><b>Pregunta mágica:</b> «llevo un depósito necesario de 5 y el siguiente tramo es de 3» → sigo necesitando <b>5</b>. «Llevo 5 y el tramo es de 9» → ahora necesito <b>9</b>. Eso es <code>max(cost, w)</code>. Lo quiero pequeño → saco el menor; empieza en 0.</p>` },
    { kind: 'html', title: 'Ejemplo 2 · El camión y los puentes', html: `
<p><b>Enunciado:</b> cada puente aguanta un máximo de toneladas. ¿Cuál es la <b>carga máxima</b> que puede llevar un camión de S a M?</p>
<p><b>Pregunta mágica:</b> «llevo 7 t y el puente aguanta 4» → solo puedo pasar con <b>4</b>. «Llevo 7 y el puente aguanta 10» → sigo con <b>7</b>. Eso es <code>min(cost, w)</code>.</p>
<p><b>¿Menor o mayor?</b> Quiero llevar mucho → saco el <b>mayor</b>. Y es definitivo porque cruzar más puentes nunca sube la carga.</p>
<p><b>¿Con qué empieza S?</b> Con 0, min(0, w) daría siempre 0. Antes de cruzar ningún puente no hay límite → <b>+∞</b>.</p>
<p><b>Espejo del parcial:</b> depósito = max + saco el menor; camión = min + saco el mayor.</p>` },
    { kind: 'html', title: 'Ejemplo 3 · Ruta más segura (probabilidades)', html: `
<p><b>Enunciado tipo:</b> cada tramo tiene una probabilidad de no tener incidentes. ¿Cuál es la ruta más segura?</p>
<p>Si los tramos son independientes, la probabilidad de la ruta es el <b>producto</b>: 0.9 · 0.8 = 0.72. Multiplicar por algo ≤ 1 nunca sube → vale Dijkstra sacando el <b>mayor</b>, empezando en <b>1</b>.</p>
<p><b>Truco equivalente:</b> cambia cada p por <code>−ln(p)</code> (siempre ≥ 0) y haz el Dijkstra normal sumando: el menor −ln corresponde al mayor producto.</p>` }
  ],
  ex: [
    { id: 'cual-q', kind: 'qa', title: '¿Qué línea cambio? (8 enunciados)', steps: [
      { type: 'choice', q: 'Un repartidor quiere llegar en el menor tiempo total. Las aristas son minutos.', opts: DIJ_OPTS, ans: DIJ_OPTS[0], why: 'Tiempo total → se suma. Es el normal.' },
      { type: 'choice', q: 'Un dron cruza zonas sin cobertura. Quiere que la zona sin cobertura <b>más larga</b> de su ruta sea lo más corta posible.', opts: DIJ_OPTS, ans: DIJ_OPTS[1], why: 'Lo que importa es el peor tramo → max. Lo quiero pequeño → saco el menor.' },
      { type: 'choice', q: 'Una grúa lleva una carga por puentes con límite de toneladas. ¿Cuál es la carga máxima que puede llevar de S a M?', opts: DIJ_OPTS, ans: DIJ_OPTS[2], why: 'La ruta aguanta lo que su puente más débil → min. La quiero grande → saco el mayor.' },
      { type: 'choice', q: 'Cada enlace de una red tiene una probabilidad de no fallar. Quiero la ruta con más probabilidad de llegar.', opts: DIJ_OPTS, ans: DIJ_OPTS[3], why: 'Probabilidades independientes se multiplican. Multiplicar por p ≤ 1 nunca sube → vale Dijkstra (sacando el mayor). Otra forma: pesos −ln(p), sumar y sacar el menor.' },
      { type: 'choice', q: 'Quiero el camino <b>más largo</b> (máxima suma de km) sin repetir nodos.', opts: DIJ_OPTS, ans: DIJ_OPTS[4], why: 'Alargar sí mejora este camino, así que lo que sale de Q no es definitivo.' },
      { type: 'choice', q: 'Una red de transporte tiene aristas de coste negativo (bonificaciones).', opts: DIJ_OPTS, ans: DIJ_OPTS[4], why: 'Una arista negativa puede abaratar un camino después de que el nodo ya se dio por definitivo.' },
      { type: 'choice', q: 'Ancho de banda: el caudal de una ruta es el del cable más lento. Quiero el máximo caudal.', opts: DIJ_OPTS, ans: DIJ_OPTS[2], why: 'Cable más lento = cuello de botella → min. Quiero el mayor.' },
      { type: 'choice', q: 'Gasolineras: el coche necesita un depósito capaz de cubrir el tramo más largo entre dos gasolineras de su ruta. Quiero el depósito mínimo.', opts: DIJ_OPTS, ans: DIJ_OPTS[1], why: '¡Este es el tipo del parcial! Peor tramo → max, lo quiero pequeño → saco el menor.' },
      { type: 'choice', q: 'En el problema del caudal máximo (min), ¿con qué valor empieza S?', opts: ['0', '1', '+∞'], ans: '+∞', why: 'Con 0, min(0, w) daría siempre 0. Antes de cruzar ningún cable no hay límite: +∞.' },
      { type: 'choice', q: 'Y en ese problema, ¿qué sacas de Q en cada paso?', opts: ['El menor', 'El mayor'], ans: 'El mayor', why: 'Quiero mucho caudal → el mayor. Y como alargar solo puede bajarlo, el mayor ya es definitivo.' }
    ] }
  ] },

{ id: 'practica-variantes', tema: 3, t: 'Variantes paso a paso', sub: 'Depósito, camión y fiabilidad',
  learn: `
<p>Aquí haces las tres variantes enteras. El algoritmo es <b>exactamente</b> el mismo; solo cambian tres cosas:</p>
<div class="tw"><table class="t"><tr><th>Ejercicio</th><th>Q.add</th><th>Saco</th><th>S empieza en</th></tr>
<tr><td>🔋 Moto eléctrica (autonomía)</td><td><code>max(cost, w)</code></td><td>menor</td><td>0</td></tr>
<tr><td>🚚 Camión y puentes</td><td><code>min(cost, w)</code></td><td>mayor</td><td>+∞</td></tr>
<tr><td>📡 Red fiable</td><td><code>cost · p</code></td><td>mayor</td><td>1</td></tr></table></div>
<p>En cada vecino, dite en voz alta la pregunta mágica: <i>"llevo X, cruzo Y, ¿cuánto llevo?"</i>. Ejemplo con max: llevo 5 y la arista mide 3 → sigo necesitando 5. Llevo 5 y la arista mide 9 → ahora necesito 9.</p>
<div class="nb">Mismo Dijkstra. Cambio solo: la línea Q.add, si saco menor o mayor, y el valor inicial de S.</div>`,
  ejemplos: [
    { kind: 'graph', title: 'Ejemplo 1 · 🔋 Moto eléctrica (max)', graph: 'g3', mode: 'max', start: 'S', end: 'M',
      intro: 'Una moto va de S a M; las aristas son km entre puntos de carga. La autonomía que necesita una ruta es su <b>tramo más largo</b>. Fíjate en el paso en que A baja de 7 a 6: llegar por S→B→D→A tiene tramos 4, 5, 6, y ninguno pasa de 6.',
      outro: 'Recorre 24 km (4+5+6+3+6), pero ningún tramo pasa de 6. El Dijkstra normal iría por S–A–C–M (16 km), que necesita 7.' },
    { kind: 'graph', title: 'Ejemplo 2 · 📡 Red fiable (producto)', graph: 'g5', mode: 'prod', start: 'S', end: 'M',
      intro: 'Cada enlace tiene una probabilidad de funcionar; la de una ruta es el producto. Se saca el <b>mayor</b> y S empieza en 1. Mira cómo C mejora de 0.63 (por A) a 0.76 (por B).' }
  ],
  ex: [
    { id: 'depP', kind: 'graph', title: 'Ejercicio 1 · ⛽ El parcial: depósito mínimo', graph: 'gP', mode: 'max', start: 'A2', end: 'D2',
      intro: 'Un coche va de <b>A2</b> a <b>D2</b>. Cada arista son los litros que gasta ese tramo y solo puede repostar en las gasolineras (los nodos). El depósito necesario para una ruta es su tramo más largo: <code>dep(ruta) = max cost(vᵢ, vᵢ₊₁)</code>. Calcula el <b>depósito mínimo</b> y la ruta. Empates: orden alfabético.',
      outro: 'Depósito 6 por A2–A1–B1–B2–B3–C3–C2–D2. ¡Esta era la respuesta del parcial!' },
    { id: 'dep1', kind: 'graph', title: 'Ejercicio 2 · 🔋 Moto eléctrica, otra vez sin ayuda', graph: 'g3', mode: 'max', start: 'S', end: 'M',
      intro: 'El grafo del ejemplo 1, ahora lo haces tú. Las aristas son km entre puntos de carga; la autonomía de una ruta es su tramo más largo. ¿Autonomía mínima de S a M?' },
    { id: 'dep-q', kind: 'qa', title: 'La trampa: ¿y si usas el Dijkstra normal?', steps: [
      { type: 'num', q: 'Con Dijkstra <b>normal</b> (suma) en este mismo grafo sale S–A–C–M (7+3+6 = 16 km). ¿Qué autonomía necesitaría la moto por esa ruta?', ans: 7, why: 'Su tramo más largo es S–A = 7. La buena necesita 6. El normal da otra ruta y otra respuesta.' },
      { type: 'choice', q: '¿Por qué no coinciden?', opts: ['La suma premia pocos km, pero aquí solo importa el tramo más largo', 'Dijkstra normal está mal programado', 'Porque el grafo tiene ciclos'], ans: 'La suma premia pocos km, pero aquí solo importa el tramo más largo', why: 'Cada variante optimiza otra cosa. Por eso hay que leer qué se pide.' }
    ] },
    { id: 'cam1', kind: 'graph', title: 'Ejercicio 3 · 🚚 Camión y puentes (el que te puse)', graph: 'g4', mode: 'min', start: 'S', end: 'M',
      intro: 'Un camión va de <b>S</b> a <b>M</b>. Cada arista es un puente con su límite en toneladas. ¿Cuál es la carga máxima que puede llevar? (S empieza en +∞: puedes escribir <code>inf</code>).',
      outro: 'Ojo: Dijkstra normal iría por S–B–D–F–M, donde el puente más débil es de 5 t.' },
    { id: 'cab1', kind: 'graph', title: 'Ejercicio 4 · 🌐 Cables y caudal', graph: 'g9', mode: 'min', start: 'S', end: 'M',
      intro: 'Una red de cables; cada arista es la velocidad máxima de ese cable (Mbps). Un archivo va de <b>S</b> a <b>M</b> a la velocidad del cable <b>más lento</b> de su ruta. ¿Cuál es la máxima velocidad posible y por dónde va?',
      outro: 'Fíjate en que no se parece nada a la ruta del Dijkstra normal en este mismo grafo.' }
  ] },

{ id: 'demostracion', tema: 3, t: 'Demostración y complejidad', sub: 'El apartado de teoría del examen',
  learn: `
<p><b>Demostración de que Dijkstra es óptimo</b> (por reducción al absurdo). Cuando un nodo <b>u</b> sale de Q con valor d(u):</p>
<ol><li><b>Supón lo contrario:</b> existe un camino P hasta u mejor que d(u).</li>
<li>P empieza en start (en T) y acaba en u (todavía fuera de T) → en algún punto cruza una arista <b>X → Y</b> con <b>X ∈ T</b> e <b>Y ∉ T</b>.</li>
<li>Como X ya se exploró, metió a Y en Q con un valor ≤ coste de P hasta Y.</li>
<li><b>Alargar un camino nunca lo mejora</b> → coste(P hasta Y) ≤ coste(P) &lt; d(u).</li>
<li>Entonces Y tenía en Q un valor mejor que u, y Dijkstra habría sacado Y antes. <b>Contradicción.</b></li></ol>
<p>Para las variantes (max, min, producto) es <b>la misma demostración</b>: solo cambias "mejor" y la propiedad del paso 4 (con max: el máximo solo sube; con min: el mínimo solo baja).</p>
<p><b>Complejidad</b> (con Q como heap/montículo):</p>
<ul><li>Cada arista mete como mucho una entrada en Q desde cada extremo → como mucho <b>2E + 1</b> entradas (+1 por el inicio).</li>
<li>Cada <code>add</code> y cada <code>pop</code> en un heap cuesta <b>O(log tamaño de Q)</b> = O(log(V+E)).</li>
<li>Total: <b>O((V + E) · log(V + E))</b>. Como E ≤ V², log E ≤ 2 log V → también se escribe <b>O(E log V)</b>.</li></ul>
<div class="nb">Demostración: absurdo → arista frontera X∈T, Y∉T → Y en Q con valor ≤ P → alargar no mejora → Y saldría antes que u.<br>Complejidad: ≤ 2E+1 add/pop, cada uno O(log) → O((V+E)·log(V+E)).</div>`,
  ejemplos: [
    { kind: 'html', title: 'Ejemplo 1 · La demostración escrita para la variante max (la del parcial)', html: `
<p><i>Dijkstra con <code>Q.add(n, max(cost, w))</code> devuelve el depósito mínimo.</i></p>
<ol><li>Supongamos que un nodo u sale de Q con valor d(u), pero existe una ruta P hasta u con depósito dep(P) &lt; d(u).</li>
<li>P empieza en el origen (que está en T) y termina en u (que aún no está en T). Sea X → Y la primera arista de P con X ∈ T e Y ∉ T.</li>
<li>Cuando X salió, metió a Y en Q con max(d(X), w(X,Y)) ≤ dep(P hasta Y).</li>
<li>Añadir tramos a una ruta nunca baja su máximo: dep(P hasta Y) ≤ dep(P) &lt; d(u).</li>
<li>Así que Y estaba en Q con un valor menor que u y tendría que haber salido antes. Contradicción ⇒ d(u) es el depósito mínimo.</li></ol>
<p>Comparada con la del Dijkstra normal, solo cambia el paso 4: «sumar no baja» pasa a ser «el max no baja».</p>` },
    { kind: 'html', title: 'Ejemplo 2 · Complejidad con números (grafo del parcial)', html: `
<p>El mapa del parcial tiene <b>V = 12</b> gasolineras y <b>E = 17</b> carreteras.</p>
<ul><li>Cada carretera puede meter una entrada en Q desde cada extremo: como mucho 2·17 + 1 = <b>35 entradas</b>.</li>
<li>Cada add/pop en un heap con ≤ 35 elementos cuesta ~log₂ 35 ≈ 5 pasos.</li>
<li>En general: (2E + 1) operaciones · O(log(V+E)) = <b>O((V+E)·log(V+E))</b>.</li></ul>
<p>Que sea la variante max no cambia nada: <code>max(cost, w)</code> cuesta lo mismo que <code>cost + w</code>.</p>` }
  ],
  ex: [
    { id: 'dem-order', kind: 'qa', title: 'Ordena la demostración', steps: [
      { type: 'order', q: 'Pon los pasos de la demostración en orden.', items: [
        'Supongo lo contrario: u sale de Q con d(u) pero existe un camino P mejor hasta u.',
        'P empieza en start (en T) y acaba en u (fuera de T): cruza una arista X → Y con X ∈ T e Y ∉ T.',
        'Como X ya se exploró, Y está en Q con un valor ≤ coste de P hasta Y.',
        'Alargar un camino nunca lo mejora: coste(P hasta Y) ≤ coste(P) < d(u).',
        'Entonces Y tiene en Q un valor mejor que u y habría salido antes. Contradicción: d(u) es óptimo.'],
        hint: 'Empieza suponiendo lo contrario. Después busca la arista "frontera".', why: 'Así se escribe en el examen.' },
      { type: 'choice', q: '¿Qué propiedad es la clave (y la que hay que comprobar en cada variante)?', opts: ['Alargar un camino nunca lo mejora', 'Los vecinos van en orden alfabético', 'El grafo no tiene ciclos'], ans: 'Alargar un camino nunca lo mejora', why: 'Si se cumple, la demostración funciona igual para +, max, min y producto.' }
    ] },
    { id: 'comp-q', kind: 'qa', title: 'Complejidad', steps: [
      { type: 'num', q: 'Grafo no dirigido con V = 6 nodos y E = 9 aristas. ¿Cuántas entradas como máximo pueden entrar en Q (contando la del inicio)?', ans: 19, why: '2E + 1 = 2·9 + 1 = 19. Cada arista puede meter una entrada desde cada extremo.' },
      { type: 'choice', q: 'Con Q implementada como heap, cada add y cada pop cuesta…', opts: ['O(1)', 'O(log tamaño de Q)', 'O(V)'], ans: 'O(log tamaño de Q)', why: 'Insertar y extraer el mínimo de un montículo es logarítmico.' },
      { type: 'choice', q: 'Entonces la complejidad total es…', opts: ['O((V+E) · log(V+E))', 'O(V · E)', 'O(2^V)'], ans: 'O((V+E) · log(V+E))', why: '≤ 2E+1 adds y pops, cada uno O(log(V+E)). También se escribe O(E log V).' },
      { type: 'choice', q: '¿Cambia la complejidad si en vez de suma uso max o min?', opts: ['No: solo cambia la operación, que es O(1)', 'Sí: se vuelve exponencial'], ans: 'No: solo cambia la operación, que es O(1)', why: 'max(cost, w) cuesta lo mismo que cost + w.' }
    ] }
  ] },

{ id: 'heuristicas', tema: 3, t: 'Heurísticas', sub: 'h*, admisible, consistente',
  learn: `
<p>Una <b>heurística</b> h(n) es una <b>estimación</b> de lo que falta desde n hasta el objetivo. Puede equivocarse.</p>
<ul><li><b>h*(n)</b> (óptima): la distancia real exacta que falta.</li>
<li><b>Admisible</b> (optimista): nunca se pasa. <code>h(n) ≤ h*(n)</code> en todos los nodos.</li>
<li><b>Consistente</b> (monótona): en cada arista n → n' con coste c: <code>h(n) ≤ c(n, n') + h(n')</code>, y h(objetivo) = 0.</li>
<li><b>Consistente ⇒ admisible</b> (al revés no).</li>
<li>El <b>máximo</b> de heurísticas admisibles es admisible.</li></ul>
<p><b>Cómo comprobarlo en un ejercicio:</b></p>
<ol><li>Calcula h* de cada nodo (camino más barato real hasta el objetivo).</li>
<li>Admisible: compara h ≤ h* nodo a nodo. Basta <b>uno</b> que se pase para que no lo sea.</li>
<li>Consistente: recorre <b>cada arista</b> en los dos sentidos y comprueba h(n) ≤ c + h(n').</li></ol>
<p><b>En cuadrículas:</b> Manhattan <code>|dx|+|dy|</code> (4 direcciones) · Chebyshev <code>max(|dx|,|dy|)</code> (8 direcciones, diagonal cuesta 1) · Euclídea <code>√(dx²+dy²)</code>. Si el robot puede ir en diagonal, Manhattan se pasa → no admisible.</p>
<div class="nb">Admisible: h ≤ h* (nunca sobrestima). Consistente: h(n) ≤ c(n,n') + h(n') en cada arista.<br>Consistente ⇒ admisible. Max de admisibles = admisible.</div>`,
  ejemplos: [
    { kind: 'html', title: 'Ejemplo 1 · Comprobar admisible y consistente, con tabla', html: `
<p>Grafo de la lección de A* (objetivo M). Aristas: S–A 1, S–B 4, A–C 7, B–C 1, C–M 3, A–M 10.</p>
<p><b>Paso 1 · h* de cada nodo</b> (Dijkstra hacia atrás desde M):</p>
<div class="tw"><table class="t"><tr><th>Nodo</th><th>Mejor camino a M</th><th>h*</th><th>h</th><th>h ≤ h*?</th></tr>
<tr><td>M</td><td>—</td><td>0</td><td>0</td><td>✓</td></tr>
<tr><td>C</td><td>C–M</td><td>3</td><td>3</td><td>✓</td></tr>
<tr><td>B</td><td>B–C–M = 1+3</td><td>4</td><td>4</td><td>✓</td></tr>
<tr><td>S</td><td>S–B–C–M = 4+1+3</td><td>8</td><td>4</td><td>✓</td></tr>
<tr><td>A</td><td>A–S–B–C–M = 1+4+1+3</td><td>9</td><td>3</td><td>✓</td></tr></table></div>
<p>→ <b>Admisible.</b></p>
<p><b>Paso 2 · consistencia</b>, arista por arista y en los dos sentidos: h(n) ≤ c + h(n')</p>
<div class="tw"><table class="t"><tr><th>Arista</th><th>Sentido →</th><th>Sentido ←</th></tr>
<tr><td>S–A (1)</td><td>4 ≤ 1+3 ✓</td><td>3 ≤ 1+4 ✓</td></tr>
<tr><td>S–B (4)</td><td>4 ≤ 4+4 ✓</td><td>4 ≤ 4+4 ✓</td></tr>
<tr><td>B–C (1)</td><td>4 ≤ 1+3 ✓</td><td>3 ≤ 1+4 ✓</td></tr>
<tr><td>A–C (7)</td><td>3 ≤ 7+3 ✓</td><td>3 ≤ 7+3 ✓</td></tr>
<tr><td>C–M (3)</td><td>3 ≤ 3+0 ✓</td><td>0 ≤ 3+3 ✓</td></tr>
<tr><td>A–M (10)</td><td>3 ≤ 10+0 ✓</td><td>0 ≤ 10+3 ✓</td></tr></table></div>
<p>→ <b>Consistente.</b> Si en una sola fila sale ✗, ya no lo es.</p>` },
    { kind: 'html', title: 'Ejemplo 2 · Robot en una cuadrícula', html: `
<p>Robot en (1,1), objetivo en (4,3): dx = 3, dy = 2.</p>
<ul><li><b>Manhattan</b> = 3 + 2 = <b>5</b>. Si solo se mueve en 4 direcciones, necesita al menos 5 pasos → admisible (y exacta si no hay paredes).</li>
<li><b>Chebyshev</b> = max(3, 2) = <b>3</b>. Si puede ir en diagonal (coste 1), llega en 3 pasos → admisible. Manhattan diría 5 &gt; 3 → <b>no</b> admisible en 8 direcciones.</li>
<li><b>Euclídea</b> = √(9+4) ≈ <b>3.6</b>: la línea recta, nunca se pasa en 4 direcciones.</li>
<li><b>Trivial nula</b> h = 0: admisible y consistente, pero no ayuda nada (A* se vuelve Dijkstra).</li></ul>` }
  ],
  ex: [
    { id: 'heur-q', kind: 'qa', title: 'Ejercicio 1 · Comprueba una heurística', intro: '<p class="enun">Objetivo: <b>M</b>. Aristas: S–A 2, S–B 3, A–C 4, B–C 2, B–D 6, C–M 5, D–M 1. La h de cada nodo está debajo. ¿Es admisible? ¿Es consistente?</p>__Gg10__', steps: [
      { type: 'num', q: 'Calcula <b>h*(S)</b>: el coste real del camino más barato de S a M.', ans: 10, hint: 'Prueba S–B–C–M, S–B–D–M y S–A–C–M.', why: 'S–B–C–M = 3+2+5 = 10 (S–B–D–M también da 10; S–A–C–M da 11).' },
      { type: 'num', q: 'Calcula <b>h*(B)</b>.', ans: 7, hint: 'Hay dos caminos que empatan.', why: 'B–C–M = 2+5 = 7 y B–D–M = 6+1 = 7.' },
      { type: 'choice', q: 'Con h(S)=8, h(A)=7, h(B)=5, h(C)=4, h(D)=1, h(M)=0 (y h*(A)=9, h*(C)=5, h*(D)=1), ¿es admisible?', opts: ['Sí', 'No'], ans: 'Sí', why: '8 ≤ 10, 7 ≤ 9, 5 ≤ 7, 4 ≤ 5, 1 ≤ 1, 0 ≤ 0. Ninguna se pasa.' },
      { type: 'choice', q: 'Consistencia en la arista A–C (coste 4): ¿h(A) ≤ 4 + h(C)?', opts: ['Sí: 7 ≤ 4 + 4', 'No: 7 > 4 + 4'], ans: 'Sí: 7 ≤ 4 + 4', why: '7 ≤ 8. Vale (y las demás aristas también cumplen: es consistente).' },
      { type: 'choice', q: 'Cambiamos <b>h(A) = 9</b> (el resto igual). ¿Qué es?', opts: ['Admisible y consistente', 'Admisible pero NO consistente', 'No admisible'], ans: 'Admisible pero NO consistente', why: '9 ≤ h*(A) = 9 → admisible. Pero en A–C: 9 > 4 + 4 = 8 → no consistente.' },
      { type: 'choice', q: '¿Y si en vez de eso ponemos <b>h(D) = 2</b>?', opts: ['Admisible y consistente', 'Admisible pero NO consistente', 'No admisible'], ans: 'No admisible', why: '2 > h*(D) = 1: se pasa.' },
      { type: 'choice', q: 'Robot en cuadrícula que se mueve en 8 direcciones (diagonal cuesta 1). ¿Cuál es admisible?', opts: ['Manhattan |dx|+|dy|', 'Chebyshev max(|dx|,|dy|)'], ans: 'Chebyshev max(|dx|,|dy|)', why: 'De (0,0) a (3,3) llega en 3 pasos en diagonal; Manhattan diría 6 → sobrestima.' },
      { type: 'choice', q: 'Si h1 y h2 son admisibles, <code>max(h1, h2)</code>…', opts: ['también es admisible', 'no tiene por qué serlo'], ans: 'también es admisible', why: 'Si las dos son ≤ h*, la mayor también es ≤ h*. Y es más precisa.' }
    ] }
  ] },

{ id: 'astar', tema: 3, t: 'Greedy y A*', sub: 'Búsqueda heurística',
  learn: `
<p>Es el mismo bucle que Dijkstra, pero cada entrada de Q lleva <code>g</code> (lo gastado de verdad), <code>h</code> (lo que estimo que falta) y <code>f</code> (lo que uso para ordenar). <b>Saco el de menor f.</b></p>
<pre class="ps">node, info = Q.pop_less_f
if node in T: continue
T[node] = info.g
if node == end: return info.g
for n in node.neighbors: Q.add(n, {g = info.g + w, h = h(n), <span class="hl">f = ?</span>})</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>node, info = Q.pop_less_f</code></td><td>Sacamos de Q la entrada con la f más pequeña. info guarda su g, h y f.</td></tr><tr><td><code>if node in T: continue</code></td><td>Si el nodo ya es definitivo, tiramos la entrada.</td></tr><tr><td><code>T[node] = info.g</code></td><td>Pasa a T con su coste REAL g (no con f).</td></tr><tr><td><code>if node == end: return info.g</code></td><td>Si es el final, devolvemos g.</td></tr><tr><td><code>for n in node.neighbors: Q.add(…)</code></td><td>Cada vecino entra en Q con g = g del padre + w, su h(n) y la f que use el algoritmo (la tabla de abajo te dice cuál).</td></tr></table></details>
<div class="tw"><table class="t"><tr><th>Algoritmo</th><th>f</th><th>¿Óptimo?</th></tr>
<tr><td>Dijkstra</td><td><code>g</code></td><td>Sí</td></tr>
<tr><td>Greedy (voraz)</td><td><code>h</code></td><td>No: solo mira lo que parece que falta</td></tr>
<tr><td>A*</td><td><code>g + h</code></td><td>Sí, si h es consistente (o admisible en la versión sin T)</td></tr></table></div>
<p><b>Ojo:</b> lo que devuelves es siempre <b>g</b> (el coste real), no f.</p>
<p><b>Pseudocódigo completo:</b></p>
<pre class="ps">astar(graph, start, end, h) -> cost
  T = {}; Q = [start: {g = 0, f = h(start)}]
  while not Q.empty:
    node, info = Q.<span class="hl">pop_less_f</span>          # saca el de MENOR f
    if node in T: continue
    T[node] = info.g
    if node == end: return info.g      # devuelvo g, no f
    for n in node.neighbors:
      if n not in T:
        g = info.g + node.distance(n)
        Q.add(n, {g = g, <span class="hl">f = g + h(n)</span>})</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>astar(graph, start, end, h) -&gt; cost</code></td><td>A*: como Dijkstra, pero ayudándose de una heurística h.</td></tr><tr><td><code>T = {}; Q = [start: {g = 0, f = h(start)}]</code></td><td>El inicio entra con g = 0 (no he gastado nada) y f = 0 + h(start).</td></tr><tr><td><code>while not Q.empty:</code></td><td>Repetimos mientras quede algo en Q.</td></tr><tr><td><code>node, info = Q.pop_less_f</code></td><td>Sacamos la entrada con MENOR f = g + h.</td></tr><tr><td><code>if node in T: continue</code></td><td>Si ya es definitivo, la tiramos.</td></tr><tr><td><code>T[node] = info.g</code></td><td>Pasa a T con su coste real g.</td></tr><tr><td><code>if node == end: return info.g</code></td><td>Al llegar al final devolvemos g, NUNCA f.</td></tr><tr><td><code>for n in node.neighbors: if n not in T:</code></td><td>Para cada vecino que no sea definitivo…</td></tr><tr><td><code>g = info.g + node.distance(n)</code></td><td>…su coste real es el g del padre + el peso de la arista…</td></tr><tr><td><code>Q.add(n, {g = g, f = g + h(n)})</code></td><td>…y entra en Q ordenado por f = coste real + lo que estimo que falta.</td></tr></table></details>
<pre class="ps">greedy(graph, start, end, h) -> cost
  T = {}; Q = [start: {g = 0, f = h(start)}]
  while not Q.empty:
    node, info = Q.<span class="hl">pop_less_f</span>
    if node in T: continue
    T[node] = info.g
    if node == end: return info.g
    for n in node.neighbors:
      if n not in T:
        g = info.g + node.distance(n)
        Q.add(n, {g = g, <span class="hl">f = h(n)</span>})   # solo la estimación</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>greedy(graph, start, end, h) -&gt; cost</code></td><td>Voraz: igual que A*, pero ordena SOLO por h.</td></tr><tr><td><code>T = {}; Q = [start: {g = 0, f = h(start)}]</code></td><td>El inicio entra con g = 0 y f = h(start).</td></tr><tr><td><code>node, info = Q.pop_less_f</code></td><td>Sacamos la entrada con menor h (la que «parece» más cerca del final).</td></tr><tr><td><code>if node in T: continue · T[node] = info.g</code></td><td>Igual que siempre: tiramos repetidos y fijamos el coste real g.</td></tr><tr><td><code>if node == end: return info.g</code></td><td>Devolvemos g, que puede NO ser el mínimo: greedy no es óptimo.</td></tr><tr><td><code>g = info.g + node.distance(n)</code></td><td>Seguimos calculando el coste real para saber cuánto cuesta el camino…</td></tr><tr><td><code>Q.add(n, {g = g, f = h(n)})</code></td><td>…pero para ordenar solo cuenta h(n): lo gastado no importa.</td></tr></table></details>
<p class="mut">A* ponderado: igual que A* pero con <code>f = g + 2·h(n)</code>.</p>
<div class="nb">Dijkstra f = g · Greedy f = h · A* f = g + h. Saco el menor f; devuelvo g.<br>h = 0 → A* = Dijkstra.</div>`,
  ejemplos: [
    { kind: 'graph', title: 'Ejemplo 1 · Greedy (f = h)', graph: 'g6', mode: 'greedy', start: 'S', end: 'M',
      intro: 'Greedy solo mira h. A tiene h = 3 y B tiene h = 4 → se va por A porque «parece» más cerca…',
      outro: 'Greedy fue a A porque parecía más cerca y acabó pagando la arista A–M de 10: coste 11.' },
    { kind: 'graph', title: 'Ejemplo 2 · A* (f = g + h), mismo grafo', graph: 'g6', mode: 'astar', start: 'S', end: 'M',
      intro: 'Ahora f = g + h. Mira el momento en que C entra con f = 11 (por A) y luego llega otra entrada de C con f = 8 (por B): gana la de 8.',
      outro: 'A* encuentra el óptimo, 8, por S → B → C → M.' }
  ],
  ex: [
    { id: 'astar1', kind: 'graph', title: 'Ejercicio 1 · A*', graph: 'g10', mode: 'astar', start: 'S', end: 'M',
      intro: '<b>El GPS.</b> El navegador de tu coche busca la ruta de <b>S</b> a <b>M</b>. Las aristas son km por carretera y, debajo de cada ciudad, el GPS tiene una <b>estimación h</b> de los km que faltan hasta M (h(S)=8, h(A)=7, h(B)=5, h(C)=4, h(D)=1, h(M)=0). Aplica <b>A*</b>: para cada vecino calcula g (km reales) y f = g + h. Empates: orden alfabético. ¿Qué ruta devuelve y cuántos km son?' },
    { id: 'greedy1', kind: 'graph', title: 'Ejercicio 2 · Greedy, mismo grafo', graph: 'g10', mode: 'greedy', start: 'S', end: 'M',
      intro: '<b>El GPS barato.</b> Otro navegador más simple usa <b>búsqueda voraz</b>: solo mira la estimación de lo que falta (f = h) y no lo que ya ha recorrido. Mismo mapa, de <b>S</b> a <b>M</b>. ¿Va por el mismo sitio que A*? ¿Cuántos km recorre de verdad (g)?' },
    { id: 'astar-q', kind: 'qa', title: 'Ejercicio 3 · Compara (ejemplos 1 y 2)', steps: [
      { type: 'choice', q: 'Greedy llegó con coste 11 y A* con 8. ¿Cuál es el óptimo?', opts: ['A* (8)', 'Greedy (11)'], ans: 'A* (8)', why: 'A* suma lo ya gastado (g) y no se deja engañar por una h que parece buena.' },
      { type: 'choice', q: '¿Qué f usa cada uno?', opts: ['Dijkstra f=g · Greedy f=h · A* f=g+h', 'Dijkstra f=h · Greedy f=g · A* f=g·h'], ans: 'Dijkstra f=g · Greedy f=h · A* f=g+h' },
      { type: 'choice', q: 'Si h = 0 en todos los nodos, A* se comporta como…', opts: ['Dijkstra', 'Greedy', 'BFS'], ans: 'Dijkstra', why: 'f = g + 0 = g.' }
    ] }
  ] },

/* ---------------- TEMA 4 ---------------- */
{ id: 'bayes', tema: 4, t: 'Probabilidad y Bayes', sub: 'Darle la vuelta a la condición',
  learn: `
<p><b>Bayes</b> sirve cuando sabes P(B|A) pero te preguntan P(A|B):</p>
<p style="font-size:18px;text-align:center"><code>P(A|B) = P(B|A) · P(A) / P(B)</code></p>
<p>El denominador casi nunca te lo dan. Se saca con la <b>probabilidad total</b>:</p>
<p style="text-align:center"><code>P(B) = P(B|A)·P(A) + P(B|¬A)·P(¬A)</code></p>
<p><b>Receta en 4 pasos:</b></p>
<ol><li>P(¬A) = 1 − P(A).</li><li>Las dos "ramas": P(B y A) = P(B|A)·P(A) y P(B y ¬A) = P(B|¬A)·P(¬A).</li><li>P(B) = suma de las dos ramas.</li><li>P(A|B) = rama buena / P(B).</li></ol>
<p><b>Independencia:</b> A y B son independientes si P(A y B) = P(A)·P(B). <b>Exclusión:</b> si no pueden pasar a la vez, P(A y B) = 0.</p>
<div class="nb">P(A|B) = P(B|A)·P(A) / P(B), con P(B) = P(B|A)P(A) + P(B|¬A)P(¬A).<br>Truco: dibuja el árbol de dos ramas y divide "rama buena / total".</div>`,
  ejemplos: [
    { kind: 'html', title: 'Ejemplo 1 · Lluvia y paraguas (resuelto)', html: `
<p>Llueve el <b>20 %</b> de los días: P(L) = 0.2. Si llueve, tu compañero trae paraguas el 90 % de las veces, P(P|L) = 0.9; si no llueve, el 10 %, P(P|¬L) = 0.1. Hoy trae paraguas. ¿Probabilidad de que llueva?</p>
<div class="tw"><table class="t"><tr><th>Rama</th><th>Cálculo</th><th>Valor</th></tr>
<tr><td>Llueve y paraguas</td><td>P(P|L)·P(L) = 0.9 · 0.2</td><td>0.18</td></tr>
<tr><td>No llueve y paraguas</td><td>P(P|¬L)·P(¬L) = 0.1 · 0.8</td><td>0.08</td></tr>
<tr><td><b>Total P(P)</b></td><td>0.18 + 0.08</td><td><b>0.26</b></td></tr></table></div>
<p>P(L|P) = 0.18 / 0.26 ≈ <b>0.69</b>. Ver el paraguas sube la probabilidad de lluvia del 20 % al 69 %.</p>` },
    { kind: 'html', title: 'Ejemplo 2 · Dibujar el árbol (la forma más segura)', html: `
<pre class="ps">                 ┌─ P (0.9) → 0.2·0.9 = 0.18  ← rama buena
     ┌─ L (0.2) ─┤
     │           └─ ¬P (0.1)
 ────┤
     │           ┌─ P (0.1) → 0.8·0.1 = 0.08
     └─ ¬L (0.8)─┤
                 └─ ¬P (0.9)</pre>
<p>Te quedas con las ramas que acaban en lo que has observado (P). <b>Probabilidad = rama buena / suma de esas ramas</b> = 0.18 / (0.18 + 0.08).</p>` }
  ],
  ex: [
    { id: 'bayes1', kind: 'qa', title: 'Test médico', intro: '<p>Una enfermedad la tiene el <b>1 %</b> de la gente: P(E) = 0.01. El test da positivo en el <b>90 %</b> de los enfermos, P(+|E) = 0.9, y en el <b>5 %</b> de los sanos, P(+|¬E) = 0.05. Te sale positivo. ¿Probabilidad de estar enfermo?</p>', steps: [
      { type: 'num', q: 'P(¬E) = ?', ans: 0.99, tol: 1e-4, why: '1 − 0.01.' },
      { type: 'num', q: 'Rama enferma: P(+ y E) = P(+|E)·P(E) = ?', ans: 0.009, tol: 1e-5, why: '0.9 · 0.01 = 0.009' },
      { type: 'num', q: 'Rama sana: P(+ y ¬E) = P(+|¬E)·P(¬E) = ?', ans: 0.0495, tol: 1e-4, why: '0.05 · 0.99 = 0.0495' },
      { type: 'num', q: 'P(+) = suma de las dos ramas = ?', ans: 0.0585, tol: 1e-4, why: '0.009 + 0.0495 = 0.0585' },
      { type: 'num', q: 'P(E|+) = P(+ y E) / P(+) = ? (3 decimales)', ans: 0.1538, tol: 0.0012, show: '0.154', why: '0.009 / 0.0585 ≈ 0.154. ¡Solo un 15 %! Como la enfermedad es rara, la mayoría de positivos son falsos positivos.' }
    ] },
    { id: 'bayes2', kind: 'qa', title: 'Filtro de spam', intro: '<p>El <b>30 %</b> del correo es spam: P(S) = 0.3. La palabra "oferta" sale en el <b>60 %</b> del spam y en el <b>5 %</b> del correo normal. Llega un correo con "oferta". ¿P(spam | oferta)?</p>', steps: [
      { type: 'num', q: 'P(oferta y S) = ?', ans: 0.18, tol: 1e-4, why: '0.6 · 0.3' },
      { type: 'num', q: 'P(oferta y ¬S) = ?', ans: 0.035, tol: 1e-4, why: '0.05 · 0.7' },
      { type: 'num', q: 'P(oferta) = ?', ans: 0.215, tol: 1e-4, why: '0.18 + 0.035' },
      { type: 'num', q: 'P(S | oferta) = ? (3 decimales)', ans: 0.8372, tol: 0.0012, show: '0.837', why: '0.18 / 0.215 ≈ 0.837' }
    ] }
  ] },

{ id: 'decision', tema: 4, t: 'Decidir con incertidumbre', sub: 'Maximin, Maximax y MEU',
  learn: `
<p>Tienes varias acciones y no sabes qué va a pasar. Tres estrategias:</p>
<div class="tw"><table class="t"><tr><th>Estrategia</th><th>Para cada acción miro…</th><th>Elijo la que tenga…</th><th>Carácter</th></tr>
<tr><td><b>Maximin</b></td><td>su <b>peor</b> resultado</td><td>el mayor de esos peores</td><td>pesimista</td></tr>
<tr><td><b>Maximax</b></td><td>su <b>mejor</b> resultado</td><td>el mayor de esos mejores</td><td>optimista</td></tr>
<tr><td><b>MEU</b></td><td>su <b>esperanza</b>: Σ p·resultado</td><td>la mayor esperanza</td><td>pondera el riesgo</td></tr></table></div>
<p><b>Árboles de decisión:</b> se resuelven <b>de abajo arriba</b>. En un nodo de <b>azar</b> (●) calculas la media ponderada; en un nodo de <b>decisión</b> (▲) eliges el mejor hijo. Es como minimax, cambiando MIN por AZAR.</p>
<p><b>Pseudocódigo (expectiminimax):</b> sirve para árboles de decisión y para juegos con azar.</p>
<pre class="ps">function expectiminimax(node) {
  if (node is leaf) return utility(node)
  if (node is max):                    # ▲ decisión / MAX
    return max(expectiminimax(c) for c in node.children)
  if (node is min):                    # ▼ rival que juega bien
    return min(expectiminimax(c) for c in node.children)
  if (node is chance):                 # ● azar
    return <span class="hl">Σ P(c) · expectiminimax(c)</span>  for c in node.children }</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>function expectiminimax(node) {</code></td><td>Calcula el valor de un nodo en un árbol con decisiones, rival y azar.</td></tr><tr><td><code>if (node is leaf) return utility(node)</code></td><td>Hoja: su utilidad (el beneficio, los puntos…).</td></tr><tr><td><code>if (node is max): return max(…)</code></td><td>Nodo de decisión o MAX (▲): el MAYOR valor de sus hijos.</td></tr><tr><td><code>if (node is min): return min(…)</code></td><td>Rival que juega bien (▼): el MENOR valor de sus hijos.</td></tr><tr><td><code>if (node is chance): return Σ P(c) · expectiminimax(c)</code></td><td>Nodo de azar (●): la media ponderada, es decir, cada hijo por su probabilidad, todo sumado.</td></tr></table></details>
<div class="nb">Maximin = max de los mínimos. Maximax = max de los máximos. MEU = max de las esperanzas.<br>Árbol: de abajo arriba; azar → media, decisión → máximo.</div>`,
  ejemplos: [
    { kind: 'html', title: 'Ejemplo 1 · Póquer: pasar o apostar (resuelto)', html: `
<p>Dos acciones. <b>Pasar</b>: pierdes 5 seguro. <b>Apostar</b>: 50 % ganas 20, 50 % pierdes 40.</p>
<div class="tw"><table class="t"><tr><th></th><th>Peor</th><th>Mejor</th><th>Esperanza</th></tr>
<tr><td>Pasar</td><td>−5</td><td>−5</td><td>−5</td></tr>
<tr><td>Apostar</td><td>−40</td><td>20</td><td>0.5·20 + 0.5·(−40) = −10</td></tr></table></div>
<ul><li><b>Maximin</b>: max(−5, −40) = −5 → <b>Pasar</b>.</li>
<li><b>Maximax</b>: max(−5, 20) = 20 → <b>Apostar</b>.</li>
<li><b>MEU</b>: max(−5, −10) = −5 → <b>Pasar</b>.</li></ul>` },
    { kind: 'tree', title: 'Ejemplo 2 · Árbol de decisión resuelto paso a paso (¿lanzar una app?)', tree: TREE_DEC, gap: 130,
      intro: 'Si lanzas: 50 % va bien y decides si pagas publicidad (70 % ganas 50, 30 % pierdes 10; sin publicidad ganas 20 seguro), 50 % va mal (−15). Si no lanzas: 0.',
      outro: 'Como 8.5 > 0, se lanza la app y, si va bien, se paga publicidad (32 > 20).' }
  ],
  ex: [
    { id: 'dec-tabla', kind: 'qa', title: '¿Dónde invierto?', intro: `<p>Tienes 3 opciones. La ganancia (en miles de €) depende de cómo vaya la economía:</p>
<div class="tw"><table class="t"><tr><th></th><th>Crisis (p = 0.2)</th><th>Normal (p = 0.5)</th><th>Boom (p = 0.3)</th></tr>
<tr><td><b>Bolsa</b></td><td>−20</td><td>10</td><td>50</td></tr>
<tr><td><b>Depósito</b></td><td>5</td><td>5</td><td>5</td></tr>
<tr><td><b>Startup</b></td><td>−60</td><td>0</td><td>90</td></tr></table></div>`, steps: [
      { type: 'choice', q: '<b>Maximin</b>. Los peores resultados son: Bolsa −20, Depósito 5, Startup −60. ¿Qué eliges?', opts: ['Bolsa', 'Depósito', 'Startup'], ans: 'Depósito', why: 'El mayor de los peores: 5.' },
      { type: 'choice', q: '<b>Maximax</b>. ¿Qué eliges?', opts: ['Bolsa', 'Depósito', 'Startup'], ans: 'Startup', hint: 'Mira el mejor resultado de cada fila.', why: 'Mejores: 50, 5, 90 → Startup.' },
      { type: 'num', q: '<b>MEU</b> de Bolsa = 0.2·(−20) + 0.5·10 + 0.3·50 = ?', ans: 16, why: '−4 + 5 + 15 = 16' },
      { type: 'num', q: 'MEU de Depósito = ?', ans: 5, why: 'Siempre 5.' },
      { type: 'num', q: 'MEU de Startup = ?', ans: 15, why: '−12 + 0 + 27 = 15' },
      { type: 'choice', q: '¿Qué elige MEU?', opts: ['Bolsa', 'Depósito', 'Startup'], ans: 'Bolsa', why: '16 > 15 > 5. ¡Las tres estrategias eligen cosas distintas!' }
    ] },
    { id: 'dec-arbol', kind: 'tree', title: 'Ejercicio 2 · Árbol de decisión (MEU)', tree: TREE_DEC2, gap: 110, rootChoice: true,
      intro: 'Plan del sábado. <b>Excursión</b>: 60 % hace bueno (+40), 40 % llueve (−20). <b>Cine</b>: 50 % la peli es buena (+15), 50 % regular (+5). <b>Casa</b>: +8 seguro. Resuelve el árbol con MEU y elige.' }
  ] },

{ id: 'minimax', tema: 4, t: 'Minimax', sub: 'Juegos de dos jugadores',
  learn: `
<p>Dos jugadores: <b>MAX</b> (yo) quiere el valor más alto y <b>MIN</b> (el rival) el más bajo. Se resuelve el árbol <b>de abajo arriba</b>:</p>
<ul><li>Hoja: su utilidad (o <code>h(estado)</code> si cortas por profundidad).</li><li>Nodo MAX ▲: el <b>mayor</b> de sus hijos.</li><li>Nodo MIN ▼: el <b>menor</b> de sus hijos.</li></ul>
<pre class="ps">function minimax(state, player, depth) {
  if (state is terminal or depth == 0) return h(state)
  for child of state:
    scores[child] = minimax(child, opposite player, depth-1)
  if (player is max) return max(scores) else return min(scores) }</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>function minimax(state, player, depth) {</code></td><td>Calcula el valor de un estado sabiendo a quién le toca y cuánto queda por mirar.</td></tr><tr><td><code>if (state is terminal or depth == 0) return h(state)</code></td><td>Si la partida ha acabado o ya no miramos más hondo, el valor es la utilidad o la heurística del estado.</td></tr><tr><td><code>for child of state:</code></td><td>Para cada jugada posible…</td></tr><tr><td><code>scores[child] = minimax(child, opposite player, depth-1)</code></td><td>…calculamos su valor llamando a minimax con el OTRO jugador y un nivel menos.</td></tr><tr><td><code>if (player is max) return max(scores) else return min(scores)</code></td><td>MAX se queda con el mayor valor de sus hijos y MIN con el menor.</td></tr></table></details>
<p><b>Poda binaria</b> (cuando solo hay ganar/perder): si MAX encuentra un hijo que ya vale la utilidad máxima (ganar), no mira el resto. Igual MIN con la mínima.</p>
<div class="nb">Abajo arriba: MAX coge el mayor, MIN el menor. Profundidad límite → h(estado) en las hojas cortadas.</div>`,
  ejemplos: [
    { kind: 'tree', title: 'Ejemplo 1 · Minimax de 3 niveles', tree: TREE_MM,
      intro: 'MAX en la raíz, luego MIN, luego MAX, y las hojas. Mira cómo cada nodo copia el mayor o el menor de sus hijos.',
      outro: 'MAX elige la tercera rama: aunque la primera tiene un 9, MIN nunca le dejaría llegar.' },
    { kind: 'html', title: 'Ejemplo 2 · Tres en raya (por qué MIN «estropea» el 9)', html: `
<p>Imagina que una jugada te deja a un paso de ganar (+9), pero el rival responde justo después. MIN siempre escogerá su mejor respuesta, la que a ti te da menos. Por eso:</p>
<ul><li>No sirve mirar el mejor resultado de una rama (eso sería Maximax).</li>
<li>Cada rama vale lo que vale <b>con el rival jugando bien</b>: el mínimo de lo que él puede elegir.</li>
<li>Con profundidad limitada, las hojas cortadas valen <code>h(estado)</code>, por ejemplo «nº de líneas abiertas para mí − para el rival».</li></ul>` }
  ],
  ex: [
    { id: 'mm1', kind: 'tree', title: 'Ejercicio 1 · Minimax', tree: TREE_MM2,
      intro: 'Resuelve el árbol con minimax, de abajo arriba. La raíz es MAX. ¿Qué valor tiene y qué rama elige?' },
    { id: 'mm-q', kind: 'qa', title: 'Comprueba', steps: [
      { type: 'choice', q: 'Minimax con profundidad limitada: en los nodos donde se corta, ¿qué valor se usa?', opts: ['La heurística h(estado)', 'Siempre 0', 'El valor del padre'], ans: 'La heurística h(estado)' },
      { type: 'choice', q: 'En la poda binaria, MAX deja de mirar hijos cuando…', opts: ['un hijo vale la utilidad máxima posible (ya gana)', 'un hijo vale 0', 'ha mirado dos hijos'], ans: 'un hijo vale la utilidad máxima posible (ya gana)', why: 'No puede conseguir nada mejor que ganar.' }
    ] }
  ] },

{ id: 'alfabeta', tema: 4, t: 'Poda alfa-beta', sub: 'Minimax sin mirar lo inútil',
  learn: `
<p>Da <b>el mismo resultado</b> que minimax, pero se salta ramas que no pueden cambiar la decisión.</p>
<ul><li><b>α</b> = lo mejor que <b>MAX</b> ya tiene garantizado (empieza en −∞). Solo lo actualiza un nodo MAX: <code>α = max(α, hijo)</code>.</li>
<li><b>β</b> = lo mejor que <b>MIN</b> ya tiene garantizado (empieza en +∞). Solo lo actualiza un nodo MIN: <code>β = min(β, hijo)</code>.</li>
<li>α y β <b>bajan</b> de padre a hijo (el hijo empieza con los del padre).</li>
<li>Después de cada hijo: si <b>α ≥ β → poda</b> el resto de hijos.</li></ul>
<p><b>Pseudocódigo:</b></p>
<pre class="ps">function alphabeta(state, depth, α, β, player) {
  if (state is terminal or depth == 0) return h(state)
  if (player is max):
    value = −∞
    for child of state:
      value = max(value, alphabeta(child, depth-1, α, β, min))
      <span class="hl">α = max(α, value)</span>
      if (<span class="hl">α ≥ β</span>) break            # poda: MIN nunca dejará llegar aquí
    return value
  else:
    value = +∞
    for child of state:
      value = min(value, alphabeta(child, depth-1, α, β, max))
      <span class="hl">β = min(β, value)</span>
      if (<span class="hl">α ≥ β</span>) break            # poda: MAX ya tiene algo mejor
    return value }

<span class="hl">alphabeta(root, depth, −∞, +∞, max)</span>      # llamada inicial</pre>
<details class="lxl"><summary>📖 Qué dice línea por línea</summary><table><tr><td><code>function alphabeta(state, depth, α, β, player) {</code></td><td>Minimax con dos números extra: α (lo que MAX ya tiene asegurado) y β (lo que MIN ya tiene asegurado).</td></tr><tr><td><code>if (state is terminal or depth == 0) return h(state)</code></td><td>Hoja: devolvemos su valor, igual que en minimax.</td></tr><tr><td><code>if (player is max): value = −∞</code></td><td>Nodo MAX: empezamos con lo peor posible para él.</td></tr><tr><td><code>for child … value = max(value, alphabeta(child, …, α, β, min))</code></td><td>Miramos cada hijo (le pasamos α y β) y nos quedamos con el mayor.</td></tr><tr><td><code>α = max(α, value)</code></td><td>MAX mejora lo que tiene asegurado.</td></tr><tr><td><code>if (α ≥ β) break</code></td><td>Si α ya alcanza a β, MIN nunca nos dejará llegar aquí: podamos los hijos que quedan.</td></tr><tr><td><code>else: value = +∞</code></td><td>Nodo MIN: empezamos con lo peor posible para él.</td></tr><tr><td><code>for child … value = min(value, alphabeta(child, …, α, β, max))</code></td><td>Miramos cada hijo y nos quedamos con el menor.</td></tr><tr><td><code>β = min(β, value)</code></td><td>MIN mejora lo que tiene asegurado.</td></tr><tr><td><code>if (α ≥ β) break</code></td><td>Si β ya baja hasta α, MAX ya tiene algo mejor en otra rama: podamos.</td></tr><tr><td><code>return value</code></td><td>Devolvemos el valor del nodo (el mismo que daría minimax).</td></tr><tr><td><code>alphabeta(root, depth, −∞, +∞, max)</code></td><td>Se empieza en la raíz con α = −∞ y β = +∞.</td></tr></table></details>
<p><b>Por qué:</b> si en un nodo MIN β baja hasta α, MIN ya puede dejar a MAX en ≤ β, pero MAX ya tiene α en otra rama. MAX nunca entrará aquí → no hace falta mirar más.</p>
<p><b>Orden:</b> si los mejores hijos se miran primero, se poda mucho más.</p>
<div class="nb">α (MAX) = max(α, hijo) · β (MIN) = min(β, hijo) · se pasan hacia abajo · poda si α ≥ β.<br>Mismo resultado que minimax; mejores hijos primero → más poda.</div>`,
  ejemplos: [
    { kind: 'ab', title: 'Ejemplo 1 · Alfa-beta en un árbol de 2 niveles', tree: TREE_AB2,
      intro: 'Fíjate en la 2ª rama: en cuanto MIN ve el 3, su β = 3 ya es menor que α = 4 de la raíz. MAX nunca irá ahí → se podan el 8 y el 9.' },
    { kind: 'ab', title: 'Ejemplo 2 · El árbol del ejemplo de minimax, con poda', tree: TREE_MM,
      intro: 'El mismo árbol de la lección de minimax. Mira cómo α y β bajan de padre a hijo.' }
  ],
  ex: [
    { id: 'ab1', kind: 'ab', title: 'Ejercicio 1 · Alfa-beta', tree: TREE_AB3,
      intro: 'Aplica poda alfa-beta (hijos de izquierda a derecha). En cada paso actualiza α o β y decide si se poda. ¿Qué hojas no se llegan a mirar?' },
    { id: 'ab2', kind: 'ab', title: 'Ejercicio 2 · Alfa-beta en 3 niveles', tree: TREE_MM2,
      intro: 'El árbol del ejercicio de minimax, ahora con poda. Al final compara: mismo valor, menos hojas.' },
    { id: 'ab-q', kind: 'qa', title: 'Comprueba', steps: [
      { type: 'choice', q: '¿Qué guarda α?', opts: ['Lo mejor que MAX ya tiene garantizado', 'Lo mejor que MIN ya tiene garantizado', 'El valor de la hoja actual'], ans: 'Lo mejor que MAX ya tiene garantizado' },
      { type: 'choice', q: '¿Cuándo se poda?', opts: ['Cuando α ≥ β', 'Cuando α < β', 'Cuando un hijo vale 0'], ans: 'Cuando α ≥ β' },
      { type: 'choice', q: '¿La poda alfa-beta puede cambiar el valor de la raíz?', opts: ['No, solo ahorra trabajo', 'Sí, a veces da otro valor'], ans: 'No, solo ahorra trabajo' },
      { type: 'choice', q: '¿Con qué orden de hijos se poda más?', opts: ['Los mejores primero', 'Los peores primero', 'Da igual'], ans: 'Los mejores primero', why: 'Así α y β se ajustan pronto y cortan antes.' }
    ] }
  ] }
];
