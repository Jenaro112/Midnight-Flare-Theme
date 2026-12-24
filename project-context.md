# Midnight Flare — contexto del proyecto

Midnight Flare es un theme oscuro para VS Code, de estilo neón con keywords en itálica (inspirado en Popping and Locking), hecho para el uso diario de su autor. El objetivo es leer código durante mucho tiempo sin cansarse y distinguir de un vistazo la estructura, los comentarios importantes y el código común. El proyecto incluye también la configuración del entorno de VS Code que lo acompaña: settings, extensiones, distribución de la interfaz y los tags de Better Comments Next.

## Funciones principales

- **Colores de sintaxis con jerarquía en cuatro niveles.** Alertas (tags urgentes de Better Comments) → estructura (keywords, funciones, clases) → contenido (variables neutras, strings, números) → fondo (comentarios, puntuación, guías). Los colores son saturados pero contenidos, y los keywords son la única itálica.
- **Semantic highlighting.** Colores para los tokens semánticos de Pylance y TypeScript, coherentes con los de TextMate: parámetros, propiedades, `this`/`self`, decoradores y built-ins.
- **Interfaz completa.** Editor, sidebar, barras, pestañas, widgets, inputs, diff, gutter de git, terminal (16 colores ANSI), Error Lens y los íconos de vistas arriba del sidebar. El editor es la superficie más clara y el resto queda un escalón más oscuro.
- **Tags de Better Comments Next** con color y fondo, en tres niveles:
  - Urgente: `!`, `FIXME`/`BUG`.
  - Pendiente: `TODO`.
  - Informativo: `?`, `NOTE`/`INFO`, `*`.
  - Además, código muerto tachado, que se escribe `// // código` en JS/TS o `# // código` en Python.
- **Archivos de muestra** en JS, TSX, Python, CSS y HTML, con ejemplos de cada tag, para revisar el theme.
- **Entorno de VS Code** (fuera del repo, en los settings del usuario): la distribución "Enfocada", modo lectura (Zen), límite de pestañas, GitLens sin ruido dentro del código y sin popups de recomendaciones.

## Partes y cómo encajan

- **El theme**: un único archivo de colores (interfaz, tokens TextMate y tokens semánticos) que VS Code carga como extensión.
- **El manifiesto de la extensión**: registra el theme como "Midnight Flare" (oscuro).
- **La configuración de tags de Better Comments**: copia de referencia de los tags que viven en los settings del usuario. Hay que mantener las dos sincronizadas.
- **Los samples**: el banco de pruebas visual del theme y de los tags.
- **Los settings del usuario**: aplican el theme, la distribución y la configuración de extensiones. La extensión instalada apunta al proyecto, así que un cambio en el theme se ve con solo recargar la ventana.

## Nombres usados

- **Tags** = comentarios resaltados por Better Comments Next (`!`, `?`, `TODO`, etc.).
- **Código muerto** = el tag `//` (tachado y apagado).
- **Distribución "Enfocada"** = íconos de vistas arriba del sidebar, archivos a la izquierda, chat de Copilot a la derecha (cerrado por defecto), terminal abajo (cerrada por defecto).
- **Modo lectura** = Zen mode configurado con números de línea y una sola pestaña.
- **Acento / rosa flare** = `#FF2E63`, reservado para el cursor, la pestaña activa y los contadores. Los keywords usan un rosa más suave.

## Decisiones tomadas

- **Better Comments Next en lugar del Better Comments original**: se mantiene activamente y trae un panel con todos los tags del proyecto, por eso no se usa Todo Tree.
- **Los tags tienen color y fondo**: al usuario le gustan así. Solo se ajustan para que convivan con el resto, sin quitarles el fondo.
- **Los tags no usan `multiline`**: dibujaba el fondo desplazado y no coloreaba bien la línea siguiente.
- **Ningún color de tag repite un color de sintaxis**: antes los tags se confundían con strings, keywords y funciones.
- **Solo los keywords van en itálica**: la itálica de JetBrains Mono cansa en textos largos. Comentarios y tags van derechos, y los tags heredan el estilo del comentario.
- **Las variables van en color neutro**: son lo más frecuente del código y el color debe quedar para lo que importa.
- **Las `const` locales de TypeScript y JavaScript también van en neutro**: el naranja de las constantes queda para las de nivel de archivo (como `MAX_ITEMS`).
- **Los tipos van en dorado en todos los lenguajes**, también los primitivos (`int`, `string`): el rosa itálica queda para los keywords.
- **Una sola guía de indentación**: sin puntos de espacio, sin Indent Rainbow y sin guías de llaves. Juntos generaban la mayor parte del ruido.
- **Distribución "Enfocada"**: el usuario trabaja en una notebook con una sola ventana, y lo escaso es el ancho para el código.
- **Solo Copilot como asistente de IA**: Gemini se quitó para que no compitan por las sugerencias.
- **Themes instalados: solo Midnight Flare y Popping and Locking**.
- **Sin ESLint ni Code Spell Checker**: subrayaban todo y resultaban muy molestos.
- **Sin popups de recomendaciones, tips ni notas de versión al abrir VS Code**.
- **GitLens sin CodeLens, sin blame en la línea y sin aviso de Launchpad**: el blame se muestra solo en la barra de estado.
- **Los colores de la terminal se mantienen en neón**: no forman parte de la reducción de saturación.

## Fuera de alcance

- No se agregan linters, correctores ortográficos ni otros asistentes de IA.
- No se agregan otros themes ni una variante clara.

## Cómo se verifica

- No hay tests automáticos.
- Se valida que el theme y los settings sean JSON o JSONC válidos.
- Se mide el contraste contra el fondo: comentarios ~4.3:1 como mínimo; texto, variables y la mayoría de los tokens por encima de 8:1. El tag de código muerto queda bajo a propósito.
- La revisión visual se hace con los samples y recargando la ventana, o con el host de desarrollo de extensiones. Para ver el scope de un token se usa el inspector de tokens de VS Code.
- Antes de reescribir los settings del usuario se hace un backup con fecha.
