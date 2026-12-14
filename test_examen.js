/* Test tipo examen: «¿qué es…?», «¿a qué hace referencia…?», «¿qué usarías…?» y verdadero/falso.
   Mismo formato que el resto del modo juego: [pregunta, [correcta, ...incorrectas], explicación]. */
(() => {
  const OPC = ['Un algoritmo de optimización', 'Un formato de representación de datos', 'Un hardware especializado en cálculos matriciales', 'Un tipo de red neuronal'];
  const ALG = 0, REP = 1, HW = 2, RN = 3;
  const que = (x, i, why) => [`¿Qué es ${x}?`, [OPC[i], ...OPC.filter((_, j) => j !== i)], why];
  const V = (q, why) => [q, ['Verdadero', 'Falso'], why];
  const F = (q, why) => [q, ['Falso', 'Verdadero'], why];

  TEORIA[6] = {
    lbl: 'Test tipo examen', libre: true,
    t: 'Test tipo examen', sub: '«¿Qué es…?», «¿a qué hace referencia…?», «¿qué usarías…?» y verdadero/falso, como en los exámenes', e: '🧪',
    niveles: [
      { t: '¿Qué es…? (las 4 cajas)', e: '📦', learn: `
        <p>En el examen sale mucho una pregunta con <b>siempre las mismas 4 opciones</b>. Tienes que meter cada palabra en su caja:</p>
        <table class="t"><tr><th>Caja</th><th>Qué es</th><th>Ejemplos</th></tr>
          <tr><td>⚙️ <b>Algoritmo de optimización</b></td><td>Unos pasos para <b>buscar la mejor solución</b></td><td>Dijkstra, A*, BFS, DFS, minimax, descenso de gradiente, hill climbing, algoritmo evolutivo, búsqueda tabú, recocido simulado</td></tr>
          <tr><td>🗂️ <b>Formato de representación de datos</b></td><td>Una forma de <b>guardar u organizar</b> información</td><td>Grafo, árbol, RDF, OWL, ontología, Linked data, tabla</td></tr>
          <tr><td>🔌 <b>Hardware</b> (cálculos matriciales)</td><td>Un <b>chip físico</b></td><td>GPU, TPU</td></tr>
          <tr><td>🧠 <b>Red neuronal</b></td><td>Un <b>modelo que aprende de datos</b></td><td>GPT, transformer, LLM, perceptrón, red convolucional</td></tr></table>
        <div class="nb">Truco: pregúntate «¿esto <b>hace</b> algo (pasos)?» → algoritmo. «¿Esto <b>guarda</b> algo?» → representación. «¿Se puede <b>tocar</b>?» → hardware. «¿Se <b>entrena</b> con datos?» → red neuronal.</div>`,
        qs: [
          que('una GPU', HW, 'Graphics Processing Unit: un chip que hace muy rápido operaciones con matrices.'),
          que('una TPU', HW, 'Es el chip de Google pensado para redes neuronales: hardware, como la GPU.'),
          que('OWL', REP, 'OWL es un lenguaje para escribir ontologías: representa conocimiento.'),
          que('RDF', REP, 'RDF guarda datos como tripletas sujeto–predicado–objeto: representación.'),
          que('un grafo', REP, 'Nodos y aristas: una forma de representar relaciones. Dijkstra es el algoritmo que lo recorre.'),
          que('un árbol', REP, 'Un grafo sin ciclos: sirve para representar jerarquías o partidas.'),
          que('una ontología', REP, 'Describe los conceptos de un dominio y cómo se relacionan: representación del conocimiento.'),
          que('un GPT', RN, 'Generative Pre-trained Transformer: una red neuronal (transformer).'),
          que('un transformer', RN, 'Arquitectura de red neuronal con atención (2017).'),
          que('un LLM', RN, 'Large Language Model: un transformer enorme entrenado con texto.'),
          que('un perceptrón', RN, 'La red neuronal más simple: una sola neurona.'),
          que('A*', ALG, 'Busca el camino de menor coste usando g + h: algoritmo de optimización/búsqueda.'),
          que('Dijkstra', ALG, 'Algoritmo que encuentra el camino de menor coste.'),
          que('el descenso de gradiente', ALG, 'Pasos que van bajando la función hasta un mínimo.'),
          que('hill climbing', ALG, 'Búsqueda local: se mueve al mejor vecino mientras mejore.'),
          que('un algoritmo evolutivo', ALG, 'Optimiza una población con selección, cruce y mutación.'),
          que('la búsqueda tabú', ALG, 'Búsqueda local que prohíbe volver a soluciones recientes.'),
          que('minimax', ALG, 'Algoritmo que busca la mejor jugada suponiendo un rival óptimo.'),
          ['¿Cuál de estos NO es un algoritmo de optimización?', ['Una red neuronal', 'Un algoritmo evolutivo', 'La búsqueda tabú', 'A*'], 'La red neuronal es un modelo que aprende; los otros tres buscan la mejor solución.'],
          ['¿Cuál de estos NO es un formato de representación de datos?', ['El descenso de gradiente', 'Un grafo', 'RDF', 'OWL'], 'El descenso de gradiente es un algoritmo; los otros guardan información.'],
          ['¿Cuál de estos es hardware?', ['GPU', 'GPT', 'OWL', 'A*'], 'Cuidado con GPU y GPT: GPU es el chip, GPT es la red neuronal.'],
        ] },

      { t: '¿A qué hace referencia…?', e: '🔎', learn: `
        <table class="t"><tr><th>Término</th><th>Hace referencia a…</th></tr>
          <tr><td><b>Inferencia</b></td><td>Deducir datos nuevos a partir de otros conocidos</td></tr>
          <tr><td><b>Sistema experto</b></td><td>Sistema basado en <b>reglas</b>, con base de conocimiento y motor de inferencia (razonamiento <b>simbólico</b>)</td></tr>
          <tr><td><b>Base de conocimiento</b></td><td>Donde se guardan los hechos y las reglas (no razona)</td></tr>
          <tr><td><b>Motor de inferencia</b></td><td>La parte que aplica las reglas a los hechos (Prolog funciona como uno)</td></tr>
          <tr><td><b>Aprendizaje automático</b></td><td>Reconocer patrones a partir de datos (razonamiento <b>conexionista</b>)</td></tr>
          <tr><td><b>Red neuronal</b></td><td>Un sistema de aprendizaje automático</td></tr>
          <tr><td><b>Agente</b></td><td>Sistema que <b>toma decisiones en un entorno</b> (percibe y actúa)</td></tr>
          <tr><td><b>Ontología</b></td><td>Describir los conceptos de un dominio y sus relaciones</td></tr>
          <tr><td><b>Linked data</b></td><td>Datos enlazados entre sí en la web (una ontología de datos enlazados)</td></tr></table>
        <div class="nb">Trampa típica: «entrenamiento» suena a sistema experto, pero es de <b>machine learning</b>. Un sistema experto no se entrena: se le escriben las reglas.</div>`,
        qs: [
          ['¿A qué hace referencia la inferencia?', ['A deducir datos nuevos a partir de otros conocidos', 'A buscar la mejor solución en un espacio de búsqueda', 'A recomendar la mejor solución a un problema', 'A un sistema de clasificación de datos'], 'Ej.: si sé «A → B» y sé A, infiero B.'],
          ['¿A qué hace referencia el término sistema experto?', ['A un sistema basado en reglas', 'A un sistema de reconocimiento de patrones', 'A un sistema de recomendación basado en datos', 'A un sistema que contiene todo el conocimiento posible'], 'Reglas SI… ENTONCES escritas por expertos, más un motor de inferencia.'],
          ['¿A qué hace referencia el aprendizaje automático?', ['A reconocer patrones a partir de datos', 'A automatizar tareas de educación', 'A sistemas simbólicos de representación del conocimiento', 'A algoritmos que explican siempre su funcionamiento'], 'Machine learning = aprender de datos (conexionista).'],
          ['¿A qué hace referencia el término agente?', ['A un sistema que toma decisiones en un entorno', 'A un sistema de reglas', 'A un sistema conexionista', 'A un sistema de optimización multiobjetivo'], 'Percibe el entorno y actúa sobre él.'],
          ['¿Qué es una red neuronal?', ['Un sistema de aprendizaje automático', 'Un sistema experto', 'Un sistema de razonamiento basado en reglas', 'Un sistema de recomendación'], 'Aprende sus parámetros a partir de datos.'],
          ['Linked data hace referencia a…', ['una ontología de datos enlazados', 'un sistema inteligente conectado', 'un sistema experto por todo internet', 'un sistema de recomendación con big data'], 'Datos publicados y enlazados entre sí (RDF, URIs).'],
          ['¿Para qué sirve una ontología en IA?', ['Para describir los conceptos de un dominio y cómo se relacionan', 'Para entrenar redes neuronales', 'Para acelerar cálculos con matrices', 'Para optimizar funciones'], 'Es representación del conocimiento.'],
          ['¿Qué afirmación es FALSA sobre los sistemas expertos?', ['Usan razonamiento conexionista', 'Están basados en reglas', 'Tienen una base de conocimiento', 'Usan razonamiento simbólico'], 'Son simbólicos; conexionista es el machine learning.'],
          ['¿Cuál de estos términos NO tiene que ver con un sistema experto?', ['Entrenamiento', 'Base de conocimiento', 'Motor de inferencia', 'Sistema de producción'], 'El entrenamiento es de machine learning.'],
          ['¿Qué es correcto sobre Prolog?', ['Funciona como motor de inferencia', 'Se usa para aprendizaje automático', 'Es un lenguaje imperativo', 'Solo tiene bucles while'], 'Es lógico/declarativo: le das hechos y reglas y deduce.'],
          ['La base de conocimiento de un sistema experto…', ['guarda hechos y reglas, pero no razona', 'es el motor de inferencia', 'se entrena con datos', 'es una red neuronal'], 'Quien razona es el motor de inferencia.'],
          ['¿Qué es el razonamiento simbólico?', ['Trabajar con símbolos y reglas lógicas', 'Aprender patrones de datos', 'Usar GPUs', 'Generar imágenes'], 'Simbólico = reglas; conexionista = datos.'],
        ] },

      { t: '¿Qué usarías para…?', e: '🧰', learn: `
        <table class="t"><tr><th>Problema</th><th>Herramienta</th></tr>
          <tr><td>Diagnóstico de enfermedades (reglas conocidas)</td><td><b>Sistema experto</b></td></tr>
          <tr><td>Clasificar imágenes, reconocer voz</td><td><b>Red neuronal</b> (aprendizaje automático)</td></tr>
          <tr><td>Planificar rutas / mejor ruta en un mapa</td><td><b>A*</b> o Dijkstra</td></tr>
          <tr><td>Aprender a actuar probando y recibiendo premios (conducción, robots, juegos)</td><td><b>Aprendizaje por refuerzo</b></td></tr>
          <tr><td>Minimizar una función derivable</td><td><b>Descenso de gradiente</b></td></tr>
          <tr><td>Función con muchos mínimos locales</td><td><b>Metaheurística global</b> (evolutivo, recocido…), no búsqueda local</td></tr>
          <tr><td>Juego por turnos contra un rival</td><td><b>Minimax</b> (+ poda alfa-beta)</td></tr>
          <tr><td>Decidir con probabilidades conocidas</td><td><b>MEU</b></td></tr>
          <tr><td>Optimizar dos objetivos a la vez</td><td><b>Frente de Pareto</b></td></tr>
          <tr><td>Comportamiento de un NPC</td><td><b>Behavior tree</b></td></tr>
          <tr><td>Generar texto</td><td><b>LLM</b> (transformer)</td></tr></table>`,
        qs: [
          ['¿En qué ocasión usarías un sistema experto?', ['Para diagnóstico de enfermedades', 'Para clasificación de imágenes', 'Para planificación de rutas', 'Para conducción automática'], 'El conocimiento médico se puede escribir como reglas.'],
          ['¿En qué ocasión usarías aprendizaje por refuerzo?', ['Para conducción automática', 'Para diagnóstico de enfermedades', 'Para clasificación de imágenes', 'Para planificación de rutas'], 'Un agente que aprende a actuar en un entorno a base de premios y castigos.'],
          ['¿En qué ocasión usarías una red neuronal?', ['Para clasificación de imágenes', 'Para diagnóstico con reglas fijas', 'Para planificación de rutas', 'Para resolver un sistema de ecuaciones'], 'Patrones en datos que nadie sabe escribir como reglas.'],
          ['¿Qué escenario es más razonable resolver con A*?', ['Buscar la mejor ruta en Google Maps', 'Explorar una zona desconocida', 'Encontrar la solución de un sistema de ecuaciones', 'Clasificar correos como spam'], 'Mapa conocido + buena heurística (distancia en línea recta).'],
          ['Quieres minimizar f(x, y) = x² + y², que es derivable. ¿Qué usas?', ['Descenso de gradiente', 'Minimax', 'Un sistema experto', 'BFS'], 'Sigues −gradiente hasta el mínimo.'],
          ['Tu función tiene muchísimos mínimos locales. ¿Qué es mejor?', ['Una metaheurística global (p. ej., un algoritmo evolutivo)', 'Hill climbing simple', 'Descenso de gradiente desde un punto', 'BFS'], 'La búsqueda local se queda atascada en el primer mínimo local.'],
          ['Programar una IA para jugar a las tres en raya contra una persona:', ['Minimax', 'Dijkstra', 'Descenso de gradiente', 'Un frente de Pareto'], 'Juego por turnos con rival: minimax (y alfa-beta para podar).'],
          ['Elegir entre tres inversiones sabiendo la probabilidad de cada escenario:', ['MEU (máxima utilidad esperada)', 'Minimax', 'A*', 'Hill climbing'], 'Con probabilidades conocidas, se maximiza la utilidad esperada.'],
          ['Quieres un coche barato Y rápido a la vez:', ['Optimización multiobjetivo: frente de Pareto', 'Dijkstra', 'Un sistema experto', 'Minimax'], 'Dos objetivos en conflicto → soluciones no dominadas.'],
          ['Controlar el comportamiento de un enemigo en un videojuego:', ['Un behavior tree', 'Un frente de Pareto', 'RDF', 'Descenso de gradiente'], 'Selector, Sequence, condiciones y acciones.'],
          ['¿Qué usarías para encontrar el camino con MENOS PASOS en un laberinto (todos los pasos cuestan lo mismo)?', ['BFS', 'DFS', 'Descenso de gradiente', 'Minimax'], 'Con costes iguales, BFS da el camino más corto.'],
          ['Problemas con una solución exacta y reglas bien conocidas: ¿qué suele encajar mejor?', ['Un sistema experto', 'Una red neuronal', 'Un LLM', 'Un algoritmo evolutivo'], 'Si sabes las reglas, escríbelas: es exacto y explicable.'],
        ] },

      { t: 'Verdadero o falso: conceptos y optimización', e: '✅', learn: `
        <p>En algunos exámenes el test es de <b>verdadero/falso</b>. Las frases suelen tener una palabra trampa: <b>siempre</b>, <b>nunca</b>, <b>requiere</b>…</p>
        <ul><li>Un <b>agente</b> toma decisiones en un entorno; no tiene por qué aprender de datos.</li>
          <li>Una función objetivo solo necesita poder <b>comparar</b> soluciones: no tiene que ser positiva ni biyectiva.</li>
          <li>Con muchos mínimos locales, la búsqueda local se atasca → mejor metaheurísticas.</li>
          <li>La IA generativa actual es <b>aprendizaje automático</b> (redes neuronales).</li></ul>`,
        qs: [
          F('Un agente es un sistema que aprende a partir de datos.', 'Un agente toma decisiones en un entorno. Puede aprender o no.'),
          V('En problemas con soluciones exactas, los sistemas expertos suelen ser más adecuados que el aprendizaje automático.', 'Si conoces las reglas, escribirlas es exacto y explicable.'),
          V('La inferencia es la capacidad de obtener conocimiento nuevo a partir del que ya existe.', 'Es la definición.'),
          V('Una red neuronal es un ejemplo de aprendizaje automático.', 'Aprende sus pesos con datos.'),
          F('Un problema de optimización requiere una función objetivo biyectiva.', 'Solo hace falta poder evaluar y comparar soluciones.'),
          F('Un problema de optimización requiere una función objetivo siempre positiva.', 'Puede tomar cualquier valor; buscamos el mínimo o el máximo.'),
          F('Con muchos puntos críticos (máximos, mínimos, puntos de silla) es mejor la búsqueda local.', 'La búsqueda local se queda en el primer óptimo local.'),
          V('Los algoritmos evolutivos son algoritmos de optimización inspirados en la biología.', 'Selección natural, cruce y mutación.'),
          F('El concepto GPU hace referencia a un tipo de software.', 'Es hardware.'),
          V('La IA generativa actual se basa principalmente en aprendizaje automático.', 'Transformers y modelos de difusión: redes neuronales.'),
          F('La base de conocimiento es el sistema de inferencia.', 'Guarda hechos y reglas; quien infiere es el motor de inferencia.'),
          F('La mayoría de sistemas de visión artificial son sistemas expertos.', 'Son redes neuronales (aprendizaje automático).'),
          F('El descenso de gradiente garantiza encontrar el mínimo global.', 'Puede quedarse en un mínimo local.'),
          V('El frente de Pareto está formado por las soluciones no dominadas.', 'Ninguna otra es mejor en todo a la vez.'),
          F('Si un modelo publica sus pesos, es open source.', 'Pesos abiertos ≠ open source (faltan datos y código de entrenamiento).'),
          V('La búsqueda exhaustiva consiste en probar todas las posibles soluciones.', 'Por eso es inviable cuando hay demasiadas.'),
        ] },

      { t: 'Verdadero o falso: búsqueda y juegos', e: '🔁', learn: `
        <ul><li><b>BFS</b> encuentra solución si existe (en grafos finitos), pero la <b>óptima solo si todos los costes son iguales</b>.</li>
          <li><b>h(n) = 0</b> es admisible y consistente (con costes ≥ 0) → A* con h = 0 es Dijkstra: óptimo, pero lento.</li>
          <li><b>Consistente ⇒ admisible</b> (si h(meta) = 0). Al revés no.</li>
          <li>Ordenar por <b>2·g + h</b> con h = 0 es ordenar por g → sigue siendo óptimo.</li>
          <li>La <b>poda alfa-beta</b> no cambia el resultado de minimax: solo se ahorra ramas.</li></ul>`,
        qs: [
          F('La búsqueda en anchura (BFS) siempre garantiza la solución óptima.', 'Solo si todas las aristas cuestan lo mismo.'),
          V('En un grafo finito con alguna solución, BFS siempre encuentra una solución.', 'Recorre todo por niveles: si existe, llega.'),
          V('La heurística h(n) = 0 es consistente (con costes no negativos).', '0 ≤ coste + 0 en todas las aristas.'),
          V('A* con h(n) = 0 encuentra siempre el camino óptimo.', 'Es exactamente Dijkstra.'),
          F('Una heurística es consistente siempre que la función de coste sea no negativa.', 'Depende de la heurística, no solo de los costes.'),
          V('Ordenar por f(n) = 2·g(n) + h(n) con h(n) = 0 encuentra la solución óptima.', 'Con h = 0 es ordenar por 2·g, que es lo mismo que por g: Dijkstra.'),
          V('Toda heurística consistente (con h(meta) = 0) es admisible.', 'Sumando la desigualdad por el camino óptimo se llega a h ≤ h*.'),
          F('Toda heurística admisible es consistente.', 'Hay admisibles que no son consistentes (lo viste en «La arista X»).'),
          F('Dijkstra funciona correctamente con pesos negativos.', 'Necesita pesos ≥ 0: lo que sale de la cola debe ser definitivo.'),
          V('Minimax supone que el rival juega de forma óptima.', 'MAX maximiza y MIN minimiza.'),
          F('La poda alfa-beta puede cambiar el resultado de minimax.', 'Da el mismo valor; solo evita explorar ramas inútiles.'),
          V('A* con una heurística admisible encuentra el camino óptimo.', 'Nunca sobreestima, así que no descarta el mejor camino.'),
          F('Greedy (f = h) siempre encuentra el camino óptimo.', 'Ignora g: es rápido pero puede equivocarse.'),
          V('DFS puede encontrar una solución que no es la óptima.', 'Va a fondo por la primera rama que encuentra.'),
          V('Si en un juego el rival juega al azar, se usa la utilidad esperada (expectimax) en vez de minimax.', 'Se pondera con probabilidades en los nodos de azar.'),
        ] },
    ]
  };
})();
