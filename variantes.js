/* ===== VARIANTES: mismo algoritmo, cambia una cosa ===== */
GRAPHS.g2t = { ...GRAPHS.g2, toll: { A: 4, B: 6, C: 1, D: 2 } };
GRAPHS.g9t = { ...GRAPHS.g9, toll: { A: 5, B: 1, D: 3, E: 6 } };
const toChance = (s, as) => typeof s === 'number' ? s : [s[0] === 'chance' ? as : s[0], s[1].map(k => toChance(k, as)), s[2]];
const TREE_EMM = ['max', [['chance', [['min', [3, 8]], ['min', [6, 2]]], [0.5, 0.5]], ['chance', [['min', [5, 4]], ['min', [9, 1]]], [0.3, 0.7]]]];
const TREE_EMM2 = ['max', [['chance', [['min', [7, 4]], ['min', [2, 6]]], [0.6, 0.4]], ['min', [['chance', [10, 0], [0.5, 0.5]], ['chance', [4, 6], [0.5, 0.5]]]]]];
const TREE_AB2R = ['max', [['min', [7, 2, 10]], ['min', [3, 8, 9]], ['min', [4, 6, 5]]]];
const TREE_MM2R = ['max', [['min', [['max', [5, 3]], ['max', [9, 6]]]], ['min', [['max', [2, 7]], ['max', [4, 1]]]]]];

function addV(id, ejemplos, ex) {
  const l = LESSONS.find(x => x.id === id);
  ejemplos.forEach(e => e.variant = true); ex.forEach(e => e.variant = true);
  l.ejemplos.push(...ejemplos); l.ex.push(...ex);
}

addV('busqueda', [
  { kind: 'graph', title: 'Variante · Vecinos en orden alfabético INVERSO (BFS)', graph: 'g1', mode: 'bfs', desc: true, start: 'S', end: 'M',
    intro: '<b>Qué cambia:</b> el enunciado dice «los vecinos se meten en orden alfabético inverso». El bucle es el mismo; solo cambia el orden en que metes los vecinos (B antes que A, E antes que D…). Compáralo con el ejemplo 1.' }
], [
  { id: 'v-dfs-inv', kind: 'graph', title: 'Variante · DFS con vecinos en orden inverso', graph: 'g7', mode: 'dfs', desc: true, start: 'S', end: 'M',
    intro: 'Mismo grafo del ejercicio 2, pero ahora los vecinos se meten en la pila en <b>orden alfabético inverso</b> (Z → A). Ojo: como es una pila, sale primero el último que metes. ¿Qué orden de exploración sale ahora?' }
]);

addV('dijkstra', [
  { kind: 'html', title: 'Variante · Qué línea tocar según lo que cambie', html: `
<div class="tw"><table class="t"><tr><th>Si el enunciado dice…</th><th>Qué cambias</th></tr>
<tr><td>«cada ciudad cobra un <b>peaje</b> al entrar»</td><td><code>Q.add(n, cost + w + peaje(n))</code></td></tr>
<tr><td>«el menor número de <b>paradas</b> / transbordos»</td><td><code>Q.add(n, cost + 1)</code> (ignora los pesos; es como BFS)</td></tr>
<tr><td>«la ciudad X está <b>cerrada</b> / la carretera está cortada»</td><td>no metas X en Q (bórrala del grafo)</td></tr>
<tr><td>«hay <b>varios puntos de salida</b>; ¿cuál llega antes?»</td><td>Q empieza con <b>todos</b> los orígenes a 0</td></tr>
<tr><td>«llegar a <b>cualquiera</b> de varios destinos»</td><td>para cuando salga de Q el primero de ellos</td></tr></table></div>
<p>El resto del bucle (sacar el menor, T, descartar repetidos) <b>no se toca</b>.</p>` },
  { kind: 'graph', title: 'Variante · Peajes en las ciudades', graph: 'g2t', mode: 'toll', start: 'S', end: 'M',
    intro: 'Mismo grafo del ejemplo 1, pero cada ciudad cobra un peaje al entrar (en naranja, debajo). Pregunta mágica: «llevo cost, cruzo w y pago el peaje de n» → <code>cost + w + peaje(n)</code>. Mira cómo cambia la ruta.' },
  { kind: 'graph', title: 'Variante · Mínimo número de paradas', graph: 'g2', mode: 'hops', start: 'S', end: 'M',
    intro: 'Ahora no importan los km, sino <b>cuántas aristas</b> cruzas. Cada arista suma 1 sea cual sea su peso: <code>cost + 1</code>.' },
  { kind: 'graph', title: 'Variante · Ciudad cerrada', graph: 'g2', mode: 'sum', blocked: ['B'], start: 'S', end: 'M',
    intro: 'La ciudad <b>B</b> está cerrada por obras (tachada en rojo). Es el Dijkstra normal, pero B no se mete nunca en Q.' },
  { kind: 'graph', title: 'Variante · Dos almacenes: ¿cuál llega antes a C?', graph: 'g2', mode: 'sum', start: ['S', 'M'], end: 'C',
    intro: 'Hay dos almacenes, <b>S</b> y <b>M</b>, y hay que servir a <b>C</b>. Truco: Q empieza con los dos a 0. El primero que «llegue» a C gana; luego sigues el «viene de» hacia atrás y sabes desde qué almacén.' }
], [
  { id: 'v-toll', kind: 'graph', title: 'Variante 1 · Peajes', graph: 'g9t', mode: 'toll', start: 'S', end: 'M',
    intro: 'Las aristas son minutos y cada ciudad tiene un peaje (en naranja; M y C no cobran). El coste de una ruta = minutos + peajes de las ciudades por las que entras. ¿Ruta más barata de S a M?' },
  { id: 'v-hops', kind: 'graph', title: 'Variante 2 · Menos paradas', graph: 'g9', mode: 'hops', start: 'S', end: 'M',
    intro: 'Mismo mapa: ahora quieres llegar de S a M con el <b>menor número de tramos</b>, da igual lo que dure cada uno. ¿Cuántos tramos? (Empates: orden alfabético).' },
  { id: 'v-block', kind: 'graph', title: 'Variante 3 · Ciudad cerrada', graph: 'g9', mode: 'sum', blocked: ['D'], start: 'S', end: 'M',
    intro: 'La ciudad <b>D</b> está cerrada. Calcula con Dijkstra el camino más rápido de S a M sin pasar por D.' },
  { id: 'v-multi', kind: 'graph', title: 'Variante 4 · Dos parques de bomberos', graph: 'g9', mode: 'sum', start: ['S', 'E'], end: 'B',
    intro: 'Hay parques de bomberos en <b>S</b> y en <b>E</b>. Hay un incendio en <b>B</b>. ¿Cuánto tarda el más rápido y desde qué parque sale? (Q empieza con S:0 y E:0).' }
]);

addV('practica-variantes', [], [
  { id: 'v-depP-cerr', kind: 'graph', title: 'Variante · El parcial con la gasolinera B3 cerrada', graph: 'gP', mode: 'max', blocked: ['B3'], start: 'A2', end: 'D2',
    intro: 'El mismo problema del parcial (depósito mínimo de A2 a D2), pero la gasolinera <b>B3</b> está cerrada. ¿Cuál es ahora el depósito mínimo y por dónde va?' },
  { id: 'v-depP-col', kind: 'graph', title: 'Variante · El parcial: llegar a cualquier gasolinera de la columna D', graph: 'gP', mode: 'max', start: 'A2', end: ['D1', 'D2', 'D3'],
    intro: 'Ahora basta con llegar a <b>cualquiera</b> de D1, D2 o D3. Mismo algoritmo (max, saco el menor): paras cuando salga de Q la primera de las tres.' },
  { id: 'v-cam-parcial', kind: 'graph', title: 'Variante · Camión por el mapa del parcial', graph: 'gP', mode: 'min', start: 'A2', end: 'D2',
    intro: 'Mismo mapa, pero ahora cada arista es el límite en toneladas de un puente. ¿Carga máxima de A2 a D2? (min, saco el mayor, A2 empieza en +∞).' }
]);

addV('astar', [
  { kind: 'graph', title: 'Variante · A* «con prisa» (f = g + 2·h)', graph: 'g6', mode: 'wastar', start: 'S', end: 'M',
    intro: '<b>Qué cambia:</b> se multiplica la heurística por 2 para que vaya más directo. Solo cambia la f: <code>f = g + 2·h</code>. A cambio, ya no se garantiza el óptimo. Compáralo con el ejemplo 2.' }
], [
  { id: 'v-wastar', kind: 'graph', title: 'Variante · A* con f = g + 2·h', graph: 'g10', mode: 'wastar', start: 'S', end: 'M',
    intro: 'El grafo del ejercicio 1, pero con <code>f = g + 2·h</code>. ¿Llega al mismo coste que A*? Empates: orden alfabético.' }
]);

addV('bayes', [
  { kind: 'html', title: 'Variante · Tres hipótesis en vez de dos', html: `
<p><b>Qué cambia:</b> la probabilidad total tiene una rama por hipótesis. Ejemplo: tres proveedores con el 60 %, 30 % y 10 % de las piezas; fallan el 1 %, 2 % y 10 %. Una pieza falla. ¿Probabilidad de que sea del proveedor 3?</p>
<div class="tw"><table class="t"><tr><th>Rama</th><th>Cálculo</th><th>Valor</th></tr>
<tr><td>P1 y falla</td><td>0.6 · 0.01</td><td>0.006</td></tr><tr><td>P2 y falla</td><td>0.3 · 0.02</td><td>0.006</td></tr>
<tr><td>P3 y falla</td><td>0.1 · 0.10</td><td>0.010</td></tr><tr><td><b>P(falla)</b></td><td>suma</td><td><b>0.022</b></td></tr></table></div>
<p>P(P3 | falla) = 0.010 / 0.022 ≈ <b>0.45</b>. El proveedor más pequeño es el sospechoso más probable.</p>` }
], [
  { id: 'v-bayes3', kind: 'qa', title: 'Variante · Tres fábricas', intro: '<p>Tres fábricas hacen el 50 %, 30 % y 20 % de los móviles. Salen defectuosos el 2 %, 3 % y 5 % respectivamente. Un móvil sale defectuoso. ¿Probabilidad de que venga de la fábrica 3?</p>', steps: [
    { type: 'num', q: 'P(F1 y D) = ?', ans: 0.01, tol: 1e-4, why: '0.5 · 0.02' },
    { type: 'num', q: 'P(F2 y D) = ?', ans: 0.009, tol: 1e-4, why: '0.3 · 0.03' },
    { type: 'num', q: 'P(F3 y D) = ?', ans: 0.01, tol: 1e-4, why: '0.2 · 0.05' },
    { type: 'num', q: 'P(D) = suma de las tres = ?', ans: 0.029, tol: 1e-4, why: '0.01 + 0.009 + 0.01' },
    { type: 'num', q: 'P(F3 | D) = ? (3 decimales)', ans: 0.3448, tol: 0.0012, show: '0.345', why: '0.01 / 0.029 ≈ 0.345' }
  ] }
]);

addV('decision', [
  { kind: 'tree', title: 'Variante · El mismo árbol con Maximin (pesimista)', tree: toChance(TREE_DEC2, 'min'), gap: 110,
    intro: '<b>Qué cambia:</b> con Maximin, en cada nodo de azar no haces la media: te pones en lo <b>peor</b> → el azar se convierte en un MIN (las probabilidades se ignoran). Es el árbol del ejercicio 2 de esta lección.',
    outro: 'Con MEU salía Excursión; con Maximin sale Casa.' },
  { kind: 'tree', title: 'Variante · El mismo árbol con Maximax (optimista)', tree: toChance(TREE_DEC2, 'max'), gap: 110,
    intro: 'Con Maximax te pones en lo <b>mejor</b>: el azar se convierte en un MAX.' }
], [
  { id: 'v-dec-maximin', kind: 'tree', title: 'Variante · La app con Maximin', tree: toChance(TREE_DEC, 'min'), gap: 130, rootChoice: true,
    intro: 'El árbol de la app (ejemplo 2), pero ahora decides con <b>Maximin</b>: en los nodos de azar coges el peor resultado (ignora las probabilidades). ¿Lanzas o no?' }
]);

addV('minimax', [
  { kind: 'tree', title: 'Variante · Expectiminimax: hay dados entre jugada y jugada', tree: TREE_EMM, gap: 70,
    intro: '<b>Qué cambia:</b> en juegos con azar (parchís, backgammon) se añaden nodos de AZAR ● entre los turnos. MAX y MIN se hacen igual; en el azar, media ponderada.' }
], [
  { id: 'v-emm', kind: 'tree', title: 'Variante · Expectiminimax', tree: TREE_EMM2, gap: 70,
    intro: 'Juego con dados. MAX elige entre dos jugadas: tras la primera tiran un dado (60/40) y luego juega MIN; tras la segunda juega MIN y luego hay dado (50/50). Resuelve de abajo arriba.' }
]);

addV('alfabeta', [
  { kind: 'ab', title: 'Variante · Mismo árbol, hijos en el PEOR orden', tree: TREE_AB2R,
    intro: '<b>Qué cambia:</b> solo el orden de los hijos. Es el árbol del ejemplo 1 con las ramas al revés (la peor primero). El valor de la raíz es el mismo, pero mira cuántas hojas se podan ahora.' }
], [
  { id: 'v-ab-orden', kind: 'ab', title: 'Variante · Ejercicio 2 con las ramas en otro orden', tree: TREE_MM2R,
    intro: 'El árbol del ejercicio 2 con las dos ramas de la raíz intercambiadas (la mejor primero). ¿Cambia el valor? ¿Se podan más o menos hojas?' }
]);
