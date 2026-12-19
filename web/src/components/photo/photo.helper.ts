import type { ResolvedPhoto } from './photo.types';
import type { PhotoRatio, PhotoTone } from './photo.const';

export const getPhotoClassName = (
  styles: Record<string, string>,
  { ratio, tone, zoomed, className }: { ratio: PhotoRatio; tone: PhotoTone; zoomed?: boolean; className?: string },
) => [styles.photo, styles[ratio], styles[tone], zoomed && styles.zoomed, className].filter(Boolean).join(' ');

// Convierte las variantes que genera vite-imagetools en fuentes de <picture>, de la más ligera a la más compatible.
const FORMAT_ORDER = ['avif', 'webp', 'jpeg', 'jpg', 'png'];

// Si la foto original es más pequeña que algún ancho pedido, imagetools repite la variante: se queda una.
const uniqueSrcSet = (srcSet: string) => [...new Set(srcSet.split(', '))].join(', ');

export const toPhotoSources = (sources: Record<string, string>) =>
  Object.entries(sources)
    .sort(([a], [b]) => FORMAT_ORDER.indexOf(a) - FORMAT_ORDER.indexOf(b))
    .map(([format, srcSet]) => ({ type: `image/${format === 'jpg' ? 'jpeg' : format}`, srcSet: uniqueSrcSet(srcSet) }));

const preloaded = new Set<string>();

// Descarga la foto antes de que se pinte (p. ej. al pasar por una tarjeta, la de su ficha).
// Un <picture> suelto deja que el navegador elija formato y tamaño igual que cuando la pinte.
export const preloadPhoto = (photo: ResolvedPhoto | null, sizes: string) => {
  if (!photo || preloaded.has(photo.src)) return;
  preloaded.add(photo.src);
  const picture = document.createElement('picture');
  for (const { type, srcSet } of photo.sources) {
    const source = document.createElement('source');
    source.type = type;
    source.srcset = srcSet;
    source.sizes = sizes;
    picture.append(source);
  }
  const image = document.createElement('img');
  image.sizes = sizes;
  image.src = photo.src;
  picture.append(image);
};
