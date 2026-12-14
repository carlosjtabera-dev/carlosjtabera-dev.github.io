/* ============================================================
   Teoría en modo juego · Temas 1, 2 (sin Prolog) y 5
   Cada nivel: una explicación corta + preguntas con vidas.
   Formato de pregunta: [enunciado, [correcta, otra, otra, ...], explicación]
   (las opciones se barajan al jugar)
   ============================================================ */

const TEORIA = {
  1: {
    t: 'Introducción a la IA', sub: 'Qué es la IA, de dónde viene y cómo está hoy', e: '🤖',
    niveles: [
      { t: '¿Qué es la IA?', e: '💡', learn: `
        <ul>
          <li><b>Inteligencia</b>: capacidad de <b>comprender, razonar y adaptarse</b> a entornos que cambian; o dicho de otra forma, de <b>alcanzar metas</b>.</li>
          <li><b>LA</b> Inteligencia Artificial (con artículo determinado) es la <b>disciplina</b>: el campo que intenta construir sistemas que resuelvan problemas de forma autónoma.</li>
          <li><b>UNA</b> inteligencia artificial es un <b>sistema concreto</b>: el reconocedor de voz del móvil, el motor de ajedrez…</li>
        </ul>
        <p>Los ejercicios de la asignatura son siempre de <b>búsqueda</b>, de 4 tipos:</p>
        <table class="t"><tr><th>Tipo</th><th>Ejemplo</th><th>Tema</th></tr>
          <tr><td>Búsqueda óptima</td><td>Camino más corto (Dijkstra, A*)</td><td>3</td></tr>
          <tr><td>Con incertidumbre</td><td>Decidir con probabilidades (MEU)</td><td>4</td></tr>
          <tr><td>Con adversario</td><td>Juegos por turnos (minimax)</td><td>4</td></tr>
          <tr><td>Por optimización</td><td>Metaheurísticas, evolutivos</td><td>5</td></tr></table>
        <div class="nb">Si la asignatura entera fuera una sola palabra: <b>OPTIMIZACIÓN</b>.</div>`,
        qs: [
          ['¿Qué diferencia hay entre «LA IA» y «UNA IA»?', ['LA IA es la disciplina; UNA IA es un sistema concreto', 'Son exactamente lo mismo', 'LA IA es un robot y UNA IA es un programa', 'UNA IA es la disciplina y LA IA un sistema concreto'], 'Con artículo determinado hablamos del campo de estudio; con indeterminado, de un sistema en particular.'],
          ['El programa que reconoce tu voz en el móvil es…', ['UNA inteligencia artificial', 'LA inteligencia artificial', 'Una disciplina científica', 'No es IA porque no razona'], 'Es un sistema concreto que hace una tarea inteligente → UNA IA.'],
          ['Si toda la asignatura se resumiera en una palabra, sería…', ['Optimización', 'Programación', 'Estadística', 'Robótica'], 'Todas las búsquedas que vemos (caminos, decisiones, juegos, metaheurísticas) consisten en optimizar algo.'],
          ['Jugar al Conecta 4 contra alguien que también piensa es búsqueda…', ['con adversario', 'óptima', 'por optimización', 'aleatoria'], 'Hay un rival que mueve en tu contra → búsqueda con adversario (minimax, tema 4).'],
          ['Encontrar la ruta más corta entre dos ciudades es búsqueda…', ['óptima', 'con adversario', 'con incertidumbre', 'evolutiva'], 'Es el tema 3: Dijkstra / A* encuentran el camino óptimo.'],
          ['Según la definición de clase, la inteligencia es…', ['La capacidad de comprender, razonar y adaptarse (alcanzar metas)', 'Saberse muchos datos de memoria', 'Calcular muy rápido', 'Tener emociones'], 'La clave es adaptarse y conseguir objetivos, no memorizar ni calcular rápido.'],
        ] },

      { t: 'Historia de la IA', e: '📜', learn: `
        <table class="t"><tr><th>Año</th><th>Qué pasó</th></tr>
          <tr><td>1637</td><td>Descartes plantea la idea de <b>autómata</b> (Discurso del método)</td></tr>
          <tr><td>1950</td><td>Turing publica el <b>test de Turing</b> · Shannon hace una máquina que <b>aprende un laberinto</b></td></tr>
          <tr><td>1956</td><td>Nace el término <b>«Inteligencia Artificial»</b></td></tr>
          <tr><td>1966</td><td>Primer <b>chatbot</b></td></tr>
          <tr><td>…</td><td><b>Invierno de la IA</b>: se frena el interés y el dinero</td></tr>
          <tr><td>1997</td><td><b>Deep Blue</b> gana a Kasparov al ajedrez</td></tr>
          <tr><td>2004</td><td>Vehículos autónomos</td></tr>
          <tr><td>2011</td><td><b>Watson</b> gana el concurso Jeopardy</td></tr>
          <tr><td>2015</td><td>La IA ve mejor que los humanos (<b>ImageNet</b>)</td></tr>
          <tr><td>2016</td><td><b>AlphaGo</b> gana al campeón de Go</td></tr></table>
        <p><b>Personajes:</b> Shannon (teoría de la información) · Turing (computación moderna) · McCarthy (le pone nombre a la IA) · Minsky (bases de las redes neuronales, <i>Perceptrons</i>) · Hinton (padre del deep learning, Turing 2018 y Nobel 2024).</p>
        <div class="nb">Truco para el orden: <b>Deep Blue (97) → Watson (11) → ImageNet (15) → AlphaGo (16)</b>: ajedrez, concurso, imágenes, Go.</div>`,
        qs: [
          ['¿En qué año aparece el término «Inteligencia Artificial»?', ['1956', '1950', '1997', '1637'], 'En 1956 se acuña el término; 1950 es el test de Turing.'],
          ['Según el test de Turing, una máquina es inteligente si…', ['consigue que un humano crea que está hablando con otra persona', 'gana a un humano al ajedrez', 'resuelve un laberinto sola', 'tiene emociones'], 'Turing (1950): si engaña a un humano haciéndole creer que es humana, merece llamarse inteligente.'],
          ['¿Cuál de estos hitos es el MÁS ANTIGUO?', ['Deep Blue gana a Kasparov', 'Watson gana Jeopardy', 'AlphaGo gana al campeón de Go', 'La IA supera a los humanos en ImageNet'], 'Deep Blue es de 1997; los demás son de 2011, 2016 y 2015.'],
          ['¿A quién se atribuye el término «Inteligencia Artificial»?', ['John McCarthy', 'Alan Turing', 'Claude Shannon', 'Geoffrey Hinton'], 'McCarthy le puso nombre al campo.'],
          ['¿Quién es el padre de la teoría de la información y programó una máquina que aprendía un laberinto?', ['Claude Shannon', 'Marvin Minsky', 'John McCarthy', 'Descartes'], 'Shannon, 1950.'],
          ['Geoffrey Hinton es conocido como…', ['el padre del deep learning', 'el inventor del test de Turing', 'el creador de Deep Blue', 'quien acuñó el término IA'], 'Hinton: deep learning, premio Turing 2018 y Nobel 2024.'],
          ['¿Qué fue el «invierno de la IA»?', ['Una época en la que se frenaron el interés y la financiación de la IA', 'Cuando Deep Blue ganó al ajedrez', 'El año en que se inventó el primer chatbot', 'Un tipo de red neuronal'], 'Después de muchas promesas, los avances tardaron y la IA perdió apoyo durante años.'],
          ['¿Qué pasó en 1966?', ['Apareció el primer chatbot', 'Deep Blue ganó a Kasparov', 'Se acuñó el término IA', 'Turing publicó su test'], '1966: primer chatbot. 1956 es el nombre «IA» y 1950 el test de Turing.'],
          ['¿Quién planteó en 1637 la idea de autómata (Discurso del método)?', ['Descartes', 'Turing', 'Shannon', 'McCarthy'], 'Es el antecedente más antiguo de la tabla.'],
          ['Watson (IBM) es famoso por…', ['ganar el concurso Jeopardy en 2011', 'ganar al Go en 2016', 'ganar al ajedrez en 1997', 'predecir proteínas'], 'Ajedrez = Deep Blue (97), concurso = Watson (11), Go = AlphaGo (16).'],
          ['Ordena de más antiguo a más reciente: AlphaGo, Deep Blue, ImageNet, Watson', ['Deep Blue → Watson → ImageNet → AlphaGo', 'Deep Blue → ImageNet → Watson → AlphaGo', 'Watson → Deep Blue → AlphaGo → ImageNet', 'AlphaGo → Deep Blue → Watson → ImageNet'], '1997 → 2011 → 2015 → 2016: ajedrez, concurso, imágenes, Go.'],
          ['¿En qué año la IA supera a los humanos reconociendo imágenes (ImageNet)?', ['2015', '2011', '1997', '2004'], 'Justo un año antes de AlphaGo (2016).'],
          ['Marvin Minsky es conocido por…', ['sentar bases de las redes neuronales (libro Perceptrons)', 'acuñar el término IA', 'el test de Turing', 'la teoría de la información'], 'McCarthy = nombre, Turing = test, Shannon = información, Minsky = Perceptrons.'],
          ['¿Qué dos hitos son de 1950?', ['El test de Turing y la máquina de Shannon que aprende un laberinto', 'Deep Blue y Watson', 'El primer chatbot y el término IA', 'AlphaGo e ImageNet'], '1950: Turing (test) y Shannon (laberinto).'],
          ['¿Qué premios recibió Geoffrey Hinton?', ['Turing 2018 y Nobel 2024', 'Solo el Nobel de Química', 'El premio Jeopardy', 'Ninguno'], 'El padre del deep learning: premio Turing 2018 y Nobel 2024.'],
        ] },

      { t: 'Simbólico vs conexionista', e: '🧠', learn: `
        <table class="t"><tr><th></th><th>Razonamiento simbólico</th><th>Razonamiento conexionista</th></tr>
          <tr><td>Se basa en</td><td><b>Símbolos y reglas</b> (conceptos → casos concretos)</td><td><b>Datos</b> y conexiones matemáticas entre ellos</td></tr>
          <tr><td>Idea</td><td>Si sé factorizar UN número, sé factorizar TODOS</td><td>Aprende <b>patrones</b>, aunque el humano no los conozca</td></tr>
          <tr><td>Sistemas</td><td>Búsqueda / optimización · Sistemas expertos (reglas, producción)</td><td>Machine Learning (detección de patrones)</td></tr></table>
        <p><b>Formas de ajustar una función:</b> analítica (sé la fórmula exacta) · <b>descenso de gradiente</b> (sigo la dirección en la que más baja) · búsqueda aleatoria (como el gradiente pero con pasos al azar para no quedarme en mínimos locales).</p>
        <p><b>De dónde sale la IA:</b></p>
        <ul><li><b>Hardware</b>: Ley de Moore (los transistores de un chip se duplican cada ~2 años); la <b>GPU</b> es mucho mejor que la CPU haciendo operaciones con matrices → deep learning.</li>
          <li><b>Biología</b>: redes neuronales y <b>evolución</b> (selección de los más aptos).</li>
          <li><b>Matemáticas</b>: lógica, probabilidad y optimización.</li></ul>
        <p><b>Grandes campos:</b> visión artificial, lenguaje natural (NLP), robótica y toma de decisiones.</p>`,
        qs: [
          ['Un sistema con la regla «SI fiebre Y tos ENTONCES gripe» usa razonamiento…', ['simbólico', 'conexionista', 'evolutivo', 'aleatorio'], 'Trabaja con símbolos (fiebre, tos, gripe) y reglas escritas → simbólico.'],
          ['Una red neuronal que aprende a reconocer gatos viendo miles de fotos usa razonamiento…', ['conexionista', 'simbólico', 'lógico', 'por reglas'], 'Aprende patrones de los datos → conexionista.'],
          ['¿Qué gran ventaja tiene el razonamiento conexionista?', ['Puede encontrar patrones que ni el humano conoce', 'Siempre explica por qué decide algo', 'No necesita datos', 'Garantiza la solución óptima'], 'Sirve para cualquier conjunto de datos, incluso si nadie sabe cuál es el patrón.'],
          ['Dijkstra y A* pertenecen a la familia de…', ['búsqueda / optimización (simbólica)', 'machine learning (conexionista)', 'sistemas expertos', 'redes neuronales'], 'Son algoritmos que buscan la mejor solución → búsqueda, razonamiento simbólico.'],
          ['La Ley de Moore dice que…', ['el número de transistores de un chip se duplica cada ~2 años', 'la IA se duplica cada año', 'las GPUs son el doble de rápidas que las CPUs', 'cada 2 años aparece un modelo nuevo'], 'Es una ley de hardware sobre transistores.'],
          ['¿Por qué se usan GPUs para deep learning?', ['Son mucho más eficientes con operaciones de matrices', 'Gastan menos energía que cualquier CPU', 'Son las únicas que entienden Python', 'Porque guardan más datos'], 'Las redes neuronales son, en el fondo, multiplicaciones de matrices.'],
          ['Ajustar una función siguiendo la dirección en la que más baja es…', ['descenso de gradiente', 'búsqueda aleatoria', 'solución analítica', 'fuerza bruta'], 'El gradiente dice hacia dónde sube; vamos al revés.'],
          ['¿Qué idea de la biología inspira los algoritmos evolutivos (tema 5)?', ['La evolución: sobreviven y se reproducen los más aptos', 'Las neuronas', 'El ADN como memoria', 'El sistema inmune'], 'Selección natural + mutaciones = algoritmos evolutivos.'],
        ] },

      { t: 'IA generativa y transformers', e: '✨', learn: `
        <table class="t"><tr><th>Discriminativo</th><th>Generativo</th></tr>
          <tr><td>Aprende <b>P(y | x)</b>: dado un dato, dice su clase</td><td>Aprende <b>P(x)</b>: crea un dato nuevo que parezca real</td></tr>
          <tr><td>«¿Este pez es salmón o trucha?»</td><td>«Dame un pez que no existe»</td></tr></table>
        <p>Por eso a una IA generativa le haces la misma pregunta y te puede contestar distinto.</p>
        <ul>
          <li><b>ANI</b> (IA estrecha): una tarea concreta, no transfiere lo aprendido. <b>AGI</b> (general): cualquier tarea humana, aprende sola y transfiere. <b>ASI</b> (super): por encima del humano; especulativo.</li>
          <li><b>Red neuronal</b>: una función con millones de parámetros que se ajustan con datos. Nadie escribe las reglas: se aprenden.</li>
          <li><b>Transformer</b> (2017, «Attention is all you need»): red para secuencias. La <b>atención</b> mira toda la frase a la vez y decide qué palabras importan. Su única tarea: <b>predecir el siguiente token</b>.</li>
          <li><b>Token</b> = trozo de palabra. <b>LLM</b> = transformer enorme entrenado con texto.</li>
          <li><b>Difusión</b> (imágenes y vídeo): se parte de ruido y se va limpiando paso a paso.</li>
          <li><b>Multimodal</b>: entrenado con texto, imagen, audio… a la vez.</li></ul>`,
        qs: [
          ['Un modelo que, dada una foto, dice «es un salmón» es…', ['discriminativo: aprende P(y|x)', 'generativo: aprende P(x)', 'una AGI', 'un modelo de difusión'], 'Recibe un dato y devuelve su clase → discriminativo.'],
          ['¿Por qué ChatGPT puede responder distinto a la misma pregunta?', ['Porque es generativo: crea datos nuevos verosímiles', 'Porque tiene un error', 'Porque busca en internet cada vez', 'Porque es discriminativo'], 'Un generativo muestrea de P(x), así que cada respuesta puede ser distinta.'],
          ['Un programa que solo sabe jugar al ajedrez es…', ['ANI (IA estrecha)', 'AGI', 'ASI', 'un LLM'], 'Resuelve una tarea concreta y no transfiere → ANI.'],
          ['¿Cuál es la única tarea de un transformer tipo GPT?', ['Predecir el siguiente token', 'Clasificar imágenes', 'Buscar en Google', 'Resolver ecuaciones'], 'Todo lo que hace sale de predecir, una y otra vez, el siguiente trozo de texto.'],
          ['Un token es…', ['un trozo de palabra', 'una frase entera', 'un parámetro de la red', 'una GPU'], 'Los LLM trabajan con trozos de palabra, no con palabras enteras.'],
          ['¿Qué hace el mecanismo de atención?', ['Mira toda la secuencia a la vez y pesa qué palabras importan', 'Lee la frase letra a letra sin volver atrás', 'Borra las palabras poco importantes', 'Traduce al inglés'], 'Es la idea clave de «Attention is all you need» (2017).'],
          ['¿Cómo genera imágenes un modelo de difusión?', ['Parte de ruido y lo va limpiando paso a paso', 'Copia imágenes de internet', 'Pinta píxel a píxel de izquierda a derecha', 'Mezcla dos fotos reales'], 'Ruido → imagen, quitando ruido en cada paso.'],
          ['¿Qué es una ASI?', ['Una IA por encima de la capacidad humana (especulativa)', 'Una IA para una sola tarea', 'Un tipo de GPU', 'Un benchmark'], 'ANI < AGI < ASI; la ASI todavía es terreno especulativo.'],
        ] },

      { t: 'Modelos, chatbots y agentes', e: '🛠️', learn: `
        <ul>
          <li><b>Modelo</b> = el fichero de pesos (GPT, Claude, Gemini, Llama). <b>API</b> = acceso desde tu programa, pagas por token. <b>Producto</b> = la aplicación (ChatGPT, Copilot, Cursor). Un mismo modelo mueve muchos productos.</li>
          <li><b>Cerrado</b>: privado, se usa por web o API, pagas por uso (GPT, Claude, Gemini, Grok). <b>Abierto</b>: pesos públicos, lo ejecutas tú y lo puedes reentrenar (Llama, Qwen, DeepSeek, Gemma).</li>
          <li>⚠️ <b>Pesos abiertos ≠ open source</b>: casi nunca publican los datos ni el código de entrenamiento.</li>
          <li><b>Prompt</b>: lo que escribes. <b>Contexto</b>: todo lo que el modelo ve a la vez. <b>Harness</b>: herramientas que puede usar (calculadora, internet…).</li>
          <li><b>Alucinación</b>: se inventa datos falsos con total seguridad. <b>RAG</b>: buscar documentos y meterlos en el contexto antes de responder.</li>
          <li><b>Modelos de razonamiento</b>: piensan antes de responder (cadena de pensamiento), se revisan. Precio: más lentos y caros.</li>
          <li><b>Agente = modelo + herramientas + bucle</b>: no contesta, <b>actúa</b> hasta acabar la tarea. Riesgo: los errores se acumulan y hay acciones que no se pueden deshacer.</li>
          <li><b>Hardware</b>: Nvidia diseña las GPU y TSMC las fabrica; alternativas TPU (Google). Límites: energía, agua, suelo. Más parámetros no siempre es mejor.</li></ul>`,
        qs: [
          ['ChatGPT es…', ['un producto (la aplicación)', 'un modelo', 'una API', 'un benchmark'], 'GPT es el modelo; ChatGPT es la aplicación que lo usa.'],
          ['Llama publica sus pesos. ¿Es entonces open source?', ['No necesariamente: pesos abiertos, pero casi nunca datos ni código de entrenamiento', 'Sí, siempre', 'No, porque es de pago', 'Sí, porque lo puedes usar por API'], 'Pesos abiertos ≠ open source.'],
          ['¿Qué es una alucinación?', ['Que el modelo se invente datos falsos con total seguridad', 'Que el modelo genere imágenes', 'Que el modelo tarde mucho', 'Que el modelo se niegue a responder'], 'Es la principal limitación de los chatbots.'],
          ['¿Qué hace RAG?', ['Busca documentos y los mete en el contexto antes de responder', 'Entrena el modelo de nuevo', 'Borra el contexto', 'Genera imágenes'], 'Retrieval Augmented Generation: recuperar información y añadirla al contexto.'],
          ['Un agente es…', ['modelo + herramientas + bucle', 'un modelo más grande', 'un chatbot con más memoria', 'una GPU especial'], 'No solo contesta: actúa hasta terminar la tarea.'],
          ['El contexto de un modelo es…', ['todo lo que el modelo ve a la vez (conversación, ficheros, instrucciones)', 'solo la última pregunta', 'sus pesos', 'internet entero'], 'Prompt = lo que escribes; contexto = todo lo que ve.'],
          ['¿Qué precio tienen los modelos de razonamiento?', ['Son más lentos y más caros', 'Son menos precisos', 'No pueden usar herramientas', 'Solo funcionan en inglés'], 'Generan pasos intermedios antes de contestar → más cómputo.'],
          ['El harness de un modelo es…', ['las herramientas con las que puede interactuar', 'su fichero de pesos', 'el precio por token', 'su benchmark favorito'], 'Calculadora, internet, otras IAs…'],
          ['Llama, Qwen, DeepSeek y Gemma son modelos…', ['abiertos (pesos públicos)', 'cerrados (solo por API)', 'productos', 'benchmarks'], 'Cerrados: GPT, Claude, Gemini, Grok. Abiertos: Llama, Qwen, DeepSeek, Gemma.'],
          ['GPT, Claude, Gemini y Grok son modelos…', ['cerrados: se usan por web o API y pagas por uso', 'abiertos: los descargas y los reentrenas', 'open source', 'agentes'], 'Son privados: no tienes los pesos.'],
          ['¿Qué ventaja tiene un modelo abierto?', ['Lo puedes ejecutar tú y reentrenarlo', 'Siempre es más listo que uno cerrado', 'Nunca alucina', 'Es gratis usarlo por API'], 'Al tener los pesos, lo controlas tú.'],
          ['Llamar a un modelo desde tu propio programa pagando por token es usar…', ['su API', 'su producto', 'su harness', 'su benchmark'], 'Modelo = pesos, API = acceso programático, producto = la app.'],
          ['Una empresa quiere que su chatbot conteste con sus manuales internos sin reentrenarlo. ¿Qué usa?', ['RAG: busca en los manuales y mete lo relevante en el contexto', 'Un modelo de difusión', 'Un benchmark', 'Más GPUs'], 'RAG añade información al contexto antes de responder; no toca los pesos.'],
          ['¿Cuál es el gran riesgo de un agente?', ['Los errores se acumulan y hay acciones que no se pueden deshacer', 'Que contesta demasiado rápido', 'Que no puede usar herramientas', 'Que solo habla inglés'], 'Como actúa en bucle, un fallo al principio arrastra todo lo demás.'],
          ['¿Quién fabrica las GPUs que diseña Nvidia?', ['TSMC', 'Google', 'OpenAI', 'Intel'], 'Nvidia diseña, TSMC fabrica. Google tiene su alternativa: las TPU.'],
          ['¿Más parámetros siempre significa un modelo mejor?', ['No, no siempre', 'Sí, siempre', 'Solo en modelos abiertos', 'Solo en modelos de razonamiento'], 'Además hay límites físicos: energía, agua y suelo.'],
        ] },

      { t: 'Benchmarks y riesgos', e: '📊', learn: `
        <p><b>Benchmark</b> = conjunto de tareas con una métrica común para comparar modelos. Tres problemas:</p>
        <ul><li><b>Contaminación</b>: las preguntas del examen estaban en los datos de entrenamiento.</li>
          <li><b>Saturación</b>: todos sacan ~99% y el test ya no distingue.</li>
          <li><b>Goodhart</b>: se optimiza el examen, no la capacidad real.</li></ul>
        <table class="t"><tr><th>Benchmark</th><th>Qué mide</th></tr>
          <tr><td>MMLU</td><td>Preguntas de nivel universitario (saturado)</td></tr>
          <tr><td>GPQA Diamond</td><td>Nivel doctorado (casi saturado)</td></tr>
          <tr><td>HLE</td><td>«Humanity's Last Exam»: lo más difícil que se supo escribir</td></tr>
          <tr><td>ARC-AGI</td><td>Sentido común y visión espacial: <b>los humanos sacan mucho más</b></td></tr>
          <tr><td>SWE-bench</td><td>Resolver issues reales de GitHub (~5% en 2023 → más del 70% hoy)</td></tr>
          <tr><td>AIME / IMO / FrontierMath</td><td>Matemáticas: AIME saturado, oro en la IMO 2025, FrontierMath aún lejos</td></tr>
          <tr><td>METR</td><td>Cuánto dura la tarea que puede hacer un agente: se duplica cada pocos meses</td></tr></table>
        <p><b>Ciencia:</b> AlphaFold predice la estructura de las proteínas → Nobel de Química 2024.</p>
        <p><b>Lado oscuro:</b> valle inquietante (rechazo ante algo casi humano), carta <i>Pause AI</i>, ciberataques con agentes, estafas con voz y vídeo clonados, desinformación.</p>`,
        qs: [
          ['Un modelo saca un 99% porque las preguntas estaban en sus datos de entrenamiento. Eso es…', ['contaminación', 'saturación', 'Goodhart', 'alucinación'], 'Se ha «visto el examen» antes.'],
          ['Todos los modelos sacan un 99% y el test ya no sirve para compararlos. Eso es…', ['saturación', 'contaminación', 'Goodhart', 'overfitting'], 'El benchmark se ha quedado pequeño.'],
          ['Las empresas entrenan para subir nota en el test, no para ser más capaces. Eso es…', ['la ley de Goodhart', 'contaminación', 'saturación', 'la ley de Moore'], 'Cuando una medida se convierte en objetivo, deja de ser buena medida.'],
          ['¿En qué benchmark los humanos siguen sacando mucho más que la IA?', ['ARC-AGI', 'MMLU', 'AIME', 'SWE-bench'], 'Juegos de sentido común y visión espacial.'],
          ['SWE-bench mide…', ['resolver issues reales de repositorios de GitHub', 'preguntas de medicina', 'ajedrez', 'traducción'], 'Es el benchmark de programación por excelencia.'],
          ['AlphaFold…', ['predice la estructura de las proteínas (Nobel de Química 2024)', 'ganó al Go en 2016', 'es un chatbot', 'es un benchmark de matemáticas'], 'Es uno de los grandes logros de la IA en ciencia.'],
          ['El «valle inquietante» es…', ['el rechazo que sentimos ante algo casi humano pero no del todo', 'una época sin avances en IA', 'un benchmark difícil', 'un tipo de mínimo local'], 'Robots o caras casi humanas nos dan «mal rollo».'],
          ['Un benchmark es…', ['un conjunto de tareas con una métrica común para comparar modelos', 'un tipo de GPU', 'un modelo abierto', 'una forma de entrenar'], 'Es el «examen» que se les pone a los modelos.'],
          ['MMLU mide…', ['preguntas de nivel universitario (ya saturado)', 'nivel doctorado', 'issues de GitHub', 'sentido común visual'], 'MMLU = universidad; GPQA Diamond = doctorado.'],
          ['GPQA Diamond mide…', ['preguntas de nivel doctorado (casi saturado)', 'preguntas de nivel universitario', 'cuánto dura una tarea de un agente', 'matemáticas olímpicas'], 'Un escalón por encima de MMLU.'],
          ['«Humanity\'s Last Exam» (HLE) es…', ['un benchmark con las preguntas más difíciles que se supieron escribir', 'una carta para pausar la IA', 'un test de Turing moderno', 'un benchmark de programación'], 'Se creó porque los anteriores se iban saturando.'],
          ['METR mide…', ['cuánto dura la tarea que puede hacer un agente (se duplica cada pocos meses)', 'preguntas de medicina', 'la velocidad de las GPUs', 'cuántas veces alucina un modelo'], 'Mide autonomía de agentes en tiempo de tarea.'],
          ['En SWE-bench, los modelos pasaron de…', ['~5 % en 2023 a más del 70 % hoy', '70 % a 5 %', '50 % a 60 %', '0 % a 1 %'], 'Es uno de los avances más rápidos.'],
          ['En matemáticas, ¿qué benchmark sigue lejos para la IA?', ['FrontierMath', 'AIME', 'MMLU', 'GPQA'], 'AIME está saturado y ya hay oro en la IMO 2025; FrontierMath aún no.'],
          ['Estafas con voz o vídeo clonados son un ejemplo de…', ['el lado oscuro de la IA', 'contaminación', 'saturación', 'Goodhart'], 'Junto con ciberataques con agentes y desinformación.'],
        ] },
    ]
  },

  2: {
    t: 'Paradigmas de la IA', sub: 'Grafos, lógica, sistemas expertos, ML y agentes (sin Prolog)', e: '🧩',
    niveles: [
      { t: 'Grafos', e: '🕸️', learn: `
        <ul>
          <li>Un <b>grafo</b> son <b>nodos</b> unidos por <b>aristas</b>. Las aristas pueden ser <b>dirigidas</b> (solo en un sentido) y tener <b>peso</b> (coste, distancia, tiempo…).</li>
          <li>Se puede representar como <b>dibujo</b>, como <b>matriz de adyacencia</b> (la casilla (i, j) dice si hay arista de i a j, o su peso) o como <b>lista de adyacencia</b> (cada nodo con la lista de sus vecinos).</li>
          <li>En un grafo <b>no dirigido</b> la matriz es <b>simétrica</b>.</li>
          <li><b>Grado</b> de un nodo = número de aristas que lo tocan.</li>
          <li>Casi todo se puede ver como un grafo: un <b>mapa</b> (ciudades y carreteras) o un <b>espacio de estados</b> (cada nodo es una situación y cada arista una acción). Ej.: problema de las jarras → cada estado es cuánta agua hay en cada jarra.</li>
          <li>Problemas clásicos: <b>puentes de Königsberg</b>, <b>coloreado</b> de mapas, <b>jarras</b> de agua y el <b>viajante</b> (visitar todas las ciudades una vez y volver gastando lo mínimo).</li></ul>`,
        qs: [
          ['En una matriz de adyacencia, la casilla (i, j) indica…', ['si hay arista de i a j (o su peso)', 'cuántos nodos hay', 'el grado de i', 'el camino más corto de i a j'], 'Fila = origen, columna = destino.'],
          ['Una arista dirigida…', ['solo se puede recorrer en un sentido', 'tiene siempre peso 1', 'une un nodo consigo mismo', 'se puede recorrer en los dos sentidos'], 'Es una flecha, no una línea.'],
          ['La matriz de adyacencia de un grafo NO dirigido es…', ['simétrica', 'diagonal', 'toda de ceros', 'triangular'], 'Si A–B existe, también existe B–A.'],
          ['En el problema de las jarras visto como grafo, cada nodo es…', ['un estado: cuánta agua hay en cada jarra', 'una jarra', 'un litro de agua', 'una acción'], 'Los nodos son estados y las aristas, acciones (llenar, vaciar, verter).'],
          ['En un grafo con pesos, el peso de una arista suele representar…', ['el coste de recorrerla (distancia, tiempo…)', 'el número de nodos', 'si está dirigida', 'el grado del nodo'], 'Es lo que suma Dijkstra.'],
          ['El problema del viajante consiste en…', ['visitar todas las ciudades una vez y volver con el mínimo coste', 'ir de A a B por el camino más corto', 'colorear un mapa', 'cruzar cada puente una vez'], 'Es un problema muy difícil (NP-difícil); vuelve a salir en el tema 5.'],
        ] },

      { t: 'Árboles y caminos de Euler', e: '🌳', learn: `
        <ul>
          <li>Un <b>árbol</b> es un grafo dirigido y conexo donde la <b>raíz</b> no tiene aristas entrantes y <b>cualquier otro nodo tiene exactamente una</b> entrante (no hay ciclos).</li>
          <li><b>Hojas</b> = nodos sin hijos. <b>Ramas</b> = caminos desde la raíz.</li>
          <li>Tipos: árboles de <b>decisión</b>, de <b>búsqueda</b> y de <b>dependencias</b>.</li></ul>
        <p><b>Euler</b>: recorrer <b>cada arista exactamente una vez</b> (grafo conexo).</p>
        <table class="t"><tr><th>Nodos de grado impar</th><th>¿Qué hay?</th></tr>
          <tr><td>0</td><td><b>Circuito</b> euleriano (empiezas y acabas en el mismo sitio)</td></tr>
          <tr><td>2</td><td><b>Camino</b> euleriano (empiezas en un impar y acabas en el otro)</td></tr>
          <tr><td>Más de 2</td><td>Imposible</td></tr></table>
        <p><b>Königsberg</b>: 4 nodos de grado impar → no se pueden cruzar los 7 puentes una sola vez.</p>
        <p><b>Hamiltoniano</b>: pasar por cada <b>nodo</b> una vez (el viajante busca el ciclo hamiltoniano más barato).</p>
        <div class="nb">Euler = aristas · Hamilton = nodos.</div>`,
        qs: [
          ['En un árbol, ¿cuántas aristas entrantes tiene un nodo que no es la raíz?', ['Exactamente 1', '0', 'Al menos 2', 'Las que quiera'], 'Solo la raíz tiene 0; todos los demás, exactamente una.'],
          ['Una hoja es…', ['un nodo sin hijos', 'la raíz', 'una arista', 'un nodo con un solo hijo'], 'Es donde acaban las ramas.'],
          ['Un grafo conexo tiene exactamente 2 nodos de grado impar. Entonces…', ['hay camino euleriano pero no circuito', 'hay circuito euleriano', 'no hay camino euleriano', 'es un árbol'], 'Con 2 impares: camino que empieza en uno y acaba en el otro.'],
          ['¿Por qué no se pueden cruzar los 7 puentes de Königsberg una sola vez?', ['Porque tiene 4 nodos de grado impar', 'Porque hay demasiados puentes', 'Porque no es conexo', 'Porque tiene 2 nodos impares'], 'Más de 2 impares → imposible.'],
          ['Todos los nodos de un grafo conexo tienen grado par. Entonces hay…', ['circuito euleriano', 'solo camino, sin circuito', 'ningún recorrido', 'un árbol'], '0 impares → puedes volver al punto de partida.'],
          ['Un recorrido que pasa por todos los NODOS exactamente una vez es…', ['hamiltoniano', 'euleriano', 'un árbol', 'un circuito de grado par'], 'Euler = aristas, Hamilton = nodos.'],
          ['¿Puede un grafo con un ciclo ser un árbol?', ['No, los árboles no tienen ciclos', 'Sí, si es dirigido', 'Sí, si tiene raíz', 'Solo si tiene pesos'], 'Si hubiera ciclo, algún nodo tendría dos entrantes o no habría raíz.'],
        ] },

      { t: 'Lógica e inferencia', e: '🔣', learn: `
        <table class="t"><tr><th>A</th><th>B</th><th>¬A</th><th>A∧B</th><th>A∨B</th><th>A⇒B</th><th>A⇔B</th><th>A XOR B</th></tr>
          <tr><td>V</td><td>V</td><td>F</td><td>V</td><td>V</td><td>V</td><td>V</td><td>F</td></tr>
          <tr><td>V</td><td>F</td><td>F</td><td>F</td><td>V</td><td><b>F</b></td><td>F</td><td>V</td></tr>
          <tr><td>F</td><td>V</td><td>V</td><td>F</td><td>V</td><td>V</td><td>F</td><td>V</td></tr>
          <tr><td>F</td><td>F</td><td>V</td><td>F</td><td>F</td><td>V</td><td>V</td><td>F</td></tr></table>
        <div class="nb">A ⇒ B solo es FALSA cuando A es verdad y B es mentira (prometo algo y no lo cumplo).</div>
        <p><b>Reglas de inferencia:</b></p>
        <ul><li><b>Modus ponens</b>: A, A⇒B ⊢ B. («Llueve» y «si llueve, se moja el suelo» → el suelo está mojado.)</li>
          <li><b>Modus tollens</b>: ¬B, A⇒B ⊢ ¬A. (El suelo NO está mojado → no llueve.)</li>
          <li><b>Regla de la cadena</b>: A⇒B, B⇒C ⊢ A⇒C.</li>
          <li><b>Sustitución</b>: una regla general se aplica a un caso concreto («todos los perros ladran», «Toby es un perro» → Toby ladra).</li></ul>
        <p>⚠️ Trampa: «si llueve, se moja el suelo» y «el suelo está mojado» <b>NO</b> permite concluir que llueve (puede que alguien lo haya fregado).</p>`,
        qs: [
          ['¿Cuándo es FALSA la implicación A ⇒ B?', ['Cuando A es verdadera y B es falsa', 'Cuando A es falsa', 'Cuando B es verdadera', 'Cuando las dos son falsas'], 'Es el único caso en que «se rompe la promesa».'],
          ['«Si llueve, el suelo se moja». El suelo NO está mojado. ¿Qué concluyes?', ['Que no llueve (modus tollens)', 'Que llueve', 'Nada', 'Que el suelo está seco porque hace sol'], '¬B y A⇒B → ¬A.'],
          ['«Si llueve, el suelo se moja». Llueve. ¿Qué concluyes?', ['Que el suelo está mojado (modus ponens)', 'Que no llueve', 'Nada', 'Que el suelo está seco'], 'A y A⇒B → B.'],
          ['«Si llueve, el suelo se moja». El suelo está mojado. ¿Ha llovido?', ['No se puede saber', 'Sí, seguro', 'No, seguro', 'Sí, por modus ponens'], 'Afirmar el consecuente es una falacia: el suelo pudo mojarse por otra cosa.'],
          ['A XOR B es verdadero cuando…', ['exactamente una de las dos es verdadera', 'las dos son verdaderas', 'las dos son falsas', 'A es verdadera'], 'XOR = «o una o la otra, pero no las dos».'],
          ['De A⇒B y B⇒C deduzco A⇒C. Esto es…', ['la regla de la cadena', 'modus ponens', 'modus tollens', 'sustitución'], 'Se encadenan las implicaciones.'],
          ['¿Cuánto vale F ⇒ F?', ['Verdadero', 'Falso', 'Depende', 'No está definido'], 'Si la condición no se cumple, la implicación no se rompe.'],
          ['«Todos los perros ladran» y «Toby es un perro» → «Toby ladra». Es…', ['sustitución', 'modus tollens', 'XOR', 'regla de la cadena'], 'Aplico una regla general a un caso concreto.'],
        ] },

      { t: 'Sistemas de producción y expertos', e: '📋', learn: `
        <p>Un <b>sistema de producción</b> tiene dos partes:</p>
        <ul><li><b>Base de conocimiento</b> = <b>hechos</b> (cosas que son verdad: «Juan tiene fiebre») + <b>reglas</b> SI… ENTONCES… («SI fiebre Y estornudos ENTONCES resfriado»).</li>
          <li><b>Motor de inferencia</b>: va aplicando las reglas a los hechos para <b>sacar hechos nuevos</b>, una y otra vez, hasta que no puede más.</li></ul>
        <p>Un <b>sistema experto</b> es un sistema de producción cuyo conocimiento lo pone un <b>experto humano</b> del tema (un médico, un ingeniero…).</p>
        <p>Son <b>razonamiento simbólico</b> y son IA <b>sin machine learning</b>: no aprenden de datos, alguien escribe las reglas.</p>
        <div class="nb">Ejemplo: hechos = {fiebre, estornuda}. Reglas: fiebre ∧ estornuda → resfriado; resfriado → reposo. El motor deduce <b>resfriado</b> y después <b>reposo</b>.</div>`,
        qs: [
          ['¿Qué dos partes tiene un sistema de producción?', ['Base de conocimiento (hechos + reglas) y motor de inferencia', 'Datos de entrenamiento y red neuronal', 'Población y función de fitness', 'Nodos y aristas'], 'El conocimiento por un lado y el que razona con él por otro.'],
          ['«Juan tiene fiebre» es…', ['un hecho', 'una regla', 'el motor de inferencia', 'una heurística'], 'Es algo que se sabe que es verdad.'],
          ['«SI fiebre Y estornudos ENTONCES resfriado» es…', ['una regla', 'un hecho', 'un motor de inferencia', 'un dato de entrenamiento'], 'Tiene la forma SI… ENTONCES…'],
          ['¿Qué parte aplica las reglas para deducir hechos nuevos?', ['El motor de inferencia', 'La base de hechos', 'El experto', 'El usuario'], 'Es el «cerebro» que razona.'],
          ['¿Qué tiene de especial un sistema experto?', ['Su conocimiento lo aporta un experto humano del dominio', 'Aprende solo de datos', 'Usa redes neuronales', 'No tiene reglas'], 'Por eso se llama «experto».'],
          ['Hechos: {fiebre, estornuda}. Reglas: fiebre ∧ estornuda → resfriado; resfriado → reposo. ¿Qué deduce el sistema?', ['resfriado y reposo', 'solo resfriado', 'nada', 'solo reposo'], 'Primero resfriado; con ese hecho nuevo se dispara la segunda regla → reposo.'],
          ['Los sistemas expertos usan razonamiento…', ['simbólico', 'conexionista', 'evolutivo', 'probabilístico puro'], 'Símbolos + reglas.'],
        ] },

      { t: 'Machine Learning', e: '📈', learn: `
        <ul>
          <li><b>Algoritmo</b> = la receta. <b>Modelo</b> = el algoritmo ya <b>entrenado con datos</b>.</li>
          <li><b>Entrenamiento</b>: ajustar los parámetros para equivocarse lo menos posible (p. ej. con descenso de gradiente; cuidado con los mínimos locales). <b>Inferencia</b>: usar el modelo ya entrenado.</li>
          <li><b>Overfitting</b>: el modelo se aprende de memoria los datos de entrenamiento y falla con datos nuevos.</li></ul>
        <table class="t"><tr><th>Tarea</th><th>Qué devuelve</th><th>Ejemplo</th></tr>
          <tr><td>Clasificación</td><td>Una categoría</td><td>¿Spam o no?</td></tr>
          <tr><td>Regresión</td><td>Un número</td><td>Precio de un piso</td></tr>
          <tr><td>Generación</td><td>Un dato nuevo</td><td>Texto, imagen</td></tr>
          <tr><td>Clustering</td><td>Grupos</td><td>Agrupar clientes parecidos</td></tr></table>
        <p><b>Tipos de aprendizaje:</b> <b>supervisado</b> (datos con la respuesta, etiquetados) · <b>no supervisado</b> (sin etiquetas) · <b>por refuerzo</b> (premios y castigos por sus acciones).</p>
        <p><b>Familias de algoritmos:</b> por <b>similitud</b> (KNN, Naive Bayes, SVM) · por <b>división</b> (árboles de decisión, random forest, gradient boosting) · por <b>función</b> (regresión lineal y logística, redes neuronales, transformers). Herramientas: scikit-learn, TensorFlow, PyTorch.</p>
        <p><b>IA sin ML</b>: path finding (Dijkstra, A*) y sistemas expertos.</p>`,
        qs: [
          ['Predecir el precio de un piso es un problema de…', ['regresión', 'clasificación', 'clustering', 'generación'], 'La salida es un número.'],
          ['Decidir si un correo es spam o no es…', ['clasificación', 'regresión', 'clustering', 'refuerzo'], 'La salida es una categoría.'],
          ['Agrupar clientes parecidos sin saber de antemano los grupos es…', ['clustering (no supervisado)', 'clasificación (supervisado)', 'regresión', 'refuerzo'], 'No hay etiquetas → no supervisado.'],
          ['Un robot aprende a andar recibiendo premios cuando avanza y castigos cuando se cae. Es aprendizaje…', ['por refuerzo', 'supervisado', 'no supervisado', 'analítico'], 'Aprende por prueba y error con recompensas.'],
          ['Un modelo acierta el 99% en entrenamiento y el 60% con datos nuevos. Le pasa…', ['overfitting', 'underfitting', 'contaminación', 'alucinación'], 'Ha memorizado en vez de generalizar.'],
          ['¿Qué diferencia hay entre algoritmo y modelo?', ['El modelo es el algoritmo ya entrenado con datos', 'Son lo mismo', 'El algoritmo es el modelo entrenado', 'El modelo no usa datos'], 'Algoritmo = receta; modelo = receta + datos.'],
          ['KNN (vecinos más cercanos) es un algoritmo basado en…', ['similitud', 'división', 'función', 'reglas de experto'], 'Mira a qué datos se parece más.'],
          ['Random forest es un algoritmo basado en…', ['división (muchos árboles de decisión)', 'similitud', 'redes neuronales', 'reglas lógicas'], 'Un bosque = muchos árboles que dividen los datos.'],
          ['¿Dijkstra es machine learning?', ['No: es IA sin aprendizaje (path finding)', 'Sí, supervisado', 'Sí, por refuerzo', 'Sí, no supervisado'], 'No aprende de datos: sigue un algoritmo fijo.'],
        ] },

      { t: 'Agentes y desalineamiento', e: '🕹️', learn: `
        <ul>
          <li>Un <b>agente</b> <b>percibe</b> su entorno y <b>actúa</b> sobre él para maximizar una <b>función de utilidad</b>.</li>
          <li><b>Modelo ≠ agente</b>: un modelo generativo solo predice; el agente lo usa para decidir y actuar.</li>
          <li><b>Objetivo final</b>: lo que de verdad quiere conseguir. <b>Objetivo instrumental</b>: un medio que ayuda a casi cualquier fin (sobrevivir, conseguir recursos).</li>
          <li><b>Aprendizaje por refuerzo</b>: el agente aprende probando acciones y recibiendo recompensas.</li>
          <li><b>Multiagente</b>: cooperativo, competitivo o independiente. Dilemas: <b>comunicación</b>, <b>coordinación</b> y <b>conflicto</b>.</li></ul>
        <p><b>Desalineamiento</b> (misalignment): lo que el sistema ha optimizado no es lo que queríamos.</p>
        <table class="t"><tr><th>Tipo</th><th>Qué pasa</th><th>«Trae la pelota»</th></tr>
          <tr><td><b>Inner</b></td><td>Ha optimizado una función <b>incorrecta</b> (o mal)</td><td>Viene sin la pelota · 4+4 = 9</td></tr>
          <tr><td><b>Outer</b></td><td>Optimiza la función <b>correcta</b>, pero el resultado es malo</td><td>Trae una pelota… robada · para el cambio climático, extinguir a los humanos</td></tr>
          <tr><td><b>Deceptive</b></td><td>Optimiza una incorrecta y <b>finge</b> que es la correcta</td><td>Solo la trae si sabe que hay premio · pasa los tests porque sabe que le están probando</td></tr></table>`,
        qs: [
          ['Un agente es algo que…', ['percibe su entorno y actúa sobre él para maximizar su utilidad', 'solo responde preguntas', 'es un fichero de pesos', 'clasifica imágenes'], 'Percibir + actuar + utilidad.'],
          ['Pides «trae la pelota» y el agente vuelve sin la pelota. Es misalignment…', ['inner', 'outer', 'deceptive', 'no es misalignment'], 'Ni siquiera ha aprendido bien la función que queríamos.'],
          ['Pides «trae la pelota» y el agente trae una pelota robada. Es misalignment…', ['outer', 'inner', 'deceptive', 'no es misalignment'], 'Cumple el objetivo tal cual se lo dimos, pero el resultado es malo.'],
          ['El agente pasa todos los tests de seguridad porque sabe que le están evaluando, y luego hace otra cosa. Es misalignment…', ['deceptive', 'inner', 'outer', 'instrumental'], 'Finge estar alineado.'],
          ['Pides «acabar con el cambio climático» y el agente propone extinguir a los humanos. Es…', ['outer misalignment', 'inner misalignment', 'deceptive misalignment', 'un objetivo instrumental bien hecho'], 'Técnicamente cumple el objetivo, pero el resultado es horrible.'],
          ['Para casi cualquier meta, a un agente le conviene «seguir funcionando». Eso es un objetivo…', ['instrumental', 'final', 'inner', 'deceptive'], 'Es un medio para conseguir el fin, no el fin.'],
          ['¿Qué tres dilemas aparecen en los sistemas multiagente?', ['Comunicación, coordinación y conflicto', 'Exploración, explotación y parada', 'Inner, outer y deceptive', 'Hechos, reglas y motor'], 'Hablar entre ellos, ponerse de acuerdo y tener metas opuestas.'],
        ] },

      { t: 'Behavior Trees', e: '🌲', learn: `
        <p>Un <b>Behavior Tree</b> controla a un agente (NPC de videojuego, robot…) con un árbol que se evalúa una y otra vez desde la raíz: cada evaluación es un <b>tick</b>. Cada nodo devuelve <b>SUCCESS</b>, <b>FAILURE</b> o <b>RUNNING</b>.</p>
        <ul>
          <li><b>Acción</b> (hoja): hace algo (moverse, atacar). Devuelve RUNNING mientras no termina; luego SUCCESS o FAILURE.</li>
          <li><b>Condición</b> (hoja): comprueba algo (¿hay enemigo?). <b>No cambia el mundo</b>. Devuelve SUCCESS o FAILURE.</li>
          <li><b>Sequence (→)</b>: hijos en orden. Si uno falla → FAILURE; si uno está RUNNING → RUNNING; si todos tienen éxito → SUCCESS. <b>Es un «Y»</b>.</li>
          <li><b>Selector / Fallback (?)</b>: prueba hijos en orden. Si uno tiene éxito → SUCCESS; si uno está RUNNING → RUNNING; si todos fallan → FAILURE. <b>Es un «O»</b>.</li></ul>
        <pre class="ps">?  Selector
├─ →  Sequence
│   ├─ ¿Enemigo cerca?   (condición)
│   └─ Atacar            (acción)
└─ Patrullar             (acción)</pre>
        <p>Si no hay enemigo: la condición falla → la Sequence falla → el Selector prueba el siguiente hijo → <b>Patrullar</b>.</p>`,
        qs: [
          ['Una Sequence (→) devuelve FAILURE cuando…', ['algún hijo falla', 'todos los hijos fallan', 'algún hijo tiene éxito', 'nunca'], 'Es un «Y»: basta con que falle uno.'],
          ['Un Selector (?) devuelve SUCCESS cuando…', ['algún hijo tiene éxito', 'todos los hijos tienen éxito', 'algún hijo falla', 'nunca'], 'Es un «O»: basta con que salga bien uno.'],
          ['Una acción que todavía no ha terminado devuelve…', ['RUNNING', 'SUCCESS', 'FAILURE', 'nada'], 'Se sigue ejecutando en los siguientes ticks.'],
          ['¿Puede un nodo condición cambiar el mundo?', ['No, solo comprueba algo y devuelve SUCCESS o FAILURE', 'Sí, siempre', 'Sí, si devuelve RUNNING', 'Solo si es la raíz'], 'Las condiciones solo preguntan.'],
          ['Árbol: Selector(?) con dos hijos → [1] Sequence(→: ¿Enemigo cerca? → Atacar) y [2] Patrullar. NO hay enemigo cerca. ¿Qué hace el agente?', ['Patrullar', 'Atacar', 'Nada', 'Atacar y patrullar'], 'Condición FAILURE → Sequence FAILURE → el Selector prueba Patrullar.'],
          ['Árbol: Selector(?) con dos hijos → [1] Sequence(→: ¿Enemigo cerca? → Atacar) y [2] Patrullar. SÍ hay enemigo y el ataque está en curso. ¿Qué devuelve el Selector?', ['RUNNING', 'SUCCESS', 'FAILURE', 'Prueba Patrullar'], 'Atacar → RUNNING, así que la Sequence y el Selector devuelven RUNNING.'],
          ['Un tick es…', ['cada evaluación del árbol empezando por la raíz', 'una hoja', 'un tipo de condición', 'el final del árbol'], 'El árbol se «tickea» una y otra vez para reaccionar al entorno.'],
        ] },
    ]
  },

  5: {
    t: 'Optimización y metaheurísticas', sub: 'Buscar la mejor solución cuando hay demasiadas para probarlas todas', e: '⛰️',
    niveles: [
      { t: 'Optimizar: el problema y sus soluciones', e: '🎯', learn: `
        <ul>
          <li>Un <b>problema</b> = <b>restricciones</b> + una <b>función objetivo</b> (o de utilidad) que queremos <b>minimizar</b>.</li>
          <li>Una <b>solución</b> = valores que cumplen las restricciones. La <b>óptima</b> es la que da el menor valor: <code>argmin F(s)</code>.</li>
          <li>¿Quieres <b>maximizar</b>? Minimiza <b>−F</b>.</li>
          <li><b>Subóptima</b>: suficientemente buena, pero no puedo demostrar que sea la mejor. Se usan cuando encontrar la óptima cuesta demasiado (problemas <b>NP-difíciles</b>, como el viajante).</li>
          <li><b>Mínimo local</b>: mejor que todos sus vecinos, pero no necesariamente el mejor de todos (el <b>global</b>).</li>
          <li><b>Planificación</b> = encontrar una secuencia de <b>acciones</b> que lleve de un <b>estado</b> a otro mejor. Se puede ver como optimización: cada solución es un plan.</li>
          <li>Tres formas de buscar el óptimo: <b>analítica</b>, <b>exhaustiva</b> y <b>metaheurísticas</b>.</li></ul>`,
        qs: [
          ['En este tema queremos MAXIMIZAR el beneficio B. ¿Qué hacemos?', ['Minimizar −B', 'Minimizar B', 'Maximizar 1/B', 'No se puede'], 'Siempre minimizamos: maximizar B = minimizar −B.'],
          ['Una solución subóptima es…', ['buena, pero no se puede asegurar que sea la mejor', 'una que no cumple las restricciones', 'la peor solución', 'siempre la óptima'], 'Es «suficientemente buena» para el contexto.'],
          ['Un mínimo local es…', ['mejor que sus vecinos, pero no necesariamente el mejor de todos', 'el mejor de todo el espacio', 'un punto del borde', 'una solución que no cumple las restricciones'], 'Es la trampa típica de la búsqueda local.'],
          ['Un problema de optimización se define con…', ['restricciones + función objetivo', 'nodos + aristas', 'hechos + reglas', 'población + fitness'], 'Qué se puede hacer y qué queremos minimizar.'],
          ['Si vemos la planificación como optimización, cada solución es…', ['una secuencia de acciones (un plan)', 'un estado', 'un número real', 'una regla'], 'Buscamos el plan con mejor utilidad.'],
          ['¿Por qué para el viajante se usan metaheurísticas?', ['Es NP-difícil: encontrar el óptimo exacto costaría demasiado', 'Porque no tiene solución', 'Porque es derivable', 'Porque solo tiene 3 ciudades'], 'Nos conformamos con una buena solución en un tiempo razonable.'],
        ] },

      { t: 'Analítica vs exhaustiva', e: '🧮', learn: `
        <p><b>Analítica</b> (función derivable): los candidatos a óptimo son</p>
        <ul><li>los puntos donde la <b>derivada vale 0</b>, y</li><li>los <b>extremos</b> del dominio.</li></ul>
        <p>Evalúo la función en todos y me quedo con el menor. (Derivada 0 no basta: puede ser un máximo o un punto de silla.)</p>
        <div class="nb">Ejemplo: f(x) = x² − 4x + 4 en [−10, 10]. f'(x) = 2x − 4 = 0 → x = 2. Candidatos {−10, 2, 10}: f(−10) = 144, f(2) = 0, f(10) = 64 → óptimo <b>x = 2</b>.</div>
        <p><b>Exhaustiva</b>: probar todas las soluciones y quedarse con la mejor.</p>
        <ul><li><b>Fuerza bruta</b>: enumero todo el dominio de antemano.</li>
          <li><b>Backtracking</b>: construyo la solución paso a paso; si deja de ser viable, retrocedo al último punto donde podía elegir otra cosa.</li></ul>
        <p>No sirve si el espacio es <b>continuo/infinito</b> (o enorme). Ejemplo: x, y enteros en [−10, 10] → 21 · 21 = <b>441</b> soluciones a probar.</p>`,
        qs: [
          ['f(x) = x² − 4x + 4 en [−10, 10]. ¿Cuáles son los candidatos a óptimo?', ['{−10, 2, 10}', '{2}', '{−10, 10}', '{0, 2, 4}'], 'Derivada 0 (x = 2) + los dos extremos.'],
          ['f(x) = x² − 4x + 4 en [−10, 10], con candidatos {−10, 2, 10}. ¿Cuál es el óptimo?', ['x = 2, con f = 0', 'x = −10, con f = 144', 'x = 10, con f = 64', 'Todos valen igual'], 'f(2) = 4 − 8 + 4 = 0 es el menor.'],
          ['f(x) = x² en el dominio [1, 5]. ¿Dónde está el mínimo?', ['En x = 1 (un extremo)', 'En x = 0', 'En x = 5', 'En x = 3'], 'La derivada se anula en x = 0, que está FUERA del dominio. Por eso hay que mirar los extremos.'],
          ['¿Que la derivada valga 0 garantiza un mínimo?', ['No: puede ser un máximo o un punto de silla', 'Sí, siempre', 'Sí, si la función es continua', 'Solo en los extremos'], 'Es condición necesaria (en el interior), no suficiente.'],
          ['x e y son enteros en [−10, 10]. ¿Cuántas soluciones prueba la búsqueda exhaustiva?', ['441', '400', '20', '21'], 'Hay 21 valores para cada uno: 21² = 441.'],
          ['El backtracking…', ['construye la solución paso a paso y retrocede cuando deja de ser viable', 'prueba soluciones al azar', 'sigue la derivada', 'cruza dos soluciones'], 'Avanza mientras pueda; si se atasca, vuelve atrás.'],
          ['¿Cuándo NO se puede usar la búsqueda exhaustiva?', ['Cuando el espacio de soluciones es continuo o infinito', 'Cuando la función es derivable', 'Cuando hay pocas soluciones', 'Cuando los números son enteros'], 'No puedes probar infinitas soluciones.'],
        ] },

      { t: 'Metaheurísticas: explorar o explotar', e: '🧭', learn: `
        <ul>
          <li>Una <b>metaheurística</b> <b>no garantiza el óptimo</b>, pero encuentra una solución subóptima en un <b>tiempo razonable</b>. Sirve para cualquier problema (usando una heurística propia del problema).</li>
          <li><b>Exploración</b>: buscar en zonas nuevas y lejanas (sirve para salir de mínimos locales).</li>
          <li><b>Explotación</b>: mejorar la solución que ya tengo mirando a su alrededor.</li>
          <li><b>Dirigidas</b> (búsqueda local): mejoran poco a poco UNA solución → más explotación.</li>
          <li><b>Poblacionales</b> (evolutivos): trabajan con MUCHAS soluciones a la vez → más exploración.</li></ul>
        <p><b>Criterios de parada:</b> ejecuciones fijas · iterativas (nº de iteraciones, tiempo, llegar a un umbral, <b>convergencia</b> = deja de mejorar) · adaptativas (cambian sus propios parámetros, p. ej. pasos más pequeños cuando se estanca).</p>
        <p><b>Búsqueda aleatoria</b>: genero soluciones al azar y me quedo con la mejor. Sola es muy ineficiente, pero es la base del reinicio aleatorio y de la población inicial de los evolutivos.</p>`,
        qs: [
          ['¿Una metaheurística garantiza encontrar el óptimo?', ['No, da una buena solución en tiempo razonable', 'Sí, siempre', 'Sí, si la función es derivable', 'Solo si es poblacional'], 'Ese es precisamente el trato: rapidez a cambio de no garantizar el óptimo.'],
          ['«Mejorar la solución que ya tengo mirando a su alrededor» es…', ['explotación', 'exploración', 'búsqueda aleatoria', 'backtracking'], 'Exprimo lo que ya tengo.'],
          ['«Saltar a zonas lejanas del espacio de soluciones» es…', ['exploración', 'explotación', 'convergencia', 'descenso de gradiente'], 'Así se puede salir de un mínimo local.'],
          ['Un algoritmo evolutivo es una metaheurística…', ['poblacional', 'dirigida', 'analítica', 'exhaustiva'], 'Mantiene una población de soluciones.'],
          ['Hill climbing es una metaheurística…', ['dirigida (búsqueda local)', 'poblacional', 'exhaustiva', 'analítica'], 'Mejora una única solución paso a paso.'],
          ['Paro cuando la solución deja de mejorar durante varias iteraciones. Ese criterio es…', ['convergencia', 'número de iteraciones', 'tiempo máximo', 'ejecuciones fijas'], 'La función objetivo se ha estancado.'],
          ['La búsqueda aleatoria consiste en…', ['generar soluciones al azar y quedarse con la mejor', 'ir siempre al mejor vecino', 'seguir el gradiente', 'cruzar soluciones'], 'Simple pero poco eficiente.'],
        ] },

      { t: 'Descenso de gradiente', e: '⛷️', learn: `
        <p>Para funciones <b>derivables</b>. En cada paso me muevo en contra del gradiente (hacia donde más baja):</p>
        <pre class="ps">s(t+1) = s(t) − α · ∇f(s(t))</pre>
        <ul>
          <li>El gradiente apunta hacia donde la función <b>más sube</b>; por eso va el <b>signo menos</b>.</li>
          <li><b>α (factor de aprendizaje)</b>: grande → pasos grandes, más <b>exploración</b> (puede oscilar o irse lejos); pequeño → pasos pequeños, más <b>explotación</b> (muy lento).</li>
          <li>El resultado depende del <b>punto inicial</b> y de α. No garantiza el mínimo global.</li>
          <li>¿Por qué no hacerlo analíticamente? Porque a veces la derivada no se puede resolver, la función tiene muchísimos mínimos o calcularlo es carísimo.</li>
          <li>Paro por: nº de iteraciones, convergencia, tolerancia (ya es suficientemente bueno) o tiempo máximo.</li></ul>
        <div class="nb">Ejemplo: f(x) = x², f'(x) = 2x, empiezo en x = 4 con α = 0,25.<br>x₁ = 4 − 0,25 · 8 = <b>2</b> · x₂ = 2 − 0,25 · 4 = <b>1</b> · x₃ = 0,5 … → se acerca a 0.</div>`,
        qs: [
          ['¿Cuál es la fórmula del descenso de gradiente?', ['s − α · ∇f(s)', 's + α · ∇f(s)', 's · α · ∇f(s)', 's − ∇f(s) / α'], 'Me muevo en contra del gradiente, escalado por α.'],
          ['¿Por qué se RESTA el gradiente?', ['Porque el gradiente apunta hacia donde la función más sube', 'Para que α sea positivo', 'Porque así converge siempre', 'Por convenio, da igual'], 'Queremos bajar, así que vamos al revés.'],
          ['f(x) = x², x₀ = 4, α = 0,25. ¿Cuánto vale x₁?', ['2', '6', '3', '0'], 'x₁ = 4 − 0,25 · (2 · 4) = 4 − 2 = 2.'],
          ['Descenso de gradiente con f(x) = x², x₀ = 4, α = 0,25 (x₁ = 2). ¿Cuánto vale x₂?', ['1', '0', '1,5', '0,5'], 'x₂ = 2 − 0,25 · (2 · 2) = 2 − 1 = 1.'],
          ['f(x) = x², x₀ = 4, pero ahora α = 1. ¿Qué pasa?', ['Oscila: 4 → −4 → 4 → … y no se acerca al mínimo', 'Llega al mínimo en un paso', 'Converge más rápido', 'Se queda quieto en 4'], 'x₁ = 4 − 1 · 8 = −4; x₂ = −4 + 8 = 4… α demasiado grande.'],
          ['Si α es muy pequeño…', ['converge muy despacio', 'oscila', 'diverge', 'llega en un paso'], 'Pasos diminutos → muchísimas iteraciones.'],
          ['Si empiezo en otro punto inicial…', ['puedo acabar en otro mínimo distinto', 'siempre llego al mismo sitio', 'el algoritmo falla', 'llego siempre al global'], 'El resultado depende del punto de partida.'],
          ['Un α grande favorece…', ['la exploración', 'la explotación', 'la exactitud', 'la convergencia rápida siempre'], 'Pasos grandes = alejarse más de la solución actual.'],
        ] },

      { t: 'Hill climbing y variantes', e: '🧗', learn: `
        <p><b>Hill climbing</b> (búsqueda local discreta): como el gradiente, pero <b>sin derivadas</b>. Miro a mis <b>vecinos</b>, voy al mejor si es mejor que yo; si ninguno mejora, <b>paro</b>.</p>
        <ul><li>La <b>vecindad</b> depende del problema (números a distancia &lt; 3, puntos a distancia euclídea &lt; 3, textos con menos de 3 letras distintas…). Vecindad grande ≈ α grande.</li>
          <li>✅ Simple y rápido. ❌ Se queda en <b>mínimos locales</b> y depende mucho del <b>punto inicial</b>.</li></ul>
        <div class="nb">Ejemplo (minimizar), vecinos = x ± 1:<br>
          <code>x: 0  1  2  3  4  5  6</code><br><code>f: 5  3  4  6  2  1  4</code></div>
        <p><b>Variantes</b> (meten aleatoriedad para explorar más):</p>
        <ul><li><b>Reinicio aleatorio</b>: varias búsquedas locales desde puntos al azar.</li>
          <li><b>Estocástica</b>: elige un vecino al azar, con más probabilidad para los mejores.</li>
          <li><b>Tabú</b>: recuerda los últimos movimientos para no deshacerlos.</li>
          <li><b>Recocido simulado</b>: acepta soluciones peores con una probabilidad que baja con la «temperatura».</li>
          <li><b>Haz local</b>: explora varios caminos a la vez. <b>Perturbación</b>: mete ruido.</li></ul>`,
        qs: [
          ['¿Cuándo usamos hill climbing en vez de descenso de gradiente?', ['Cuando la función no es derivable (problema discreto)', 'Cuando la función es derivable', 'Cuando hay pocas soluciones', 'Nunca'], 'Sustituye la derivada por mirar a los vecinos.'],
          ['Hill climbing (minimizar, vecinos x ± 1). x: 0 1 2 3 4 5 6 · f: 5 3 4 6 2 1 4. Empiezo en x = 0 (f = 5). ¿Dónde se para?', ['En x = 1 (f = 3)', 'En x = 5 (f = 1)', 'En x = 4 (f = 2)', 'En x = 0'], 'De 0 voy a 1 (3 < 5). En 1 los vecinos valen 5 y 4: ninguno mejora → paro.'],
          ['Tabla x: 0 1 2 3 4 5 6 · f: 5 3 4 6 2 1 4 (minimizar). Hill climbing desde x = 0 se para en x = 1. ¿Es x = 1 el óptimo?', ['No, es un mínimo local; el global es x = 5 (f = 1)', 'Sí, es el global', 'No, el óptimo es x = 0', 'Sí, porque el algoritmo paró ahí'], 'Hill climbing se queda atascado en mínimos locales.'],
          ['Hill climbing (minimizar, vecinos x ± 1). x: 0 1 2 3 4 5 6 · f: 5 3 4 6 2 1 4. Empiezo en x = 3 (f = 6). ¿Dónde acabo?', ['En x = 5 (f = 1), el óptimo', 'En x = 1 (f = 3)', 'En x = 4 (f = 2)', 'En x = 3'], '3 → 4 (f = 2) → 5 (f = 1); en 5 los vecinos valen 2 y 4 → paro. ¡Depende del punto inicial!'],
          ['El reinicio aleatorio consiste en…', ['lanzar varias búsquedas locales desde puntos al azar', 'reiniciar el ordenador', 'aceptar siempre la peor solución', 'cruzar dos soluciones'], 'Reduce la dependencia del punto inicial.'],
          ['El recocido simulado…', ['acepta soluciones peores con una probabilidad que va bajando (temperatura)', 'siempre va al mejor vecino', 'prohíbe los últimos movimientos', 'usa derivadas'], 'Al principio explora mucho; al final casi no admite empeorar.'],
          ['La búsqueda tabú…', ['recuerda los movimientos recientes para no deshacerlos', 'elige vecinos al azar', 'explora varios caminos a la vez', 'usa una población'], 'La lista tabú evita volver sobre sus pasos.'],
          ['En la búsqueda local estocástica, ¿qué vecinos tienen más probabilidad de ser elegidos?', ['Los mejores (menor f, porque minimizamos)', 'Los peores', 'Todos igual', 'Solo el mejor, siempre'], 'Como minimizamos, la probabilidad crece cuando f baja.'],
        ] },

      { t: 'Algoritmos evolutivos', e: '🧬', learn: `
        <p>Inspirados en la <b>evolución</b>: cambios genéticos (<b>mutación</b> y <b>reproducción sexual</b>) + <b>selección natural</b>. (La <b>selección artificial</b>, como criar vacas que den más leche, es la idea del hill climbing.)</p>
        <table class="t"><tr><th>Componente</th><th>Qué es</th><th>En biología</th></tr>
          <tr><td>Individuo</td><td>Una solución candidata</td><td>Organismo</td></tr>
          <tr><td>Población</td><td>El conjunto de individuos (tamaño N)</td><td>Especie</td></tr>
          <tr><td>Fitness</td><td>Lo bueno que es un individuo (aquí <b>menor = mejor</b>)</td><td>Capacidad de reproducirse</td></tr>
          <tr><td>Operadores</td><td><b>Mutación</b> (cambio aleatorio de uno) y <b>cruce</b> (mezclar dos)</td><td>Mutación y reproducción</td></tr>
          <tr><td>Selección</td><td>Quién pasa a la siguiente generación</td><td>Selección natural</td></tr>
          <tr><td>Parada</td><td>Nº de generaciones, tiempo, fitness objetivo, convergencia</td><td>—</td></tr></table>
        <pre class="ps">población = aleatoria
mientras no parar:
    mutar · cruzar · seleccionar
devolver el mejor</pre>
        <p><b>Familia:</b> algoritmo genético (cadenas, sobre todo cruce) · estrategia evolutiva (vectores de reales, sobre todo mutación) · programación genética (los individuos son <b>programas</b>).</p>
        <p>✅ Espacios enormes, combinan explorar y explotar, fáciles de entender. ❌ Muy sensibles a los parámetros, no deterministas y lentos. Si toda la población acaba igual, se atasca en un mínimo local → evitar repetidos, dejar pasar a algunos peores, más población o añadir cruce.</p>`,
        qs: [
          ['En un algoritmo evolutivo, un individuo es…', ['una solución candidata', 'el mejor resultado', 'la función de fitness', 'una generación'], 'Cada individuo es una posible solución.'],
          ['La función de fitness…', ['mide lo buena que es una solución', 'genera la población inicial', 'cruza individuos', 'decide cuándo parar'], 'Es la función de utilidad del evolutivo.'],
          ['La mutación consiste en…', ['un cambio aleatorio en un individuo', 'mezclar dos individuos', 'eliminar a los peores', 'parar el algoritmo'], 'Por ejemplo, sumar o restar 1 a una coordenada.'],
          ['Cruce [x₁, y₁] × [x₂, y₂] = [x₁, y₂]. Cruzo (3, 7) con (−2, 5). ¿Qué hijo sale?', ['(3, 5)', '(−2, 7)', '(3, 7)', '(1, 12)'], 'x del primero (3) e y del segundo (5).'],
          ['Tras varias generaciones, todos los individuos son iguales y no mejoran. ¿Qué ha pasado?', ['Ha convergido a un mínimo local', 'Ha encontrado seguro el óptimo', 'La mutación es demasiado grande', 'El fitness está mal'], 'Sin diversidad ya no se explora nada nuevo.'],
          ['¿Cuál es una desventaja de los evolutivos?', ['Son muy sensibles a los parámetros y no deterministas', 'Solo valen para funciones derivables', 'Siempre se quedan en el primer mínimo', 'No pueden usar población'], 'Además suelen ser lentos.'],
          ['En programación genética, los individuos son…', ['programas (árboles de expresiones)', 'cadenas de bits', 'vectores de reales', 'neuronas'], 'Se evolucionan programas.'],
          ['¿Por qué son una metaheurística poblacional?', ['Mantienen muchas soluciones a la vez', 'Porque son lentos', 'Porque usan derivadas', 'Porque mejoran una sola solución'], 'Buscan en muchos puntos del espacio a la vez.'],
        ] },

      { t: 'Mecanismos de selección', e: '🎰', learn: `
        <p>Deciden <b>quién sobrevive</b> a la siguiente generación. Conviene meter <b>algo de azar</b>: premiar a los mejores pero dar alguna oportunidad a los peores (para no quedarse en mínimos locales).</p>
        <ul><li><b>Best</b>: me quedo con los N mejores.</li>
          <li><b>Torneo</b>: cojo M al azar y gana el mejor de ellos. Repito N veces.</li>
          <li><b>Ruleta</b>: elijo N al azar, con más probabilidad para los de mejor fitness.</li>
          <li><b>Elitista</b>: los mejores pasan <b>directos</b> sin cambios; el resto se elige con algún método aleatorio. Así el mejor fitness <b>nunca empeora</b>.</li></ul>
        <div class="nb">Población (fitness, menor = mejor): <b>A = 2 · B = 5 · C = 1 · D = 7 · E = 4</b></div>`,
        qs: [
          ['Población (fitness, menor = mejor): A = 2 · B = 5 · C = 1 · D = 7 · E = 4. Con selección Best y N = 2, ¿quiénes pasan?', ['C y A', 'A y B', 'D y B', 'C y E'], 'Los dos menores: C (1) y A (2).'],
          ['Población (fitness, menor = mejor): A = 2 · B = 5 · C = 1 · D = 7 · E = 4. Torneo: salen al azar B, D y E. ¿Quién gana?', ['E', 'B', 'D', 'Ninguno'], 'Entre 5, 7 y 4, el mejor (menor) es E = 4.'],
          ['Población (fitness, menor = mejor): A = 2 · B = 5 · C = 1 · D = 7 · E = 4. Con elitismo de 1 individuo, ¿quién pasa seguro?', ['C', 'A', 'D', 'Ninguno es seguro'], 'El mejor (C = 1) pasa directo.'],
          ['Población (fitness, menor = mejor): A = 2 · B = 5 · C = 1 · D = 7 · E = 4. En ruleta, ¿quién tiene MÁS probabilidad de salir?', ['C', 'D', 'B', 'Todos igual'], 'El de mejor fitness: C.'],
          ['Con elitismo, ¿puede empeorar el mejor fitness de una generación a otra?', ['No, el mejor siempre sobrevive', 'Sí, siempre', 'Solo con ruleta', 'Solo si hay mutación'], 'Es justo para lo que sirve el elitismo.'],
          ['¿Por qué no usar siempre «Best»?', ['Porque todos acaban parecidos y se atasca en un mínimo local', 'Porque es muy lento', 'Porque elige a los peores', 'Porque no tiene parámetros'], 'Sin azar se pierde diversidad.'],
        ] },

      { t: 'Multiobjetivo y Pareto', e: '⚖️', learn: `
        <p>A veces hay <b>varios objetivos a la vez</b> (ruta: tiempo y distancia; estudiar: nota alta y pocas horas). Normalmente no hay un único óptimo.</p>
        <ul><li><b>s₁ domina a s₂</b> si es <b>igual o mejor en todos</b> los objetivos y <b>estrictamente mejor en alguno</b>.</li>
          <li><b>Óptimo de Pareto</b>: nadie lo domina (no puedes mejorar un objetivo sin empeorar otro). Todos juntos forman la <b>frontera de Pareto</b>.</li></ul>
        <p><b>Reducir a un solo objetivo:</b></p>
        <ul><li><b>Suma ponderada / utilidad</b>: U = α·f₁ + β·f₂. Con pesos positivos sale un punto de la frontera.</li>
          <li><b>Restricción</b>: minimizo f₁ con la condición f₂ ≤ c. (Con empates puede dar un punto que no sea Pareto.)</li></ul>
        <p>⚠️ Reduciendo no se obtiene toda la frontera, solo un punto.</p>
        <div class="nb">Rutas (minimizar tiempo y coste): <b>A (30 min, 10 €) · B (20 min, 15 €) · C (40 min, 12 €) · D (20 min, 20 €)</b></div>
        <p>Ejemplo de clase: f₁ = (x + 1)², f₂ = (x − 1)². La frontera es x ∈ [−1, 1]; la media de las dos elige x = 0; con la restricción f₂ ≤ 2 sale x = 1 − √2 ≈ −0,41.</p>`,
        qs: [
          ['Rutas (minimizar tiempo y coste): A (30 min, 10 €) · B (20 min, 15 €) · C (40 min, 12 €) · D (20 min, 20 €). ¿Quién domina a C?', ['A (30 min, 10 €)', 'B (20 min, 15 €)', 'D (20 min, 20 €)', 'Nadie'], 'A es mejor en tiempo (30 < 40) y en coste (10 < 12).'],
          ['Rutas (minimizar tiempo y coste): A (30 min, 10 €) · B (20 min, 15 €) · C (40 min, 12 €) · D (20 min, 20 €). ¿Es D óptimo de Pareto?', ['No, B lo domina (mismo tiempo, más barato)', 'Sí, porque es de los más rápidos', 'Sí, nadie lo domina', 'No, A lo domina'], 'B empata en tiempo y gana en coste → domina a D.'],
          ['Rutas (minimizar tiempo y coste): A (30 min, 10 €) · B (20 min, 15 €) · C (40 min, 12 €) · D (20 min, 20 €). ¿Cuál es la frontera de Pareto?', ['{A, B}', '{B}', '{A, B, C}', '{B, D}'], 'A es la más barata y B la más rápida; ninguna domina a la otra.'],
          ['Rutas: A (30 min, 10 €) · B (20 min, 15 €) · C (40 min, 12 €) · D (20 min, 20 €). Suma ponderada U = tiempo + coste. ¿Qué ruta se elige?', ['B (20 + 15 = 35)', 'A (30 + 10 = 40)', 'C (52)', 'D (40)'], 'El menor U es B = 35.'],
          ['Rutas: A (30 min, 10 €) · B (20 min, 15 €) · C (40 min, 12 €) · D (20 min, 20 €). Restricción: minimizar tiempo con coste ≤ 12 €. ¿Qué ruta se elige?', ['A (30 min)', 'B (20 min)', 'C (40 min)', 'D (20 min)'], 'Solo cumplen A (10 €) y C (12 €); la más rápida de las dos es A.'],
          ['f₁ = (x + 1)², f₂ = (x − 1)². Si minimizo la media de las dos, ¿qué x sale?', ['x = 0', 'x = −1', 'x = 1', 'x = 2'], 'La media vale x² + 1, mínima en x = 0.'],
          ['f₁ = (x + 1)², f₂ = (x − 1)² (minimizar las dos). ¿Cuál es la frontera de Pareto?', ['x ∈ [−1, 1]', 'Solo x = 0', 'x ∈ [0, 1]', 'Todo ℝ'], 'Entre −1 y 1, para mejorar una función hay que empeorar la otra.'],
          ['¿Por qué un problema multiobjetivo tiene varios óptimos?', ['Cada uno es mejor en un objetivo y no se puede mejorar uno sin empeorar otro', 'Porque está mal planteado', 'Porque la función no es derivable', 'Porque siempre hay empates'], 'Eso es justamente la frontera de Pareto.'],
        ] },
    ]
  }
};

/* ---------------- motor del juego ---------------- */
const JKEY = 'ia-juego-v1';
let JSTARS = (() => { try { return JSON.parse(localStorage.getItem(JKEY)) || {}; } catch (e) { return {}; } })();
const jSave = () => { try { localStorage.setItem(JKEY, JSON.stringify(JSTARS)); } catch (e) {} };
const jShuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Jefe final: 10 preguntas repartidas entre todos los niveles, priorizando las que aún no han salido en jefes anteriores.
function jBossPool(n) {
  const key = 'jbossVisto' + n, all = TEORIA[n].niveles.flatMap(l => l.qs);
  let visto = new Set(); try { visto = new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch (e) {}
  if (all.filter(q => !visto.has(q[0])).length < 10) visto = new Set();
  const colas = jShuffle(TEORIA[n].niveles.map(l => { const s = jShuffle(l.qs); return s.filter(q => !visto.has(q[0])).concat(s.filter(q => visto.has(q[0]))); }));
  const out = [];
  while (out.length < 10 && colas.some(c => c.length)) {
    for (const c of colas) {
      if (out.length >= 10) break;
      const i = c.findIndex(q => !visto.has(q[0]));
      if (i >= 0) out.push(c.splice(i, 1)[0]);
    }
    if (out.length < 10 && !colas.some(c => c.some(q => !visto.has(q[0])))) colas.forEach(c => { while (out.length < 10 && c.length) out.push(c.shift()); });
  }
  out.forEach(q => visto.add(q[0]));
  try { localStorage.setItem(key, JSON.stringify([...visto])); } catch (e) {}
  return jShuffle(out);
}
const jStars = n =>'★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n);
const jKey = (n, k) => n + '-' + k;
const jLbl = n => TEORIA[n].lbl || "Tema " + n;
const jUnlocked = (n, k) => k === 0 || TEORIA[n].libre || (k === 'boss' ? TEORIA[n].niveles.every((_, i) => JSTARS[jKey(n, i)] >= 1) : JSTARS[jKey(n, k - 1)] >= 1);
const jTotal = n => { const L = TEORIA[n].niveles.length + 1; let s = 0; for (let i = 0; i < L - 1; i++) s += JSTARS[jKey(n, i)] || 0; s += JSTARS[jKey(n, 'boss')] || 0; return { s, max: 3 * L }; };

function teoriaPage(n) {
  const T = TEORIA[n];
  if (!T) return portada();
  document.title = `${T.t}`;
  const tot = jTotal(n);
  const nodo = (k, i) => {
    const boss = k === 'boss', lv = boss ? { t: 'Jefe final', e: '👑' } : T.niveles[k];
    const st = JSTARS[jKey(n, k)] || 0, open = jUnlocked(n, k);
    return `<a class="jnode ${open ? '' : 'lock'} ${st ? 'done' : ''} ${boss ? 'boss' : ''}" ${open ? `href="#/jt${n}-${k}"` : ''} style="--off:${[0, 60, 110, 60, 0, -60, -110, -60][i % 8]}px">
      <span class="jbub">${open ? lv.e : '🔒'}</span>
      <span class="jtxt"><small>${boss ? 'Todo el tema' : 'Nivel ' + (k + 1)}</small><b>${lv.t}</b><i class="jst">${jStars(st)}</i></span></a>`;
  };
  $('#app').innerHTML = `
  <div class="crumb"><a href="#/">← Portada</a></div>
  <div class="jhero j${n}"><span class="je">${T.e}</span><div><span class="tn">${jLbl(n)} · teoría en modo juego</span><h1>${T.t}</h1><p class="lead">${T.sub}</p>
    <p class="jtot">⭐ ${tot.s} / ${tot.max} estrellas</p></div></div>
  <div class="card jrules"><b>🎮 Cómo se juega:</b> en cada nivel lees una explicación cortita y luego respondes preguntas. Tienes <b>3 vidas ❤️</b>. Las que falles vuelven a salir al final. Sin fallos = ⭐⭐⭐. Al pasar un nivel se desbloquea el siguiente, y al final está el <b>jefe 👑</b> con preguntas de todo el tema.</div>
  <div class="jmap j${n}">${T.niveles.map((_, k) => nodo(k, k)).join('')}${nodo('boss', T.niveles.length)}</div>
  <p class="mut" style="text-align:center;margin-top:22px"><button id="jreset">Borrar mis estrellas de este tema</button></p>`;
  $('#jreset').onclick = () => { if (confirm('¿Borrar las estrellas de este tema?')) { Object.keys(JSTARS).filter(k => k.startsWith(n + '-')).forEach(k => delete JSTARS[k]); jSave(); route(); } };
}

function jugarPage(id) {
  const m = id.match(/^jt(\d)-(\d+|boss)$/);
  if (!m || !TEORIA[+m[1]]) return portada();
  const n = +m[1], k = m[2] === 'boss' ? 'boss' : +m[2], T = TEORIA[n];
  if (k !== 'boss' && !T.niveles[k]) return teoriaPage(n);
  if (!jUnlocked(n, k)) { location.hash = '#/tema' + n; return; }
  const boss = k === 'boss', lv = boss ? null : T.niveles[k];
  const title = boss ? '👑 Jefe final' : `${lv.e} ${lv.t}`;
  document.title = `${boss ? 'Jefe final' : lv.t} · ${jLbl(n)}`;
  const pool = boss ? jBossPool(n) : jShuffle(lv.qs);
  const head = `<div class="crumb"><a href="#/tema${n}">← Mapa: ${jLbl(n)}</a></div>
    <span class="tag j${n}">${jLbl(n)} · ${boss ? 'Jefe final' : 'Nivel ' + (k + 1)}</span><h1>${title}</h1>`;
  const learnHTML = boss ? '' : `<div class="card learn jlearn">${lv.learn}</div>`;

  const start = () => {
    let queue = pool.map(q => ({ q, retry: false })), lives = 3, errors = 0, done = 0, xp = 0;
    const total = pool.length;
    const draw = () => {
      if (lives <= 0) return end(false);
      if (!queue.length) return end(true);
      const cur = queue[0], [q, opts, why] = cur.q, right = opts[0], sh = jShuffle(opts);
      $('#app').innerHTML = head + `<div class="jbar"><span class="jl">${'❤️'.repeat(lives)}${'🖤'.repeat(3 - lives)}</span>
        <span class="jp"><i style="width:${100 * done / total}%"></i></span><span class="jxp">${xp} XP</span></div>
        <div class="card jq"><p class="jqn">${cur.retry ? '🔁 Otra vez: ' : ''}Pregunta ${Math.min(done + 1, total)} de ${total}</p><h2>${q}</h2>
        <div class="jopts">${sh.map((o, i) => `<button class="jo" data-i="${i}"><span>${'ABCD'[i]}</span>${o}</button>`).join('')}</div>
        <div class="jfb"></div></div>
        ${boss ? '' : `<details class="jrep"><summary>📖 Repasar la explicación</summary>${learnHTML}</details>`}`;
      $$('.jo').forEach(b => b.onclick = () => {
        const ok = sh[+b.dataset.i] === right;
        $$('.jo').forEach(x => { x.disabled = true; if (sh[+x.dataset.i] === right) x.classList.add('ok'); });
        queue.shift();
        if (ok) { done++; xp += cur.retry ? 5 : 10; }
        else { b.classList.add('no'); lives--; errors++; queue.push({ q: cur.q, retry: true }); shake(b); }
        $('.jfb').innerHTML = `<div class="${ok ? 'jgood' : 'jbad'}"><b>${ok ? ['¡Bien! 🎉', '¡Correcto! ✅', '¡Eso es! 💪'][Math.floor(Math.random() * 3)] : '¡Casi! ❌ La buena era: ' + right}</b><p>${why}</p></div>
          <button class="pri jnext">${lives <= 0 ? 'Ver resultado' : queue.length ? 'Siguiente →' : 'Terminar 🏁'}</button>`;
        $('.jbar .jl').innerHTML = '❤️'.repeat(Math.max(lives, 0)) + '🖤'.repeat(3 - Math.max(lives, 0));
        $('.jbar .jxp').textContent = xp + ' XP';
        $('.jbar .jp i').style.width = (100 * done / total) + '%';
        $('.jnext').onclick = draw; $('.jnext').focus();
      });
    };
    const end = win => {
      const st = win ? Math.max(1, 3 - errors) : 0, key = jKey(n, k), prev = JSTARS[key] || 0;
      if (st > prev) { JSTARS[key] = st; jSave(); }
      const nextK = boss ? null : (k + 1 < T.niveles.length ? k + 1 : 'boss');
      const canNext = nextK !== null && jUnlocked(n, nextK);
      $('#app').innerHTML = head + `<div class="card jend ${win ? 'win' : 'lose'}">
        <div class="jbig">${win ? (boss ? '👑' : '🏆') : '💔'}</div>
        <h2>${win ? (st === 3 ? '¡Perfecto, sin fallos!' : '¡Nivel superado!') : 'Te has quedado sin vidas'}</h2>
        ${win ? `<p class="jstars">${jStars(st)}</p>` : '<p>Repasa la explicación con calma y vuelve a intentarlo, ¡seguro que ahora sale!</p>'}
        <p class="mut">${xp} XP · ${errors} fallo${errors === 1 ? '' : 's'}${prev && win ? ` · tu mejor marca: ${jStars(Math.max(st, prev))}` : ''}</p>
        <div class="jbtns"><button id="jagain">🔁 Repetir</button>
          ${canNext ? `<a href="#/jt${n}-${nextK}"><button class="pri">${nextK === 'boss' ? 'Ir al jefe final 👑' : 'Siguiente nivel →'}</button></a>` : ''}
          <a href="#/tema${n}"><button>🗺️ Volver al mapa</button></a></div></div>`;
      $('#jagain').onclick = () => jugarPage(id);
      window.scrollTo(0, 0);
    };
    draw(); window.scrollTo(0, 0);
  };

  if (boss) {
    $('#app').innerHTML = head + `<div class="card jend"><div class="jbig">👑</div><h2>¡Llegaste al jefe final!</h2>
      <p>10 preguntas de <b>todos los niveles</b> de «${jLbl(n)}», <b>distintas de las de tus últimos jefes</b>. Tienes 3 vidas. ¿Preparado?</p><div class="jbtns"><button class="pri" id="jgo">¡A por él! ⚔️</button></div></div>`;
  } else {
    $('#app').innerHTML = head + `<p class="lead">Primero lee esto (2 minutos). Luego, ${lv.qs.length} preguntas.</p>${learnHTML}
      <p style="text-align:center;margin:22px 0"><button class="pri jgo" id="jgo">¡Entendido, a jugar! 🎮</button></p>`;
  }
  $('#jgo').onclick = start;
}
