import { toPhotoSources, type PhotoPicture, type ResolvedPhoto } from '@components/photo';
import type { FotoPath } from './content.types';

const PHOTO_ROOT = 'imagenes/';

const byPhotoPath = <T,>(files: Record<string, T>) =>
  new Map(Object.entries(files).map(([file, value]) => [file.slice(file.indexOf(PHOTO_ROOT)), value]));

// Convierte la ruta de web.json («imagenes/productos/x.jpg») en las variantes que genera Vite.
export const buildPhotoResolver = (pictures: Record<string, PhotoPicture>, previews: Record<string, string> = {}) => {
  const pictureByPath = byPhotoPath(pictures);
  const previewByPath = byPhotoPath(previews);
  return (photo: FotoPath): ResolvedPhoto | null => {
    const picture = photo ? pictureByPath.get(photo) : undefined;
    if (!photo || !picture) return null;
    return { src: picture.img.src, sources: toPhotoSources(picture.sources), preview: previewByPath.get(photo) ?? null };
  };
};
