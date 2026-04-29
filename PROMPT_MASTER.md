# Prompt maestro — Sesimbra & Coffee

## Objetivo
Genera una web completa de una sola página (landing page) para **Sesimbra & Coffee**, un establecimiento de desayunos, brunch y café de especialidad ubicado en Coslada, Madrid. La web está construida en **Next.js 14** con App Router, Tailwind CSS y TypeScript.

---

## Stack técnico
- **Framework:** Next.js 14 (App Router)
- **Estilos:** Tailwind CSS con configuración de paleta personalizada
- **Lenguaje:** TypeScript
- **Fuentes:** Google Fonts — `Playfair Display` (títulos) + `Inter` (cuerpo)
- **Imágenes:** Next.js `<Image>` con optimización automática
- **Animaciones:** Framer Motion para transiciones suaves

---

## Paleta de colores (configurar en tailwind.config.ts)

```js
colors: {
  'sand':        '#E5E0DA',   // fondo principal de toda la web
  'sand-light':  '#F5F1EA',   // fondo hover y contenedores elevados
  'espresso':    '#333231',   // texto principal, bordes, separadores
  'espresso-hover': '#3D3C38',// texto hover
  'taupe':       '#7A7368',   // texto secundario, subtítulos, notas
  'border':      '#D6CFC3',   // bordes y líneas separadoras
}
```

---

## Estructura de archivos del proyecto

```
/app
  layout.tsx              ← fuentes, metadata global, fondo sand
  page.tsx                ← landing page (importa todas las secciones)
  /privacidad
    page.tsx              ← página política de privacidad
  /aviso-legal
    page.tsx              ← página aviso legal
  /cookies
    page.tsx              ← página política de cookies

/components
  Navbar.tsx
  Hero.tsx
  QuienesSomos.tsx
  Galeria.tsx
  Carta.tsx
  Ubicacion.tsx
  Resenas.tsx
  Footer.tsx

/data
  carta-tostadas.ts
  carta-bagel-brioche.ts
  carta-croissant-bowl.ts
  carta-bebidas.ts
  resenas.ts

/public
  /images
    logo.svg              ← placeholder, sustituir por logo real
    hero-bg.jpg           ← placeholder, sustituir por foto real
    /galeria              ← galeria-01.jpg ... galeria-08.jpg (placeholders)
```

---

## Secciones — especificaciones detalladas

### 1. Navbar (`Navbar.tsx`)
- Sticky top, `position: fixed`, `z-index: 50`
- Fondo: transparente cuando está en el top de la página; al hacer scroll añade `bg-espresso/90 backdrop-blur-sm` con transición suave
- Logo a la izquierda (SVG o imagen). En el estado transparente el logo se muestra en `sand`; al oscurecer en `sand`
- Links a la derecha: `Inicio · Nosotros · Carta · Galería · Dónde estamos`
- Cada link es un anchor (`href="#seccion"`) con scroll suave (`scroll-behavior: smooth` en html)
- En móvil: menú hamburguesa que despliega un menú vertical con fondo `espresso`
- Altura: 64px desktop, 56px móvil

### 2. Hero (`Hero.tsx`)
- Altura: `100vh`
- Imagen de fondo con overlay oscuro (`bg-espresso/50`) para legibilidad
- Imagen: `/public/images/hero-bg.jpg` — usar `next/image` con `fill` y `object-cover`
- Contenido centrado verticalmente:
  - Eyebrow: `"Desayunos · Brunch · Café de especialidad"` — fuente Inter, 13px, letra `sand/70`, tracking amplio
  - Título principal: `"Buenos días,\nCoslada."` — fuente Playfair Display, 64px desktop / 40px móvil, color `sand`, salto de línea real
  - Subtítulo: `"Donde cada mañana merece un buen café."` — Inter, 18px, color `sand/80`
  - CTA button: `"Ver la carta"` — borde 1px `sand`, texto `sand`, hover rellena con `sand` y texto `espresso`, transición 200ms. Al hacer clic hace scroll a `#carta`
- En móvil reducir tamaños y centrar todo

### 3. Quiénes somos (`QuienesSomos.tsx`)
- ID: `id="nosotros"`
- Fondo: `sand`
- Layout dos columnas en desktop: imagen izquierda (60%), texto derecha (40%)
- En móvil: imagen arriba, texto abajo
- Imagen: `/public/images/quienes-somos.jpg` — placeholder con aspect ratio 4:3
- Texto (ver archivo `COPY_QUIENES_SOMOS.md`):
  - Eyebrow pequeño en `taupe`
  - Título h2 en Playfair Display
  - Párrafo en Inter
  - Tres datos destacados en fila: ej. "Desde 2023 · Coslada · Productos locales" — separados por punto, fuente pequeña, color `taupe`
- Sin card, layout limpio editorial

### 4. Galería (`Galeria.tsx`)
- ID: `id="galeria"`
- Fondo: `sand-light`
- Título de sección centrado: `"Así se come en Sesimbra"` — Playfair Display
- Carrusel horizontal con scroll suave:
  - Desktop: muestra 3 imágenes visibles (o 4 si el viewport es muy ancho), `gap: 16px`
  - Móvil: muestra 1 imagen centrada, `gap: 12px`
  - Las imágenes tienen aspect ratio fijo `4:3`, `border-radius: 8px`, `overflow: hidden`
  - Al hover en desktop: ligero scale `1.02` con transition
- Botones de flecha izquierda/derecha (SVG chevron) posicionados sobre el carrusel:
  - Fondo `espresso/80`, icono `sand`, `border-radius: 50%`, 40x40px
  - Desactivados (opacity 30%) cuando no hay más imágenes en esa dirección
- Las imágenes se importan desde `/public/images/galeria/` — array en el componente

### 5. Carta (`Carta.tsx`)
- ID: `id="carta"`
- Fondo: `sand`
- Título: `"La carta"` — Playfair Display, centrado
- Subtítulo: `"Consulta nuestras opciones sin gluten"` en `taupe`, pequeño
- Pestañas (tabs) horizontales en una fila:
  - `Tostadas · Bagel & Brioche · Croissant & Bowl · Bebidas`
  - Estilo píldora: borde 1px `espresso`, fondo transparente; activa: fondo `espresso`, texto `sand`
  - En móvil pueden hacer scroll horizontal si no caben
- El contenido de cada tab se importa desde `/data/carta-*.ts`
- Estructura de cada item: nombre a la izquierda (con descripción en `taupe` debajo si la tiene), precio a la derecha en `espresso`
- Separador 0.5px `border` entre items
- Subcategorías con título en caps pequeñas `taupe`
- Notas de extras al final de cada subcategoría en cursiva `taupe`

### 6. Ubicación (`Ubicacion.tsx`)
- ID: `id="ubicacion"`
- Fondo: `sand-light`
- Layout dos columnas desktop: info izquierda, mapa derecha
- Columna info:
  - Título: `"Cómo llegar"` — Playfair Display
  - Dirección completa (ver `COPY_UBICACION.md`)
  - Horarios en tabla simple (ver `COPY_UBICACION.md`)
  - Botón `"Ver en Google Maps"` — link externo a la URL de Maps proporcionada, mismo estilo que CTA del hero pero oscuro
- Columna mapa:
  - `<iframe>` embed de Google Maps con la ubicación
  - `border-radius: 12px`, `overflow: hidden`
  - URL del mapa: `https://www.google.com/maps/place/Sesimbra+%26+coffee/@40.4201559,-3.5711779,663m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd4231006a2cb067:0x84931b5a0010894e!8m2!3d40.4201559!4d-3.568603!16s%2Fg%2F11ldkdmp5p`

### 7. Reseñas (`Resenas.tsx`)
- ID: `id="resenas"`
- Fondo: `sand`
- Título: `"Lo que dicen de nosotros"` — Playfair Display, centrado
- Grid de 3 tarjetas en desktop, 1 columna en móvil
- Cada tarjeta (ver `/data/resenas.ts`):
  - Fondo `sand-light`, borde 0.5px `border`, `border-radius: 12px`, padding 24px
  - Estrellas SVG doradas (⭐ en SVG, no emoji)
  - Texto de reseña en comillas, Inter, 15px, color `espresso`
  - Nombre del autor en `taupe`, 13px, al final
  - Fuente (Google, etc.) en `taupe`, 11px

### 8. Footer (`Footer.tsx`)
- Fondo: `espresso`
- Layout: logo centrado arriba
- Links de páginas legales centrados: `Política de privacidad · Aviso legal · Política de cookies`
  - Color `sand/50`, hover `sand`, font-size 12px
  - Cada uno es un `<Link>` de Next.js a su ruta independiente
- Links de navegación (anclas): `Inicio · Nosotros · Carta · Galería · Dónde estamos`
  - Color `sand/50`, hover `sand`, font-size 13px
- Copyright: `"© 2025 Sesimbra & Coffee. Todos los derechos reservados."` — `taupe` o `sand/40`, 11px
- Instagram link con icono SVG

---

## CTA flotante
- Botón fijo `position: fixed; bottom: 24px; right: 24px; z-index: 40`
- Texto: `"Ver carta"`
- Fondo `espresso`, texto `sand`, `border-radius: 24px`, padding `12px 20px`
- Al hacer clic scroll a `#carta`
- Aparece solo después de pasar el Hero (usar IntersectionObserver)
- En desktop se puede ocultar si el usuario está en la sección `#carta`

---

## Páginas legales independientes
Cada página (`/privacidad`, `/aviso-legal`, `/cookies`) debe:
- Usar el mismo `layout.tsx` global (mismo navbar y footer)
- Fondo `sand`, texto `espresso`
- Título h1 Playfair Display
- Contenido en prosa Inter 16px (ver archivos `COPY_PRIVACIDAD.md`, `COPY_AVISO_LEGAL.md`, `COPY_COOKIES.md`)

---

## Notas generales de implementación
- `scroll-behavior: smooth` en el elemento `<html>`
- Todas las imágenes usan `next/image` con `priority` en el Hero
- Los datos de la carta se importan como arrays de TypeScript desde `/data/` — nunca hardcodeados en el componente
- El navbar detecta scroll con `useEffect` + `addEventListener('scroll')`
- Accesibilidad: todos los botones con `aria-label`, imágenes con `alt` descriptivo
- Las páginas legales tienen `noindex` en su metadata para no competir en SEO
