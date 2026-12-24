import type { ResolvedPhoto } from '@components/photo';
import type { Categoria, Producto } from '@/content';

export interface Story {
  product: Producto;
  family: string | null;
  photo: ResolvedPhoto;
}

export const getStories = (ids: string[], palmeritas: Categoria | null, getPhoto: (id: string) => ResolvedPhoto | null): Story[] =>
  ids.flatMap((id) => {
    const product = palmeritas?.productos.find((item) => item.id === id);
    const photo = getPhoto(id);
    if (!product || !photo) return [];
    const family = palmeritas?.familias?.find((item) => item.id === product.familia)?.nombre ?? null;
    return [{ product, family, photo }];
  });

// Después de la última se vuelve a la primera, y al revés.
export const wrapIndex = (index: number, count: number) => ((index % count) + count) % count;

// Solo se bajan la foto que se ve y sus vecinas.
export const isNearby = (index: number, current: number, count: number) =>
  [current - 1, current, current + 1].some((near) => wrapIndex(near, count) === index);
