# moststudio-brand (`@moststudio/brand` / `moststudio-brand`)

> Paquete oficial de marca reutilizable para **Most Studio** ([moststudio.pro](https://moststudio.pro)), construido como Web Components (Custom Elements nativos de JavaScript, sin frameworks ni dependencias). Funciona en cualquier entorno web: HTML plano, Next.js, React, Vue, Moodle, PHP, WordPress, etc.

---

## 📦 Instalación y Uso

### Opción 1: Vía CDN (Sin instalación, directo en HTML / PHP / Moodle)

Simplemente agrega esta línea en el `<head>` o al final del `<body>`:

```html
<!-- CDN jsDelivr -->
<script type="module" src="https://cdn.jsdelivr.net/npm/moststudio-brand@1/dist/index.mjs"></script>

<!-- O vía unpkg -->
<script type="module" src="https://unpkg.com/moststudio-brand@1/dist/index.mjs"></script>
```

### Opción 2: Vía npm (Proyectos Node.js, Next.js, React, Vite)

```bash
npm install moststudio-brand
```

En tu punto de entrada o componente:

```ts
import 'moststudio-brand';
```

---

## 🎨 Componentes Disponibles

### 1. `<most-brand-logo>`

Muestra el isotipo oficial en vector SVG y/o el texto de marca "Most Studio" (con soporte para el gradiente animado característico).

#### Ejemplos de uso:

```html
<!-- Isotipo + Texto con Gradiente Animado (Default / Original) -->
<most-brand-logo></most-brand-logo>

<!-- Solo icono SVG (en cualquier tamaño) -->
<most-brand-logo variant="icon" size="48"></most-brand-logo>

<!-- Solo texto "Most Studio" con Gradiente Animado -->
<most-brand-logo variant="wordmark" theme="gradient" size="32"></most-brand-logo>

<!-- Para fondos oscuros (Texto blanco estático) -->
<most-brand-logo theme="dark" size="36"></most-brand-logo>

<!-- Para fondos claros (Texto oscuro estático) -->
<most-brand-logo theme="light" size="36"></most-brand-logo>
```

#### Atributos:

| Atributo | Valores | Default | Descripción |
|---|---|---|---|
| `variant` | `"full"` \| `"icon"` \| `"wordmark"` \| `"original"` | `"full"` | Controla la visualización (`"icon"` para solo ícono, `"wordmark"` para solo texto, `"full"`/`"original"` para ambos). |
| `theme` | `"gradient"` \| `"dark"` \| `"light"` | `"gradient"` | `"gradient"` activa el texto animado original, `"dark"` texto blanco, `"light"` texto oscuro. |
| `size` | `number` | `32` | Alto y ancho del ícono en px. El texto escala proporcionalmente. |

---

### 2. `<most-built-by>`

Muestra la atribución `"Construido por Most Studio"` enlazando a [moststudio.pro](https://moststudio.pro) en múltiples layouts y estilos modernos.

#### Ejemplos de uso:

```html
<!-- 1. Horizontal tradicional (Default) -->
<most-built-by variant="with-logo" theme="gradient"></most-built-by>

<!-- 2. Apilado / Vertical ("Construido por" arriba y logo abajo) -->
<most-built-by variant="stacked" theme="gradient"></most-built-by>

<!-- 3. Apilado con solo el icono abajo -->
<most-built-by variant="stacked-icon"></most-built-by>

<!-- 4. Estilo Badge / Píldora moderna con borde glassmorphic -->
<most-built-by variant="badge" theme="gradient" size="14"></most-built-by>

<!-- 5. Solo texto de atribución sin icono -->
<most-built-by variant="text" theme="gradient"></most-built-by>
```

#### Atributos:

| Atributo | Valores | Default | Descripción |
|---|---|---|---|
| `variant` | `"with-logo"` \| `"stacked"` \| `"stacked-icon"` \| `"badge"` \| `"text"` | `"with-logo"` | Layout del componente (`"stacked"` pone el texto arriba y logo abajo, `"badge"` estilo cápsula). |
| `theme` | `"dark"` \| `"light"` \| `"gradient"` | `"dark"` | Estilo de color del texto (`"gradient"` para el gradiente animado signature). |
| `size` | `number` | `14` | Tamaño de la fuente en px. El ícono y padding escalan automáticamente. |

---

## 📄 Licencia

MIT © [Most Studio](https://moststudio.pro)
