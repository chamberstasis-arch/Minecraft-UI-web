<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# Sistema de diseño reutilizable: Tooltip de ítem estilo Minecraft

Este documento identifica **únicamente los patrones que se repiten** en las cuatro capturas: estructura, jerarquía, comportamiento espacial, tipografía, color, superficies y reglas de composición. No define un tooltip mediante dimensiones rígidas ni por contenido hardcodeado; el objetivo es que un mismo componente pueda representar accesorios, armas, libros, habilidades, consumibles y cualquier otro tipo de ítem.[^1][^2][^3][^4]

***

## Principio de composición

El componente es una **superficie informativa vertical y autosizable**. Su ancho, alto y cantidad de secciones dependen del contenido: no existe una altura canónica ni un número obligatorio de líneas. Todas las capturas mantienen la misma lógica: una caja compacta, rectangular, de lectura izquierda a derecha y de arriba hacia abajo.[^2][^3][^4][^1]

La información se presenta como una secuencia de bloques textuales. Un bloque puede ser una sola línea, un párrafo con wrap, un conjunto de estadísticas, una advertencia, una instrucción o una etiqueta final de categoría/rareza. La caja debe crecer de acuerdo con la suma de dichos bloques y sus separadores semánticos.[^3][^4][^1][^2]

```txt
Tooltip
├── Encabezado opcional
│   ├── Nombre del ítem
│   └── Estadísticas inmediatas / subtítulo
├── Grupo de descripción opcional
├── Grupo de habilidad opcional
├── Grupo de costes, duración o cooldown opcional
├── Grupo de restricciones, avisos o compatibilidad opcional
└── Clasificación final opcional
```

La jerarquía no depende de tarjetas internas, fondos alternos, iconos ni divisores físicos. Se construye exclusivamente con **orden, color, peso visual, saltos de bloque y espacio vertical**.[^4][^1][^2][^3]

***

## Modelo dinámico del componente

El tooltip debe modelarse como una colección de bloques semánticos, no como un texto largo ni como una plantilla específica por tipo de ítem.

```ts
type TooltipBlock =
  | { type: "title"; segments: TextSegment[] }
  | { type: "stats"; rows: TooltipRow[] }
  | { type: "description"; lines: TextSegment[][] }
  | { type: "ability"; title: TextSegment[]; lines: TextSegment[][] }
  | { type: "costs"; rows: TooltipRow[] }
  | { type: "notice"; tone: "neutral" | "danger" | "success"; lines: TextSegment[][] }
  | { type: "classification"; segments: TextSegment[] };

type TextSegment = {
  text: string;
  tone?: TooltipTone;
  emphasis?: "normal" | "strong";
};

type TooltipRow = {
  label?: TextSegment[];
  value?: TextSegment[];
  tone?: TooltipTone;
};
```

El contenido se debe representar mediante segmentos de texto con roles semánticos —por ejemplo, `neutral`, `positive`, `danger`, `ability`, `rarity` o `muted`— y no mediante colores escritos directamente dentro de cada string. Esto permite cambiar la paleta completa o reutilizar las mismas reglas en ítems distintos.[^1][^2][^3][^4]

***

## Forma del contenedor

La forma común es un rectángulo rígido y pixelado. No hay esquinas redondeadas, curvas, glassmorphism, blur moderno ni sombras difusas. La superficie transmite una estética de interfaz rasterizada, donde cada borde parece construido sobre una cuadrícula de píxeles.[^2][^3][^4][^1]

### Tokens de forma

```css
--tooltip-radius: 0;
--tooltip-border-style: solid;
--tooltip-rendering: pixelated;
--tooltip-overflow: visible;
```

El componente debe tener un ancho intrínseco con un límite máximo contextual. En otras palabras, debe ser suficientemente ancho para no fragmentar frases cortas, pero debe permitir wrap cuando la descripción supera el espacio disponible. El alto debe ser siempre derivado del contenido.[^3][^4][^1][^2]

```css
.tooltip {
  inline-size: fit-content;
  max-inline-size: min(var(--tooltip-max-inline-size), calc(100vw - var(--viewport-safe-gap)));
  block-size: auto;
}
```

El límite de ancho no es una característica visual fija del tooltip: es una restricción del viewport, del panel padre o de la escala de interfaz. Por tanto, debe exponerse como token configurable por contexto.[^4][^1][^2][^3]

***

## Superficie y profundidad

Todas las capturas comparten un fondo extremadamente oscuro, con una dominante de negro vinoso o púrpura muy profundo. No es un negro puro: el matiz púrpura evita que el componente se fusione completamente con el fondo y construye su identidad visual.[^1][^2][^3][^4]

La superficie es visualmente opaca en primer plano, pero puede conservar una transparencia leve o una composición que deja percibir de manera tenue el contexto posterior. Esa transparencia no debe ser necesaria para la legibilidad: el tooltip debe funcionar tanto sobre un fondo uniforme como sobre contenido visual complejo.[^2][^3][^4][^1]

La profundidad no depende de una sombra suave externa. Se logra mediante capas duras:

- Contorno exterior muy oscuro para separar el tooltip del entorno.
- Borde cromático púrpura/índigo para definir la silueta.
- Superficie interna negra con tinte vino-púrpura.
- Variación mínima de luminancia entre borde, interior y sombra de texto.[^3][^4][^1][^2]


### Tokens de superficie

```css
--tooltip-surface: var(--mc-tooltip-surface);
--tooltip-surface-overlay: var(--mc-tooltip-surface-overlay);
--tooltip-border: var(--mc-tooltip-border);
--tooltip-outline: var(--mc-tooltip-outline);
--tooltip-opacity: var(--mc-tooltip-opacity);
```


***

## Borde pixelado

El borde es uno de los rasgos que más se repite. Es recto, delgado, de alto contraste respecto a la superficie y con apariencia de outline rasterizado. No debe sustituirse por un borde gris genérico ni por una sombra CSS borrosa.[^4][^1][^2][^3]

El sistema debe concebirlo como una composición de capas, no solo como `border: 1px solid`. Una implementación reutilizable puede tener una capa externa casi negra y una capa de borde púrpura, o usar `box-shadow` sin blur para simular píxeles de contorno.[^1][^2][^3][^4]

```css
.tooltip {
  border: var(--tooltip-border-width) solid var(--tooltip-border);
  box-shadow:
    0 0 0 var(--tooltip-outline-width) var(--tooltip-outline),
    var(--tooltip-pixel-shadow-x)
    var(--tooltip-pixel-shadow-y)
    0
    var(--tooltip-shadow-spread)
    var(--tooltip-shadow;
}
```

Los valores concretos de grosor y desplazamiento deben escalar con la densidad de píxeles elegida por la aplicación. El principio invariable es que los contornos sean **duros, sin desenfoque y alineados a píxeles enteros**.[^2][^3][^4][^1]

***

## Retícula espacial

La distribución interna mantiene un margen lateral y vertical consistente. El texto no toca el borde, pero el componente tampoco usa el aire amplio típico de una tarjeta web moderna. El resultado es una densidad alta: mucha información legible dentro de una superficie compacta.[^3][^4][^1][^2]

El padding debe definirse en unidades de cuadrícula, no con valores aislados. La cuadrícula puede ser una unidad lógica de píxel de interfaz, ajustable según el escalado de la fuente y del juego.

```css
:root {
  --tooltip-unit: 1px;
  --tooltip-space-1: calc(var(--tooltip-unit) * 1);
  --tooltip-space-2: calc(var(--tooltip-unit) * 2);
  --tooltip-space-3: calc(var(--tooltip-unit) * 3);
  --tooltip-space-4: calc(var(--tooltip-unit) * 4);
  --tooltip-space-6: calc(var(--tooltip-unit) * 6);
  --tooltip-space-8: calc(var(--tooltip-unit) * 8);
}
```

La aplicación puede multiplicar `--tooltip-unit` mediante un factor de escala. Así, la misma composición puede renderizarse en interfaces pequeñas, escaladas o de alta densidad sin cambiar las proporciones internas.

```css
--tooltip-scale: 1;
--tooltip-unit: calc(1px * var(--tooltip-scale));
```


***

## Padding y sangría

El padding interno tiene dos funciones: proteger el texto del borde y establecer un inicio de lectura constante. Todas las líneas importantes comparten el mismo eje izquierdo; no se observan sangrías decorativas para cada bloque.[^4][^1][^2][^3]

```css
--tooltip-padding-inline: var(--tooltip-space-4);
--tooltip-padding-block: var(--tooltip-space-3);
```

Los bloques deben usar el mismo `padding-inline` del contenedor. Cualquier indentación debe ser explícitamente semántica —por ejemplo, para una lista, una condición secundaria o un marcador—, no una consecuencia accidental del markup.[^1][^2][^3][^4]

***

## Ritmo vertical

La separación vertical es el mecanismo principal para agrupar contenido. Las capturas muestran que las líneas dentro del mismo bloque están muy próximas, mientras que las secciones semánticamente distintas tienen una pausa mayor.[^2][^3][^4][^1]

Esto produce tres niveles de espacio:


| Token | Uso | Regla reutilizable |
| :-- | :-- | :-- |
| `--tooltip-line-gap` | Entre líneas relacionadas | Mínimo; mantiene el bloque compacto |
| `--tooltip-block-gap-sm` | Entre filas de un mismo grupo | Ligero; separa métricas o frases independientes |
| `--tooltip-block-gap-lg` | Entre grupos semánticos | Mayor; marca cambio de propósito informativo |

La separación no debe insertarse mediante líneas vacías dentro de strings. Debe provenir del layout entre nodos o bloques, porque así se mantiene consistente aunque el contenido haga wrap, se traduzca o se oculten secciones.[^3][^4][^1][^2]

```css
.tooltip__content {
  display: flex;
  flex-direction: column;
  gap: var(--tooltip-block-gap-lg);
}

.tooltip__group {
  display: flex;
  flex-direction: column;
  gap: var(--tooltip-block-gap-sm);
}
```


***

## Reglas de wrap

Las capturas contienen textos que se adaptan a varias líneas sin perder la alineación ni romper el ritmo vertical. El wrap debe ser por palabras y debe conservar la alineación izquierda de cada línea resultante.[^4][^1][^2][^3]

Un dato destacado puede aparecer al final de una línea o migrar a la siguiente según el ancho disponible. Por ello, no debe haber posiciones absolutas para valores, porcentajes o nombres de habilidad. Todos deben vivir dentro de un flujo inline de segmentos.[^1][^2][^3][^4]

```css
.tooltip__line {
  white-space: normal;
  overflow-wrap: break-word;
  word-break: normal;
  text-wrap: wrap;
}
```

Las etiquetas de clasificación final, como rareza, categoría o tipo de ítem, se benefician de `white-space: nowrap` solo si el contexto garantiza espacio. Si no lo garantiza, deben poder hacer wrap o reducir mediante el escalado general del componente, no truncarse.[^2][^3][^4][^1]

***

## Tipografía

La tipografía es un raster font de estilo Minecraft: caracteres construidos en bloques, contornos escalonados, contraformas cuadradas y anti-aliasing ausente o muy limitado. Visualmente corresponde a la familia de fuentes bitmap usada por Minecraft; para una recreación fiel, debe usarse una fuente de píxeles compatible con el set de caracteres y no una tipografía sans-serif convertida con filtros.[^3][^4][^1][^2]

La fuente no se comporta como una tipografía editorial moderna. El ancho de los glifos, la cuadrícula y la sombra forman parte de la legibilidad. Debe renderizarse sobre coordenadas enteras y evitar transformaciones fraccionales, escalados no enteros y suavizado subpíxel.[^4][^1][^2][^3]

```css
--tooltip-font-family: "Minecraft", "Mojangles", monospace;
--tooltip-font-smoothing: none;
--tooltip-text-rendering: geometricPrecision;
```

Cuando sea posible, conviene cargar una fuente bitmap o una versión fiel de la fuente Minecraft/Mojangles. Si la fuente se distribuye en atlas de sprites, el escalado debe mantener múltiplos enteros para evitar bordes suavizados.

***

## Escala tipográfica relativa

No existe una jerarquía basada en muchas tallas. Las capturas se sostienen con una escala tipográfica limitada y con color semántico. El tamaño de título, cuerpo, estadísticas y clasificación final es visualmente muy cercano; la prioridad cambia sobre todo por el color, el contexto y la posición.[^1][^2][^3][^4]


| Rol | Tamaño relativo | Función |
| :-- | :-- | :-- |
| `title` | Base o levemente superior | Identifica el ítem, encantamiento o habilidad |
| `body` | Base | Describe efecto, uso, compatibilidad o condición |
| `stat` | Base | Expone nombre de métrica y valor en línea |
| `ability-label` | Base | Nombra una habilidad o activador |
| `classification` | Base o levemente superior | Cierra el tooltip con rareza o categoría |

La recomendación es usar un único tamaño base escalable y permitir variaciones mínimas en roles estratégicos. No se debe crear una escala web tradicional de títulos grandes, subtítulos y texto pequeño, porque rompería la densidad visual observada.[^2][^3][^4][^1]

```css
--tooltip-font-size: calc(var(--tooltip-raster-size) * var(--tooltip-scale));
--tooltip-title-size: var(--tooltip-font-size);
--tooltip-body-size: var(--tooltip-font-size);
--tooltip-meta-size: var(--tooltip-font-size);
```


***

## Peso tipográfico: normal y fuerte

El efecto de énfasis no parece depender principalmente de una familia `bold` convencional. En una fuente bitmap, el peso puede ser inexistente, poco perceptible o visualmente inconsistente. La fuerza proviene de:

- Color de mayor luminancia o saturación.
- Posición al inicio o al final de un bloque.
- Uso de mayúsculas en categorías o acciones.
- Agrupación mediante espacio vertical.
- Contraste con texto gris o atenuado.[^3][^4][^1][^2]

Por tanto, `font-weight` debe ser opcional y de uso conservador. Si la fuente tiene una variante real de peso, puede emplearse para títulos o etiquetas críticas; si no, el sistema no debe simular bold con stroke, sombras exageradas ni escalado horizontal.[^4][^1][^2][^3]

```css
--tooltip-font-weight-regular: 400;
--tooltip-font-weight-strong: 700;
```

La regla reutilizable es: **usar peso cuando la fuente lo soporte; usar color y estructura cuando no lo soporte**.

***

## Interlineado

El interlineado es compacto. La altura de línea debe respetar la cuadrícula bitmap y evitar huecos amplios entre renglones. Aun así, no debe asumir que cada línea tendrá la misma altura física si el sistema admite escalado o idiomas con otros caracteres.[^1][^2][^3][^4]

```css
--tooltip-line-height: 1.1;
```

La implementación ideal utiliza una altura de línea derivada de la métrica raster de la fuente. Si se usa una fuente bitmap de tamaño base, el line-height debe ser un múltiplo entero de la cuadrícula del glifo. Esto evita que las líneas se vean borrosas o desalineadas tras aplicar escala.[^2][^3][^4][^1]

***

## Sombra de texto

Las letras muestran una sombra oscura y dura, desplazada de forma mínima. Esta sombra no es decorativa: separa los caracteres del fondo oscuro y mantiene legibilidad cuando aparecen colores saturados, texto gris o segmentos con bajo contraste.[^3][^4][^1][^2]

La sombra debe ser sólida, sin blur, con desplazamiento en la dirección de la cuadrícula y con una opacidad alta. Su color debe ser una versión más oscura del fondo o un negro translúcido, no una sombra gris suave.[^4][^1][^2][^3]

```css
--tooltip-text-shadow-color: rgb(0 0 0 / 0.7);
--tooltip-text-shadow-offset-x: var(--tooltip-space-1);
--tooltip-text-shadow-offset-y: var(--tooltip-space-1);

.tooltip__text {
  text-shadow:
    var(--tooltip-text-shadow-offset-x)
    var(--tooltip-text-shadow-offset-y)
    0
    var(--tooltip-text-shadow-color);
}
```


***

## Alineación textual

Todos los bloques usan alineación izquierda. Las estadísticas no se convierten en una tabla con columnas rígidas: etiqueta y valor se leen como una oración o una secuencia inline. Esto es clave para permitir longitud variable, traducciones y datos opcionales.[^1][^2][^3][^4]

```css
--tooltip-text-align: start;
```

Las etiquetas como “Mana Cost”, “Cooldown”, “Damage” o “Ability” deben poder contener múltiples segmentos coloreados, sin separar visualmente el dato del contexto que le da sentido.

```html
<p class="tooltip__line">
  <span data-tone="muted">Mana Cost: </span>
  <span data-tone="aqua">300</span>
</p>
```


***

## Roles semánticos de color

El sistema de color no está ligado a textos específicos. Las capturas usan colores como un lenguaje semántico repetible: neutral para descripción, gris atenuado para información secundaria, verde para beneficio o duración positiva, rojo para daño/limitación/requisito, dorado para habilidad o atributo especial y colores de rareza para clasificación.[^2][^3][^4][^1]

La implementación debe usar tokens por intención y permitir que una temática o juego reasigne los valores sin modificar los componentes.

```css
--tooltip-text-primary: var(--mc-white);
--tooltip-text-secondary: var(--mc-gray);
--tooltip-text-muted: var(--mc-dark-gray);

--tooltip-text-positive: var(--mc-green);
--tooltip-text-danger: var(--mc-red);
--tooltip-text-warning: var(--mc-gold);
--tooltip-text-info: var(--mc-aqua);

--tooltip-text-rarity-common: var(--mc-white);
--tooltip-text-rarity-rare: var(--mc-blue);
--tooltip-text-rarity-epic: var(--mc-magenta);
--tooltip-text-rarity-legendary: var(--mc-gold);
```


***

## Lista de colores observados

Los siguientes colores son aproximaciones de la paleta visual observada. Deben entenderse como **colores base semánticos**, no como valores obligatorios por texto ni como una paleta cerrada. La compresión de las imágenes, la escala y el sombreado pixelado pueden cambiar ligeramente sus valores aparentes.[^3][^4][^1][^2]


| Token propuesto | Rol | Color aproximado | Uso repetido |
| :-- | :-- | --: | :-- |
| `--mc-tooltip-surface` | Fondo principal | `#10000F` | Interior negro vino/púrpura |
| `--mc-tooltip-surface-alt` | Variación de superficie | `#180516` | Profundidad interna y zonas de transición |
| `--mc-tooltip-border` | Borde cromático | `#230061` | Contorno púrpura/índigo |
| `--mc-tooltip-outline` | Outline oscuro | `#050006` | Separación exterior y contraste |
| `--mc-white` | Texto principal | `#FFFFFF` | Títulos neutros, cuerpo prioritario, rareza común |
| `--mc-light-gray` | Texto secundario | `#AAAAAA` | Descripciones y etiquetas de estadísticas |
| `--mc-gray` | Texto atenuado | `#555555` | Información secundaria o desactivada |
| `--mc-dark-gray` | Texto tenue | `#2A2A2A` | Metadatos con baja prioridad |
| `--mc-green` | Positivo | `#55FF55` | Buffs, duración favorable, compatibilidad |
| `--mc-dark-green` | Positivo profundo | `#00AA00` | Variante con menor luminancia |
| `--mc-red` | Peligro/daño | `#FF5555` | Daño, restricción, requisito o advertencia |
| `--mc-dark-red` | Peligro profundo | `#AA0000` | Variante de peligro menos luminosa |
| `--mc-gold` | Habilidad/legendario | `#FFAA00` | Nombres especiales, habilidades, rareza legendaria |
| `--mc-yellow` | Acción o énfasis alto | `#FFFF55` | Activadores, duración destacada, “RIGHT CLICK” |
| `--mc-aqua` | Recurso/coste | `#55FFFF` | Mana, experiencia u otros recursos |
| `--mc-blue` | Rareza rara | `#5555FF` | Clasificación de rareza o categoría |
| `--mc-light-purple` | Rareza épica | `#FF55FF` | Encantamientos especiales y rareza épica |
| `--mc-dark-purple` | Rareza profunda | `#AA00AA` | Variante de rareza épica |

La interfaz no utiliza todos los colores simultáneamente como decoración. Cada bloque introduce color solo donde existe significado. La base sigue siendo una combinación de fondo oscuro, gris claro y blanco; los colores saturados se reservan para valores, estados, nombres especiales, advertencias y rarezas.[^4][^1][^2][^3]

***

## Contraste y prioridad visual

El tooltip usa contraste de tres niveles:

1. **Texto primario:** blanco o casi blanco; describe contenido esencial.
2. **Texto secundario:** gris claro; aporta contexto, etiquetas y frases informativas.
3. **Texto semántico saturado:** concentra la atención en valores, condiciones, habilidades, rareza o restricciones.[^1][^2][^3][^4]

No se debe colorear una línea completa si solo una parte de ella tiene significado especial. La composición más reutilizable divide las frases en segmentos: etiqueta neutra, valor destacado y, si aplica, valor comparativo atenuado.[^2][^3][^4][^1]

```ts
[
  { text: "Gear Score: ", tone: "secondary" },
  { text: "131", tone: "rarityEpic" },
  { text: " (142)", tone: "muted" }
]
```

Esta regla permite representar estadísticas, costes, beneficios, porcentajes, requisitos y comparativas sin crear componentes distintos por cada caso.

***

## Jerarquía de contenido

La jerarquía observable sigue esta lógica:


| Nivel | Rol | Tratamiento |
| :-- | :-- | :-- |
| Alto | Nombre principal | Ubicado al inicio; color de categoría o tono primario |
| Alto | Habilidad o advertencia crítica | Color semántico saturado; separación previa |
| Medio | Estadísticas, compatibilidad, coste | Etiqueta neutra y valor coloreado |
| Medio | Descripción funcional | Gris claro o blanco; permite wrap |
| Bajo | Información auxiliar | Gris oscuro o atenuado |
| Cierre | Rareza, categoría o tipo | Línea final aislada y color de clasificación |

El orden y la separación hacen que la lectura sea progresiva: primero se identifica el objeto, después se evalúa su efecto y finalmente se interpreta su clase, rareza o restricción. Esta secuencia se mantiene tanto en tooltips cortos como en tooltips extensos.[^3][^4][^1][^2]

***

## Títulos y nombres especiales

El primer texto funciona como identificador principal del ítem. En algunas capturas usa blanco; en otras, azul, magenta o dorado. Por ello, el título no debe estar ligado a un solo color, sino a un rol configurable de nombre o categoría.[^4][^1][^2][^3]

```css
--tooltip-title-color: var(--tooltip-text-primary);
```

```tsx
<TooltipTitle tone={item.titleTone}>
  {item.name}
</TooltipTitle>
```

El nombre debe permanecer en flujo normal, permitir wrap y tener una distancia pequeña respecto al bloque siguiente. No debe truncarse con ellipsis, porque el nombre es parte central de la evaluación del ítem.[^1][^2][^3][^4]

***

## Estadísticas y comparativas

Las estadísticas comparten una estructura inline: una etiqueta descriptiva en tono neutro, un valor de interés en tono semántico y, opcionalmente, un valor comparativo atenuado entre paréntesis.[^2][^3][^4][^1]

```txt
[Etiqueta secundaria] + [Valor semántico] + [Comparativa opcional atenuada]
```

No se deben usar columnas CSS fijas ni un grid con anchos constantes para alinear etiquetas y números. Las longitudes varían por idioma, tipo de estadística y cantidad de dígitos. El flujo inline mantiene el estilo de Minecraft y evita fallas de localización.[^3][^4][^1][^2]

***

## Bloques descriptivos

Las descripciones tienen un color neutral de lectura, normalmente gris claro o blanco, con fragmentos semánticos destacados en verde, rojo, amarillo, dorado o cian. El bloque puede ser corto o largo, por lo que debe permitir líneas automáticas sin alterar el espaciado entre grupos.[^4][^1][^2][^3]

```css
.tooltip__description {
  color: var(--tooltip-text-secondary);
  line-height: var(--tooltip-line-height);
}
```

La descripción no debe usar un fondo adicional, una caja interior ni un tamaño tipográfico reducido. Sigue usando la misma superficie del tooltip y mantiene la escala base de texto.[^1][^2][^3][^4]

***

## Habilidades y activadores

Las habilidades aparecen como un bloque con alta prioridad visual. El nombre de la habilidad se presenta con un color de atributo especial, mientras que el activador —por ejemplo, “RIGHT CLICK”— usa un amarillo de alta visibilidad.[^3][^1]

El patrón reutilizable es:

```txt
Etiqueta de habilidad + Nombre de habilidad + Activador opcional
```

```ts
{
  type: "ability",
  title: [
    { text: "Ability: ", tone: "warning" },
    { text: "Ice Spray", tone: "warning" },
    { text: " RIGHT CLICK", tone: "highlight" }
  ],
  lines: [...]
}
```

El bloque de habilidad debe tener mayor separación respecto a la información que lo precede, porque marca un cambio de contexto: de metadatos del ítem a comportamiento activo.[^4][^3]

***

## Estados positivos, negativos y de recurso

Los valores positivos usan verde; daño, límites, advertencias y requisitos usan rojo; costes de recursos usan cian/aqua; acciones, habilidades o elementos especiales usan dorado/amarillo. Estas asociaciones se repiten aunque cambien el tipo de ítem y el texto.[^2][^1][^3][^4]

```css
[data-tone="positive"] { color: var(--tooltip-text-positive); }
[data-tone="danger"]   { color: var(--tooltip-text-danger); }
[data-tone="resource"] { color: var(--tooltip-text-info); }
[data-tone="ability"]  { color: var(--tooltip-text-warning); }
[data-tone="highlight"] { color: var(--mc-yellow); }
```

El color no debe derivarse del nombre de la métrica. Por ejemplo, un valor puede ser positivo o negativo dependiendo del contexto. El modelo de datos debe emitir una intención semántica y el componente debe resolverla mediante tokens.[^1][^2][^3][^4]

***

## Advertencias y requisitos

Las restricciones usan rojo y se separan del contenido funcional mediante un bloque con margen vertical. En lugar de crear un componente visual distinto —como una alerta redondeada o una caja roja—, el tooltip conserva el mismo fondo y comunica criticidad solo con color, símbolo textual opcional y ubicación.[^3][^4]

```txt
[Marcador opcional] + [Texto de requisito o limitación en danger]
```

El marcador puede ser un glifo configurable, pero no debe ser obligatorio. La información sigue siendo comprensible aunque el marcador no esté presente.[^4][^3]

***

## Clasificación final

La última línea funciona como sello de clasificación: rareza, tipo de mazmorra, categoría o calidad. Está separada del resto del contenido por un espacio mayor y suele usar mayúsculas.[^1][^3][^4]

No debe depender de la palabra concreta —`COMMON`, `EPIC`, `LEGENDARY`, etc.— sino de un token de rareza o clasificación:

```ts
type Rarity =
  | "common"
  | "rare"
  | "epic"
  | "legendary";
```

```css
[data-rarity="common"]    { color: var(--tooltip-text-rarity-common); }
[data-rarity="rare"]      { color: var(--tooltip-text-rarity-rare); }
[data-rarity="epic"]      { color: var(--tooltip-text-rarity-epic); }
[data-rarity="legendary"] { color: var(--tooltip-text-rarity-legendary); }
```

La mayúscula debe ser una decisión del formato de clasificación, no una transformación global de todos los textos. Descripciones, nombres y estadísticas deben conservar el casing que aporte mayor legibilidad.[^2][^3][^4][^1]

***

## Tokens CSS consolidados

```css
:root {
  /* Escala */
  --tooltip-scale: 1;
  --tooltip-unit: calc(1px * var(--tooltip-scale));

  /* Forma */
  --tooltip-radius: 0;
  --tooltip-border-width: var(--tooltip-unit);
  --tooltip-outline-width: var(--tooltip-unit);
  --tooltip-pixel-shadow-x: var(--tooltip-unit);
  --tooltip-pixel-shadow-y: var(--tooltip-unit);
  --tooltip-shadow-spread: 0;

  /* Dimensión dinámica */
  --tooltip-max-inline-size: 42rem;
  --viewport-safe-gap: calc(var(--tooltip-unit) * 8);

  /* Espacio */
  --tooltip-space-1: calc(var(--tooltip-unit) * 1);
  --tooltip-space-2: calc(var(--tooltip-unit) * 2);
  --tooltip-space-3: calc(var(--tooltip-unit) * 3);
  --tooltip-space-4: calc(var(--tooltip-unit) * 4);
  --tooltip-space-6: calc(var(--tooltip-unit) * 6);
  --tooltip-space-8: calc(var(--tooltip-unit) * 8);

  --tooltip-padding-inline: var(--tooltip-space-4);
  --tooltip-padding-block: var(--tooltip-space-3);
  --tooltip-line-gap: 0;
  --tooltip-block-gap-sm: var(--tooltip-space-2);
  --tooltip-block-gap-lg: var(--tooltip-space-6);

  /* Tipografía */
  --tooltip-font-family: "Minecraft", "Mojangles", monospace;
  --tooltip-raster-size: 1rem;
  --tooltip-font-size: calc(var(--tooltip-raster-size) * var(--tooltip-scale));
  --tooltip-title-size: var(--tooltip-font-size);
  --tooltip-body-size: var(--tooltip-font-size);
  --tooltip-line-height: 1.1;
  --tooltip-font-weight-regular: 400;
  --tooltip-font-weight-strong: 700;

  /* Superficie */
  --mc-tooltip-surface: #10000f;
  --mc-tooltip-surface-alt: #180516;
  --mc-tooltip-border: #230061;
  --mc-tooltip-outline: #050006;
  --mc-tooltip-shadow: rgb(0 0 0 / 0.75);

  --tooltip-surface: var(--mc-tooltip-surface);
  --tooltip-border: var(--mc-tooltip-border);
  --tooltip-outline: var(--mc-tooltip-outline);

  /* Texto base */
  --mc-white: #ffffff;
  --mc-light-gray: #aaaaaa;
  --mc-gray: #555555;
  --mc-dark-gray: #2a2a2a;

  --tooltip-text-primary: var(--mc-white);
  --tooltip-text-secondary: var(--mc-light-gray);
  --tooltip-text-muted: var(--mc-gray);
  --tooltip-text-faint: var(--mc-dark-gray);

  /* Texto semántico */
  --mc-green: #55ff55;
  --mc-red: #ff5555;
  --mc-gold: #ffaa00;
  --mc-yellow: #ffff55;
  --mc-aqua: #55ffff;
  --mc-blue: #5555ff;
  --mc-light-purple: #ff55ff;

  --tooltip-text-positive: var(--mc-green);
  --tooltip-text-danger: var(--mc-red);
  --tooltip-text-warning: var(--mc-gold);
  --tooltip-text-highlight: var(--mc-yellow);
  --tooltip-text-info: var(--mc-aqua);

  /* Rareza */
  --tooltip-text-rarity-common: var(--mc-white);
  --tooltip-text-rarity-rare: var(--mc-blue);
  --tooltip-text-rarity-epic: var(--mc-light-purple);
  --tooltip-text-rarity-legendary: var(--mc-gold);

  /* Sombra de glifo */
  --tooltip-text-shadow-color: rgb(0 0 0 / 0.7);
  --tooltip-text-shadow-offset-x: var(--tooltip-space-1);
  --tooltip-text-shadow-offset-y: var(--tooltip-space-1);
}
```


***

## Reglas de implementación

- El tooltip debe tener altura automática y ancho dependiente del contenido y del espacio disponible.
- El contenido debe estar compuesto por bloques semánticos opcionales.
- Las líneas deben admitir segmentos de colores distintos.
- El texto debe hacer wrap natural por palabra.
- El estilo debe usar una fuente bitmap compatible con Minecraft o Mojangles.
- El escalado debe preservar píxeles enteros para evitar blur.
- El borde y la sombra deben ser duros, sin desenfoque.
- El padding y los gaps deben derivarse de una unidad de cuadrícula escalable.
- El color debe provenir de roles semánticos, no de strings hardcodeados.
- La rareza debe ser un dato de dominio, no una condición escrita en el componente.
- Los valores comparativos deben ser opcionales y tener menor prioridad visual.
- Los bloques ausentes no deben dejar márgenes vacíos.
- Los saltos entre grupos deben surgir del layout, no de saltos de línea manuales.
- Las descripciones deben poder contener datos destacados dentro del mismo flujo textual.
- El componente debe mantener alineación izquierda, incluso al hacer wrap.[^2][^3][^4][^1]

***

## Anti-patrones a evitar

- Anchos, alturas o posiciones absolutas dependientes de un ítem concreto.
- Una plantilla diferente para cada categoría de objeto.
- Colores hexadecimales escritos directamente en contenido o condiciones de negocio.
- Usar HTML con múltiples saltos `<br>` para construir separaciones semánticas.
- Tablas de dos columnas con ancho fijo para estadísticas.
- Bordes redondeados, sombras borrosas, blur o transparencias tipo glassmorphism.
- Usar una fuente sans-serif moderna como sustitución visual de una fuente pixel.
- Aplicar `font-weight: bold` artificial si la fuente bitmap no tiene un peso real.
- Truncar nombres, habilidades o descripciones críticas mediante ellipsis.
- Alinear valores numéricos con posiciones absolutas.
- Usar color solo como decoración en vez de como código semántico.
- Convertir todos los textos a mayúsculas; solo clasificación, acciones o etiquetas de alto impacto deben usarlo cuando corresponda.[^3][^4][^1][^2]

***

## Resultado esperado

El resultado debe comportarse como una primitive reutilizable de UI: una superficie rasterizada de fondo oscuro, borde púrpura pixelado, tipografía Minecraft con sombra dura, densidad alta, alineación izquierda, bloques opcionales y colores semánticos. El tooltip cambia de longitud, rareza, cantidad de estadísticas, textos, idioma y tipo de ítem sin perder su identidad visual.[^4][^1][^2][^3]

<div align="center">⁂</div>

[^1]: imagen.jpg

[^2]: imagen-2.jpg

[^3]: imagen-3.jpg

[^4]: imagen-4.jpg
