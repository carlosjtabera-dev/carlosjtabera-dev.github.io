/* ===== CATÁLOGO DE HEURÍSTICAS TÍPICAS (lección Heurísticas) ===== */
(() => {
  const L = LESSONS.find(l => l.id === 'heuristicas');
  const H = (n, est, nombre, cuando, formula, porque, ej) => `
<div class="card hcat"><h3>${n}. ${nombre} ${est}</h3>
<p><b>Cuándo:</b> ${cuando}</p>
<p><b>Fórmula:</b> <code>${formula}</code></p>
<p><b>Por qué es consistente:</b> ${porque}</p>
<p class="mut"><b>Ejemplo:</b> ${ej}</p></div>`;

  L.ejemplos.push({ kind: 'html', title: 'Ejemplo 3 · Catálogo: las heurísticas que más caen en el examen', html: `
<p>Casi todos los ejercicios de «diseña una heurística admisible y consistente» se resuelven con una de estas. ⭐⭐⭐ = la que más probablemente te van a pedir.</p>
<div class="nb"><b>La receta que sirve casi siempre:</b><br><code>h(n) = (pasos que faltan como mínimo) × (lo mínimo que puede costar un paso)</code><br>
Es consistente porque en un paso «los pasos que faltan» bajan como mucho 1, así que h baja como mucho el coste mínimo de un paso, y ningún paso cuesta menos que eso.</div>

<h2>Grafos «normales» (te dan nodos y aristas)</h2>
${H(1, '⭐⭐⭐', 'Número de aristas × peso mínimo',
  'cualquier grafo con pesos, cuando no sabes qué poner. Es la más segura.',
  'h(n) = w_min · (nº mínimo de aristas de n al objetivo)',
  'entre dos vecinos el nº de aristas hasta el objetivo cambia como mucho 1, así que h(n) − h(m) ≤ w_min ≤ w(n, m).',
  'propuestos 9 y 15: el peso mínimo es 1 y h(A) = 4 porque A está a 4 aristas de J. Las aristas al objetivo se cuentan con BFS desde él.')}
${H(2, '⭐⭐', 'Arista más barata que sale',
  'grafos con pesos, cuando quieres algo muy rápido de calcular.',
  'h(objetivo) = 0;  h(n) = mín { w(n, m) : m vecino de n }',
  'para cualquier vecino m, h(n) = mínimo de las aristas de n ≤ w(n, m) ≤ w(n, m) + h(m).',
  'si de B salen aristas de 2, 1 y 2 → h(B) = 1. Desde cualquier nodo hay que salir por alguna arista, y la más barata cuesta eso.')}
${H(3, '⭐⭐', 'La distancia real h* (Dijkstra al revés)',
  'grafos pequeños. Es la heurística perfecta: A* va directo.',
  'h(n) = h*(n) = coste del camino más corto de n al objetivo',
  'por la desigualdad triangular: h*(n) ≤ w(n, m) + h*(m) (ir a m y luego lo mejor desde m es un camino posible).',
  'Dijkstra lanzado desde el objetivo. Truco: si te piden «no dominada» o «distinta», h*(n) − c, con un mínimo de 0, también es consistente (propuesto 15).')}

<h2>Cuadrículas y mapas</h2>
${H(4, '⭐⭐⭐', 'Manhattan × coste mínimo (4 direcciones)',
  'tablero en el que solo te mueves arriba, abajo, izquierda y derecha.',
  'h(n) = c_min · (|Δfila| + |Δcol|)',
  'cada movimiento cambia |Δfila| + |Δcol| en exactamente 1 y cuesta ≥ c_min.',
  'robot en (1,1), objetivo (4,3), todas las casillas cuestan ≥ 1 → h = 3 + 2 = 5.')}
${H(5, '⭐⭐⭐', 'Distancia de rey (Chebyshev) × coste mínimo (8 direcciones)',
  'tablero en el que también te mueves en diagonal (como el aventurero del propuesto 1).',
  'h(n) = c_min · max(|Δfila|, |Δcol|)',
  'en un movimiento, incluso diagonal, max(Δfila, Δcol) baja como mucho 1. ¡Manhattan aquí NO vale!: una diagonal baja 2 en Manhattan y solo cuesta un paso.',
  'D2 → E6: max(1, 4) = 4 movimientos como mínimo, de coste ≥ 1 → h(D2) = 4.')}
${H(6, '⭐⭐', 'Distancia hexagonal × coste mínimo',
  'mapas de hexágonos (propuesto 11).',
  'h(objetivo) = 0;  h(n) = c_min · (d_hex(n) − 1) + c(objetivo)',
  'entre vecinos d_hex cambia como mucho 1. El «− 1 + c(objetivo)» es porque el último paso siempre es entrar en el objetivo, y eso cuesta lo suyo.',
  'c_min = 0.5, entrar en FIN cuesta 1, INICIO a 3 pasos → h = 0.5 · 2 + 1 = 2.')}
${H(7, '⭐⭐⭐', 'Línea recta (euclídea) × factor mínimo',
  'ciudades en un mapa donde el coste depende de la distancia (barcos, aviones, carreteras rectas…).',
  'h(n) = f_min · √(Δx² + Δy²)',
  'por la desigualdad triangular, ningún camino es más corto que la línea recta, y f_min es lo menos que cuesta cada unidad de distancia.',
  'Caribe (propuesto 2): lo más barato es ir al oeste (0.5 días cada 100 leguas) → h(n) = 0.5 · distancia_recta(n, Granada) / 100.')}

<h2>Problemas de estados (no te dan el grafo)</h2>
${H(8, '⭐⭐⭐', 'El más lento que queda',
  'gente que tiene que cruzar (puente y linterna, espeleólogos, barcas…).',
  'h(estado) = tiempo del más lento que sigue en la orilla inicial (0 si no queda nadie)',
  'esa persona tiene que cruzar al menos una vez más, y su viaje cuesta como mínimo su tiempo. Cuando cruza, h baja como mucho ese tiempo, que es lo que cuesta el viaje.',
  'linterna con C (5) y D (10) aún sin cruzar → h = 10.')}
${H(9, '⭐⭐', 'Contar lo que está mal',
  'puzzles y números (8-puzzle, bits, fichas): cuántas piezas no están en su sitio.',
  'h = (nº de piezas mal colocadas) / (máximo de piezas que arregla un movimiento) × coste mínimo',
  'divides para que un solo movimiento no pueda arreglar «más de lo que paga». Si un botón cambia muchas piezas de golpe, h tiene que ser pequeña.',
  'GuardaNúmero (propuesto 13): NOT cambia todos los bits por 3 ciclos, así que «bits distintos» NO vale. Sí vale: 0 si x = t, 1 si solo difiere el último bit, 2 en otro caso.')}

<h2>Trucos para combinar</h2>
<ul><li><b>max(h1, h2)</b> de dos consistentes → consistente, y mejor que las dos.</li>
<li><b>c · h</b> con 0 ≤ c ≤ 1 → sigue siendo consistente (más pequeña).</li>
<li><b>max(0, h − c)</b> → sigue siendo consistente. Sirve para inventar otra heurística «no dominada».</li>
<li><b>Trivial</b> = vale lo mismo en todos los nodos, o en todos menos uno (por ejemplo h = 0, o h = 1 salvo en el objetivo). Si piden «no trivial», no vale.</li></ul>

<h2>Plantilla para la demostración en el examen</h2>
<ol><li><b>Definición:</b> «Sea h(n) = … (fórmula), con h(objetivo) = 0».</li>
<li><b>Consistencia:</b> «Sea n → m un movimiento de coste c(n, m). Como … (el argumento de la tarjeta), h(n) − h(m) ≤ … ≤ c(n, m). Luego h(n) ≤ c(n, m) + h(m)».</li>
<li><b>Admisibilidad:</b> «Como h es consistente y h(objetivo) = 0, h es admisible».</li>
<li><b>No trivial:</b> «Toma los valores …, que son más de dos distintos».</li></ol>
<div class="nb">Si dudas: número de aristas × peso mínimo (grafos), Manhattan o rey × coste mínimo (cuadrículas), línea recta (mapas), el más lento que queda (gente cruzando).</div>` });

  L.ex.push({ id: 'heur-cat', kind: 'qa', title: 'Ejercicio · ¿Qué heurística usarías?',
    intro: '<p>Para cada situación, elige una heurística <b>admisible, consistente y no trivial</b>. Repasa el catálogo de la teoría (Ejemplo 3).</p>',
    steps: [
      { type: 'choice', q: 'Grafo cualquiera con pesos entre 2 y 9. ¿Qué pones?', opts: ['h(n) = 2 · (nº mínimo de aristas hasta el objetivo)', 'h(n) = 9 · (nº mínimo de aristas hasta el objetivo)', 'h(n) = 1 si n no es el objetivo'], ans: 'h(n) = 2 · (nº mínimo de aristas hasta el objetivo)', why: 'Se multiplica por el peso MÍNIMO (2). Con 9 te pasarías. La tercera es trivial.' },
      { type: 'choice', q: 'Robot en cuadrícula, 4 direcciones, cada casilla cuesta entre 1 y 5.', opts: ['Manhattan × 1', 'Manhattan × 5', 'Chebyshev × 5'], ans: 'Manhattan × 1', why: 'Manhattan porque son 4 direcciones; × 1 porque es el coste mínimo de una casilla.' },
      { type: 'choice', q: 'Tablero en el que te puedes mover en diagonal, casillas que cuestan ≥ 1.', opts: ['max(|Δfila|, |Δcol|)', '|Δfila| + |Δcol|', '|Δfila| · |Δcol|'], ans: 'max(|Δfila|, |Δcol|)', why: 'Con diagonales, Manhattan se pasa: de (0,0) a (1,1) dice 2 y solo cuesta 1.' },
      { type: 'choice', q: 'Ciudades en un mapa; volar cuesta 3 € por km si vas al norte y 1 € por km en cualquier otra dirección.', opts: ['h(n) = 1 · distancia en línea recta al destino', 'h(n) = 3 · distancia en línea recta', 'h(n) = distancia Manhattan'], ans: 'h(n) = 1 · distancia en línea recta al destino', why: 'Ningún camino es más corto que la recta, y como mínimo pagas 1 € por km.' },
      { type: 'choice', q: 'Cuatro personas cruzan un puente con una linterna (tiempos 1, 3, 6, 8).', opts: ['h = tiempo del más lento que aún no ha cruzado', 'h = suma de los tiempos de los que no han cruzado', 'h = suma de los dos más lentos que aún no han cruzado'], ans: 'h = tiempo del más lento que aún no ha cruzado', why: 'Las sumas se pasan: si los dos más lentos (6 y 8) cruzan juntos, solo se paga 8, no 14.' },
      { type: 'choice', q: 'Puzzle de fichas: un movimiento desliza UNA ficha a su hueco y cuesta 1.', opts: ['h = nº de fichas fuera de su sitio', 'h = 2 · nº de fichas fuera de su sitio', 'h = 0'], ans: 'h = nº de fichas fuera de su sitio', why: 'Cada movimiento coloca como mucho una ficha y cuesta 1. h = 0 es trivial.' },
      { type: 'choice', q: 'Ya tienes h1 consistente. Te piden otra h2 consistente que no la domine ni sea dominada. Truco:', opts: ['h2 = max(0, h* − c) para alguna constante c', 'h2 = h1 + 1', 'h2 = 2 · h1'], ans: 'h2 = max(0, h* − c) para alguna constante c', why: 'h1 + 1 no vale en el objetivo (debe ser 0), y 2 · h1 puede pasarse. h* − c es consistente; elige c para que en unos nodos quede por encima de h1 y en otros por debajo.' },
      { type: 'choice', q: 'h1 y h2 son consistentes. ¿Cuál es mejor (más informada) y sigue siendo consistente?', opts: ['max(h1, h2)', 'h1 + h2', 'min(h1, h2)'], ans: 'max(h1, h2)', why: 'h1 + h2 se puede pasar. min también es consistente, pero es peor (más pequeña).' }
    ] });
})();
