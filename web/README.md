# Web de Panadería Rubicón

Front estático que pinta `../contenido/web.json`. No hace llamadas a ningún backend.
Ver [`docs/arquitectura-estatica.md`](../docs/arquitectura-estatica.md).

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Valida `web.json` y compila a `dist/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | Tipos de TypeScript |
| `npm test` | Tests (Vitest + Testing Library) |

## Mostrar u ocultar los roscones

En `../contenido/web.json`, `roscones.visible`: `true` pinta la sección del roscón de Reyes y `false` la quita. Los textos, tamaños y rellenos están en el mismo bloque. Cada tamaño lleva `nombre` y `forma` (`redondo` o `alargado`). Cada relleno lleva `nombre` y `capas`: hasta dos, de abajo arriba, entre `nata`, `crema`, `trufa`, `chocolate`, `crema-tostada` y `crema-chocolate` (vacío = sin relleno). Son las que se ven en el dibujo.

## Fotos

Las fotos se dejan en `../contenido/imagenes/` en su tamaño original. Al compilar se generan solas las variantes AVIF, WebP y JPG de 320, 640 y 1080 px y una vista previa borrosa. Las fotos verticales de las historias de la portada están en `src/assets/photos/historias/` y su orden en `src/screens/home/components/hero-stories/hero-stories.const.ts`; la primera se precarga desde el `<head>`.

## Estructura

- `src/components/`: componentes generales, sin lógica de negocio.
- `src/screens/`: una carpeta por pantalla, con sus componentes específicos.
- `src/hooks/`: hooks compartidos.
- `src/content/`: tipos y carga de `web.json`.
- `src/i18n/messages/`: textos en `es.json` y `en.json`.
- `src/styles/tokens.css`: único sitio con colores.
