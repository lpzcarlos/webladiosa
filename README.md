# Sesimbra & Coffee — Web Pack

## Archivos incluidos

| Archivo | Uso |
|---------|-----|
| `PROMPT_MASTER.md` | Prompt completo para generar toda la web en Antigravity |
| `COPY_QUIENES_SOMOS.md` | Textos de la sección "Quiénes somos" |
| `COPY_UBICACION.md` | Dirección, horarios y enlace a Google Maps |
| `DATA_CARTA.md` | Todos los datos de la carta en TypeScript (4 categorías) |
| `DATA_RESENAS.md` | Datos de las 4 reseñas de clientes |
| `COPY_PAGINAS_LEGALES.md` | Contenido de Privacidad, Aviso Legal y Cookies |

---

## Cómo usar en Antigravity

1. Abre un nuevo proyecto en Antigravity
2. Pega el contenido de `PROMPT_MASTER.md` como prompt principal
3. Adjunta los archivos de copy y data como contexto adicional
4. Indica a Antigravity que genere el proyecto completo en Next.js 14

---

## Imágenes que debes proporcionar

Coloca las siguientes imágenes en `/public/images/` antes de hacer build:

| Archivo | Descripción | Tamaño recomendado |
|---------|-------------|-------------------|
| `logo.svg` | Logo Sesimbra & Coffee | SVG vectorial |
| `hero-bg.jpg` | Foto de fondo del hero | 1920×1080px mínimo |
| `quienes-somos.jpg` | Foto del local o equipo | 800×600px |
| `galeria-01.jpg` ... `galeria-08.jpg` | Fotos de platos para galería | 800×600px cada una |

---

## Información pendiente de confirmar

Antes de publicar, revisa y actualiza estos datos en los archivos:

- [ ] Año de apertura exacto (en `COPY_QUIENES_SOMOS.md`)
- [ ] Email de contacto real (en `COPY_PAGINAS_LEGALES.md`)
- [ ] URL final del dominio web (en `COPY_PAGINAS_LEGALES.md`)
- [ ] Horarios confirmados (en `COPY_UBICACION.md`)
- [ ] Textos de reseñas reales de Google (en `DATA_RESENAS.md`)

---

## Stack técnico generado

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Google Fonts: Playfair Display + Inter
