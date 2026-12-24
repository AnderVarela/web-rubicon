import { toPhotoSources, type PhotoPicture, type ResolvedPhoto } from '@components/photo';
import { PALMERITAS_ID } from './content.const';
import type { Categoria, FotoPath } from './content.types';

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

export const findPalmeritas = (catalogo: Categoria[]) =>
  catalogo.find((categoria) => categoria.id === PALMERITAS_ID && categoria.productos.length > 0) ?? null;

export const getBreadCategories = (catalogo: Categoria[]) =>
  catalogo.filter((categoria) => categoria.id !== PALMERITAS_ID && categoria.productos.length > 0);

const SPANISH_PHONE = /^(\d{3})(\d{2})(\d{2})(\d{2})$/;

// «916085919» → «916 08 59 19». Cualquier otro formato se deja como viene en web.json.
export const formatPhone = (phone: string) => phone.replace(/\s/g, '').replace(SPANISH_PHONE, '$1 $2 $3 $4');

// «https://wa.me/34634187747» → «634 18 77 47».
export const getWhatsappPhone = (url: string) => formatPhone(url.replace(/\D/g, '').replace(/^34/, ''));

// «https://www.instagram.com/rubiconpanaderia/» → «@rubiconpanaderia».
export const getSocialHandle = (url: string) => `@${new URL(url).pathname.replace(/^\/@?|\/$/g, '')}`;
