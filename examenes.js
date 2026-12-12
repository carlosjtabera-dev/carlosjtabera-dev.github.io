/* ===== EXÁMENES DE OTROS AÑOS (Temas 3 y 4) =====
   Preguntas de exámenes finales y extraordinarios de cursos anteriores, redactadas de nuevo y con los dibujos rehechos. */
(() => {
  const ex = (cuando, titulo, cuerpo, preg) => `<div class="enun"><p class="mut">📌 ${cuando}</p><p><b>${titulo}.</b></p>${cuerpo}
<p><b>Preguntas</b></p><ol>${preg.map(p => `<li>${p}</li>`).join('')}</ol></div>`;
  const VF = ['Verdadero', 'Falso'];
  const prop = LESSONS.find(l => l.id === 'propuestos3').ex;
  /* papel = en el examen no te dan el grafo: hay que montarlo a partir del plano/mapa.
     En modo examen se esconden el grafo del enunciado y los Dijkstra/A* hasta que lo hayas dibujado. */
  const tapa = s => s.replace(/(<p>(?:(?!<p[ >])[\s\S])*?<\/p>)?\s*(__G\w+__)\s*(<p class="mut">(?:(?!<p[ >])[\s\S])*?<\/p>)?/,
    m => `<div class="rxg"><button class="rxgb">✍️ En el examen el grafo no te lo dan: móntalo en papel con el plano y luego ábrelo para comprobar</button><div class="rxgi">${m}</div></div>`);
  const ya = (id, nuevo, cuando, papel) => {
    const e = prop.find(x => x.id === id);
    return { ...e, id: nuevo, title: `${cuando.replace(/ \(.*\)$/, '')} · ${e.title.replace(/^Ejercicio \d+ · /, '')}`, papel: !!papel,
      intro: `<p class="nb">📌 <b>${cuando}</b>. Esta pregunta es igual que un ejercicio propuesto del tema, así que tienes aquí el mismo ejercicio resuelto.</p>${papel ? tapa(e.intro) : e.intro}` };
  };

  /* ---------- grafos ---------- */
  Object.assign(GRAPHS, {
    gHeT: { directed: true, w: 540, hgt: 300,
      nodes: { A: [40, 150], B: [150, 85], C: [150, 215], D: [270, 35], E: [270, 150], F: [270, 265], G: [390, 85], H: [390, 215], I: [500, 150] },
      edges: [['A', 'B', 2], ['A', 'C', 5], ['B', 'D', 9], ['B', 'E', 5], ['C', 'E', 3], ['C', 'F', 2], ['D', 'G', 2], ['E', 'G', 8], ['E', 'H', 5], ['G', 'H', 1], ['H', 'G', 1], ['F', 'H', 10], ['G', 'I', 3], ['H', 'I', 5]] },
    gTer: { w: 670, hgt: 385,
      nodes: { A: [50, 192], B1: [145, 141], P1: [145, 243], P2: [240, 91], B2: [240, 192], R1: [240, 294], B3: [335, 40], R2: [335, 141], B4: [335, 243], R3: [335, 344], B5: [430, 91], P3: [430, 192], R4: [430, 294], P4: [525, 141], B6: [525, 243], Z: [620, 192] },
      edges: [['A', 'P1', 3], ['A', 'B1', 4], ['B1', 'P1', 4], ['B1', 'B2', 9], ['B1', 'P2', 4], ['P1', 'R1', 7], ['P1', 'B2', 4], ['P2', 'B2', 4], ['P2', 'R2', 7], ['P2', 'B3', 4], ['B2', 'R1', 8], ['B2', 'B4', 9], ['B2', 'R2', 8], ['R1', 'R3', 2], ['R1', 'B4', 8], ['B3', 'R2', 8], ['B3', 'B5', 9], ['R2', 'B4', 8], ['R2', 'P3', 7], ['R2', 'B5', 8], ['B4', 'R3', 8], ['B4', 'R4', 8], ['B4', 'P3', 4], ['R3', 'R4', 2], ['B5', 'P3', 4], ['B5', 'P4', 4], ['P3', 'R4', 7], ['P3', 'B6', 4], ['P3', 'P4', 3], ['R4', 'B6', 8], ['P4', 'B6', 4], ['P4', 'Z', 3], ['B6', 'Z', 4]] }
  });

  /* ---------- dibujos ---------- */
  const TER = { A: 'P', B1: 'F', P1: 'P', P2: 'P', B2: 'F', R1: 'R', B3: 'F', R2: 'R', B4: 'F', R3: 'R', B5: 'F', P3: 'P', R4: 'R', P4: 'P', B6: 'F', Z: 'P' };
  const terFig = () => {
    const G = GRAPHS.gTer.nodes, col = { P: '#ffffff', F: '#d4efcc', R: '#cfe3fa' }, ico = { P: '', F: '🌲', R: '🌊' };
    let s = '<svg viewBox="0 0 680 400" style="max-width:600px;width:100%">';
    for (const n in G) {
      const [x, y] = G[n], r = 58, pts = [0, 60, 120, 180, 240, 300].map(a => `${x + r * Math.cos(a * Math.PI / 180)},${y + 12 + r * 0.88 * Math.sin(a * Math.PI / 180)}`).join(' ');
      const t = TER[n];
      s += `<polygon points="${pts}" fill="${col[t]}" stroke="#555" stroke-width="1.5"/><text x="${x}" y="${y + 8}" text-anchor="middle" style="font:700 15px system-ui;fill:#222">${n === 'A' || n === 'Z' ? n : ico[t]}</text>${n === 'A' || n === 'Z' ? '' : `<text x="${x}" y="${y + 32}" text-anchor="middle" style="font:600 12px system-ui;fill:#666">${n}</text>`}`;
    }
    return s + '</svg>';
  };
  const costeTer = `<div class="tw"><table class="t enun" style="max-width:380px"><tr><th><small>de ↓ a →</small></th><th>Pradera</th><th>🌲 Bosque</th><th>🌊 Río</th></tr>
<tr><th>Pradera</th><td>3</td><td>4</td><td>7</td></tr><tr><th>🌲 Bosque</th><td>4</td><td>9</td><td>8</td></tr><tr><th>🌊 Río</th><td>7</td><td>8</td><td>2</td></tr></table></div>`;
  const peonesFig = () => {
    const W = ['b5', 'b4', 'd3', 'e3', 'f1'], B = ['b6', 'd6', 'e5', 'f4'];
    let h = '<div class="tw"><table class="t enun" style="max-width:360px;table-layout:fixed;text-align:center">';
    for (let r = 8; r >= 1; r--) {
      h += `<tr><th style="width:22px">${r}</th>`;
      for (const c of 'abcdefgh') {
        const sq = c + r, dark = ('abcdefgh'.indexOf(c) + r) % 2 === 0;
        h += `<td style="background:${dark ? '#8aa0d0' : '#eef0f6'};font-size:24px;line-height:1;padding:4px 0;color:#111">${W.includes(sq) ? '♙' : B.includes(sq) ? '♟' : ''}</td>`;
      }
      h += '</tr>';
    }
    return h + `<tr><th></th>${[...'abcdefgh'].map(c => `<th>${c}</th>`).join('')}</tr></table></div><p class="mut">♙ blancas (suben) · ♟ negras (bajan).</p>`;
  };
  const c4Fig = () => {
    const R = ['OXX...X', 'XXX...O', 'OXO...X', 'XOXO..X', 'OOXOO.O', 'OOOXXXO'];
    let s = '<svg viewBox="0 0 300 290" style="max-width:300px;width:100%"><rect x="0" y="0" width="300" height="290" rx="10" fill="#2b4fc4"/>';
    R.forEach((row, i) => [...row].forEach((ch, j) => { s += `<circle cx="${25 + j * 42}" cy="${25 + i * 40}" r="17" fill="${ch === 'X' ? '#e53935' : ch === 'O' ? '#fdd835' : '#fff'}"/>${ch !== '.' ? `<text x="${25 + j * 42}" y="${30 + i * 40}" text-anchor="middle" style="font:700 13px system-ui;fill:#222">${ch}</text>` : ''}`; }));
    for (let j = 0; j < 7; j++) s += `<text x="${25 + j * 42}" y="282" text-anchor="middle" style="font:700 13px system-ui;fill:#fff">${j + 1}</text>`;
    return s + '</svg><p class="mut">Rojo = X (tú) · Amarillo = O (el rival). Las columnas 4, 5 y 6 no están llenas.</p>';
  };
  const pila = M => `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${M.map((m, i) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#f7d36b;border:2px solid #b8901d;font-weight:800;color:#222">${m}</span>${i === 0 ? '<small style="align-self:center;color:#888">← arriba</small>' : ''}`).join('')}</div>`;
  const reglasPC = '<p class="mut"><b>Reglas de PCoins:</b> hay una pila de monedas con valores. Por turnos, cada jugador coge <b>1 o 2 monedas de arriba</b> de la pila (si solo queda una, coge esa). Se acaba cuando no quedan monedas. Cada uno suma el valor de sus monedas y quiere tener el máximo. En los árboles, <b>A:2</b> significa «A coge 2 monedas».</p>';

  /* ---------- árboles ---------- */
  const T_PC0 = ["max", [["min", [["max", [["min", [["max", [["min", [8], ["B:1"]], 16], ["A:1", "A:2"]], ["max", [11], ["A:1"]]], ["B:1", "B:2"]], ["min", [["max", [14], ["A:1"]], 6], ["B:1", "B:2"]]], ["A:1", "A:2"]], ["max", [["min", [["max", [12], ["A:1"]], 4], ["B:1", "B:2"]], ["min", [9], ["B:1"]]], ["A:1", "A:2"]]], ["B:1", "B:2"]], ["min", [["max", [["min", [["max", [13], ["A:1"]], 5], ["B:1", "B:2"]], ["min", [10], ["B:1"]]], ["A:1", "A:2"]], ["max", [["min", [7], ["B:1"]], 15], ["A:1", "A:2"]]], ["B:1", "B:2"]]], ["A:1", "A:2"]];
  const T_PC0h1 = ["max", [["min", [1, 1], ["B:1", "B:2"]], ["min", [2, 2], ["B:1", "B:2"]]], ["A:1", "A:2"]];
  const T_PC0h2 = ["max", [["min", [0, -2], ["B:1", "B:2"]], ["min", [0, -3], ["B:1", "B:2"]]], ["A:1", "A:2"]];
  const T_PCA = ["max", [["min", [["max", [["min", [["max", [11], ["A:1"]], 4], ["B:1", "B:2"]], ["min", [8], ["B:1"]]], ["A:1", "A:2"]], ["max", [["min", [5], ["B:1"]], 12], ["A:1", "A:2"]]], ["B:1", "B:2"]], ["min", [["max", [["min", [6], ["B:1"]], 13], ["A:1", "A:2"]], ["max", [9], ["A:1"]]], ["B:1", "B:2"]]], ["A:1", "A:2"]];
  const T_PCB = ["max", [["min", [["max", [3, 7], ["A:1", "A:2"]], ["max", [1, 8], ["A:1", "A:2"]]], ["B:1", "B:2"]], ["min", [["max", [3, 10], ["A:1", "A:2"]], ["max", [2, 3], ["A:1", "A:2"]]], ["B:1", "B:2"]]], ["A:1", "A:2"]];
  const T_PCM = ["max", [["chance", [["max", [["chance", [11, 4], [0.4, 0.6]], 8], ["cojo 1", "cojo 2"]], ["max", [5, 12], ["cojo 1", "cojo 2"]]], [0.4, 0.6]], ["chance", [["max", [6, 13], ["cojo 1", "cojo 2"]], 9], [0.4, 0.6]]], ["cojo 1", "cojo 2"]];

  /* =====================================================================
     TEMA 3
     ===================================================================== */
  const EX3 = [
    { id: 'e3-terreno', kind: 'multi', papel: true, title: 'Final MAT 23/24 · Q2 · Terreno con ríos y bosques',
      intro: ex('Examen final A-MAT 2023/24 · Q2 (3.5 pt)', 'Terreno con ríos y bosques', `<p>Hay que cruzar un terreno dividido en casillas hexagonales de tres tipos: <b>pradera</b> (blanco), <b>bosque</b> 🌲 y <b>río</b> 🌊. Solo te mueves a una casilla vecina, y lo que cuesta (en horas) depende del tipo de casilla <b>de la que sales</b> y <b>a la que entras</b>. A y Z son pradera.</p>${terFig()}${costeTer}
<p class="mut">Ejemplo: de pradera a pradera, 3 h; de pradera a bosque, 4 h; seguir por el río, 2 h. Las etiquetas pequeñas (B1, P1, R1…) son solo para nombrar las casillas.</p>`,
        ['¿Cuál es el tiempo mínimo para ir de A a Z?', 'Demuestra que no hay ningún camino más corto.', '<b>Extra:</b> encuentra todos los caminos óptimos.']),
      parts: [
        { kind: 'qa', title: 'a) Montar el grafo', steps: [
          { type: 'choice', q: '¿Qué es un nodo y qué es una arista?', opts: ['Nodo = casilla; arista = pasar a una casilla vecina, con el coste de la tabla', 'Nodo = tipo de terreno', 'Nodo = cada fila de la tabla'], ans: 'Nodo = casilla; arista = pasar a una casilla vecina, con el coste de la tabla' },
          { type: 'choice', q: '¿Hace falta un grafo dirigido?', opts: ['No: la tabla es simétrica (pradera→río = río→pradera = 7…), así que cada arista cuesta lo mismo en los dos sentidos', 'Sí, siempre', 'Sí, porque los ríos tienen corriente'], ans: 'No: la tabla es simétrica (pradera→río = río→pradera = 7…), así que cada arista cuesta lo mismo en los dos sentidos' },
          { type: 'num', q: 'Arista P1 (pradera) – R1 (río): ¿cuánto pesa?', ans: 7 },
          { type: 'num', q: 'Arista R1 – R3 (los dos río): ¿cuánto pesa?', ans: 2 },
          { type: 'choice', q: '¿Qué algoritmo da el mínimo seguro?', opts: ['Dijkstra (pesos distintos y positivos)', 'BFS (cuenta casillas)', 'DFS'], ans: 'Dijkstra (pesos distintos y positivos)', why: 'BFS minimiza el número de casillas, no las horas.' }
        ] },
        { kind: 'graph', title: 'b) Dijkstra de A a Z', graph: 'gTer', mode: 'sum', start: 'A', end: 'Z',
          intro: 'Cada casilla es un nodo y cada arista ya lleva su coste de la tabla. Empates: orden alfabético.' },
        { kind: 'qa', title: 'c) Resultado y extra', steps: [
          { type: 'num', q: 'Tiempo mínimo de A a Z (horas)', ans: 26 },
          { type: 'choice', q: '¿Cuántos caminos óptimos hay?', opts: ['2', '1', '3'], ans: '2', why: 'A → P1 → R1 → R3 → R4 → B6 → Z = 3 + 7 + 2 + 2 + 8 + 4 = 26 (bajando por el río) y A → P1 → B2 → B4 → P3 → P4 → Z = 3 + 4 + 9 + 4 + 3 + 3 = 26 (por el centro).' },
          { type: 'choice', q: '¿Cómo se demuestra que no hay nada más corto?', opts: ['Dijkstra saca Z con 26 y todo lo que queda en Q vale ≥ 26; como los pesos son positivos, ningún camino puede bajar de ahí', 'Porque tiene pocas casillas', 'Probando los dos caminos'], ans: 'Dijkstra saca Z con 26 y todo lo que queda en Q vale ≥ 26; como los pesos son positivos, ningún camino puede bajar de ahí' },
          { type: 'choice', q: 'Para encontrar TODOS los óptimos con Dijkstra…', opts: ['guarda todos los padres que empatan (no solo el primero) y reconstruye todos los caminos desde Z', 'repite Dijkstra con otro orden', 'no se puede'], ans: 'guarda todos los padres que empatan (no solo el primero) y reconstruye todos los caminos desde Z', why: 'Aquí Z llega con 26 desde P4 (23 + 3) y desde B6 (22 + 4): son los dos caminos.' }
        ] }
      ] },

    { id: 'e3-test-heur', kind: 'multi', title: 'Final ECOMAT 23/24 · Test · Heurísticas en un grafo',
      intro: ex('Examen final A-ECOMAT 2023/24 · Test 2 (1.8 pt)', 'Test de heurísticas', `<p>En este grafo <b>dirigido</b> buscamos caminos de <b>A</b> a <b>I</b>. Entre G y H hay arista en los dos sentidos (peso 1).</p>__GgHeT__
<p>Heurísticas a analizar (cada una: <b>a</b> no admisible ni consistente · <b>b</b> admisible y no consistente · <b>c</b> admisible y consistente):</p>
<ul><li>a(n) = 1 para todo n</li><li>b(n) = nº mínimo de aristas de n a I</li><li>c(n) = 2 · (nº mínimo de aristas de n a I)</li>
<li>d: A 11 · B 10 · C 9 · D 7 · E 6 · F 5 · G 3 · H 2 · I 0</li><li>e(n) = distancia alfabética de n a I (I − H = 1, …, I − A = 8)</li></ul>`,
        ['¿Cuánto mide el camino más corto de A a I? (16, 17 o 18)', 'Clasifica a(n).', 'Clasifica b(n).', 'Clasifica c(n).', 'Clasifica d(n).', 'Clasifica e(n).']),
      parts: [
        { kind: 'graph', title: '1) Camino más corto de A a I', graph: 'gHeT', mode: 'sum', start: 'A', end: 'I',
          intro: 'Dijkstra normal (grafo dirigido: solo puedes ir en el sentido de la flecha).' },
        { kind: 'qa', title: '2) Clasificar las heurísticas', steps: [
          { type: 'num', q: 'Camino más corto de A a I', ans: 16, why: 'A → B → D → G → I = 2 + 9 + 2 + 3 = 16.' },
          { type: 'choice', q: 'Para comparar con h*, calcula h* (lo real hasta I). ¿Cuánto vale h*(D)?', opts: ['5', '7', '2'], ans: '5', why: 'D → G → I = 2 + 3. (h*: A 16, B 14, C 12, D 5, E 9, F 14, G 3, H 4, I 0.)' },
          { type: 'choice', q: 'a(n) = 1 para todo n', opts: ['a) No admisible ni consistente', 'b) Admisible y no consistente', 'c) Admisible y consistente'], ans: 'a) No admisible ni consistente', why: 'a(I) = 1 > h*(I) = 0: ya en el objetivo se pasa. Sin admisibilidad tampoco hay consistencia (además h(objetivo) debe ser 0).' },
          { type: 'choice', q: 'b(n) = nº mínimo de aristas hasta I', opts: ['a) No admisible ni consistente', 'b) Admisible y no consistente', 'c) Admisible y consistente'], ans: 'c) Admisible y consistente', why: 'Toda arista pesa ≥ 1 y entre vecinos el nº de aristas cambia como mucho en 1.' },
          { type: 'choice', q: 'c(n) = 2 · (nº mínimo de aristas)', opts: ['a) No admisible ni consistente', 'b) Admisible y no consistente', 'c) Admisible y consistente'], ans: 'c) Admisible y consistente', why: 'Ojo, la arista G–H pesa 1, pero G y H están los dos a 1 arista de I, así que ahí c no baja. En las demás aristas c baja como mucho 2 y pesan ≥ 2. Comprobado arista a arista: se cumple h(n) ≤ w + h(m) en todas.' },
          { type: 'choice', q: 'd: A 11, B 10, C 9, D 7, E 6, F 5, G 3, H 2, I 0', opts: ['a) No admisible ni consistente', 'b) Admisible y no consistente', 'c) Admisible y consistente'], ans: 'a) No admisible ni consistente', why: 'd(D) = 7 > h*(D) = 5: se pasa. Y falla la consistencia en D → G: 7 > 2 + 3.' },
          { type: 'choice', q: 'e(n) = distancia alfabética a I', opts: ['a) No admisible ni consistente', 'b) Admisible y no consistente', 'c) Admisible y consistente'], ans: 'b) Admisible y no consistente', why: 'Nunca supera h* (por ejemplo e(D) = 5 = h*(D)), pero en C → F: e(C) = 6 > 2 + e(F) = 2 + 3 = 5. También D → G: 5 > 2 + 2.' }
        ] }
      ] },

    { id: 'e3-test-vf', kind: 'qa', title: 'Final ECOMAT 24/25 · Test · Verdadero o falso de búsqueda',
      intro: ex('Examen final A-ECOMAT 2024/25 · Test 1 (preguntas del Tema 3)', 'Verdadero o falso', '<p>Una afirmación solo es <b>verdadera</b> si se cumple <b>en todos los casos</b>. Si falla en alguno, es falsa.</p>', ['Responde cada afirmación.']),
      steps: [
        { type: 'choice', q: 'Un grafo es una representación de un mapa.', opts: VF, ans: 'Falso', why: 'Un mapa se puede representar con un grafo, pero un grafo representa cualquier relación (estados, personas, jarras…).' },
        { type: 'choice', q: 'Un árbol es cualquier grafo dirigido.', opts: VF, ans: 'Falso', why: 'Un árbol es conexo y sin ciclos. Un grafo dirigido puede tener ciclos.' },
        { type: 'choice', q: 'Si en un problema de búsqueda existe alguna solución, siempre existe una solución óptima.', opts: VF, ans: 'Falso', why: 'Con un ciclo negativo puedes bajar el coste sin fin, y en un grafo infinito puede no haber mínimo.' },
        { type: 'choice', q: 'Si existe alguna solución, la búsqueda en anchura siempre encuentra una.', opts: VF, ans: 'Verdadero', why: 'BFS va por niveles: la solución está a un número finito de pasos y acabará llegando a ese nivel.' },
        { type: 'choice', q: 'La búsqueda exhaustiva se basa en buscar todas las posibles soluciones.', opts: VF, ans: 'Verdadero' },
        { type: 'choice', q: 'La búsqueda en anchura siempre garantiza encontrar la solución óptima.', opts: VF, ans: 'Falso', why: 'Solo si todas las aristas cuestan lo mismo: BFS minimiza el número de pasos, no el coste.' },
        { type: 'choice', q: 'Una heurística es consistente siempre que la función de coste es no negativa.', opts: VF, ans: 'Falso', why: 'La consistencia depende de h: h(n) ≤ c(n, m) + h(m). Con costes positivos puedes inventarte una h que se pase.' },
        { type: 'choice', q: 'La heurística h(n) = 0 es consistente.', opts: VF, ans: 'Verdadero', why: '0 ≤ c(n, m) + 0 porque los costes son ≥ 0, y h(objetivo) = 0.' },
        { type: 'choice', q: 'A* siempre encuentra el camino óptimo con la heurística h(n) = 0.', opts: VF, ans: 'Verdadero', why: 'Con h = 0, A* es exactamente Dijkstra.' },
        { type: 'choice', q: 'Una búsqueda que ordena por f(n) = 2·g(n) + h(n) encontrará la solución más rápido que A*.', opts: VF, ans: 'Falso', why: 'Pesar más g la acerca a Dijkstra: en general explora más, no menos. No es cierto en todos los casos.' },
        { type: 'choice', q: 'Ordenando por f(n) = 2·g(n) + h(n) con h(n) = 0 se encuentra la solución óptima.', opts: VF, ans: 'Verdadero', why: 'f = 2·g ordena los nodos igual que g: es Dijkstra.' }
      ] },

    { id: 'e3-teoria', kind: 'qa', title: 'Extras de varios exámenes · Teoría de Dijkstra y heurísticas',
      intro: ex('Preguntas extra de los finales ECOMAT 23/24 y MAT 24/25 y del extraordinario ECOMAT 23/24', 'Demostraciones cortas', '<p>Preguntas de teoría que suelen caer como apartado extra.</p>',
        ['Demuestra que admisibilidad <b>no</b> implica consistencia.', 'Demuestra que consistencia <b>sí</b> implica admisibilidad.', '¿Funciona Dijkstra con alguna arista negativa? ¿Da la misma solución si sumas un mismo valor a todas las aristas?', 'Escribe Dijkstra de la forma más eficiente y calcula su complejidad.']),
      steps: [
        { type: 'choice', q: 'Admisible ⇏ consistente. ¿Qué contraejemplo vale?', opts: ['S→A 1, S→B 1, A→C 1, B→C 2, C→G 3 con h(S)=2, h(A)=4, h(B)=1, h(C)=0, h(G)=0', 'Cualquier grafo con h = 0', 'Un grafo con aristas negativas'], ans: 'S→A 1, S→B 1, A→C 1, B→C 2, C→G 3 con h(S)=2, h(A)=4, h(B)=1, h(C)=0, h(G)=0', why: 'h* vale S 5, A 4, B 5, C 3, G 0: h nunca se pasa (admisible). Pero h(A) = 4 > c(A, C) + h(C) = 1 + 0: no es consistente. Lo tienes dibujado en el propuesto 16.' },
        { type: 'order', q: 'Consistente ⇒ admisible. Ordena la demostración (por inducción en el nº de aristas del camino óptimo de n al objetivo):', items: ['Caso base: si n es el objetivo, h(n) = 0 = h*(n)', 'Supón que se cumple h(m) ≤ h*(m) para los nodos a k aristas del objetivo', 'Sea n a k + 1 aristas y m el siguiente nodo de su camino óptimo: h*(n) = c(n, m) + h*(m)', 'Por consistencia, h(n) ≤ c(n, m) + h(m) ≤ c(n, m) + h*(m) = h*(n)'] },
        { type: 'choice', q: '¿Funciona Dijkstra con una arista negativa?', opts: ['No en general: cierra un nodo creyendo que ya es definitivo y una arista negativa posterior podría mejorarlo', 'Sí, siempre', 'Solo si el grafo es dirigido'], ans: 'No en general: cierra un nodo creyendo que ya es definitivo y una arista negativa posterior podría mejorarlo', why: 'Contraejemplo: S→A 2, S→B 3, B→A −2. Dijkstra cierra A con 2, pero S → B → A cuesta 1.' },
        { type: 'choice', q: 'Si sumas la misma constante k a todas las aristas, ¿Dijkstra da el mismo camino?', opts: ['No: un camino de n aristas sube n·k, así que se penaliza a los caminos con más aristas', 'Sí: el orden no cambia', 'Solo si k es negativo'], ans: 'No: un camino de n aristas sube n·k, así que se penaliza a los caminos con más aristas', why: 'Ejemplo: A→B 10 directo frente a A→C→B 4 + 4 = 8. Sumando 5: 15 frente a 9 + 9 = 18. Ahora gana el directo.' },
        { type: 'choice', q: 'Implementación eficiente de Dijkstra', opts: ['Cola de prioridad (montículo) con (distancia, nodo); sacar el mínimo, si ya está cerrado ignorarlo; relajar sus vecinos metiendo (d + w, vecino)', 'Recorrer todos los nodos en cada paso buscando el mínimo', 'Una pila'], ans: 'Cola de prioridad (montículo) con (distancia, nodo); sacar el mínimo, si ya está cerrado ignorarlo; relajar sus vecinos metiendo (d + w, vecino)' },
        { type: 'choice', q: 'Complejidad con montículo binario', opts: ['O((V + E) · log V)', 'O(V²) siempre', 'O(V + E)'], ans: 'O((V + E) · log V)', why: 'Cada arista mete como mucho un elemento en el montículo (E inserciones) y cada nodo se saca una vez: cada operación cuesta O(log V). Lo tienes desarrollado en la lección «Demostración y complejidad».' }
      ] },

    ya('p3-11', 'e3-hex', 'Final MAT 25/26 · Q3 (4 pt)', true),
    ya('p3-1', 'e3-tesoro', 'Final MAT 24/25 · Q1 (3.5 pt)', true),
    ya('p3-9', 'e3-grafo', 'Extraordinario MAT 23/24 · Q3 (3 pt)'),
    ya('p3-6', 'e3-cafe', 'Final ECOMAT 23/24 · Q1 (3 pt)', true),
    ya('p3-7', 'e3-jarras', 'Extraordinario ECOMAT 23/24 · Q3 (4 pt)'),
    ya('p3-3', 'e3-banos', 'Final ECOMAT 24/25 · Q1 (3 pt)'),
    ya('p3-16', 'e3-limites', 'Extraordinario MAT 23/24 · Extra')
  ];

  /* =====================================================================
     TEMA 4
     ===================================================================== */
  const EX4 = [
    { id: 'e4-pc-heur', kind: 'multi', title: 'Final MAT 25/26 · Q2 · PCoins y sus heurísticas',
      intro: ex('Examen final A-MAT 2025/26 · Q2 (4 pt)', 'PCoins y sus heurísticas', `${reglasPC}
<p>Un estado es (M, CA, CB, jugador): M = monedas que quedan, CA y CB = lo que llevan A (MAX) y B (MIN). Dos heurísticas: <b>h1 = CA</b> y <b>h2 = CA − CB</b>. Estado inicial S0 (empieza A):</p>${pila([1, 1, 2, 3, 5, 8])}`,
        ['Usa Minimax (completo) para saber la jugada óptima de A en S0.', 'Minimax con profundidad 2 y h1 desde S0: jugada de A y valor de la raíz.', 'Lo mismo con h2.', 'Propón una heurística h3 mejor: busca un estado donde, con profundidad 2, h1 y h2 elijan mal y h3 bien.']),
      parts: [
        { kind: 'tree', title: 'a) Minimax completo (hojas = monedas finales de A)', tree: T_PC0, gap: 58,
          intro: 'Cada hoja es lo que acaba sumando A. Total de la pila = 20, así que maximizar CA es lo mismo que maximizar CA − CB. Resuelve de abajo arriba (los nodos con un solo hijo son jugadas obligadas).' },
        { kind: 'qa', title: 'a) Conclusión', steps: [
          { type: 'choice', q: '¿Qué debe hacer A en S0?', opts: ['Coger 2 monedas: acaba con 10 (empate 10–10)', 'Coger 1 moneda: acaba con 10', 'Da igual'], ans: 'Coger 2 monedas: acaba con 10 (empate 10–10)', why: 'Coger 1 lleva a 9 (B se lleva 11); coger 2 lleva a 10.' }
        ] },
        { kind: 'tree', title: 'b) Profundidad 2 con h1 = CA', tree: T_PC0h1, gap: 110,
          intro: 'Juega A y luego B; ahí se corta y cada hoja vale h1 = CA.' },
        { kind: 'tree', title: 'c) Profundidad 2 con h2 = CA − CB', tree: T_PC0h2, gap: 110,
          intro: 'Igual, pero cada hoja vale CA − CB.' },
        { kind: 'qa', title: 'b–c) Conclusiones', steps: [
          { type: 'choice', q: 'Con h1, ¿qué jugada elige A y con qué valor?', opts: ['Coger 2, valor 2', 'Coger 1, valor 1', 'Coger 2, valor 10'], ans: 'Coger 2, valor 2', why: 'h1 no ve lo que coge B: A1 → 1, A2 → 2.' },
          { type: 'choice', q: 'Con h2, ¿qué jugada elige A y con qué valor?', opts: ['Coger 1, valor −2', 'Coger 2, valor −3', 'Coger 2, valor 0'], ans: 'Coger 1, valor −2', why: 'A1: min(0, −2) = −2. A2: min(0, −3) = −3. Elige mal: lo óptimo era coger 2.' }
        ] },
        { kind: 'qa', title: 'e) Una heurística mejor (h3)', steps: [
          { type: 'choice', q: '¿Qué les falta a h1 y h2?', opts: ['No tienen en cuenta a quién le toca: el que mueve se va a llevar las monedas de arriba', 'Nada, son perfectas', 'Que no son negativas'], ans: 'No tienen en cuenta a quién le toca: el que mueve se va a llevar las monedas de arriba' },
          { type: 'choice', q: 'Propuesta de h3 (m1, m2 = las dos monedas de arriba, 0 si no hay)', opts: ['h3 = CA − CB + (m1 + m2) si le toca a A, y CA − CB − (m1 + m2) si le toca a B', 'h3 = CA + CB', 'h3 = 2 · CA'], ans: 'h3 = CA − CB + (m1 + m2) si le toca a A, y CA − CB − (m1 + m2) si le toca a B' },
          { type: 'choice', q: 'Estado donde h1 y h2 fallan y h3 acierta (pila de arriba abajo, le toca a A):', opts: ['[1, 2, 1, 3]', '[1, 1, 2, 3, 5, 8]', '[5, 5]'], ans: '[1, 2, 1, 3]', why: 'Real: si A coge 1, B elige entre dejarle 4 o 3 → A saca 4; si A coge 2 (1 + 2), B se lleva 1 + 3 y A saca 3. Lo correcto es coger 1.' },
          { type: 'choice', q: 'En [1, 2, 1, 3] con profundidad 2: ¿qué elige cada heurística?', opts: ['h1: coger 2 (1 vs 3) · h2: coger 2 (−2 vs −1) · h3: coger 1 (1 vs −1)', 'Las tres cogen 1', 'Las tres cogen 2'], ans: 'h1: coger 2 (1 vs 3) · h2: coger 2 (−2 vs −1) · h3: coger 1 (1 vs −1)', why: 'h3 en las hojas (le toca a A): A1B1: 1 − 2 + (1 + 3) = 3; A1B2: 1 − 3 + 3 = 1 → min 1. A2B1: 3 − 1 + 3 = 5; A2B2: 3 − 4 + 0 = −1 → min −1. Elige coger 1 ✔.' }
        ] }
      ] },

    { id: 'e4-pc-ab', kind: 'multi', title: 'Final MAT 24/25 · Q2 · PCoins: escenarios A y B',
      intro: ex('Examen final A-MAT 2024/25 · Q2 (3 pt)', 'PCoins: dos escenarios', `${reglasPC}<p>Empiezas tú y el rival juega de forma óptima.</p><p><b>Escenario A:</b></p>${pila([1, 1, 3, 4, 7])}<p><b>Escenario B</b> (el A repetido tres veces, 15 monedas):</p>${pila([1, 1, 3, 4, 7, 1, 1, 3, 4, 7, 1, 1, 3, 4, 7])}`,
        ['¿Cuál es la mejor acción en el escenario A y cuántos puntos esperas?', 'Usa Minimax con <b>profundidad 3</b> para elegir la mejor acción en el escenario B.']),
      parts: [
        { kind: 'tree', title: 'a) Escenario A: Minimax completo (hojas = tus puntos)', tree: T_PCA, gap: 64,
          intro: 'Tú eres A (MAX). Cada hoja es lo que acabas sumando (el total es 16).' },
        { kind: 'qa', title: 'a) Conclusión', steps: [
          { type: 'choice', q: 'Mejor acción y puntos', opts: ['Coger 2: consigues 9 (el rival 7)', 'Coger 1: consigues 8', 'Coger 2: consigues 13'], ans: 'Coger 2: consigues 9 (el rival 7)', why: '13 sería si el rival jugase mal. Con el rival óptimo, coger 2 da 9 y coger 1 da 8.' }
        ] },
        { kind: 'tree', title: 'b) Escenario B: profundidad 3 con h = CA − CB', tree: T_PCB, gap: 70,
          intro: 'Juegas tú, el rival y otra vez tú; ahí se corta y cada hoja vale h = (tus monedas − las del rival).' },
        { kind: 'qa', title: 'b) Conclusión', steps: [
          { type: 'choice', q: '¿Qué elige Minimax de profundidad 3?', opts: ['Coger 1 (valor 7 frente a 3)', 'Coger 2 (valor 10)', 'Da igual'], ans: 'Coger 1 (valor 7 frente a 3)', why: 'Coger 1: min(max(3, 7), max(1, 8)) = 7. Coger 2: min(max(3, 10), max(2, 3)) = 3.' },
          { type: 'choice', q: '¿Es la jugada óptima de verdad?', opts: ['No: resolviendo el juego entero lo mejor es coger 2. Con profundidad limitada el resultado depende de la heurística', 'Sí, siempre', 'No se puede saber'], ans: 'No: resolviendo el juego entero lo mejor es coger 2. Con profundidad limitada el resultado depende de la heurística', why: 'Es justo lo que se pregunta en el examen de 25/26: Minimax con profundidad no garantiza la jugada óptima.' }
        ] }
      ] },

    { id: 'e4-pc-meu', kind: 'multi', title: 'Final MAT 24/25 · Q3 · PCoins contra un rival aleatorio',
      intro: ex('Examen final A-MAT 2024/25 · Q3 (2.5 pt)', 'PCoins con incertidumbre', `${reglasPC}<p>Ahora el rival no es óptimo: si quedan 2 o más monedas, coge <b>2 con probabilidad 0.6</b> y <b>1 con probabilidad 0.4</b>. Si queda una, la coge. Empiezas tú en el escenario A:</p>${pila([1, 1, 3, 4, 7])}`,
        ['¿Qué acción debes tomar en cada caso para <b>maximizar la utilidad esperada</b>?', '¿Cuál es la utilidad esperada de tu estrategia?']),
      parts: [
        { kind: 'tree', title: 'Árbol: tú = MAX, el rival = nodo de azar', tree: T_PCM, gap: 80,
          intro: 'Las hojas son tus puntos finales. En los nodos de azar: media ponderada (0.4 coge 1, 0.6 coge 2).' },
        { kind: 'qa', title: 'Estrategia y utilidad esperada', steps: [
          { type: 'choice', q: 'Primera jugada', opts: ['Coger 2 (10.6 frente a 10.4)', 'Coger 1', 'Da igual'], ans: 'Coger 2 (10.6 frente a 10.4)' },
          { type: 'choice', q: 'Si el rival coge 1 y quedan [4, 7]…', opts: ['coger las 2 (13 en total)', 'coger 1'], ans: 'coger las 2 (13 en total)' },
          { type: 'choice', q: 'Si hubieras empezado cogiendo 1 y el rival cogiese 1, con [3, 4, 7]…', opts: ['coger 2 (3 + 4): 8 seguro, mejor que el 6.8 esperado de coger 1', 'coger 1'], ans: 'coger 2 (3 + 4): 8 seguro, mejor que el 6.8 esperado de coger 1' },
          { type: 'num', q: 'Utilidad esperada de la estrategia óptima', ans: 10.6, tol: 0.01, why: 'Coger 2 (2 puntos). Rival coge 1 (0.4): quedan [4, 7] y te llevas 11 → 13. Rival coge 2 (0.6): queda [7] → 9. 0.4 · 13 + 0.6 · 9 = 10.6.' }
        ] }
      ] },

    { id: 'e4-peones', kind: 'qa', title: 'Final MAT 23/24 · Q1 · El juego de los peones',
      intro: ex('Examen final A-MAT 2023/24 · Q1 (2.5 pt)', 'El juego de los peones', `${peonesFig()}
<p class="mut"><b>Reglas:</b> cada jugador mueve un peón por turno: <b>uno adelante</b> a una casilla vacía, o <b>en diagonal adelante</b> si ahí hay un peón rival (se lo come). No hay doble paso ni captura al paso. Si no puedes mover, pasas turno. <b>Gana el primero que llega a la última fila</b> (blancas a la 8, negras a la 1). Si nadie puede mover, empate.</p>`,
        ['¿Cuál es el mejor movimiento para blancas?', 'Demuestra por qué.', '<b>Extra:</b> si movieran negras, ¿cuál sería su mejor movimiento y por qué?']),
      steps: [
        { type: 'choice', q: '¿Qué movimientos tienen las blancas?', opts: ['d3–d4, e3–e4, e3×f4 y f1–f2', 'Solo d3–d4 y e3–e4', 'b5–b6 también'], ans: 'd3–d4, e3–e4, e3×f4 y f1–f2', why: 'b4 y b5 están bloqueados (b5 tiene delante a b6).' },
        { type: 'choice', q: 'Mejor movimiento de blancas', opts: ['e3–e4', 'd3–d4', 'e3×f4', 'f1–f2'], ans: 'e3–e4', why: 'Con Minimax hasta el final: e3–e4 gana; e3×f4 y f1–f2 llevan a empate; d3–d4 pierde.' },
        { type: 'choice', q: 'Tras e3–e4, ¿qué pueden hacer las negras?', opts: ['Solo d6–d5 o f4–f3', 'Lo que quieran', 'e5×d4'], ans: 'Solo d6–d5 o f4–f3', why: 'b6 y e5 están bloqueados, y f4 ya no tiene nada que comer.' },
        { type: 'choice', q: 'Si negras juega d6–d5…', opts: ['e4×d5: el peón de d5 tiene el camino libre (d6, d7, d8) y las negras no llegan antes', 'd3–d4', 'f1–f2'], ans: 'e4×d5: el peón de d5 tiene el camino libre (d6, d7, d8) y las negras no llegan antes' },
        { type: 'choice', q: 'Si negras juega f4–f3…', opts: ['f1–f2 (bloquea f3) y, cuando negras juegue d6–d5, e4×d5 y a coronar', 'd3–d4', 'e4–e5'], ans: 'f1–f2 (bloquea f3) y, cuando negras juegue d6–d5, e4×d5 y a coronar', why: 'Ojo: d3–d4 aquí pierde. f2 frena al peón de f3, y a las negras solo les queda d6–d5, que regala la columna d.' },
        { type: 'choice', q: '¿Cómo se demuestra en el examen?', opts: ['Árbol de Minimax: en cada respuesta de negras hay una jugada blanca que lleva a coronar; utilidad +1 si ganan blancas, −1 si negras, 0 empate', 'Contando peones', 'Porque blancas mueve primero'], ans: 'Árbol de Minimax: en cada respuesta de negras hay una jugada blanca que lleva a coronar; utilidad +1 si ganan blancas, −1 si negras, 0 empate' },
        { type: 'choice', q: 'Extra: si moviesen negras, su mejor jugada es…', opts: ['f4×e3: el peón de e3 amenaza bajar a e2 y coronar, y las blancas no pueden pararlo a tiempo', 'd6–d5', 'e5–e4'], ans: 'f4×e3: el peón de e3 amenaza bajar a e2 y coronar, y las blancas no pueden pararlo a tiempo', why: 'Con Minimax: f4×e3 gana (todas las respuestas blancas acaban con un peón negro coronando); d6–d5, f4–f3 y e5–e4 solo empatan.' }
      ] },

    { id: 'e4-chip', kind: 'qa', title: 'Extraordinario MAT 23/24 · Q2 · El juego del Chip',
      intro: ex('Examen extraordinario A-MAT 2023/24 · Q2 (4 pt)', 'El juego del Chip', `<div class="tw"><table class="t enun" style="max-width:340px;text-align:center"><tr><th style="background:#d4efcc">Jugador A</th><th style="background:#f6c6c6">Jugador B</th></tr><tr><td>Puntos: 0</td><td>Puntos: 0</td></tr><tr><td>Fichas: <b>2</b> y <b>4</b></td><td>Ficha: <b>3</b></td></tr></table></div>
<p class="mut"><b>Reglas:</b> en su turno, el jugador elige una ficha de su mano: su valor <b>se suma a sus puntos</b> y la ficha <b>pasa a la mano del rival</b>. Si los puntos pasan de k se quedan en (puntos mód k). <b>Gana quien llega exactamente a k.</b> Aquí k = 5 y empieza A.</p>`,
        ['¿Es mejor ser el jugador A, el jugador B o es indiferente?', 'Demuéstralo.']),
      steps: [
        { type: 'choice', q: '¿Qué es un estado?', opts: ['(puntos A, puntos B, mano de A, mano de B, a quién le toca)', 'Solo los puntos', 'Solo las fichas'], ans: '(puntos A, puntos B, mano de A, mano de B, a quién le toca)', why: 'Como las fichas van y vienen, el juego puede repetir estados: no es un árbol, es un grafo (con ciclos). Hay 22 estados alcanzables.' },
        { type: 'choice', q: '¿Quién gana si los dos juegan bien?', opts: ['B', 'A', 'Empate (se juega para siempre)'], ans: 'B' },
        { type: 'choice', q: 'A juega 2 (A = 2; A tiene {4}, B tiene {2, 3}). ¿Qué responde B?', opts: ['Juega 2 (B = 2; A tiene {2, 4}, B tiene {3})', 'Juega 3', 'Da igual'], ans: 'Juega 2 (B = 2; A tiene {2, 4}, B tiene {3})', why: 'Ahora A no puede llegar a 5 (2 + 2 = 4, 2 + 4 = 6 → 1) y, haga lo que haga, B tira su 3: 2 + 3 = 5. Gana B.' },
        { type: 'choice', q: 'A juega 4 (A = 4; A tiene {2}, B tiene {3, 4}). ¿Qué responde B?', opts: ['Juega 3 (B = 3; A tiene {2, 3}, B tiene {4})', 'Juega 4', 'Da igual'], ans: 'Juega 3 (B = 3; A tiene {2, 3}, B tiene {4})', why: 'A no llega a 5 (4 + 2 = 6 → 1, 4 + 3 = 7 → 2). Si A juega 2, B recibe el 2 y hace 3 + 2 = 5. Si A juega 3, B juega 4 (3 + 4 = 7 → 2) y se llega a la posición del caso anterior (A = 2, B = 2, A con {2, 4}), que gana B.' },
        { type: 'choice', q: 'Conclusión', opts: ['Es mejor ser B: tiene respuesta ganadora a todo lo que haga A', 'Es mejor ser A porque empieza', 'Es indiferente'], ans: 'Es mejor ser B: tiene respuesta ganadora a todo lo que haga A', why: 'Demostración: Minimax sobre el grafo de estados (o el árbol cortando las repeticiones). Las dos jugadas de A llevan a estados ganadores para B.' }
      ] },

    { id: 'e4-c4', kind: 'qa', title: 'Final ECOMAT 23/24 · Q3 · Conecta 4',
      intro: ex('Examen final A-ECOMAT 2023/24 · Q3 (2.5 pt)', 'Conecta 4', `<p>Para entrar al examen tienes que ganar una partida de Conecta 4 contra el profesor, que juega de forma óptima. Te toca a ti (rojas, X):</p>${c4Fig()}
<p class="mut"><b>Reglas:</b> tablero 6 × 7; por turnos se suelta una ficha en una columna que no esté llena y cae hasta el fondo. Gana quien haga 4 en línea (horizontal, vertical o diagonal).</p>`,
        ['Demuestra si puedes ganar y cómo.']),
      steps: [
        { type: 'choice', q: '¿Qué columnas puedes jugar?', opts: ['4, 5 y 6', 'Todas', 'Solo la 6'], ans: '4, 5 y 6' },
        { type: 'choice', q: 'Fíjate en la fila 5 (contando desde abajo): X X X en las columnas 1–3. ¿Qué necesitas?', opts: ['Una X en la columna 4, fila 5. Ahora la columna 4 está llena hasta la fila 3', 'Nada, ya ganas', 'Una X en la columna 7'], ans: 'Una X en la columna 4, fila 5. Ahora la columna 4 está llena hasta la fila 3', why: 'Quien ponga ficha en la columna 4 (fila 4) le deja a X la fila 5 para ganar. Nadie quiere jugar ahí primero.' },
        { type: 'choice', q: '¿Con qué jugada ganas?', opts: ['Columna 6', 'Columna 4', 'Columna 5'], ans: 'Columna 6', why: 'Minimax con todo el árbol: columna 6 gana; 4 y 5 pierden.' },
        { type: 'choice', q: 'Tras X en la 6, si O juega en la 4…', opts: ['X juega en la 4 (fila 5) y gana con X X X X', 'X juega en la 5', 'O gana'], ans: 'X juega en la 4 (fila 5) y gana con X X X X' },
        { type: 'choice', q: 'Si O juega en la 6 (encima)…', opts: ['X juega en la 5 y, juegue lo que juegue O, X gana en la siguiente (por la columna 4)', 'X juega en la 4', 'Empate'], ans: 'X juega en la 5 y, juegue lo que juegue O, X gana en la siguiente (por la columna 4)' },
        { type: 'choice', q: 'Si O juega en la 5…', opts: ['X vuelve a jugar en la 5 y mantiene la amenaza: O acaba teniendo que abrir la columna 4', 'X pierde', 'X juega en la 4'], ans: 'X vuelve a jugar en la 5 y mantiene la amenaza: O acaba teniendo que abrir la columna 4', why: 'Como quedan pocas casillas, O se queda sin jugadas «seguras» (zugzwang). Esto se demuestra con el árbol de Minimax: todas las ramas de O acaban en +1 para X.' }
      ] },

    { id: 'e4-nim', kind: 'qa', title: 'Extraordinario ECOMAT 23/24 · Q2 · Nim',
      intro: ex('Examen extraordinario A-ECOMAT 2023/24 · Q2 (3 pt)', 'Nim', `<p>Quedan dos pilas: una de <b>2 fichas</b> y otra de <b>3 fichas</b>.</p><p style="font-size:26px;letter-spacing:4px">▮▮<br>▮▮▮</p>
<p class="mut"><b>Reglas:</b> por turnos, cada jugador coge tantas fichas como quiera (al menos una) de <b>una sola pila</b>. Gana quien coge la última ficha.</p>`,
        ['¿Qué te conviene: empezar tú, que empiece el rival o es indiferente?', 'Demuéstralo.']),
      steps: [
        { type: 'choice', q: '¿Qué te conviene?', opts: ['Empezar yo', 'Que empiece el rival', 'Es indiferente'], ans: 'Empezar yo' },
        { type: 'choice', q: '¿Cuál es la jugada ganadora?', opts: ['Coger 1 de la pila de 3 → quedan (2, 2)', 'Coger las 3', 'Coger 1 de la pila de 2'], ans: 'Coger 1 de la pila de 3 → quedan (2, 2)' },
        { type: 'choice', q: 'Con (2, 2) y el rival moviendo, ¿cómo ganas?', opts: ['Copiando: lo que él quite de una pila, lo quitas tú de la otra. Siempre dejas dos pilas iguales y la última ficha es tuya', 'Cogiendo siempre 1', 'No se puede'], ans: 'Copiando: lo que él quite de una pila, lo quitas tú de la otra. Siempre dejas dos pilas iguales y la última ficha es tuya', why: 'Si coge 2 de una, coges 2 de la otra y ganas. Si coge 1 → (1, 2), coges 1 → (1, 1); él coge una y tú la última.' },
        { type: 'choice', q: 'Cómo demostrarlo con Minimax', opts: ['Árbol desde (2, 3) con utilidad +1 si coges tú la última, −1 si la coge él: la rama «quitar 1 de la pila de 3» vale +1', 'No se puede con Minimax', 'Probando una partida'], ans: 'Árbol desde (2, 3) con utilidad +1 si coges tú la última, −1 si la coge él: la rama «quitar 1 de la pila de 3» vale +1', why: 'Truco general del Nim: haz el XOR de las pilas (2 XOR 3 = 1). Si es ≠ 0, gana el que empieza; si es 0, pierde.' }
      ] },

    { id: 'e4-hash', kind: 'qa', title: 'Final ECOMAT 24/25 · Q3 · Test sin estudiar: Maximax, Maximin y MEU',
      intro: ex('Examen final A-ECOMAT 2024/25 · Q3 (3 pt)', 'Responder sin saber', `<p>Un test de <b>12 preguntas</b> con 4 opciones y una sola correcta. Todas valen lo mismo; acertar todas da <b>12 puntos</b>, no contestar ninguna da <b>0</b>, y contestar todas al azar tiene esperanza <b>−1</b>.</p>
<p>No sabes las respuestas, pero ves una relación entre dos preguntas (<code>hash</code> devuelve un entero y <code>% 10</code> deja un número de 0 a 9):</p>
<ul><li><b>K)</b> X = hash("you shall not pass") % 10. ¿Cuánto vale X? — a) 2 · b) 3 · c) 4 · d) 9</li>
<li><b>L)</b> Y = hash("progra rules") % 10. ¿Cuánto vale X + Y? — a) 0 · b) 1 · c) 3 · d) 18</li></ul>`,
        ['¿Cuánto suma una respuesta correcta, una incorrecta y una sin contestar?', '¿Cómo responderías K y L para aspirar a la máxima nota? Puntuación máxima, mínima y media.', '¿Y para maximizar la nota más baja posible?', '¿Y para maximizar la esperanza?']),
      steps: [
        { type: 'num', q: 'Puntos por respuesta correcta', ans: 1, why: '12 preguntas que valen lo mismo y 12 puntos en total.' },
        { type: 'choice', q: 'Puntos por respuesta incorrecta (x)', opts: ['−4/9', '−1/3', '−1/4'], ans: '−4/9', why: 'Al azar: cada pregunta 1/4 · 1 + 3/4 · x. Para las 12: 12 · (1/4 + 3x/4) = −1 → 3 + 9x = −1 → x = −4/9.' },
        { type: 'choice', q: '¿Qué combinaciones de respuestas correctas son posibles?', opts: ['(K = a, L = c), (K = b, L = c) o (K = d, L = d)', 'Cualquiera', 'Solo (d, d)'], ans: '(K = a, L = c), (K = b, L = c) o (K = d, L = d)', why: 'X ≥ 2, así que X + Y no puede ser 0 ni 1. X + Y = 18 obliga a X = Y = 9. X + Y = 3 pide X = 2 o 3. K = c (4) es imposible. Suponemos los 3 casos igual de probables.' },
        { type: 'choice', q: 'Maximax (aspirar a la máxima nota): ¿cómo respondes?', opts: ['K = a y L = c (o K = b y L = c): máx 2, mín −8/9, media 5/9', 'K = d y L = c', 'No contestar'], ans: 'K = a y L = c (o K = b y L = c): máx 2, mín −8/9, media 5/9', why: 'Para poder sacar 2 tienes que jugártela a una combinación posible. (d, d) también puede dar 2 pero su media es peor (2/27). Las otras 10 habría que contestarlas también, porque si no, no llegas a 12.' },
        { type: 'choice', q: 'Maximin (asegurar la mejor nota mínima): ¿cómo respondes?', opts: ['K = d y L = c: siempre sacas 5/9', 'No contestar: 0', 'K = a y L = c'], ans: 'K = d y L = c: siempre sacas 5/9', why: 'Si K es a o b, aciertas L (c) y fallas K: 1 − 4/9 = 5/9. Si K es d, aciertas K y fallas L: también 5/9. Máx = mín = media = 5/9.' },
        { type: 'choice', q: 'MEU (maximizar la esperanza): ¿cómo respondes?', opts: ['Empatan (a, c), (b, c) y (d, c) con media 5/9; la mejor es (d, c), que además no tiene riesgo', 'Solo (d, d)', 'No contestar'], ans: 'Empatan (a, c), (b, c) y (d, c) con media 5/9; la mejor es (d, c), que además no tiene riesgo', why: 'Las otras 10 preguntas se dejan en blanco: contestarlas al azar tiene esperanza 1/4 − 3/4 · 4/9 = −1/12 < 0.' }
      ] },

    { id: 'e4-test', kind: 'qa', title: 'Tests y extras de juegos (varios exámenes)',
      intro: ex('Final MAT 23/24 (test) y final ECOMAT 24/25 (extra)', 'Preguntas cortas de juegos', '<p>Preguntas tipo test y de teoría del Tema 4.</p>', ['Responde cada pregunta.']),
      steps: [
        { type: 'choice', q: '¿Cuál de estos juegos NO es de suma cero?', opts: ['Tiro con arco', 'Ajedrez', 'Tenis', 'Carrera de coches'], ans: 'Tiro con arco', why: 'En tiro con arco cada uno suma sus puntos sin quitárselos al otro.' },
        { type: 'choice', q: 'Minimax para un juego competitivo de 3 jugadores. La afirmación más precisa:', opts: ['No, porque no se puede minimizar la utilidad de varios jugadores de forma óptima', 'Sí', 'No, porque un juego de 3 jugadores no es de suma cero', 'No, porque el árbol es demasiado grande'], ans: 'No, porque no se puede minimizar la utilidad de varios jugadores de forma óptima', why: 'Un juego de 3 puede ser de suma cero; el problema es que los otros dos no tienen por qué ir los dos contra ti.' },
        { type: 'choice', q: 'Sobre AlphaZero (la IA que ganó al ajedrez), ¿qué afirmación es INCORRECTA?', opts: ['Es un sistema experto basado en reglas que le dicen qué mover', 'Se entrena por aprendizaje por refuerzo', 'No puede conocer todos los estados del tablero', 'Usa búsqueda en el árbol de juego'], ans: 'Es un sistema experto basado en reglas que le dicen qué mover', why: 'AlphaZero aprende jugando contra sí mismo; nadie le escribe reglas de qué mover.' },
        { type: 'choice', q: 'Estás en un laberinto y no sabes dónde está la entrada ni la salida. ¿Qué algoritmo usarías?', opts: ['Búsqueda en profundidad', 'Búsqueda en anchura', 'Dijkstra', 'A*'], ans: 'Búsqueda en profundidad', why: 'Andando por el laberinto solo puedes seguir un pasillo y volver atrás (DFS/backtracking). BFS te obligaría a «saltar» entre caminos; A* necesita saber dónde está la salida para la heurística.' },
        { type: 'choice', q: 'Extra: ¿es compatible la poda binaria con la poda alfa-beta?', opts: ['Sí: las dos solo dejan de mirar ramas que no pueden cambiar el resultado, así que se pueden aplicar a la vez', 'No, se anulan', 'Solo en juegos de 3 jugadores'], ans: 'Sí: las dos solo dejan de mirar ramas que no pueden cambiar el resultado, así que se pueden aplicar a la vez', why: 'La binaria corta cuando ya tienes la utilidad máxima posible; alfa-beta corta cuando una rama no puede mejorar lo que ya tienes. El valor de la raíz sigue siendo el de Minimax.' },
        { type: 'choice', q: 'Extra: ¿asegura Minimax la jugada óptima en juegos de suma cero de más de 2 jugadores?', opts: ['No: supone que todos los demás van contra ti, y puede que no les convenga; se pueden aliar o no', 'Sí, siempre', 'Sí, si el árbol es pequeño'], ans: 'No: supone que todos los demás van contra ti, y puede que no les convenga; se pueden aliar o no', why: 'Con 3 jugadores, lo que pierde uno no lo gana necesariamente «el rival»: ya no hay un único MIN.' }
      ] }
  ];

  const tabla = (L) => `<div class="tw"><table class="t"><tr><th>Ejercicio</th><th>Examen</th></tr>${L.map(e => { const t = e.title.split(' · '); return `<tr><td>${t[t.length - 1]}</td><td>${t.slice(0, -1).join(' · ')}</td></tr>`; }).join('')}</table></div>`;
  LESSONS.splice(LESSONS.findIndex(l => l.id === 'propuestos3') + 1, 0, {
    id: 'examenes3', tema: 3, t: 'Exámenes de otros años', sub: 'Las preguntas de búsqueda de los exámenes finales y extraordinarios anteriores, resueltas',
    learn: `<p>Todas las preguntas del <b>Tema 3</b> que han caído en los exámenes de cursos anteriores (finales y extraordinarios de A-MAT y A-ECOMAT). Están redactadas de nuevo y con los dibujos rehechos.</p>
<div class="nb">Fíjate: <b>muchas preguntas de examen son los ejercicios propuestos</b> casi sin cambios (el tesoro, el mapa hexagonal, la cafetería, las jarras, el baño…). Si dominas los propuestos, tienes medio examen hecho.</div>${tabla(EX3)}`,
    ex: EX3 });
  LESSONS.splice(LESSONS.findIndex(l => l.id === 'curso4') + 1, 0, {
    id: 'examenes4', tema: 4, t: 'Exámenes de otros años', sub: 'Las preguntas de juegos y decisiones de los exámenes anteriores, resueltas',
    learn: `<p>Todas las preguntas del <b>Tema 4</b> que han caído en los exámenes de cursos anteriores. Están redactadas de nuevo y con los dibujos rehechos.</p>
<div class="nb">Lo que más se repite: <b>PCoins</b> con Minimax (completo, con profundidad y con heurísticas) y con un rival aleatorio (MEU), y juegos donde hay que <b>demostrar quién gana</b> (peones, Chip, Conecta 4, Nim).</div>${tabla(EX4)}`,
    ex: EX4 });
})();
