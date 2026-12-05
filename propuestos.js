/* ===== EJERCICIOS PROPUESTOS DEL TEMA 3 (3.e00 de la web de la asignatura) =====
   Enunciados redactados de nuevo y dibujos rehechos para esta web; cada uno enlaza al original. */
(() => {
  const ORIG = 'https://jparisu.github.io/CUNEF_InteligenciaArtificial_MAT/ejercicios/material/IA_03_e00_exercises.html#';
  const enun = (titulo, cuerpo, preg, anchor) => `<div class="enun"><p><b>${titulo}.</b></p>${cuerpo}
<p><b>Preguntas</b></p><ol>${preg.map(p => `<li>${p}</li>`).join('')}</ol>
<p class="mut">📄 <a href="${ORIG}${anchor}" target="_blank" rel="noopener">Ver el enunciado original en la web del profesor</a></p></div>`;

  /* ---------- grafos nuevos ---------- */
  Object.assign(GRAPHS, {
    gTes: { w: 530, hgt: 430, enter: {"A1":1,"A2":2,"A3":1,"A4":1,"A5":1,"A6":1,"B1":1,"B2":10,"B3":5,"B4":2,"B5":5,"B6":1,"C1":2,"C2":1,"C3":10,"C4":2,"C5":1,"C6":1,"D1":10,"D2":1,"D3":5,"D4":10,"D5":1,"D6":2,"E1":10,"E2":1,"E3":10,"E4":5,"E5":10,"E6":1},
      h: {"A1":5,"A2":4,"A3":4,"A4":4,"A5":4,"A6":4,"B1":5,"B2":4,"B3":3,"B4":3,"B5":3,"B6":3,"C1":5,"C2":4,"C3":3,"C4":2,"C5":2,"C6":2,"D1":5,"D2":4,"D3":3,"D4":2,"D5":1,"D6":1,"E1":5,"E2":4,"E3":3,"E4":2,"E5":1,"E6":0},
      nodes: {"A1":[45,40],"A2":[133,40],"A3":[221,40],"A4":[309,40],"A5":[397,40],"A6":[485,40],"B1":[45,128],"B2":[133,128],"B3":[221,128],"B4":[309,128],"B5":[397,128],"B6":[485,128],"C1":[45,216],"C2":[133,216],"C3":[221,216],"C4":[309,216],"C5":[397,216],"C6":[485,216],"D1":[45,304],"D2":[133,304],"D3":[221,304],"D4":[309,304],"D5":[397,304],"D6":[485,304],"E1":[45,392],"E2":[133,392],"E3":[221,392],"E4":[309,392],"E5":[397,392],"E6":[485,392]},
      edges: [["A1","A2"],["A1","B1"],["A1","B2"],["A2","A3"],["A2","B2"],["A2","B3"],["A2","B1"],["A3","A4"],["A3","B3"],["A3","B4"],["A3","B2"],["A4","A5"],["A4","B4"],["A4","B5"],["A4","B3"],["A5","A6"],["A5","B5"],["A5","B6"],["A5","B4"],["A6","B6"],["A6","B5"],["B1","B2"],["B1","C1"],["B1","C2"],["B2","B3"],["B2","C2"],["B2","C3"],["B2","C1"],["B3","B4"],["B3","C3"],["B3","C4"],["B3","C2"],["B4","B5"],["B4","C4"],["B4","C5"],["B4","C3"],["B5","B6"],["B5","C5"],["B5","C6"],["B5","C4"],["B6","C6"],["B6","C5"],["C1","C2"],["C1","D1"],["C1","D2"],["C2","C3"],["C2","D2"],["C2","D3"],["C2","D1"],["C3","C4"],["C3","D3"],["C3","D4"],["C3","D2"],["C4","C5"],["C4","D4"],["C4","D5"],["C4","D3"],["C5","C6"],["C5","D5"],["C5","D6"],["C5","D4"],["C6","D6"],["C6","D5"],["D1","D2"],["D1","E1"],["D1","E2"],["D2","D3"],["D2","E2"],["D2","E3"],["D2","E1"],["D3","D4"],["D3","E3"],["D3","E4"],["D3","E2"],["D4","D5"],["D4","E4"],["D4","E5"],["D4","E3"],["D5","D6"],["D5","E5"],["D5","E6"],["D5","E4"],["D6","E6"],["D6","E5"],["E1","E2"],["E2","E3"],["E3","E4"],["E4","E5"],["E5","E6"]] },
    gCar: { directed: true, twoWay: true, w: 790, hgt: 460,
      nodes: {"TRI":[345,40],"CAN":[60,135],"SJU":[535,98],"SPI":[725,135],"BEL":[60,230],"MON":[250,268],"GRA":[725,230],"BAR":[440,325],"SJO":[250,420]},
      edges: [["TRI","CAN",1.58],["TRI","SJU",13.44],["TRI","BEL",1.81],["TRI","MON",1.12],["TRI","SJO",2.06],["CAN","BEL",1],["CAN","MON",13.44],["SJU","TRI",1.12],["SJU","CAN",2.5],["SJU","SPI",12],["SJU","BEL",2.55],["SJU","MON",1.58],["SJU","GRA",13.44],["SJU","BAR",1.12],["SJU","SJO",2.12],["SPI","TRI",2.06],["SPI","CAN",3.5],["SPI","SJU",1],["SPI","BEL",3.54],["SPI","MON",2.55],["SPI","GRA",1],["SPI","BAR",1.81],["SPI","SJO",2.92],["BEL","CAN",1],["BEL","MON",12],["MON","TRI",13.44],["MON","CAN",1.12],["MON","BEL",1],["MON","BAR",13.44],["MON","SJO",2],["GRA","TRI",2.24],["GRA","CAN",3.54],["GRA","SJU",1.12],["GRA","SPI",1],["GRA","BEL",3.5],["GRA","MON",2.5],["GRA","BAR",1.58],["GRA","SJO",2.7],["BAR","TRI",1.58],["BAR","CAN",2.24],["BAR","SJU",13.44],["BAR","BEL",2.06],["BAR","MON",1.12],["BAR","SJO",1.12],["SJO","CAN",1.81],["SJO","BEL",1.42],["SJO","MON",2],["SJO","BAR",13.44]] },
    gCaf: { directed: true, twoWay: true, lblAt: 0.28, w: 470, hgt: 370,
      nodes: { Y1: [70, 60], AUL: [235, 60], X1: [400, 60], Y0: [70, 220], X0: [400, 220], CAF: [235, 320] },
      edges: [['AUL', 'X1', 10], ['X1', 'AUL', 10], ['AUL', 'Y1', 8], ['Y1', 'AUL', 8], ['X1', 'X0', 10], ['X0', 'X1', 20], ['Y1', 'Y0', 20], ['Y0', 'Y1', 40],
        ['X0', 'Y0', 10], ['Y0', 'X0', 10], ['X0', 'CAF', 23], ['CAF', 'X0', 23], ['Y0', 'CAF', 14], ['CAF', 'Y0', 14]] },
    g9h: { w: 570, hgt: 320, h: { A: 4, B: 3, C: 3, D: 2, E: 2, F: 2, G: 2, H: 1, I: 2, J: 0 },
      nodes: { A: [40, 150], B: [150, 85], C: [150, 215], D: [270, 40], E: [270, 150], F: [270, 260], G: [380, 40], H: [430, 150], I: [380, 260], J: [530, 150] },
      edges: [['A', 'B', 2], ['A', 'C', 1], ['B', 'D', 1], ['B', 'E', 2], ['C', 'E', 4], ['C', 'F', 9], ['D', 'E', 3], ['D', 'G', 14], ['D', 'H', 17], ['E', 'H', 15], ['E', 'F', 4], ['F', 'H', 9], ['F', 'I', 3], ['G', 'H', 1], ['H', 'J', 10], ['H', 'I', 5], ['G', 'I', 3]] },
    gHex: { w: 500, hgt: 360, enter: {"A1":0.5,"A3":0.5,"A5":1,"B0":0.5,"B2":2,"INI":1,"B6":0.5,"C1":0.5,"C3":2,"C5":1,"D0":2,"D2":1,"D4":2,"D6":1,"E1":1,"FIN":1,"E5":0.5,"F2":0.5,"F4":0.5},
      h: {"A1":2.5,"A3":2.5,"A5":2.5,"B0":2,"B2":2,"INI":2,"B6":2,"C1":1.5,"C3":1.5,"C5":1.5,"D0":1.5,"D2":1,"D4":1,"D6":1.5,"E1":1,"FIN":0,"E5":1,"F2":1,"F4":1},
      nodes: {"A1":[50,80],"A3":[50,172],"A5":[50,264],"B0":[132,34],"B2":[132,126],"INI":[132,218],"B6":[132,310],"C1":[214,80],"C3":[214,172],"C5":[214,264],"D0":[296,34],"D2":[296,126],"D4":[296,218],"D6":[296,310],"E1":[378,80],"FIN":[378,172],"E5":[378,264],"F2":[460,126],"F4":[460,218]},
      edges: [["A1","A3"],["A1","B0"],["A1","B2"],["A3","A5"],["A3","B2"],["A3","INI"],["A5","INI"],["A5","B6"],["B0","B2"],["B0","C1"],["B2","INI"],["B2","C1"],["B2","C3"],["INI","B6"],["INI","C3"],["INI","C5"],["B6","C5"],["C1","C3"],["C1","D0"],["C1","D2"],["C3","C5"],["C3","D2"],["C3","D4"],["C5","D4"],["C5","D6"],["D0","D2"],["D0","E1"],["D2","D4"],["D2","E1"],["D2","FIN"],["D4","D6"],["D4","FIN"],["D4","E5"],["D6","E5"],["E1","FIN"],["E1","F2"],["FIN","E5"],["FIN","F2"],["FIN","F4"],["E5","F4"],["F2","F4"]] },
    g16: { w: 470, hgt: 250, h: { S: 2, A: 4, B: 1, C: 0, G: 0 },
      nodes: { S: [40, 125], A: [160, 45], B: [160, 205], C: [290, 125], G: [430, 125] },
      edges: [['S', 'A', 1], ['S', 'B', 1], ['A', 'C', 1], ['B', 'C', 2], ['C', 'G', 3]] }
  });
  const g15 = { w: 680, hgt: 350,
    nodes: { A: [40, 170], D: [260, 40], C: [190, 170], B: [110, 300], E: [230, 300], H: [330, 200], F: [330, 320], G: [430, 140], I: [450, 300], J: [560, 260], K: [640, 160] },
    edges: [['A', 'D', 2], ['A', 'C', 1], ['A', 'B', 3], ['B', 'C', 1], ['B', 'E', 4], ['C', 'D', 3], ['C', 'F', 2], ['E', 'H', 2], ['E', 'F', 2], ['D', 'G', 3], ['F', 'G', 1], ['F', 'I', 5], ['H', 'I', 1], ['H', 'K', 3], ['I', 'K', 1], ['G', 'J', 3], ['I', 'J', 5], ['J', 'K', 2]] };
  GRAPHS.g15 = g15;
  GRAPHS.g15a = { ...g15, h: { A: 4, B: 3, C: 3, D: 3, E: 2, F: 2, G: 2, H: 1, I: 1, J: 1, K: 0 } };
  GRAPHS.g15b = { ...g15, h: { A: 7, B: 6, C: 6, D: 6, E: 2, F: 4, G: 3, H: 0, I: 0, J: 0, K: 0 } };
  const mcN = { SIN: [40, 170], B1: [160, 60], P1: [160, 170], F1: [160, 280], B2: [320, 60], P2: [380, 170], F2: [320, 280], B3: [520, 60], P3: [560, 170], F3: [520, 280], P4: [690, 170] };
  const MC = [['B1', 7, 1, 'SIN'], ['P1', 5, 2, 'SIN'], ['F1', 5, 4, 'SIN'], ['B2', 11, 1, 'B1'], ['B2', 8, 3, 'F2'], ['B2', 2, 1, 'P3'], ['P2', 7, 3, 'P1'], ['P2', 9, 4, 'B2'], ['P2', 3, 2, 'F3'],
    ['F2', 6, 5, 'F1'], ['F2', 7, 5, 'P2'], ['F2', 2, 2, 'B3'], ['B3', 14, 1, 'B2'], ['B3', 9, 2, 'P2'], ['P3', 9, 5, 'P2'], ['P3', 7, 4, 'F2'], ['F3', 7, 7, 'F2'], ['F3', 3, 2, 'B2'],
    ['P4', 10, 3, 'B3'], ['P4', 11, 6, 'P3'], ['P4', 10, 7, 'F3']];
  GRAPHS.gMcE = { directed: true, w: 740, hgt: 340, nodes: mcN, edges: MC.map(([d, e, l, s]) => [s, d, e]) };
  GRAPHS.gMcL = { directed: true, w: 740, hgt: 340, nodes: mcN, edges: MC.map(([d, e, l, s]) => [s, d, l]) };
  GRAPHS.gMcT = { directed: true, w: 740, hgt: 340, nodes: mcN, edges: MC.map(([d, e, l, s]) => [s, d, e + 2 * l]) };

  /* ---------- dibujos de los enunciados ---------- */
  const COL = { 0.5: '#fbe7b0', 1: '#d4efcc', 2: '#f6c6c6', 5: '#e3d6f0', 10: '#f3b0b0' };
  const tiempos = g => {
    const G = GRAPHS[g], ns = Object.keys(G.nodes), w = {};
    G.edges.forEach(([a, b, x]) => { w[a + '|' + b] = x; });
    return `<div class="tw"><table class="t enun"><tr><th><small>de ↓ a →</small></th>${ns.map(n => `<th>${n}</th>`).join('')}</tr>${ns.map(r => `<tr><th>${r}</th>${ns.map(c => `<td>${r === c ? '·' : w[r + '|' + c] ?? '-'}</td>`).join('')}</tr>`).join('')}</table></div>`;
  };
  const tesoroFig = () => {
    const g = GRAPHS.gTes.enter, R = 'ABCDE';
    let h = '<div class="tw"><table class="t enun" style="max-width:420px"><tr><th></th>' + [1, 2, 3, 4, 5, 6].map(c => `<th>${c}</th>`).join('') + '</tr>';
    for (const r of R) h += `<tr><th>${r}</th>${[1, 2, 3, 4, 5, 6].map(c => { const n = r + c, v = g[n]; return `<td style="background:${COL[v] || '#d4efcc'};color:#222;font-weight:700">${n === 'D2' ? '🧍' : n === 'E6' ? '💎' : v}</td>`; }).join('')}</tr>`;
    return h + '</table></div><p class="mut">🧍 = el aventurero (D2) · 💎 = el tesoro (E6). Las dos casillas cuestan 1.</p>';
  };
  const hexFig = () => {
    const G = GRAPHS.gHex; let s = '<svg viewBox="0 0 520 370" style="max-width:520px;width:100%">';
    for (const n in G.nodes) {
      const [x, y] = G.nodes[n], r = 52, pts = [0, 60, 120, 180, 240, 300].map(a => `${x + 10 + r * Math.cos(a * Math.PI / 180)},${y + 12 + r * Math.sin(a * Math.PI / 180) * 0.885}`).join(' ');
      const v = G.enter[n], esp = n === 'INI' || n === 'FIN';
      s += `<polygon points="${pts}" fill="${esp ? '#d4efcc' : COL[v]}" stroke="${esp ? '#3a8a3a' : '#999'}" stroke-width="${esp ? 4 : 1}"/><text x="${x + 10}" y="${y + 17}" text-anchor="middle" style="font:700 14px system-ui;fill:#222">${esp ? (n === 'INI' ? 'INICIO' : 'FIN') : v}</text>`;
    }
    return s + '</svg>';
  };
  const cafFig = () => {
    const c = 24, cell = (x0, y0, r, col, fill, txt = '') => `<rect x="${x0 + col * c}" y="${y0 + r * c}" width="${c}" height="${c}" fill="${fill}" stroke="#666"/>${txt ? `<text x="${x0 + col * c + c / 2}" y="${y0 + r * c + 17}" text-anchor="middle" style="font:700 13px system-ui;fill:#222">${txt}</text>` : ''}`;
    const R = '#f2a3a3', V = '#9ddc93';
    let s = `<svg viewBox="0 0 560 270" style="max-width:560px;width:100%"><text x="10" y="18" style="font:700 13px system-ui;fill:currentColor">Planta baja</text><text x="400" y="18" style="font:700 13px system-ui;fill:currentColor">Primera planta</text>`;
    const x0 = 10, y0 = 30;
    s += cell(x0, y0, 0, 0, '#fff', '☕');
    for (let k = 0; k < 12; k++) s += cell(x0, y0, 1, k, R);
    for (let r = 2; r < 8; r++) { s += cell(x0, y0, r, 0, V); s += cell(x0, y0, r, 11, V); }
    for (let k = 1; k < 11; k++) s += cell(x0, y0, 7, k, V);
    s += cell(x0, y0, 3, 10, V, 'X') + cell(x0, y0, 6, 6, R, 'Y');
    const x1 = 400, y1 = 54;
    for (let r = 0; r < 4; r++) s += cell(x1, y1, r, 5, V);
    for (let k = 0; k < 6; k++) s += cell(x1, y1, 4, k, R);
    s += cell(x1, y1, 0, 4, V, 'X') + cell(x1, y1, 3, 0, R, 'Y') + cell(x1, y1, 3, 3, '#fff', '📝');
    return s + `<line x1="385" y1="25" x2="385" y2="260" stroke="#aaa" stroke-dasharray="5 4"/></svg>
<p class="mut">Verde = pasillo libre (1 s por casilla). Rojo = pasillo con gente (2 s por casilla). ☕ = cafetería, 📝 = aula del examen. Las casillas X e Y son las dos escaleras que unen las plantas (la Y está en rojo: también va a mitad de velocidad).</p>`;
  };
  const metroFig = () => {
    const P = { F: [30, 170], J: [30, 280], G: [120, 225], A: [215, 255], B: [310, 280], L: [215, 390], C: [400, 60], D: [490, 60], E: [580, 60], H: [400, 170], K: [400, 280], M: [400, 390], I: [490, 280], N: [580, 290], O: [670, 290] };
    const L = [['#d33a3a', 'ABCDE'], ['#2f7fd8', 'FGHIE'], ['#2a9d3a', 'JGLBK'], ['#c99a12', 'BMINO']];
    let s = '<svg viewBox="0 0 700 420" style="max-width:640px;width:100%">';
    L.forEach(([c, st], k) => { s += `<polyline fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" points="${[...st].map(n => P[n].map((v, j) => v + (j ? (k - 1.5) * 3 : 0)).join(',')).join(' ')}"/>`; });
    for (const n in P) s += `<circle cx="${P[n][0]}" cy="${P[n][1]}" r="15" fill="#fff" stroke="#444" stroke-width="2"/><text x="${P[n][0]}" y="${P[n][1] + 5}" text-anchor="middle" style="font:${'AFJB'.includes(n) ? 800 : 500} 14px system-ui;fill:#222">${n}</text>`;
    return s + '</svg>';
  };

  /* ---------- copias de los que ya estaban en «Ejercicios de clase» (con el enunciado completo) ---------- */
  const clase = LESSONS.find(l => l.id === 'curso3').ex;
  const cp = (id, extra) => ({ ...clase.find(e => e.id === id), ...extra });

  const EX = [
    { id: 'p3-1', kind: 'multi', title: 'Ejercicio 1 · El tesoro del aventurero',
      intro: enun('El tesoro del aventurero', `<p>Un aventurero está en la casilla <b>D2</b> de un tablero de 5 × 6 y quiere llegar al tesoro, en <b>E6</b>, en el <b>menor tiempo posible</b>. Cada casilla tiene obstáculos: el número indica los segundos que pierdes <b>al entrar</b> en ella. Puede moverse a cualquiera de las <b>8 casillas vecinas</b> (horizontal, vertical o diagonal) sin salirse del tablero.</p>${tesoroFig()}`,
        ['Diseña una heurística <b>consistente y no trivial</b> para este problema, escríbela de forma matemática y demuestra que es consistente.', '✏️ Aplica <b>A*</b> con tu heurística para encontrar el camino óptimo de D2 a E6.'], 'el-tesoro-del-aventurero'),
      parts: [
        { kind: 'qa', title: 'a) La heurística', steps: [
          { type: 'choice', q: '¿Cuánto cuesta un movimiento de n a m?', opts: ['El número de la casilla m (a la que entras)', 'El número de la casilla n (de la que sales)', 'Siempre 1'], ans: 'El número de la casilla m (a la que entras)', why: 'Es el tiempo que pierdes al pasar por la casilla nueva.' },
          { type: 'choice', q: 'Cada movimiento cuesta como mínimo…', opts: ['1', '0', '2'], ans: '1', why: 'La casilla más barata vale 1.' },
          { type: 'choice', q: '¿Qué heurística usamos?', opts: ['h(n) = max(|fila(n) − fila(E6)|, |col(n) − col(E6)|): los movimientos que faltan como mínimo («distancia de rey»)', 'h(n) = número de la casilla n', 'h(n) = 0 para todo n'], ans: 'h(n) = max(|fila(n) − fila(E6)|, |col(n) − col(E6)|): los movimientos que faltan como mínimo («distancia de rey»)', why: 'Con 8 direcciones, en un movimiento avanzas a la vez una fila y una columna, así que hacen falta max(Δfila, Δcol) movimientos, y cada uno cuesta al menos 1.' },
          { type: 'num', q: 'h(D2) = ?', ans: 4, why: 'Filas D → E: 1. Columnas 2 → 6: 4. max(1, 4) = 4.' },
          { type: 'choice', q: 'Consistencia: para cada movimiento n → m, ¿se cumple h(n) ≤ c(m) + h(m)?', opts: ['Sí: en un movimiento h baja como mucho 1, y c(m) ≥ 1', 'No: falla en las diagonales', 'Solo si m es el tesoro'], ans: 'Sí: en un movimiento h baja como mucho 1, y c(m) ≥ 1', why: 'Al moverte una casilla, la distancia de rey cambia como mucho en 1: h(n) ≤ h(m) + 1 ≤ h(m) + c(m). Además h(E6) = 0.' },
          { type: 'choice', q: '¿Es no trivial?', opts: ['Sí: toma los valores 0, 1, 2, 3, 4 y 5', 'No: vale lo mismo en casi todas las casillas'], ans: 'Sí: toma los valores 0, 1, 2, 3, 4 y 5' }
        ] },
        { kind: 'graph', title: 'b) A* de D2 a E6', graph: 'gTes', mode: 'astar', start: 'D2', end: 'E6',
          intro: 'Cada casilla es un nodo unido a sus 8 vecinas. Debajo de cada nodo: <b>c</b> = lo que cuesta entrar y <b>h</b> = la heurística. Empates: orden alfabético.' }
      ] },

    { id: 'p3-2', kind: 'multi', title: 'Ejercicio 2 · Navegación en el Caribe',
      intro: enun('Navegación en el Caribe', `<p>Una prueba de navegación: hay que ir en barco de <b>Cancún</b> a <b>Granada</b> lo más rápido posible. En la carta, cada cuadro mide <b>100 leguas</b> y navegar 100 leguas cuesta <b>1 día</b>. Solo se navega de ciudad en ciudad y en <b>línea recta</b>, y para evitar motines <b>nunca más de 14 días seguidos</b> sin parar en una ciudad.</p>
<p>El viento sopla de <b>este a oeste</b>: todo trayecto que vaya hacia el este tarda <b>6 veces más</b>, y todo el que vaya hacia el oeste tarda <b>la mitad</b>, sea cual sea el ángulo. Si el trayecto es justo de norte a sur, tarda lo normal.</p>
<div class="tw"><table class="t enun"><tr><th>Ciudad</th><th>Columna</th><th>Fila</th></tr>
<tr><td>Trinidad (TRI)</td><td>E</td><td>2</td></tr><tr><td>Cancún (CAN)</td><td>B</td><td>3</td></tr><tr><td>San Juan (SJU)</td><td>G</td><td>3</td></tr><tr><td>Saint Pierre (SPI)</td><td>I</td><td>3</td></tr><tr><td>Belmopán (BEL)</td><td>B</td><td>4</td></tr>
<tr><td>Montego (MON)</td><td>D</td><td>4</td></tr><tr><td>Granada (GRA)</td><td>I</td><td>4</td></tr><tr><td>Barranquilla (BAR)</td><td>F</td><td>5</td></tr><tr><td>San José (SJO)</td><td>D</td><td>6</td></tr></table></div>
<p class="mut">Columnas A → I de oeste a este, filas 1 → 6 de norte a sur. Ejemplo: de Cancún (B3) a Montego (D4) hay √(2² + 1²) ≈ 2.24 cuadros = 224 leguas hacia el este → 6 · 2.24 = 13.44 días. A la vuelta, hacia el oeste: 0.5 · 2.24 = 1.12 días.</p>`,
        ['¿Cuál es el camino más rápido de Cancún a Granada?', 'Demuestra que es el más rápido con las técnicas vistas en clase.'], 'navegación-en-el-caribe'),
      parts: [
        { kind: 'qa', title: 'a) Montar el grafo', steps: [
          { type: 'num', q: 'Cancún (B3) → Belmopán (B4): ¿cuántos días?', ans: 1, why: '100 leguas justo hacia el sur: ni este ni oeste → 1 día.' },
          { type: 'num', q: 'Belmopán (B4) → Montego (D4): ¿cuántos días?', ans: 12, why: '200 leguas hacia el este → 6 · 2 = 12.' },
          { type: 'num', q: 'Montego (D4) → Barranquilla (F5): ¿cuántos días? (2 decimales)', ans: 13.44, tol: 0.011, why: '√(2² + 1²) ≈ 2.24 hacia el este → 6 · 2.24 = 13.44.' },
          { type: 'choice', q: 'Desde Cancún, ¿a qué ciudades se puede ir directamente?', opts: ['Solo a Belmopán y Montego', 'A todas', 'A Belmopán, Montego y Trinidad'], ans: 'Solo a Belmopán y Montego', why: 'Todas las demás están al este y a más de 14 días. Trinidad: √10 ≈ 3.16 → 6 · 3.16 = 18.96 > 14.' },
          { type: 'choice', q: '¿Cómo es el grafo?', opts: ['Dirigido: la ida y la vuelta entre dos ciudades tardan distinto', 'No dirigido, con la distancia en leguas', 'Sin pesos'], ans: 'Dirigido: la ida y la vuelta entre dos ciudades tardan distinto', why: 'Por el viento, A → B y B → A no cuestan lo mismo. Solo se ponen las aristas de 14 días o menos.' }
        ] },
        { kind: 'graph', title: 'b) Dijkstra de Cancún a Granada', graph: 'gCar', mode: 'sum', start: 'CAN', end: 'GRA',
          intro: `Cada línea une dos ciudades y tiene <b>dos números</b>: el que está <b>más cerca de una ciudad</b> es lo que se tarda <b>saliendo de esa ciudad</b> por esa línea. Solo están los trayectos de 14 días o menos. Empates: orden alfabético.<details><summary>Ver la tabla de tiempos (días)</summary>${tiempos('gCar')}<p class="mut">Fila = ciudad de salida, columna = ciudad de llegada. «-» = más de 14 días (no se puede).</p></details>` },
        { kind: 'qa', title: 'c) Resultado y demostración', steps: [
          { type: 'num', q: '¿Cuántos días tarda el camino más rápido?', ans: 52.88, tol: 0.011, why: '1 + 12 + 13.44 + 13.44 + 12 + 1 = 52.88.' },
          { type: 'choice', q: '¿Qué camino es?', opts: ['CAN → BEL → MON → BAR → SJU → SPI → GRA', 'CAN → MON → BAR → SJU → GRA', 'CAN → BEL → MON → SJO → BAR → SJU → GRA'], ans: 'CAN → BEL → MON → BAR → SJU → SPI → GRA', why: 'Empata con CAN → BEL → MON → TRI → SJU → SPI → GRA (también 52.88): cualquiera de los dos vale.' },
          { type: 'choice', q: '¿Por qué no se va directo de San Juan a Granada (13.44)?', opts: ['Porque SJU → SPI → GRA = 12 + 1 = 13 días, que es menos', 'Porque no se puede', 'Porque pasa de 14 días'], ans: 'Porque SJU → SPI → GRA = 12 + 1 = 13 días, que es menos' },
          { type: 'choice', q: '¿Cómo se demuestra que es el más rápido?', opts: ['Dijkstra saca GRA de Q con 52.88 y todo lo que queda en Q vale ≥ 52.88: nada puede mejorarlo', 'Porque tiene menos ciudades', 'Probando caminos a mano'], ans: 'Dijkstra saca GRA de Q con 52.88 y todo lo que queda en Q vale ≥ 52.88: nada puede mejorarlo', why: 'Todos los pesos son positivos, así que Dijkstra es correcto.' }
        ] }
      ] },

    cp('c-exam', { id: 'p3-3', title: 'Ejercicio 3 · Camino al examen',
      intro: enun('Camino al examen', `<p>Va a empezar el examen y no hay tiempo que perder, pero antes de entrar <b>tienes que pasar por un baño</b>. Has dibujado un grafo con tu posición <b>A</b>, los baños <b>B1</b> y <b>B2</b> y el aula del examen <b>Z</b>. Cada arista es el tiempo (en minutos) entre dos sitios, igual en los dos sentidos. Puedes pasar por un sitio tantas veces como quieras.</p>__GgEx__`,
        ['Encuentra el camino más corto de A a Z que pase por <b>al menos un baño</b> (B1 o B2).', 'Demuestra que es el más corto posible.'], 'camino-al-examen') }),
    cp('c-adm', { id: 'p3-4', title: 'Ejercicio 4 · Admisibilidad y consistencia',
      intro: enun('Admisibilidad y consistencia', `<p>En el grafo de la figura queremos el camino más corto de <b>A</b> a <b>E</b>. Tenemos dos heurísticas:</p>
<div class="tw"><table class="t enun"><tr><th>Nodo</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr><tr><th>H1</th><td>2</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><th>H2</th><td>4</td><td>2</td><td>2</td><td>4</td><td>0</td></tr></table></div>__GgAdX__<p class="mut">De momento ignora la arista X (es para el ejercicio 5).</p>`,
        ['Demuestra si H1 es admisible y/o consistente.', 'Demuestra si H2 es admisible y/o consistente.'], 'admisibilidad-y-consistencia') }),
    cp('c-aristaX', { id: 'p3-5', title: 'Ejercicio 5 · La arista X',
      intro: enun('La arista X', `<p>Mismo grafo y mismas heurísticas que el ejercicio 4, pero ahora <b>añadimos la arista A–C de peso X</b>, donde X puede ser cualquier número real no negativo. Responde cada caso por separado.</p>__GgAdX__`,
        ['¿Para qué valores de X es H1 admisible?', '¿Para cuáles es H1 consistente?', '¿Para cuáles es H2 admisible?', '¿Para cuáles es H2 consistente?'], 'la-arista-x') }),

    { id: 'p3-6', kind: 'multi', title: 'Ejercicio 6 · Asalto a la cafetería',
      intro: enun('Asalto a la cafetería', `<p>Está a punto de empezar el examen y quieres bajar a la cafetería a por provisiones. El conserje cierra la puerta del aula en <b>3 minutos</b> (180 s). Estás en el aula (primera planta) y tienes el plano de la facultad:</p>${cafFig()}
<p>Andas <b>1 casilla por segundo</b>. <b>Bajar</b> una escalera cuesta <b>10 s</b> y <b>subirla 20 s</b>. Por las zonas rojas hay mucha gente y vas a <b>la mitad de velocidad</b> (2 s por casilla), también en la escalera roja (Y).</p>
<p>Para no tener que contar casillas en cada paso, el plano se resume en este grafo (los tiempos de cada tramo ya están sumados). X1 / Y1 = escalera en la primera planta, X0 / Y0 = la misma escalera en la planta baja.</p>__GgCaf__
<p class="mut">Cada línea tiene dos números: el más cercano a un nodo es lo que se tarda <b>saliendo de ese nodo</b>. Por ejemplo, X1 → X0 (bajar) = 10 y X0 → X1 (subir) = 20.</p>`,
        ['¿Puedes ir a la cafetería y volver antes de que cierren la puerta?', 'Demuestra que no hay otra ruta más rápida que la que has encontrado.'], 'asalto-a-la-cafetería'),
      parts: [
        { kind: 'qa', title: 'a) De dónde salen los tiempos del grafo', steps: [
          { type: 'choice', q: 'La escalera Y es roja. ¿Cuánto cuesta bajarla y subirla?', opts: ['20 s bajar y 40 s subir', '10 s bajar y 20 s subir', '5 s bajar y 10 s subir'], ans: '20 s bajar y 40 s subir', why: 'A mitad de velocidad todo tarda el doble: 2 · 10 y 2 · 20.' },
          { type: 'num', q: 'Aula → Y1: 4 casillas rojas de la fila de abajo. ¿Segundos?', ans: 8, why: '4 · 2 = 8' },
          { type: 'num', q: 'Aula → X1: 3 casillas rojas y 4 verdes. ¿Segundos?', ans: 10, why: '3 · 2 + 4 · 1 = 10' },
          { type: 'num', q: 'Y0 → cafetería: 12 casillas verdes y 1 roja. ¿Segundos?', ans: 14, why: '12 · 1 + 1 · 2 = 14 (fila de abajo hacia la izquierda, columna 1 hacia arriba y la casilla roja de la esquina).' },
          { type: 'num', q: 'X0 → cafetería por el camino más corto. ¿Segundos?', ans: 23, why: 'Por abajo: 21 verdes + 1 roja = 23. Por el pasillo rojo de arriba serían 2 verdes + 12 rojas = 26.' }
        ] },
        { kind: 'graph', title: 'b) Ida: del aula a la cafetería', graph: 'gCaf', mode: 'sum', start: 'AUL', end: 'CAF',
          intro: 'Dijkstra de <b>AUL</b> a <b>CAF</b>. Recuerda: el número más cercano a un nodo es el tiempo saliendo de ese nodo.' },
        { kind: 'graph', title: 'c) Vuelta: de la cafetería al aula', graph: 'gCaf', mode: 'sum', start: 'CAF', end: 'AUL',
          intro: 'Ahora al revés, de <b>CAF</b> a <b>AUL</b>. Ojo: subir cuesta más que bajar, así que la mejor vuelta no tiene por qué ser la ida al revés.' },
        { kind: 'qa', title: 'd) ¿Llegas a tiempo?', steps: [
          { type: 'num', q: 'Tiempo total ida + vuelta (s)', ans: 95, why: 'Ida 42 (AUL → Y1 → Y0 → CAF) + vuelta 53 (CAF → X0 → X1 → AUL) = 95.' },
          { type: 'choice', q: '¿Llegas antes de que cierren?', opts: ['Sí: 95 s < 180 s', 'No', 'Justo, 180 s'], ans: 'Sí: 95 s < 180 s' },
          { type: 'choice', q: '¿Por qué se baja por Y pero se sube por X?', opts: ['Bajar la Y roja (20) compensa por lo cerca que queda; subirla cuesta 40, y subir la X solo 20', 'Por casualidad', 'Porque la X está cerrada'], ans: 'Bajar la Y roja (20) compensa por lo cerca que queda; subirla cuesta 40, y subir la X solo 20' },
          { type: 'choice', q: '¿Cómo demuestras que no hay nada más rápido?', opts: ['Ida y vuelta son independientes: Dijkstra da el mínimo de cada una (42 y 53), así que 95 es el mínimo total', 'Porque 95 < 180'], ans: 'Ida y vuelta son independientes: Dijkstra da el mínimo de cada una (42 y 53), así que 95 es el mínimo total' }
        ] }
      ] },

    cp('c-jarras', { id: 'p3-7', title: 'Ejercicio 7 · Las dos jarras',
      intro: enun('Las dos jarras', `<p>Tienes dos recipientes vacíos: <b>A de 5 L</b> y <b>B de 9 L</b>. Quieres dejar <b>exactamente 7 L en B</b>. Cada operación tarda un tiempo fijo (no depende de cuánta agua haya):</p>
<div class="tw"><table class="t enun"><tr><th>Operación</th><th>Tiempo</th></tr><tr><td>Llenar A</td><td>5 min</td></tr><tr><td>Llenar B</td><td>9 min</td></tr><tr><td>Vaciar A</td><td>1 min</td></tr><tr><td>Vaciar B</td><td>1 min</td></tr>
<tr><td>Echar A en B (hasta que A se vacíe o B se llene)</td><td>1 min</td></tr><tr><td>Echar B en A (hasta que B se vacíe o A se llene)</td><td>1 min</td></tr></table></div>`,
        ['Busca una forma de dejar exactamente 7 L en B.', 'Busca la forma más rápida.', 'Demuestra que no hay una forma más rápida.'], 'las-dos-jarras') }),
    cp('c-linterna', { id: 'p3-8', title: 'Ejercicio 8 · El puente y la linterna',
      intro: enun('El puente y la linterna', `<p>Cuatro compañeros tienen que cruzar de noche un puente peligroso. Hace falta llevar la <b>linterna</b> para cruzar y solo hay una. El puente aguanta como mucho <b>2 personas a la vez</b>, y cuando cruzan dos van al ritmo del <b>más lento</b>.</p>
<div class="tw"><table class="t enun"><tr><th>Persona</th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><th>Minutos en cruzar</th><td>1</td><td>2</td><td>5</td><td>10</td></tr></table></div>`,
        ['¿Cuál es el tiempo mínimo para que crucen todos?', 'Demuestra que no hay una forma más rápida.'], 'el-puente-y-la-linterna') }),

    { id: 'p3-9', kind: 'multi', title: 'Ejercicio 9 · Heurística para el grafo',
      intro: enun('Heurística para el grafo', `<p>Queremos el camino más corto de <b>A</b> a <b>J</b> en este grafo (aristas no dirigidas):</p>__Gg9h__`,
        ['Busca una heurística <b>consistente y no trivial</b> para este grafo.', '✏️ Calcula el camino óptimo de A a J con <b>A*</b> y tu heurística.'], 'heurística-para-el-grafo'),
      parts: [
        { kind: 'qa', title: 'a) La heurística', steps: [
          { type: 'num', q: '¿Cuánto pesa la arista más ligera del grafo?', ans: 1 },
          { type: 'choice', q: 'Heurística propuesta', opts: ['h(n) = número mínimo de aristas de n a J (por el peso mínimo, 1)', 'h(n) = peso de la arista más pesada de n', 'h(n) = 1 para todo n ≠ J'], ans: 'h(n) = número mínimo de aristas de n a J (por el peso mínimo, 1)', why: 'Cualquier camino a J tiene al menos ese número de aristas y cada una pesa ≥ 1. La última opción es trivial (todos iguales menos uno).' },
          { type: 'num', q: 'h(A) = ?', ans: 4, why: 'A → B → D → H → J: 4 aristas como mínimo.' },
          { type: 'num', q: 'h(I) = ?', ans: 2, why: 'I → H → J.' },
          { type: 'choice', q: '¿Por qué es consistente?', opts: ['Entre dos vecinos el nº de aristas a J cambia como mucho en 1, y toda arista pesa ≥ 1: h(n) ≤ w(n, m) + h(m)', 'Porque h(J) = 0', 'Porque es admisible'], ans: 'Entre dos vecinos el nº de aristas a J cambia como mucho en 1, y toda arista pesa ≥ 1: h(n) ≤ w(n, m) + h(m)' }
        ] },
        { kind: 'graph', title: 'b) A* de A a J', graph: 'g9h', mode: 'astar', start: 'A', end: 'J',
          intro: 'Debajo de cada nodo tienes su h (nº mínimo de aristas hasta J). Empates: orden alfabético.' }
      ] },

    { id: 'p3-10', kind: 'qa', title: 'Ejercicio 10 · Metro de Springfield',
      intro: enun('Metro de Springfield', `<p>Cada día vas en metro de tu casa (estación <b>H</b>) a la universidad (estación <b>D</b>), saliendo de H a las <b>09:00</b>. El metro tiene 4 líneas de 5 estaciones (la primera de cada lista es la estación inicial):</p>
${metroFig()}
<div class="tw"><table class="t enun"><tr><th>Línea</th><th>Estaciones</th></tr><tr><td style="color:#d33a3a"><b>Roja</b></td><td><b>A</b> - B - C - D - E</td></tr><tr><td style="color:#2f7fd8"><b>Azul</b></td><td><b>F</b> - G - H - I - E</td></tr><tr><td style="color:#2a9d3a"><b>Verde</b></td><td><b>J</b> - G - L - B - K</td></tr><tr><td style="color:#c99a12"><b>Amarilla</b></td><td><b>B</b> - M - I - N - O</td></tr></table></div>
<ul><li>Cada línea tiene <b>un tren</b> que sale de su estación inicial a las <b>09:00</b> y tarda <b>3 min</b> por tramo.</li><li>Al llegar al final tarda <b>3 min en dar la vuelta</b> y vuelve igual. Así, cada 30 min todo se repite (12 de ida + 3 + 12 de vuelta + 3).</li>
<li><b>Cambiar de línea</b> en una estación cuesta <b>2 min</b>: si llegas a las 10:00, no puedes coger otro tren que salga antes de las 10:02.</li></ul>
<p class="mut">Ejemplo: el tren rojo pasa por A hacia E a las 09:00, 09:30, 10:00… y por B a las 09:03, por C a las 09:06, etc. De vuelta sale de E a las 09:15 y pasa por D a las 09:18.</p>`,
        ['Con Dijkstra, ¿cuál es el camino más rápido de H a D saliendo a las 09:00, y a qué hora llegas?', 'En hora punta cambiar de línea cuesta <b>5 min</b>. ¿Cuál es ahora el camino más rápido y a qué hora llegas?'], 'metro-de-springfield'),
      steps: [
        { type: 'choice', q: '¿Cómo se monta Dijkstra aquí?', opts: ['Nodo = (estación, línea); el valor es la HORA de llegada. Al expandir, miras el siguiente tren que sale a partir de esa hora (más el cambio si cambias de línea)', 'Nodo = estación y todas las aristas valen 3', 'Con BFS contando paradas'], ans: 'Nodo = (estación, línea); el valor es la HORA de llegada. Al expandir, miras el siguiente tren que sale a partir de esa hora (más el cambio si cambias de línea)', why: 'Lo que cuesta un tramo depende de la hora a la que llegas (lo que esperas al tren), así que el «coste» es la hora.' },
        { type: 'choice', q: 'Estás en H a las 09:00. ¿Qué tren pasa primero?', opts: ['El azul hacia I, a las 09:06', 'El azul hacia G, a las 09:06', 'Ninguno hasta las 09:21'], ans: 'El azul hacia I, a las 09:06', why: 'El azul sale de F a las 09:00: G 09:03, H 09:06 hacia I. De vuelta pasa por H a las 09:21 hacia G.' },
        { type: 'choice', q: 'Siguiendo en el azul, ¿a qué hora llegas a E?', opts: ['09:12', '09:09', '09:15'], ans: '09:12', why: 'I 09:09, E 09:12.' },
        { type: 'choice', q: 'En E cambias a la roja (2 min → desde las 09:14). ¿Cuándo sale la roja de E hacia D?', opts: ['09:15', '09:12', '09:30'], ans: '09:15', why: 'La roja llega a E a las 09:12 y tarda 3 min en dar la vuelta: sale a las 09:15.' },
        { type: 'choice', q: 'Apartado 1: camino y hora de llegada', opts: ['H → I → E (azul) y E → D (roja): llegas a las 09:18', 'H → G → L → B (verde) → C → D: 09:30', 'H → I → M → B → C → D: 09:39'], ans: 'H → I → E (azul) y E → D (roja): llegas a las 09:18', why: 'Dijkstra saca (D, roja) con 09:18 y todo lo que queda en Q es más tarde.' },
        { type: 'choice', q: 'Con 5 min de cambio, ¿sigue valiendo ese camino?', opts: ['No: llegas a E a las 09:12, puedes coger trenes desde las 09:17 y la roja ya salió a las 09:15 (la siguiente llega a D a las 09:48)', 'Sí, sigue igual', 'Sí, pero llegas a las 09:23'], ans: 'No: llegas a E a las 09:12, puedes coger trenes desde las 09:17 y la roja ya salió a las 09:15 (la siguiente llega a D a las 09:48)' },
        { type: 'choice', q: 'Apartado 2: mejor camino con 5 min de cambio', opts: ['H → I (azul, 09:09); I → M → B (amarilla, sale 09:21, llega 09:27); B → C → D (roja, sale 09:33): llegas a las 09:39', 'H → I → E → D: 09:48', 'H → G (azul) → L → B (verde) → C → D: 09:45'], ans: 'H → I (azul, 09:09); I → M → B (amarilla, sale 09:21, llega 09:27); B → C → D (roja, sale 09:33): llegas a las 09:39', why: 'En I esperas hasta las 09:14; la amarilla pasa de vuelta por I a las 09:21. En B (09:27) puedes coger trenes desde las 09:32 y la roja pasa a las 09:33.' }
      ] },

    { id: 'p3-11', kind: 'multi', title: 'Ejercicio 11 · Mapa hexagonal',
      intro: enun('Mapa hexagonal', `<p>Un mapa de casillas hexagonales: cada casilla está conectada con las que comparten un lado. <b>Entrar</b> en una casilla cuesta el número de su interior (INICIO y FIN cuestan 1). Buscamos el camino más barato de <b>INICIO</b> a <b>FIN</b>.</p>${hexFig()}`,
        ['Define de forma matemática una heurística <b>consistente y no trivial</b> (no vale que dé lo mismo en todas las casillas, o en todas menos una). Demuestra que es consistente.', '✏️ Calcula el camino óptimo con <b>A*</b> y tu heurística.'], 'mapa-hexagonal'),
      parts: [
        { kind: 'qa', title: 'a) La heurística', steps: [
          { type: 'choice', q: '¿Cuánto cuesta como mínimo entrar en una casilla?', opts: ['0.5', '1', '0'], ans: '0.5' },
          { type: 'choice', q: 'Sea d(n) el número mínimo de pasos de hexágono de n a FIN. Heurística propuesta:', opts: ['h(FIN) = 0 y, si n ≠ FIN, h(n) = 0.5 · (d(n) − 1) + 1', 'h(n) = d(n)', 'h(n) = 2 · d(n)'], ans: 'h(FIN) = 0 y, si n ≠ FIN, h(n) = 0.5 · (d(n) − 1) + 1', why: 'El último paso es entrar en FIN (cuesta 1) y los d(n) − 1 anteriores cuestan al menos 0.5 cada uno. h(n) = d(n) no es admisible: hay casillas de 0.5.' },
          { type: 'num', q: 'h(INICIO) = ?', ans: 2, why: 'd(INICIO) = 3 → 0.5 · 2 + 1 = 2.' },
          { type: 'choice', q: '¿Por qué es consistente?', opts: ['Entre vecinos d cambia como mucho 1, así que h baja como mucho 0.5 ≤ coste de entrar en cualquier casilla; y al entrar en FIN h baja de 1 a 0 pagando 1', 'Porque h(FIN) = 0', 'No es consistente'], ans: 'Entre vecinos d cambia como mucho 1, así que h baja como mucho 0.5 ≤ coste de entrar en cualquier casilla; y al entrar en FIN h baja de 1 a 0 pagando 1' }
        ] },
        { kind: 'graph', title: 'b) A* de INICIO a FIN', graph: 'gHex', mode: 'astar', start: 'INI', end: 'FIN',
          intro: 'Cada hexágono es un nodo (letra = columna, número = altura). Debajo: <b>c</b> = lo que cuesta entrar y <b>h</b>. Empates: orden alfabético.' }
      ] },

    { id: 'p3-12', kind: 'qa', title: 'Ejercicio 12 · Espeleólogos y botellas',
      intro: enun('Espeleólogos y botellas', `<p>Cuatro espeleólogos tienen que cruzar un tramo inundado de una cueva, del punto <b>P1</b> al <b>P2</b>. Solo tienen <b>2 botellas de oxígeno</b> (Z1 y Z2), que empiezan en P1.</p>
<ul><li>Para cruzar (en cualquier sentido), cada espeleólogo necesita <b>una botella</b>, y cada botella la usa una persona a la vez. Así que cruzan como mucho 2 juntos, al ritmo del más lento.</li>
<li>Uno solo puede cruzar llevando <b>las 2 botellas</b> (respira de una), pero tarda <b>1 min más</b> por el peso. Así se pueden devolver las dos botellas a la vez.</li></ul>
<div class="tw"><table class="t enun"><tr><th>Espeleólogo</th><th>Anna</th><th>Beth</th><th>Carl</th><th>Dane</th></tr><tr><th>Minutos (con 1 botella)</th><td>3</td><td>6</td><td>10</td><td>11</td></tr></table></div>
<p class="mut">Ejemplo: Anna y Beth cruzan (6), Anna vuelve con las 2 botellas (3 + 1 = 4), Anna y Carl cruzan (10)… llevan 20 min.</p>`,
        ['Con Dijkstra, ¿cuál es el tiempo mínimo para que crucen todos?', '¿Hay otra combinación con el mismo tiempo? Si la hay, ¿cuál? Si no, demuéstralo.', 'Propón una heurística para una búsqueda <b>voraz (greedy)</b> que visite menos nodos que Dijkstra (no hace falta que sea admisible) y desarróllala.'], 'espeleólogos-y-botellas'),
      steps: [
        { type: 'choice', q: '¿Qué es un nodo?', opts: ['(quién está todavía en P1, cuántas botellas hay en P1)', 'Cada espeleólogo', 'Cada botella'], ans: '(quién está todavía en P1, cuántas botellas hay en P1)', why: 'Con eso sabes quién puede cruzar y en qué sentido. Inicio: ({A, B, C, D}, 2). Final: (∅, cualquier número).' },
        { type: 'choice', q: '¿Qué movimientos hay desde un lado con botellas?', opts: ['1 persona con 1 botella (su tiempo), 1 persona con las 2 (+1 min) o 2 personas con una cada una (el más lento)', 'Solo 2 personas a la vez', 'Cualquier número de personas'], ans: '1 persona con 1 botella (su tiempo), 1 persona con las 2 (+1 min) o 2 personas con una cada una (el más lento)' },
        { type: 'num', q: 'Tiempo mínimo para que crucen todos (min)', ans: 34, why: '6 + 4 + 11 + 7 + 6 = 34.' },
        { type: 'order', q: 'Ordena los viajes de la solución óptima', items: ['Anna y Beth cruzan (6)', 'Anna vuelve con las 2 botellas (3 + 1 = 4)', 'Carl y Dane cruzan (11)', 'Beth vuelve con las 2 botellas (6 + 1 = 7)', 'Anna y Beth cruzan (6)'] },
        { type: 'choice', q: '¿Hay otra combinación con 34 min?', opts: ['Sí: la misma, pero volviendo primero Beth (7) y después Anna (4)', 'No, es única', 'Sí: Anna acompaña a todos'], ans: 'Sí: la misma, pero volviendo primero Beth (7) y después Anna (4)', why: 'Son las dos únicas. Anna acompañando a todos: 11 + 4 + 10 + 4 + 6 = 35.' },
        { type: 'choice', q: 'Heurística para el voraz', opts: ['h(n) = tiempo del más lento que sigue en P1 (0 si no queda nadie)', 'h(n) = 0 para todo n', 'h(n) = número de botellas en P2'], ans: 'h(n) = tiempo del más lento que sigue en P1 (0 si no queda nadie)', why: 'Empuja a sacar primero a los lentos. Con ella el voraz solo saca 12 nodos de Q, mientras que Dijkstra saca unos 40 antes de terminar.' },
        { type: 'num', q: '¿Qué tiempo da el voraz con esa heurística?', ans: 35, why: 'Anna y Dane (11), Anna vuelve con 2 (4), Anna y Carl (10), Anna vuelve con 2 (4), Anna y Beth (6) = 35. Es más rápido de calcular pero no da el óptimo (34): el voraz no garantiza el mejor camino.' }
      ] },

    { id: 'p3-13', kind: 'qa', title: 'Ejercicio 13 · El GuardaNúmero',
      intro: enun('El GuardaNúmero', `<p>Un GuardaNúmero guarda un número binario de <b>N bits</b> y tiene 3 botones:</p>
<div class="tw"><table class="t enun"><tr><th>Botón</th><th>Qué hace</th><th>Ciclos</th></tr>
<tr><td><b>CA2</b></td><td>Cambia el bit de más a la derecha (0 ↔ 1)</td><td>1</td></tr>
<tr><td><b>SHL</b></td><td>Desplaza todos los bits una posición a la izquierda: el de la izquierda se pierde y entra un 0 por la derecha</td><td>2</td></tr>
<tr><td><b>NOT</b></td><td>Cambia todos los bits</td><td>3</td></tr></table></div>
<p class="mut">Ejemplo con N = 4 y el número 9 = 1001: CA2 → 1000 (1 ciclo), SHL → 0010 (2 ciclos), NOT → 0110 (3 ciclos).</p>
<p>Queremos pasar de un número a otro gastando el <b>mínimo de ciclos</b>.</p>`,
        ['Con N = 4, ¿qué secuencia lleva de 0 = 0000 a 11 = 1011 en el mínimo de ciclos? Demuestra que es óptima.', 'Define una heurística <b>consistente</b> (no trivial) válida para cualquier N y cualquier número objetivo. Demuestra que es consistente.', 'Con N = 5 y esa heurística, usa <b>A*</b> para pasar de 00000 a 01011. Demuestra que es óptima.'], 'el-guardanúmero'),
      steps: [
        { type: 'choice', q: '¿Qué es un nodo y qué es una arista?', opts: ['Nodo = el número guardado; arista = pulsar un botón, con sus ciclos', 'Nodo = cada botón', 'Nodo = cada bit'], ans: 'Nodo = el número guardado; arista = pulsar un botón, con sus ciclos', why: 'Es un grafo dirigido de 2ᴺ nodos con 3 aristas saliendo de cada uno. Costes distintos → Dijkstra.' },
        { type: 'num', q: 'N = 4: mínimo de ciclos de 0000 a 1011', ans: 8, why: 'CA2 (0001) + SHL (0010) + SHL (0100) + NOT (1011) = 1 + 2 + 2 + 3 = 8.' },
        { type: 'order', q: 'Ordena los botones de esa secuencia óptima', items: ['CA2 → 0001', 'SHL → 0010', 'SHL → 0100', 'NOT → 1011'] },
        { type: 'choice', q: 'Heurística propuesta (t = objetivo)', opts: ['h(x) = 0 si x = t; 1 si x y t solo difieren en el último bit; 2 en otro caso', 'h(x) = número de bits distintos de x y t', 'h(x) = 1 si x ≠ t'], ans: 'h(x) = 0 si x = t; 1 si x y t solo difieren en el último bit; 2 en otro caso', why: 'Si difieren en algún bit que no es el último, hace falta un SHL o un NOT (≥ 2 ciclos). El nº de bits distintos NO vale: NOT cambia N bits por solo 3 ciclos. «1 si x ≠ t» es trivial.' },
        { type: 'choice', q: '¿Por qué es consistente?', opts: ['CA2 (1) solo toca el último bit, así que h cambia como mucho 1; SHL (2) y NOT (3) cuestan ≥ 2 y h nunca pasa de 2', 'Porque h(t) = 0', 'No lo es'], ans: 'CA2 (1) solo toca el último bit, así que h cambia como mucho 1; SHL (2) y NOT (3) cuestan ≥ 2 y h nunca pasa de 2', why: 'En todos los casos h(x) ≤ c + h(y).' },
        { type: 'num', q: 'N = 5, con A*: mínimo de ciclos de 00000 a 01011', ans: 9, why: '1 + 2 + 2 + 1 + 2 + 1 = 9.' },
        { type: 'order', q: 'Ordena los botones de la secuencia óptima para N = 5', items: ['CA2 → 00001', 'SHL → 00010', 'SHL → 00100', 'CA2 → 00101', 'SHL → 01010', 'CA2 → 01011'] },
        { type: 'choice', q: '¿Por qué es óptima?', opts: ['La heurística es consistente: A* saca el objetivo de Q con g = 9 y todo lo que queda tiene f ≥ 9', 'Porque usa pocos botones', 'Porque no usa NOT'], ans: 'La heurística es consistente: A* saca el objetivo de Q con g = 9 y todo lo que queda tiene f ≥ 9', why: 'Con empates al número menor, A* saca 15 nodos de Q (de 32): 00000, 00001, 00010, 11111, 00011, 11110, 00100, 00101, 00110, 11100, 11101, 00111, 01000, 01010 y 01011.' }
      ] },

    { id: 'p3-14', kind: 'multi', title: 'Ejercicio 14 · Encantamientos de Minecraft',
      intro: enun('Encantamientos de Minecraft', `<p>Para encantar una espada se gastan <b>experiencia</b> y <b>lapislázuli</b>. Algunos encantamientos exigen tener antes otro. Esta tabla da lo que cuesta conseguir cada uno (además de lo gastado para tener el previo):</p>
<div class="tw"><table class="t enun"><tr><th>Destino</th><th>Experiencia</th><th>Lapislázuli</th><th>Previo</th></tr>${MC.map(([d, e, l, s]) => `<tr><td>${d}</td><td>${e}</td><td>${l}</td><td>${s === 'SIN' ? '—' : s}</td></tr>`).join('')}</table></div>
<p class="mut">B = Bloqueo, P = Poder, F = Filo, y el número es el nivel (P4 = Poder IV). Ejemplo: Filo II se consigue desde Filo I (6 exp. + 5 lap.), desde Poder II (7 + 5) o desde Bloqueo III (2 + 2).</p>__GgMcE__
<p>Queremos llegar al encantamiento más poderoso: <b>Poder IV</b>.</p>`,
        ['¿Cuál es la <b>experiencia</b> mínima para conseguir Poder IV? Demuestra que es la mínima.', '¿Cuál es la cantidad mínima de <b>lapislázuli</b>? Demuéstralo.', 'Si 1 punto de experiencia cuesta 1 min y 1 lapislázuli 2 min, ¿cuál es el <b>tiempo</b> mínimo? Demuéstralo.'], 'encantamientos-de-minecraft'),
      parts: [
        { kind: 'graph', title: 'a) Mínima experiencia', graph: 'gMcE', mode: 'sum', start: 'SIN', end: 'P4', intro: 'Grafo dirigido: SIN = espada sin encantar. Cada arista pesa la <b>experiencia</b>.' },
        { kind: 'graph', title: 'b) Mínimo lapislázuli', graph: 'gMcL', mode: 'sum', start: 'SIN', end: 'P4', intro: 'El mismo grafo, pero ahora cada arista pesa el <b>lapislázuli</b>.' },
        { kind: 'graph', title: 'c) Mínimo tiempo', graph: 'gMcT', mode: 'sum', start: 'SIN', end: 'P4', intro: 'Ahora cada arista pesa <b>experiencia + 2 · lapislázuli</b> (minutos).' }
      ] },

    { id: 'p3-15', kind: 'multi', title: 'Ejercicio 15 · Heurísticas no dominadas',
      intro: enun('Heurísticas no dominadas', `<p>En este grafo el nodo inicial es <b>A</b> y el objetivo <b>K</b>:</p>__Gg15__
<p>Una heurística h1 <b>domina</b> a h2 si h1(n) ≥ h2(n) en todos los nodos. Buscamos dos heurísticas que <b>no se dominen</b>: que haya un nodo n con h1(n) > h2(n) y otro m con h2(m) > h1(m). Una heurística es trivial si vale lo mismo en todos los nodos, o en todos menos uno.</p>
<p>Un nodo se <b>visita</b> cuando se generan sus sucesores. En caso de empate se elige el nodo <b>mayor en orden alfabético</b>.</p>`,
        ['Define una heurística h1 consistente no trivial y demuestra que es consistente.', 'Define otra h2 consistente no trivial, que no domine ni sea dominada por h1. Demuéstralo.', '✏️ Desarrolla el algoritmo <b>voraz</b> con h1: camino, coste y nodos visitados.', '✏️ Desarrolla el algoritmo <b>voraz</b> con h2: camino, coste y nodos visitados.'], 'heurísticas-no-dominadas'),
      parts: [
        { kind: 'qa', title: 'a) Las dos heurísticas', steps: [
          { type: 'choice', q: 'h1 propuesta', opts: ['h1(n) = número mínimo de aristas de n a K (todas pesan ≥ 1)', 'h1(n) = 1 si n ≠ K', 'h1(n) = peso de la arista más barata de n'], ans: 'h1(n) = número mínimo de aristas de n a K (todas pesan ≥ 1)', why: 'Consistente: entre vecinos cambia como mucho 1 y cada arista pesa ≥ 1.' },
          { type: 'num', q: 'h1(A) = ?', ans: 4, why: 'A → D → G → J → K.' },
          { type: 'choice', q: 'Sea d*(n) el coste real mínimo de n a K. h2 propuesta', opts: ['h2(n) = max(0, d*(n) − 2)', 'h2(n) = d*(n) + 2', 'h2(n) = 2 · h1(n)'], ans: 'h2(n) = max(0, d*(n) − 2)', why: 'd* es consistente; restarle una constante (y no bajar de 0) la sigue dejando consistente, porque las diferencias entre vecinos no crecen.' },
          { type: 'num', q: 'h2(A) = ?', ans: 7, why: 'd*(A) = 9 (A → C → F → G → J → K) → 9 − 2 = 7.' },
          { type: 'choice', q: '¿Por qué no se dominan?', opts: ['h1(H) = 1 > h2(H) = 0, pero h2(A) = 7 > h1(A) = 4', 'Porque las dos son consistentes', 'Sí se dominan'], ans: 'h1(H) = 1 > h2(H) = 0, pero h2(A) = 7 > h1(A) = 4' }
        ] },
        { kind: 'graph', title: 'b) Voraz con h1', graph: 'g15a', mode: 'greedy', start: 'A', end: 'K', tieDesc: true,
          intro: 'Voraz: Q ordenada solo por h1. <b>Empates: la letra mayor</b> (D antes que C, C antes que B…).' },
        { kind: 'graph', title: 'c) Voraz con h2', graph: 'g15b', mode: 'greedy', start: 'A', end: 'K', tieDesc: true,
          intro: 'Igual, pero con h2. <b>Empates: la letra mayor</b>.' },
        { kind: 'qa', title: 'd) Comparación', steps: [
          { type: 'num', q: 'Con h1: ¿cuántos nodos se visitan (incluido K)?', ans: 5, why: 'A, D, G, J, K.' },
          { type: 'num', q: 'Coste del camino A → D → G → J → K', ans: 10, why: '2 + 3 + 3 + 2' },
          { type: 'choice', q: '¿Es el óptimo?', opts: ['No: el óptimo es 9 (A → C → F → G → J → K)', 'Sí'], ans: 'No: el óptimo es 9 (A → C → F → G → J → K)', why: 'El voraz no mira lo que cuesta ir, solo h: no garantiza el óptimo. Aquí h1 y h2 llevan al mismo camino.' }
        ] }
      ] },

    { id: 'p3-16', kind: 'multi', title: 'Ejercicio 16 · Límites de Dijkstra y A*',
      intro: enun('Límites de Dijkstra y A*', '<p>Dos demostraciones con contraejemplos sencillos.</p>',
        ['Demuestra que Dijkstra no garantiza el camino más corto si hay aristas de peso <b>negativo</b>.', 'Demuestra que A* no garantiza el camino más corto si la heurística <b>no es consistente</b>.'], 'límites-de-dijkstra-y-a'),
      parts: [
        { ...clase.find(e => e.id === 'c-neg'), kind: 'qa', title: 'a) Dijkstra con un peso negativo' },
        { kind: 'graph', title: 'b) A* con una heurística no consistente', graph: 'g16', mode: 'astar', start: 'S', end: 'G',
          intro: 'Contraejemplo: queremos ir de S a G. La h de debajo de cada nodo es <b>admisible</b> (nunca se pasa) pero <b>no consistente</b>. Haz A* y fíjate en qué camino devuelve.' },
        { kind: 'qa', title: 'c) Conclusión', steps: [
          { type: 'num', q: '¿Qué coste devuelve A*?', ans: 6, why: 'S → B → C → G = 1 + 2 + 3.' },
          { type: 'num', q: '¿Cuál es el coste real mínimo?', ans: 5, why: 'S → A → C → G = 1 + 1 + 3.' },
          { type: 'choice', q: '¿Dónde falla la consistencia?', opts: ['En la arista A–C: h(A) = 4 > w(A, C) + h(C) = 1 + 0', 'En S–B', 'En C–G'], ans: 'En la arista A–C: h(A) = 4 > w(A, C) + h(C) = 1 + 0', why: 'Por esa h tan alta, A espera en Q; C sale antes por B con g = 3 y se cierra. Cuando por fin sale A (g = 1), ya no puede mejorar C (lo correcto sería 2).' }
        ] }
      ] }
  ];

  LESSONS.splice(LESSONS.findIndex(l => l.id === 'curso3') + 1, 0, {
    id: 'propuestos3', tema: 3, t: 'Ejercicios propuestos', sub: 'Los 16 ejercicios propuestos del Tema 3 (3.e00), con dibujo, guía y solución',
    learn: `
<p>Los <b>16 ejercicios propuestos</b> del Tema 3 de la web de la asignatura (3.e00). Están redactados de nuevo y con los dibujos rehechos; en cada uno tienes el enlace al original.</p>
<div class="tw"><table class="t"><tr><th>#</th><th>Ejercicio</th><th>Qué es</th></tr>
<tr><td>1</td><td>El tesoro del aventurero</td><td>Heurística + A* en un tablero</td></tr>
<tr><td>2</td><td>Navegación en el Caribe</td><td>Dijkstra en grafo dirigido (viento)</td></tr>
<tr><td>3</td><td>Camino al examen</td><td>Dijkstra pasando por un baño</td></tr>
<tr><td>4–5</td><td>Admisibilidad / La arista X</td><td>Comprobar heurísticas</td></tr>
<tr><td>6</td><td>Asalto a la cafetería</td><td>Dijkstra de ida y de vuelta</td></tr>
<tr><td>7–8</td><td>Las dos jarras / El puente y la linterna</td><td>Dijkstra sobre estados</td></tr>
<tr><td>9</td><td>Heurística para el grafo</td><td>Heurística + A*</td></tr>
<tr><td>10</td><td>Metro de Springfield</td><td>Dijkstra con horarios</td></tr>
<tr><td>11</td><td>Mapa hexagonal</td><td>Heurística + A*</td></tr>
<tr><td>12</td><td>Espeleólogos y botellas</td><td>Dijkstra sobre estados + voraz</td></tr>
<tr><td>13</td><td>El GuardaNúmero</td><td>Dijkstra / A* sobre números binarios</td></tr>
<tr><td>14</td><td>Encantamientos de Minecraft</td><td>Dijkstra con tres costes distintos</td></tr>
<tr><td>15</td><td>Heurísticas no dominadas</td><td>Dos heurísticas + voraz</td></tr>
<tr><td>16</td><td>Límites de Dijkstra y A*</td><td>Contraejemplos</td></tr></table></div>
<div class="nb">Problema «raro» (jarras, botellas, números…) → nodo = estado, arista = acción con su coste. Heurística consistente típica: (pasos que faltan como mínimo) × (coste mínimo de un paso).</div>`,
    ejemplos: [],
    ex: EX
  });
})();
