/* ===== Tipos de Dijkstra: cómo saber cuál es (grafo pequeño) + ruta segura + parcial ===== */
Object.assign(GRAPHS, {
  /* grafo pequeño para el depósito (max) */
  gMiniDep: { hgt: 230, nodes: { S: [60, 150], A: [260, 50], M: [460, 150] },
    edges: [['S', 'M', 9], ['S', 'A', 5], ['A', 'M', 5]] },
  /* grafo pequeño para probabilidades (producto) */
  gMiniSeg: { hgt: 300, nodes: { S: [50, 150], A: [200, 45], B: [170, 255], C: [330, 255], M: [470, 150] },
    edges: [['S', 'M', 0.5], ['S', 'A', 0.9], ['A', 'M', 0.9], ['S', 'B', 0.7], ['B', 'C', 0.7], ['C', 'M', 0.7]] },
  /* Ruta de la Seda (ejercicio 3.e01 del profesor) */
  gSeg: { hgt: 400, nodes: { EUR: [45, 90], EGY: [135, 225], PER: [255, 85], ARA: [275, 255], SOM: [330, 360], IND: [405, 185], CHI: [495, 80], JAV: [505, 300] },
    edges: [['EUR', 'EGY', 0.9], ['EUR', 'PER', 0.8], ['EGY', 'PER', 0.9], ['EGY', 'ARA', 0.9], ['EGY', 'SOM', 0.6], ['ARA', 'PER', 0.9], ['ARA', 'SOM', 0.8],
      ['ARA', 'IND', 0.9], ['PER', 'IND', 0.8], ['PER', 'CHI', 0.6], ['IND', 'CHI', 0.9], ['IND', 'SOM', 0.6], ['CHI', 'JAV', 0.9]] }
});
/* el mismo grafo con pesos −ln(p): 0.9 → 0.105 · 0.8 → 0.223 · 0.6 → 0.511 */
GRAPHS.gPprob = { ...GRAPHS.gP, edges: [['A1', 'A2', 0.75], ['A1', 'B1', 0.8], ['B1', 'C1', 0.7], ['C1', 'D1', 0.65], ['D1', 'D2', 0.8], ['A2', 'B2', 0.45], ['B1', 'B2', 0.85], ['B2', 'C2', 0.55], ['C1', 'C2', 0.65],
  ['C2', 'D2', 0.85], ['A2', 'A3', 0.6], ['B2', 'B3', 0.75], ['A3', 'B3', 0.6], ['B3', 'C3', 0.8], ['C2', 'C3', 0.7], ['C3', 'D3', 0.5], ['D2', 'D3', 0.65]] };
GRAPHS.gSegL ={ ...GRAPHS.gSeg, edges: GRAPHS.gSeg.edges.map(([a, b, p]) => [a, b, +(-Math.log(p)).toFixed(3)]) };

(() => {
  const i = LESSONS.findIndex(l => l.id === 'practica-variantes');
  LESSONS.splice(i + 1, 0,
{ id: 'tipos-dijkstra', tema: 3, t: 'Dijkstra: ¿cuál es? (con un grafo pequeño)', sub: 'Ruta segura, depósito y cómo cambia el pseudocódigo',
  learn: `
<p>Lo difícil de estos ejercicios no es hacer Dijkstra: es <b>saber qué Dijkstra te piden</b>. Para eso, haz lo que hace el profesor: <b>inventa un grafo pequeñito</b> (3–5 nodos, dos o tres rutas) y comprueba a mano qué ruta es la buena según el enunciado. Así ves qué operación tienes que usar.</p>

<h3>🔍 El método del grafo pequeño (4 pasos)</h3>
<ol><li><b>Dibuja</b> un grafo de 3–5 nodos con dos o tres rutas distintas de S a M (una corta y otra larga).</li>
<li><b>Calcula a mano</b>, para cada ruta, lo que pide el enunciado: ¿cuántos litros necesito? ¿qué probabilidad tengo de llegar? ¿cuánto peso aguanta?</li>
<li><b>Decide cuál es la mejor ruta</b> según eso, y mira si es la que daría el Dijkstra normal (la de menor suma).</li>
<li>Si no coincide, <b>no es el normal</b>. Mira qué operación te ha dado el número correcto (+, max, min o ·) y si querías el menor o el mayor. Esa es tu variante.</li></ol>

<h3>⛽ Grafo pequeño del parcial (depósito)</h3>
<p>S–M directo = 9 litros · S–A = 5 · A–M = 5. «¿Qué depósito necesito?» = el tramo más largo que tengo que hacer sin repostar.</p>
<div class="tw"><table class="t"><tr><th>Ruta</th><th>Litros totales (suma)</th><th>Depósito que necesito</th></tr>
<tr><td>S → M</td><td><b>9</b> ← la elige el normal</td><td>9</td></tr>
<tr><td>S → A → M</td><td>10</td><td><b>max(5, 5) = 5</b> ← la buena</td></tr></table></div>
<p>El normal elige S → M, pero con esa ruta necesito un depósito de 9. La buena es S → A → M (depósito 5). El número correcto sale con <b>max</b>, y lo quiero <b>pequeño</b> → <code>max(cost, w)</code>, saco el <b>menor</b>, S empieza en <b>0</b>.</p>

<h3>🐫 Grafo pequeño de la ruta segura (probabilidades)</h3>
<p>Cada arista es la probabilidad de no ser asaltado en ese tramo. S–M = 0.5 · S–A–M = 0.9 y 0.9 · S–B–C–M = 0.7, 0.7 y 0.7.</p>
<div class="tw"><table class="t"><tr><th>Ruta</th><th>Suma</th><th>Probabilidad de llegar (producto)</th></tr>
<tr><td>S → M</td><td><b>0.5</b> ← la elige el normal (menor suma)</td><td>0.5</td></tr>
<tr><td>S → A → M</td><td>1.8</td><td><b>0.9 · 0.9 = 0.81</b> ← la buena</td></tr>
<tr><td>S → B → C → M</td><td><b>2.1</b> ← la elegiría «sumar y sacar el mayor»</td><td>0.7³ = 0.343</td></tr></table></div>
<p><b>Sumar no sirve de ninguna forma:</b> con la menor suma te sale la ruta peor (0.5), y con la mayor suma, la más larga (0.343). Para sobrevivir hay que pasar el tramo 1 <b>y</b> el 2 <b>y</b> el 3 → se <b>multiplica</b>. Y quiero la probabilidad <b>grande</b> → <code>cost · p</code>, saco el <b>mayor</b>, S empieza en <b>1</b>.</p>

<h3>📜 Cómo cambia el pseudocódigo</h3>
<p>Es <b>el mismo bucle</b>. Solo tocas <b>tres sitios</b> (en amarillo):</p>
<pre class="ps">dijkstra(graph, start, end) -> cost
  T = {}; Q = [start: <span class="hl">INICIO</span>]
  while not Q.empty:
    node, cost = Q.<span class="hl">pop_MEJOR</span>
    if node in T: continue
    T[node] = cost
    if node == end: return cost
    for n in node.neighbors:
      Q.add(n, <span class="hl">COMBINAR(cost, node.distance(n))</span>)</pre>
<div class="tw"><table class="t"><tr><th>Qué piden</th><th>INICIO</th><th>pop_MEJOR</th><th>COMBINAR(cost, w)</th></tr>
<tr><td>distancia / tiempo total (normal)</td><td>0</td><td>pop_less_cost (menor)</td><td><code>cost + w</code></td></tr>
<tr><td>⛽ depósito mínimo, el peor tramo (parcial)</td><td>0</td><td>pop_less_cost (menor)</td><td><code>max(cost, w)</code></td></tr>
<tr><td>🚚 carga máxima, puente más débil</td><td>+∞</td><td>pop_greater_cost (mayor)</td><td><code>min(cost, w)</code></td></tr>
<tr><td>🐫 ruta más segura, probabilidad</td><td>1</td><td>pop_greater_cost (mayor)</td><td><code>cost · w</code></td></tr></table></div>

<h3>🧮 La forma del profesor para probabilidades: −log y Dijkstra normal</h3>
<p>En vez de cambiar el algoritmo, <b>cambia el grafo</b> y usa el Dijkstra normal tal cual:</p>
<pre class="ps">for each edge e: w'(e) = <span class="hl">−ln(w(e))</span>     # 0.9 → 0.105 · 0.8 → 0.223 · 0.6 → 0.511
cost = dijkstra(graph', start, end)      # el NORMAL: suma y saca el menor
probabilidad = <span class="hl">e^(−cost)</span>                # deshago el cambio</pre>
<ul><li><b>ln</b> convierte el producto en suma: ln(a · b) = ln a + ln b.</li>
<li>El <b>signo menos</b> convierte «el mayor» en «el menor» (ln es creciente).</li>
<li>Como p ≤ 1, −ln(p) ≥ 0: <b>no hay pesos negativos</b>, así que Dijkstra normal vale.</li></ul>
<p>Son tres «teoremas» que usa el profesor: multiplicar todos los pesos por k &gt; 0 no cambia la ruta, el log pasa de producto a suma, y cambiar de signo pasa de máximo a mínimo.</p>

<div class="nb">Grafo pequeño → calculo a mano lo que piden → ¿coincide con la menor suma? Si no: ¿+, max, min o ·? ¿menor o mayor?<br>Depósito = max, menor, 0 · Probabilidad = ·, mayor, 1 (o −ln y Dijkstra normal).</div>
<p class="mut">📎 Ejercicios del profesor del Tema 3: <a href="https://jparisu.github.io/CUNEF_InteligenciaArtificial_MAT/ejercicios/ejercicios.html#category=Tema%203" target="_blank" rel="noopener">todos los ejercicios</a> · <a href="https://jparisu.github.io/CUNEF_InteligenciaArtificial_MAT/ejercicios/material/IA_03_e01_securepath.html" target="_blank" rel="noopener">3.e01 Camino seguro</a></p>`,
  ejemplos: [
    { kind: 'graph', title: 'Ejemplo 1 · Grafo pequeño del depósito con el Dijkstra NORMAL (mal)', graph: 'gMiniDep', mode: 'sum', start: 'S', end: 'M',
      intro: 'Primero mira qué hace el Dijkstra normal (suma) en el grafo pequeño del depósito.',
      outro: 'Elige S → M porque suma 9 &lt; 10. Pero por ahí el tramo más largo es de 9 litros: necesitas un depósito de 9. No es lo que piden.' },
    { kind: 'graph', title: 'Ejemplo 2 · El mismo grafo con la variante max (bien)', graph: 'gMiniDep', mode: 'max', start: 'S', end: 'M',
      intro: 'Ahora con <code>max(cost, w)</code> y sacando el menor. Fíjate en que M entra en Q primero con 9 (directo) y luego con 5 (por A); sale el 5.',
      outro: 'Depósito 5 por S → A → M. Esto es lo que pedía el parcial, solo que en un grafo de 3 nodos.' },
    { kind: 'graph', title: 'Ejemplo 3 · Grafo pequeño de probabilidades con el Dijkstra NORMAL (mal)', graph: 'gMiniSeg', mode: 'sum', start: 'S', end: 'M',
      intro: 'El Dijkstra normal sumando probabilidades.',
      outro: 'Elige S → M (suma 0.5), que solo da un 50 % de llegar sano, mucho peor que S → A → M (81 %). Sumar probabilidades no tiene sentido.' },
    { kind: 'graph', title: 'Ejemplo 4 · El mismo grafo con la variante producto (bien)', graph: 'gMiniSeg', mode: 'prod', start: 'S', end: 'M',
      intro: 'Ahora con <code>cost · p</code>, sacando el <b>mayor</b> y S empezando en <b>1</b>.',
      outro: 'S → A → M con probabilidad 0.81. Esta es la idea de la Ruta de la Seda.' }
  ],
  ex: [
    { id: 'td-cual', kind: 'qa', title: 'Ejercicio 1 · Antes de empezar: ¿qué Dijkstra es?', steps: [
      { type: 'choice', q: 'Ruta de la Seda: cada tramo tiene una probabilidad de NO ser asaltado. Quiero la ruta más segura de Europa a China. ¿Cómo combino?', opts: ['cost · p (producto)', 'cost + p (suma)', 'max(cost, p)', 'min(cost, p)'], ans: 'cost · p (producto)', why: 'Para llegar sano tienes que sobrevivir a un tramo Y al siguiente Y al otro: las probabilidades se multiplican.' },
      { type: 'choice', q: '¿Saco el menor o el mayor de Q?', opts: ['El mayor', 'El menor'], ans: 'El mayor', why: 'Quiero MUCHA probabilidad de llegar. Y como multiplicar por p ≤ 1 nunca sube, el mayor ya es definitivo.' },
      { type: 'choice', q: '¿Con qué valor empieza EUR?', opts: ['1', '0', '+∞'], ans: '1', why: 'Sin haber hecho ningún tramo, la probabilidad de estar sano es 1 (100 %). Con 0, todo producto daría 0.' },
      { type: 'choice', q: 'Forma del profesor: cambio cada p por −ln(p). ¿Por qué después vale el Dijkstra NORMAL?', opts: ['El ln pasa de producto a suma, el menos pasa de mayor a menor, y −ln(p) ≥ 0', 'Porque el ln hace que todo sea entero', 'No vale, hay que usar A*'], ans: 'El ln pasa de producto a suma, el menos pasa de mayor a menor, y −ln(p) ≥ 0', why: 'Maximizar ∏p = minimizar Σ −ln(p). Y no hay pesos negativos porque p ≤ 1.' },
      { type: 'num', q: '−ln(0.9) = ? (3 decimales)', ans: 0.105, tol: 0.0015, why: 'ln(0.9) ≈ −0.105.' },
      { type: 'choice', q: 'El parcial (gasolineras): el depósito tiene que aguantar el tramo más largo de la ruta. ¿Qué variante es?', opts: ['max(cost, w), saco el menor, empieza en 0', 'cost + w, saco el menor', 'min(cost, w), saco el mayor', 'cost · w, saco el mayor'], ans: 'max(cost, w), saco el menor, empieza en 0', why: 'Lo que importa es el peor tramo → max. Lo quiero pequeño → el menor.' }
    ] },
    { id: 'td-seg', kind: 'graph', title: 'Ejercicio 2 · 🐫 Ruta de la Seda: la ruta más segura de EUR a CHI (producto)', graph: 'gSeg', mode: 'prod', start: 'EUR', end: 'CHI',
      intro: 'Ejercicio 3.e01 del profesor. Cada arista es la probabilidad de no ser asaltado en ese tramo. Busca la ruta más segura de <b>EUR</b> a <b>CHI</b>: <code>cost · p</code>, saca el <b>mayor</b>, EUR empieza en <b>1</b>. Empates: orden alfabético.',
      outro: 'EUR → EGY → ARA → IND → CHI = 0.9⁴ ≈ 0.656 (66 %). Fíjate: va por 4 tramos y gana a EUR → PER → CHI (2 tramos, 0.8 · 0.6 = 0.48).' },
    { id: 'td-segL', kind: 'graph', title: 'Ejercicio 3 · 🐫 La misma ruta a la manera del profesor (−ln y Dijkstra normal)', graph: 'gSegL', mode: 'sum', start: 'EUR', end: 'CHI',
      intro: 'El mismo mapa, pero cada probabilidad ya está cambiada por <b>−ln(p)</b>: 0.9 → 0.105, 0.8 → 0.223, 0.6 → 0.511. Ahora es el <b>Dijkstra normal</b>: suma y saca el menor. Al final, la probabilidad es e^(−coste).',
      outro: 'Coste 0.42 por EUR → EGY → ARA → IND → CHI. Probabilidad = e^(−0.42) ≈ 0.66. ¡La misma ruta que con el producto!' },
    { id: 'td-parcial', kind: 'multi', title: 'Ejercicio 4 · ⛽ Tu parcial, como en el examen (adivina tú la variante)',
      intro: `<div class="nb"><p><b>Enunciado (parcial MAT 26/27 · Q1, con mis palabras):</b> vas a cruzar el desierto en coche. El mapa muestra gasolineras unidas por pistas; cada pista lleva los <b>litros</b> que gastas al recorrerla (se puede ir en los dos sentidos). Sales de <b>A2</b> y quieres llegar a <b>D2</b>. Solo puedes repostar en las gasolineras, y allí llenas el depósito entero.</p>
<p>Tienes que alquilar un coche, y cuanto <b>más pequeño</b> sea su depósito, mejor (pesa menos y es más barato). Pero el depósito tiene que dar para la <b>pista más larga</b> de la ruta que elijas. El depósito que necesita una ruta P = (v₀, …, v_k) es:</p>
<p style="text-align:center"><code>dep(P) = max cost(vᵢ, vᵢ₊₁)</code></p>
<p>Buscas la ruta de A2 a D2 que necesite el <b>menor depósito</b>.</p>
<p class="mut">Ejemplo: A2 → B2 → C2 → D2 gasta 11 + 9 + 3 = 23 litros, pero su primera pista ya pide 11 litros, así que dep = max(11, 9, 3) = 11.</p></div>`,
      parts: [
        { kind: 'qa', title: 'a) Antes de calcular nada: ¿qué Dijkstra es?', intro: '__GgP__', steps: [
          { type: 'choice', q: '¿Sirve el Dijkstra normal (sumar litros)?', opts: ['No: la suma mide los litros totales, pero aquí solo importa la pista más larga', 'Sí, es el de siempre', 'No, no vale ningún Dijkstra'], ans: 'No: la suma mide los litros totales, pero aquí solo importa la pista más larga', why: 'El ejemplo del enunciado lo delata: la ruta de 23 litros necesita un depósito de 11. Gastar poco en total no es lo que piden.' },
          { type: 'choice', q: 'Pregunta mágica: llevo una ruta que necesita un depósito de 5 y cruzo una pista de 8 litros. ¿Qué depósito necesito ahora?', opts: ['8', '13', '5', '40'], ans: '8', why: 'El depósito tiene que aguantar la pista más larga: max(5, 8) = 8.' },
          { type: 'choice', q: 'Llevo depósito 5 y cruzo una pista de 3. ¿Y ahora?', opts: ['5', '8', '3', '15'], ans: '5', why: 'max(5, 3) = 5: la pista corta no cambia nada.' },
          { type: 'choice', q: 'Entonces, ¿qué escribo en Q.add(n, …)?', opts: DIJ_OPTS, ans: DIJ_OPTS[1], why: 'Es lo que acabas de hacer: max(lo que llevo, la arista).' },
          { type: 'choice', q: '¿Saco de Q el menor o el mayor?', opts: ['El menor', 'El mayor'], ans: 'El menor', why: 'Quiero el depósito PEQUEÑO. El max es cómo se calcula el depósito de una ruta; el «sacar el menor» es para elegir la mejor ruta.' },
          { type: 'choice', q: '¿Con qué valor empieza A2?', opts: ['0', '1', '+∞'], ans: '0', why: 'Sin haber recorrido ninguna pista, no necesito depósito: 0. Y max(0, w) = w, así que la primera pista funciona bien.' }
        ] },
        { kind: 'graph', title: 'b) Aplícalo de A2 a D2', graph: 'gP', mode: 'max', start: 'A2', end: 'D2',
          intro: 'Ahora haz el Dijkstra con lo que has decidido. Empates: orden alfabético.',
          outro: 'Depósito 6 por A2–A1–B1–B2–B3–C3–C2–D2. El Dijkstra normal iría por A2–B2–C2–D2 (23 litros), pero necesitaría depósito 11.' },
        { kind: 'qa', title: 'c) Resultado y demostración', steps: [
          { type: 'num', q: '¿Cuál es el depósito mínimo (litros)?', ans: 6, why: 'Ruta A2–A1–B1–B2–B3–C3–C2–D2: pistas 5, 4, 3, 5, 4, 6, 3 → max = 6.' },
          { type: 'choice', q: '¿Por qué lo que sale de Q ya es definitivo?', opts: ['Alargar una ruta nunca baja su máximo (max(cost, w) ≥ cost), y todo lo que queda en Q vale igual o más', 'Porque los pesos son enteros', 'Porque el grafo no tiene ciclos'], ans: 'Alargar una ruta nunca baja su máximo (max(cost, w) ≥ cost), y todo lo que queda en Q vale igual o más', why: 'Es la misma demostración que el Dijkstra normal, cambiando «sumar nunca baja» por «el máximo nunca baja».' }
        ] }
      ] },
    { id: 'td-camion', kind: 'multi', title: 'Ejercicio 5 · 🚚 El mismo grafo del parcial, otra variante (adivínala)',
      intro: `<div class="nb"><p><b>Enunciado (estilo examen):</b> el mismo mapa del parcial, pero ahora es una red de pueblos unidos por carreteras. En cada carretera hay un <b>puente</b>, y el número de la arista es el <b>peso máximo (en toneladas)</b> que aguanta ese puente. Se puede ir en los dos sentidos.</p>
<p>Una empresa tiene que llevar mercancía de <b>A2</b> a <b>D2</b> en <b>un solo viaje</b> con un camión, y quiere cargarlo lo <b>máximo posible</b>. Si el camión pesa más de lo que aguanta un puente, el puente se cae, así que la carga de una ruta está limitada por su <b>puente más débil</b>:</p>
<p style="text-align:center"><code>carga(P) = min cost(vᵢ, vᵢ₊₁)</code></p>
<p>Buscas la ruta de A2 a D2 que permita llevar la <b>mayor carga</b>.</p>
<p class="mut">Ejemplo: A2 → B2 → C2 → D2 es la ruta más corta del mapa (11 + 9 + 3), pero su último puente solo aguanta 3 t, así que carga = min(11, 9, 3) = 3.</p></div>`,
      parts: [
        { kind: 'qa', title: 'a) Antes de calcular nada: ¿qué Dijkstra es?', intro: '__GgP__', steps: [
          { type: 'choice', q: '¿Sirve el Dijkstra normal (sumar)?', opts: ['No: sumar toneladas de puentes distintos no significa nada, solo importa el puente más débil', 'Sí, es el de siempre', 'Sí, pero sacando el mayor'], ans: 'No: sumar toneladas de puentes distintos no significa nada, solo importa el puente más débil', why: 'El ejemplo lo delata: la ruta más corta solo deja llevar 3 t.' },
          { type: 'choice', q: 'Pregunta mágica: llevo una ruta en la que puedo cargar 8 t y cruzo un puente que aguanta 5 t. ¿Cuánto puedo cargar ahora?', opts: ['5', '8', '13', '40'], ans: '5', why: 'El puente de 5 t limita todo el viaje: min(8, 5) = 5.' },
          { type: 'choice', q: 'Llevo 8 t y cruzo un puente que aguanta 10 t. ¿Y ahora?', opts: ['8', '10', '18', '2'], ans: '8', why: 'min(8, 10) = 8: un puente fuerte no te deja cargar más de lo que ya te limitaba.' },
          { type: 'choice', q: 'Entonces, ¿qué escribo en Q.add(n, …)?', opts: DIJ_OPTS, ans: DIJ_OPTS[2], why: 'min(lo que llevo, la arista): la carga solo puede bajar o quedarse igual.' },
          { type: 'choice', q: '¿Saco de Q el menor o el mayor?', opts: ['El mayor', 'El menor'], ans: 'El mayor', why: 'Quiero cargar MUCHO. Y como min(cost, w) ≤ cost (alargar nunca sube), el mayor que saco ya no lo puede mejorar nadie.' },
          { type: 'choice', q: '¿Con qué valor empieza A2?', opts: ['+∞', '0', '1'], ans: '+∞', why: 'Sin haber cruzado ningún puente no hay límite: +∞. Si empezaras en 0, min(0, w) = 0 en todas partes y nunca podrías cargar nada.' }
        ] },
        { kind: 'graph', title: 'b) Aplícalo de A2 a D2', graph: 'gP', mode: 'min', start: 'A2', end: 'D2',
          intro: 'Ahora haz el Dijkstra con lo que has decidido. Empates: orden alfabético.',
          outro: 'Carga máxima 6 t por A2–B2–C2–C3–D3–D2: min(11, 9, 6, 10, 7) = 6. La ruta corta (A2–B2–C2–D2) solo deja 3 t y la de arriba (…C1–D1–D2) 4 t.' },
        { kind: 'qa', title: 'c) Resultado y comparación con tu parcial', steps: [
          { type: 'num', q: '¿Cuál es la mayor carga (toneladas) que puede llevar el camión?', ans: 6, why: 'A2–B2–C2–C3–D3–D2: puentes 11, 9, 6, 10, 7 → el más débil es 6.' },
          { type: 'choice', q: 'Con el mismo grafo, tu parcial era «max, saca el menor, empieza en 0». ¿Qué tienen en común las dos variantes?', opts: ['Las dos miran solo UNA arista de la ruta (la peor), no la suma', 'Las dos suman los pesos', 'Las dos sacan el menor de Q'], ans: 'Las dos miran solo UNA arista de la ruta (la peor), no la suma', why: 'Depósito: la pista más LARGA (max), y quiero que sea pequeña → saco el menor. Camión: el puente más DÉBIL (min), y quiero que sea grande → saco el mayor. Son la misma idea dada la vuelta.' },
          { type: 'choice', q: '¿Por qué lo que sale de Q ya es definitivo?', opts: ['Alargar una ruta nunca sube su carga (min(cost, w) ≤ cost), y todo lo que queda en Q vale igual o menos', 'Porque los pesos son positivos', 'Porque el grafo no tiene ciclos'], ans: 'Alargar una ruta nunca sube su carga (min(cost, w) ≤ cost), y todo lo que queda en Q vale igual o menos', why: 'La demostración del Dijkstra normal, dada la vuelta: aquí sacamos el mayor y el min nunca sube.' }
        ] }
      ] },
    { id: 'td-tormenta', kind: 'multi', title: 'Ejercicio 6 · 🌪️ El mismo grafo del parcial, otra variante más (adivínala)',
      intro: `<div class="nb"><p><b>Enunciado (estilo examen):</b> el mismo desierto del parcial, pero ahora hay <b>tormentas de arena</b>. El servicio meteorológico da, para cada pista, la <b>probabilidad de cruzarla sin que te pille una tormenta</b> (las pistas largas son más peligrosas). Las tormentas de pistas distintas son <b>independientes</b>. Se puede ir en los dos sentidos.</p>
<p>Sales de <b>A2</b> y quieres llegar a <b>D2</b> con la <b>mayor probabilidad posible</b> de no encontrarte ninguna tormenta en todo el viaje.</p>
<p class="mut">Ejemplo: A2 → B2 → C2 → D2 tiene pistas con probabilidad 0.45, 0.55 y 0.85.</p></div>`,
      parts: [
        { kind: 'qa', title: 'a) Antes de calcular nada: ¿qué Dijkstra es?', intro: '__GgPprob__', steps: [
          { type: 'choice', q: 'En el ejemplo A2 → B2 → C2 → D2, ¿cuál es la probabilidad de llegar sin tormenta?', opts: ['0.45 · 0.55 · 0.85 ≈ 0.21', '0.45 + 0.55 + 0.85 = 1.85', 'min(0.45, 0.55, 0.85) = 0.45', 'max(0.45, 0.55, 0.85) = 0.85'], ans: '0.45 · 0.55 · 0.85 ≈ 0.21', why: 'Tienes que librarte en la 1ª Y en la 2ª Y en la 3ª, y son independientes: se multiplican. La suma da 1.85, que ni siquiera es una probabilidad.' },
          { type: 'choice', q: 'Pregunta mágica: llevo una ruta con probabilidad 0.6 y cruzo una pista de 0.5. ¿Qué probabilidad tengo ahora?', opts: ['0.3', '0.5', '0.6', '1.1'], ans: '0.3', why: '0.6 · 0.5 = 0.3. Fíjate: NO es el min (0.5). Cada pista te quita un poco más, no solo la peor.' },
          { type: 'choice', q: 'Entonces, ¿qué escribo en Q.add(n, …)?', opts: DIJ_OPTS, ans: DIJ_OPTS[3], why: 'cost · p: multiplico lo que llevo por la probabilidad de la pista.' },
          { type: 'choice', q: '¿Saco de Q el menor o el mayor?', opts: ['El mayor', 'El menor'], ans: 'El mayor', why: 'Quiero MUCHA probabilidad. Y como p ≤ 1, multiplicar nunca sube: el mayor que saco ya es definitivo.' },
          { type: 'choice', q: '¿Con qué valor empieza A2?', opts: ['1', '0', '+∞'], ans: '1', why: 'Sin haber cruzado nada, la probabilidad de estar a salvo es 1 (100 %). Con 0, todos los productos darían 0.' },
          { type: 'choice', q: 'Truco del profesor: si cambio cada p por −ln(p), ¿qué Dijkstra hago?', opts: ['El normal: sumo y saco el menor, empezando en 0', 'Max, saco el menor', 'Producto, saco el mayor'], ans: 'El normal: sumo y saco el menor, empezando en 0', why: 'ln(a·b) = ln a + ln b, y el − da la vuelta a mayor/menor. Al final, la probabilidad es e^(−coste).' }
        ] },
        { kind: 'graph', title: 'b) Aplícalo de A2 a D2', graph: 'gPprob', mode: 'prod', start: 'A2', end: 'D2',
          intro: 'Ahora haz el Dijkstra con lo que has decidido. Empates: orden alfabético.',
          outro: 'Probabilidad ≈ 0.238 por A2–A1–B1–B2–C2–D2: 0.75 · 0.8 · 0.85 · 0.55 · 0.85. Por arriba (…C1–D1–D2) da 0.218 y la directa A2–B2–C2–D2 da 0.210.' },
        { kind: 'qa', title: 'c) Resultado y comparación', steps: [
          { type: 'num', q: '¿Cuál es la mayor probabilidad de llegar sin tormenta? (3 decimales)', ans: 0.238, tol: 0.001, why: '0.75 · 0.8 · 0.85 · 0.55 · 0.85 = 0.238425.' },
          { type: 'choice', q: 'Con el mismo mapa: parcial (max, saca el menor), camión (min, saca el mayor) y tormentas (producto, saca el mayor). ¿Qué decide qué pones en Q.add?', opts: ['Cómo se calcula el valor de UNA ruta (la peor pista, el puente más débil, o todas multiplicadas)', 'Si te piden el menor o el mayor', 'El tamaño del grafo'], ans: 'Cómo se calcula el valor de UNA ruta (la peor pista, el puente más débil, o todas multiplicadas)', why: 'Q.add = cómo vale una ruta. Sacar menor/mayor = qué te piden. Valor inicial = el neutro (0 para suma y max, +∞ para min, 1 para producto).' }
        ] }
      ] }
  ] });
})();
