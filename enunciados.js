/* ===== ENUNCIADOS TIPO EXAMEN para los ejercicios de grafos del Tema 3 =====
   Cada ejercicio: historia + tabla con los datos + preguntas numeradas.
   Los apartados con ✏️ se resuelven abajo, paso a paso, con el grafo dibujado. */
(() => {
  const tabla = (g, unidad) => {
    const G = GRAPHS[g], ns = Object.keys(G.nodes).sort((a, b) => a.localeCompare(b, 'es', { numeric: true })), w = {};
    for (const [a, b, x] of G.edges) { w[a + '|' + b] = x === undefined ? '✓' : x; if (!G.directed) w[b + '|' + a] = x === undefined ? '✓' : x; }
    let h = `<div class="tw"><table class="t enun"><tr><th>${unidad ? `<small>${unidad}</small>` : ''}</th>${ns.map(n => `<th>${n}</th>`).join('')}</tr>`;
    for (const r of ns) h += `<tr><th>${r}</th>${ns.map(c => `<td>${r === c ? '·' : (w[r + '|' + c] ?? '-')}</td>`).join('')}</tr>`;
    if (G.toll) h += `<tr class="extra"><th>Peaje</th>${ns.map(n => `<td>${G.toll[n] ?? 0}</td>`).join('')}</tr>`;
    if (G.h) h += `<tr class="extra"><th>h(n)</th>${ns.map(n => `<td>${G.h[n]}</td>`).join('')}</tr>`;
    return h + '</table></div>';
  };
  const leyenda = o => `<p class="mut">${Object.entries(o).map(([k, v]) => `<b>${k}</b> = ${v}`).join(' · ')}</p>`;
  const E = (id, { titulo, historia, g, unidad, nota, leg, preg, resp }) => {
    const ex = LESSONS.flatMap(l => l.ex).find(e => e.id === id);
    if (!ex) return;
    ex.intro = `<p><b>${titulo}.</b> ${historia}</p>${tabla(g || ex.graph, unidad)}${nota ? `<p class="mut">${nota}</p>` : ''}${leg ? leyenda(leg) : ''}
<p><b>Preguntas</b></p><ol>${preg.map(p => `<li>${p}</li>`).join('')}</ol>
<p class="mut">Los apartados con ✏️ los haces abajo, paso a paso, con el grafo ya dibujado.</p>
${resp ? `<details><summary>Ver respuestas de los apartados teóricos</summary>${resp.map(r => `<p>${r}</p>`).join('')}</details>` : ''}`;
  };
  const SIN = '«-» = no hay conexión directa.';
  const GAS = { 'A1…D3': 'gasolineras de una cuadrícula: la letra es la columna (A → D, de oeste a este) y el número la fila (1 → 3, de norte a sur)' };

  /* ---------- BFS y DFS ---------- */
  E('bfs1', {
    titulo: 'La red de metro',
    historia: 'Un turista está en la estación <b>S</b> del metro y quiere llegar a la estación <b>M</b>, donde está su hotel. No le importa cuánto tarde cada tramo: quiere hacer el <b>menor número de paradas</b> posible para no perderse. La tabla indica qué estaciones están conectadas directamente por una línea (✓).',
    nota: SIN,
    preg: ['Representa el problema como un grafo. ¿Importan los pesos?',
      '¿Por qué la búsqueda en anchura (BFS) garantiza el camino con menos paradas?',
      '✏️ Aplica BFS de <b>S</b> a <b>M</b>, metiendo los vecinos en orden alfabético. Indica en cada paso el contenido de la cola y qué estación entra en el árbol de búsqueda.',
      '✏️ ¿Qué camino devuelve y cuántas paradas tiene?'],
    resp: ['<b>1.</b> Grafo no dirigido sin pesos: nodos = estaciones, aristas = conexiones directas. Solo cuenta el número de aristas.',
      '<b>2.</b> BFS explora por capas: primero todo lo que está a 1 parada, luego a 2… La primera vez que aparece M lo hace por un camino con el mínimo de aristas.']
  });
  E('dfs1', {
    titulo: 'El robot en el laberinto',
    historia: 'Un robot de rescate entra en un edificio derrumbado por la sala <b>S</b> y busca la salida <b>M</b>. Las salas están unidas por pasillos (✓ en la tabla). El robot no tiene mapa: elige un pasillo, se mete hasta el fondo y, si no encuentra la salida, <b>vuelve atrás</b> y prueba otro. Es decir, hace una <b>búsqueda en profundidad con backtracking (DFS)</b>.',
    nota: SIN,
    preg: ['¿Qué estructura de datos usa DFS para guardar las salas pendientes y en qué se diferencia de BFS?',
      '✏️ Aplica DFS de <b>S</b> a <b>M</b>, metiendo los vecinos en la pila en orden alfabético. Indica en cada paso el contenido de la pila y qué sala entra en el árbol.',
      '✏️ ¿Qué camino encuentra el robot?',
      '¿Es el camino con menos pasillos? ¿Lo garantiza DFS?'],
    resp: ['<b>1.</b> Una <b>pila</b> (LIFO): sale la última sala que entró. BFS usa una cola (FIFO).',
      '<b>4.</b> DFS <b>no</b> garantiza el camino más corto: encuentra <i>un</i> camino, el que le sale según el orden en que explora. Compáralo con el resultado de BFS del ejercicio 1.']
  });
  E('v-dfs-inv', {
    titulo: 'El robot, reprogramado',
    historia: 'Mismo edificio que en el ejercicio anterior. Ahora el robot está programado para meter los pasillos en la pila en <b>orden alfabético inverso</b> (de la Z a la A). Como es una pila, la primera sala que sale es la última que ha metido.',
    nota: SIN,
    preg: ['✏️ Aplica DFS de <b>S</b> a <b>M</b> con los vecinos en orden alfabético <b>inverso</b>. Indica la pila y el árbol en cada paso.',
      '✏️ ¿Qué camino encuentra ahora?',
      '¿Por qué en DFS el orden de los vecinos cambia el resultado y en Dijkstra no cambia el coste?'],
    resp: ['<b>3.</b> DFS sigue la primera rama que saca de la pila hasta el fondo, así que el orden decide por dónde va. Dijkstra siempre saca el de menor coste: el orden solo decide los empates, y el coste final es el mismo.']
  });

  /* ---------- Dijkstra ---------- */
  E('dijkP', {
    titulo: 'El mapa del parcial: litros totales',
    historia: 'Una empresa de transporte tiene una red de gasolineras dispuesta en cuadrícula. Cada camión sale de la gasolinera <b>A2</b> y tiene que llegar a <b>D2</b>. La tabla indica los <b>litros de combustible</b> que se gastan en cada tramo entre dos gasolineras vecinas. La empresa quiere la ruta que gaste el <b>mínimo total de litros</b>.',
    unidad: 'litros', nota: SIN, leg: GAS,
    preg: ['Representa el problema como un grafo: ¿qué son los nodos, las aristas y los pesos? En general, ¿cómo se calcula lo que gasta una ruta cualquiera (sin hacer cuentas)?',
      '¿Qué algoritmo usarías y por qué?',
      '✏️ Aplica Dijkstra de <b>A2</b> a <b>D2</b> mostrando Q y T en cada paso (empates: orden alfabético). Aquí se pide el <b>proceso</b>: la tabla de pasos.',
      '✏️ Con lo que te ha salido, da el <b>resultado</b>: ¿qué ruta gasta menos y cuántos litros son en total?',
      'Si el camión tiene que hacer esa ruta, ¿qué tamaño mínimo de depósito necesita? ¿Es la ruta que minimiza el depósito?'],
    resp: ['<b>1.</b> Grafo no dirigido: nodos = gasolineras, aristas = tramos, peso = litros. Lo que gasta una ruta es la <b>suma</b> de los litros de sus tramos (por ejemplo, A2 → A1 → B1 = 5 + 4 = 9). Es la definición, todavía no la ruta buena.',
      '<b>2.</b> Dijkstra normal: buscamos la mínima suma y todos los pesos son positivos.',
      '<b>5.</b> El depósito tiene que cubrir el tramo más largo de la ruta. Minimizar el depósito es <b>otro problema</b> (Dijkstra con max): lo haces en «Variantes paso a paso».']
  });
  E('v-toll', {
    titulo: 'Autopistas de peaje',
    historia: 'Un transportista va de la ciudad <b>S</b> a la ciudad <b>M</b>. La tabla da los <b>minutos</b> de cada carretera. Además, para <b>entrar</b> en algunas ciudades hay que pagar un peaje (última fila), que la empresa convierte a minutos equivalentes. El coste de una ruta es la suma de los minutos de las carreteras más los peajes de las ciudades por las que entra (S no paga porque ya está allí).',
    unidad: 'min', nota: SIN,
    preg: ['¿Cómo cambia la «pregunta mágica» de Dijkstra (lo que metes en Q) con los peajes?',
      '¿Sigue funcionando Dijkstra? ¿Por qué?',
      '✏️ Aplica el algoritmo de <b>S</b> a <b>M</b> mostrando Q y T en cada paso (empates: orden alfabético).',
      '✏️ ¿Cuál es la ruta más barata y cuánto cuesta?'],
    resp: ['<b>1.</b> Al llegar a un vecino n se suma la carretera y su peaje: <code>Q.add(n, cost + w + peaje(n))</code>.',
      '<b>2.</b> Sí: equivale a sumar el peaje de n a todas las aristas que entran en n. Todos los pesos siguen siendo positivos, así que alargar un camino nunca lo abarata.']
  });
  E('v-hops', {
    titulo: 'Mensajería por tramos',
    historia: 'Una empresa de mensajería paga a sus repartidores por cada <b>tramo</b> que recorren, no por el tiempo. Un paquete tiene que ir de la ciudad <b>S</b> a la ciudad <b>M</b>. La tabla muestra los minutos de cada carretera, pero a la empresa solo le interesa hacer el <b>menor número de tramos</b>.',
    unidad: 'min', nota: SIN,
    preg: ['¿Qué peso le pones a cada arista para resolverlo con Dijkstra?',
      '¿Qué otro algoritmo del tema daría el mismo número de tramos?',
      '✏️ Aplica Dijkstra con ese peso de <b>S</b> a <b>M</b>, mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿Qué ruta sale y cuántos tramos tiene? ¿Es la más rápida en minutos?'],
    resp: ['<b>1.</b> Todas las aristas valen 1: <code>Q.add(n, cost + 1)</code>. Los minutos de la tabla no se usan.',
      '<b>2.</b> BFS, que da el camino con menos aristas.']
  });
  E('v-block', {
    titulo: 'Ciudad cortada por obras',
    historia: 'Una furgoneta de reparto va de la ciudad <b>S</b> a la ciudad <b>M</b>. La tabla da los <b>minutos</b> de cada carretera. Esta semana la ciudad <b>D</b> está <b>cortada por obras</b>: no se puede entrar ni pasar por ella.',
    unidad: 'min', nota: SIN,
    preg: ['¿Cómo tienes en cuenta en el algoritmo que D está cerrada?',
      '✏️ Aplica Dijkstra de <b>S</b> a <b>M</b> sin pasar por D, mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿Cuál es la ruta más rápida y cuántos minutos tarda?',
      'Compáralo con la ruta más rápida si D estuviera abierta (ejercicio 1 con el mismo mapa). ¿Cuánto tiempo se pierde por las obras?'],
    resp: ['<b>1.</b> Se quita D del grafo (con todas sus aristas). En la práctica: nunca se mete D en Q.']
  });
  E('v-multi', {
    titulo: 'Dos parques de bomberos',
    historia: 'La comarca tiene dos parques de bomberos, uno en <b>S</b> y otro en <b>E</b>. Se declara un incendio en <b>B</b>. La tabla da los <b>minutos</b> de cada carretera. Hay que mandar el camión que llegue <b>antes</b>.',
    unidad: 'min', nota: SIN,
    preg: ['¿Cómo se adapta Dijkstra a varios puntos de salida a la vez?',
      '¿Por qué no hace falta ejecutar Dijkstra dos veces (una desde cada parque)?',
      '✏️ Aplica el algoritmo mostrando Q y T en cada paso (empates: orden alfabético).',
      '✏️ ¿Qué parque llega antes, por qué ruta y en cuántos minutos?'],
    resp: ['<b>1.</b> Q empieza con <b>los dos</b> orígenes a 0: <code>Q = [S: 0, E: 0]</code>. El resto es igual.',
      '<b>2.</b> Es como añadir un nodo ficticio unido a S y a E con aristas de peso 0: un solo Dijkstra da la distancia desde el parque más cercano.']
  });

  /* ---------- Variantes paso a paso ---------- */
  E('depP', {
    titulo: 'El parcial: depósito mínimo',
    historia: 'Un coche tiene que ir de la gasolinera <b>A2</b> a la <b>D2</b>. La tabla indica los <b>litros</b> que gasta en cada tramo. Solo puede repostar en las gasolineras, y siempre llena el depósito. Por tanto, el depósito que necesita una ruta es el de su <b>tramo más largo</b>: <code>dep(ruta) = max litros(vᵢ, vᵢ₊₁)</code>. Queremos el coche con el <b>depósito más pequeño</b> posible.',
    unidad: 'litros', nota: SIN, leg: GAS,
    preg: ['Define el valor de una ruta y explica por qué el Dijkstra normal (suma) no sirve.',
      'Adapta Dijkstra: ¿con qué valor empieza el origen, cómo se combina el valor con cada arista y qué se saca de Q?',
      '✏️ Aplica el algoritmo de <b>A2</b> a <b>D2</b> mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿Cuál es el depósito mínimo y por qué ruta?',
      'Demuestra que lo que sale de Q ya es definitivo.'],
    resp: ['<b>1.</b> Valor = el tramo más largo (max). La suma mide los litros totales, que es otra cosa: la ruta de menos litros puede tener un tramo muy largo.',
      '<b>2.</b> A2 empieza en 0; <code>Q.add(n, max(cost, w))</code>; se saca el <b>menor</b>.',
      '<b>5.</b> Alargar un camino nunca baja su máximo: max(cost, w) ≥ cost. Todo lo que queda en Q vale ≥ que lo que sale, y no puede mejorarlo.']
  });
  E('dep1', {
    titulo: 'Moto eléctrica',
    historia: 'Una empresa de alquiler quiere ir con una moto eléctrica del punto <b>S</b> al punto <b>M</b>. Solo puede cargar la batería en los puntos de carga (los nodos), y siempre la carga al 100 %. La tabla da los <b>km</b> entre puntos de carga. La moto necesita una autonomía igual al <b>tramo más largo</b> de la ruta. ¿Cuál es la moto de <b>menor autonomía</b> que puede hacer el viaje?',
    unidad: 'km', nota: SIN,
    preg: ['¿Qué variante de Dijkstra es? Di cómo empieza Q, cómo se combina y qué se saca.',
      '✏️ Aplica el algoritmo de <b>S</b> a <b>M</b> mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿Cuál es la autonomía mínima y por qué ruta?'],
    resp: ['<b>1.</b> Dijkstra con <b>max</b>: S empieza en 0, <code>Q.add(n, max(cost, w))</code>, se saca el <b>menor</b>.']
  });
  E('cam1', {
    titulo: 'Camión y puentes',
    historia: 'Un camión tiene que llevar la máxima carga posible de <b>S</b> a <b>M</b>. Cada carretera tiene un puente que aguanta un peso máximo (en <b>toneladas</b>, en la tabla). La carga que puede pasar por una ruta es la del <b>puente más débil</b>. ¿Cuál es la carga máxima que puede llevar?',
    unidad: 't', nota: SIN,
    preg: ['Define el valor de una ruta. ¿Buscas el mayor o el menor?',
      'Adapta Dijkstra: valor inicial del origen, cómo se combina con cada arista y qué se saca de Q.',
      '✏️ Aplica el algoritmo de <b>S</b> a <b>M</b> mostrando Q y T (empates: orden alfabético). S empieza en +∞ (puedes escribir <code>inf</code>).',
      '✏️ ¿Cuál es la carga máxima y por qué ruta?'],
    resp: ['<b>1.</b> Valor = el puente más débil (min de la ruta). Buscamos el <b>mayor</b> de esos mínimos.',
      '<b>2.</b> S empieza en +∞ (sin puentes no hay límite); <code>Q.add(n, min(cost, w))</code>; se saca el <b>mayor</b>.']
  });
  E('cab1', {
    titulo: 'Cables y caudal',
    historia: 'Una empresa tiene una red de fibra entre sus oficinas. La tabla da la <b>velocidad máxima</b> de cada cable (en <b>Mbps</b>). Un archivo va de la oficina <b>S</b> a la <b>M</b> y viaja a la velocidad del cable <b>más lento</b> de su ruta. ¿Cuál es la máxima velocidad posible?',
    unidad: 'Mbps', nota: SIN,
    preg: ['¿Qué variante de Dijkstra es? Di cómo empieza Q, cómo se combina y qué se saca.',
      '✏️ Aplica el algoritmo de <b>S</b> a <b>M</b> mostrando Q y T (empates: orden alfabético). S empieza en +∞.',
      '✏️ ¿Cuál es la máxima velocidad y por qué ruta va el archivo?'],
    resp: ['<b>1.</b> Dijkstra con <b>min</b> (cuello de botella): S empieza en +∞, <code>Q.add(n, min(cost, w))</code>, se saca el <b>mayor</b>.']
  });
  E('v-depP-cerr', {
    titulo: 'El parcial con una gasolinera cerrada',
    historia: 'Mismo problema del parcial: un coche va de <b>A2</b> a <b>D2</b> y queremos el <b>depósito mínimo</b> (el tramo más largo de la ruta). Pero hoy la gasolinera <b>B3</b> está <b>cerrada</b>: no se puede pasar por ella.',
    unidad: 'litros', nota: SIN, leg: GAS,
    preg: ['¿Qué cambia respecto al problema original?',
      '✏️ Aplica Dijkstra con max de <b>A2</b> a <b>D2</b> sin pasar por B3, mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿Cuál es ahora el depósito mínimo y por qué ruta?'],
    resp: ['<b>1.</b> Solo que B3 no se mete nunca en Q (es como quitarla del grafo). Todo lo demás es igual: empezar en 0, max(cost, w) y sacar el menor.']
  });
  E('v-depP-col', {
    titulo: 'El parcial: llegar a cualquier gasolinera de la columna D',
    historia: 'Mismo mapa y mismo objetivo del parcial (depósito mínimo saliendo de <b>A2</b>), pero ahora basta con llegar a <b>cualquiera</b> de las gasolineras de la columna D: <b>D1</b>, <b>D2</b> o <b>D3</b>.',
    unidad: 'litros', nota: SIN, leg: GAS,
    preg: ['¿Cuándo se para el algoritmo si hay varios destinos posibles?',
      '✏️ Aplica Dijkstra con max desde <b>A2</b> mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿A qué gasolinera llega, con qué depósito y por qué ruta?'],
    resp: ['<b>1.</b> En cuanto sale de Q <b>la primera</b> de las tres: ese valor ya es definitivo y ninguna otra puede salir mejor.']
  });
  E('v-cam-parcial', {
    titulo: 'Camión por el mapa del parcial',
    historia: 'Mismo mapa del parcial, pero ahora cada tramo tiene un puente y el número de la tabla es su límite en <b>toneladas</b>. Un camión va de <b>A2</b> a <b>D2</b> y queremos que lleve la <b>máxima carga</b> posible (la del puente más débil de su ruta).',
    unidad: 't', nota: SIN, leg: GAS,
    preg: ['¿Qué variante de Dijkstra es? Di cómo empieza Q, cómo se combina y qué se saca.',
      '✏️ Aplica el algoritmo de <b>A2</b> a <b>D2</b> mostrando Q y T (empates: orden alfabético). A2 empieza en +∞.',
      '✏️ ¿Cuál es la carga máxima y por qué ruta?'],
    resp: ['<b>1.</b> Dijkstra con <b>min</b>: A2 empieza en +∞, <code>Q.add(n, min(cost, w))</code>, se saca el <b>mayor</b>.']
  });

  /* ---------- Greedy y A* ---------- */
  E('astar1', {
    titulo: 'El GPS',
    historia: 'El navegador de un coche busca la ruta más corta de la ciudad <b>S</b> a la ciudad <b>M</b>. La tabla da los <b>km</b> de cada carretera. Para no explorar todo el mapa, el GPS usa una <b>heurística h(n)</b>: una estimación de los km que faltan desde cada ciudad hasta M (última fila).',
    unidad: 'km', nota: SIN,
    preg: ['¿Qué es f(n) en A*? ¿Por qué se ordena Q por f pero se devuelve g?',
      'Comprueba si h es admisible (h(n) ≤ coste real hasta M) en al menos dos ciudades.',
      '✏️ Aplica A* de <b>S</b> a <b>M</b>: para cada vecino calcula g (km reales) y f = g + h. Muestra Q y T en cada paso (empates: orden alfabético).',
      '✏️ ¿Qué ruta devuelve y cuántos km son?'],
    resp: ['<b>1.</b> f(n) = g(n) + h(n): lo recorrido más lo que estimo que falta. Se ordena por f para ir primero hacia lo prometedor, pero el coste de verdad es g.',
      '<b>2.</b> Por ejemplo: desde D el único camino a M es D–M = 1, y h(D) = 1 ≤ 1 ✓. Desde C, el mínimo a M es 5 y h(C) = 4 ≤ 5 ✓.']
  });
  E('greedy1', {
    titulo: 'El GPS barato',
    historia: 'Otro navegador, más simple, usa <b>búsqueda voraz (greedy)</b>: elige siempre la ciudad que <b>parece</b> más cerca de M según la heurística h, sin tener en cuenta los km ya recorridos. Mismo mapa y misma h que en el ejercicio anterior.',
    unidad: 'km', nota: SIN,
    preg: ['¿Qué valor usa greedy para ordenar Q? ¿Es óptimo?',
      '✏️ Aplica greedy de <b>S</b> a <b>M</b> mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿Qué ruta devuelve y cuántos km recorre de verdad (g)?',
      'Compáralo con A*. ¿Por qué pueden salir rutas distintas?'],
    resp: ['<b>1.</b> f = h(n), solo la estimación. No es óptimo: puede ir hacia algo que parece cerca y luego sale caro.',
      '<b>4.</b> A* tiene en cuenta g (lo ya gastado) y, con h consistente, garantiza la ruta óptima. Greedy no mira g.']
  });
  E('v-wastar', {
    titulo: 'El GPS con prisa',
    historia: 'Para responder más rápido, el GPS da el <b>doble de importancia</b> a la heurística: usa A* ponderado con <code>f = g + 2·h</code>. Mismo mapa y misma h que en el ejercicio 1.',
    unidad: 'km', nota: SIN,
    preg: ['¿Qué se gana y qué se puede perder al multiplicar h por 2?',
      '✏️ Aplica el algoritmo de <b>S</b> a <b>M</b> con f = g + 2·h, mostrando Q y T (empates: orden alfabético).',
      '✏️ ¿Qué ruta devuelve y cuántos km son? ¿Es la misma que con A*?'],
    resp: ['<b>1.</b> Se gana velocidad (explora menos nodos), pero 2·h puede dejar de ser admisible y entonces <b>no se garantiza</b> la ruta óptima.']
  });
})();
