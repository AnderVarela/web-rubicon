import web from '@contenido/web.json';
import type { PhotoPicture } from '@components/photo';
import type { Contenido } from './content.types';
import { buildPhotoResolver } from './content.helper';

// La web solo pinta lo que hay en contenido/web.json; no hace ninguna llamada.
export const CONTENT = web as unknown as Contenido;

// Cada foto se publica en AVIF y WebP (con JPEG de respaldo) a 320, 640 y 1080 px de ancho,
// sin agrandar las que son más pequeñas: el navegador baja la más ligera que le sirve.
const photoFiles = import.meta.glob<PhotoPicture>('@contenido/imagenes/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?w=320;640;1080&format=avif;webp;jpg&as=picture',
  import: 'default',
});

// Miniatura borrosa de 16 px, metida en el propio JS, para enseñar algo mientras llega la foto.
const photoPreviews = import.meta.glob<string>('@contenido/imagenes/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?w=16&format=webp&quality=40&inline',
  import: 'default',
});

export const resolvePhoto = buildPhotoResolver(photoFiles, photoPreviews);
