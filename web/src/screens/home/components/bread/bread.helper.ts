import type { Categoria, Producto } from '@/content';
import { BREAD_TAB_PREFIX, KEY_FIRST, KEY_LAST, KEY_NEXT, KEY_PREVIOUS, VISIBLE_DESKTOP, VISIBLE_MOBILE, VISIBLE_TABLET } from './bread.const';

export interface FoundProduct {
  product: Producto;
  category: Categoria;
}

export const getTabId = (categoryId: string) => `${BREAD_TAB_PREFIX}${categoryId}`;

// Sin mayúsculas ni tildes: «jamon» encuentra «Jamón».
export const normalize = (text: string) =>
  text
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

const photosFirst = <T,>(items: T[], getProduct: (item: T) => Producto) => [
  ...items.filter((item) => getProduct(item).foto),
  ...items.filter((item) => !getProduct(item).foto),
];

export const getCategoryProducts = (category: Categoria): FoundProduct[] =>
  photosFirst(
    category.productos.map((product) => ({ product, category })),
    ({ product }) => product,
  );

// Busca en todo el catálogo, también en las palmeritas.
export const searchProducts = (catalogo: Categoria[], query: string): FoundProduct[] => {
  const text = normalize(query);
  return photosFirst(
    catalogo.flatMap((category) => category.productos.map((product) => ({ product, category }))),
    ({ product }) => product,
  ).filter(({ product }) => normalize(`${product.nombre} ${product.nombreCompleto}`).includes(text));
};

export const getVisibleLimit = (desktop: boolean, tablet: boolean) => {
  if (desktop) return VISIBLE_DESKTOP;
  return tablet ? VISIBLE_TABLET : VISIBLE_MOBILE;
};

// Teclado de las pestañas (patrón WAI-ARIA): flechas en círculo, Inicio y Fin.
export const getNextTabIndex = (key: string, index: number, total: number): number | null => {
  if (key === KEY_NEXT) return (index + 1) % total;
  if (key === KEY_PREVIOUS) return (index - 1 + total) % total;
  if (key === KEY_FIRST) return 0;
  if (key === KEY_LAST) return total - 1;
  return null;
};

export const hasPendingDetails = (products: Producto[]) => products.some(({ ingredientes, alergenos }) => ingredientes === null || alergenos === null);
