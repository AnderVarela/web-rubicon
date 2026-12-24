import type { CSSProperties } from 'react';
import type { Categoria, Producto } from '@/content';
import { ALL_FAMILIES, VISIBLE_DESKTOP, VISIBLE_MOBILE, VISIBLE_TABLET } from './palmeritas.const';

export interface FamilyFilter {
  id: string;
  name: string;
  count: number;
}

// «Todas» y una opción por familia con productos, con su número de palmeritas.
export const getFamilyFilters = ({ familias = [], productos }: Categoria, allLabel: string): FamilyFilter[] => [
  { id: ALL_FAMILIES, name: allLabel, count: productos.length },
  ...familias
    .map(({ id, nombre }) => ({ id, name: nombre, count: productos.filter((product) => product.familia === id).length }))
    .filter(({ count }) => count > 0),
];

export const filterByFamily = (products: Producto[], family: string) =>
  family === ALL_FAMILIES ? products : products.filter((product) => product.familia === family);

export const getFamilyName = ({ familias = [] }: Categoria, product: Producto) => familias.find(({ id }) => id === product.familia)?.nombre;

export const getVisibleLimit = (desktop: boolean, tablet: boolean) => {
  if (desktop) return VISIBLE_DESKTOP;
  return tablet ? VISIBLE_TABLET : VISIBLE_MOBILE;
};

// Precio de la sección, solo si todas valen lo mismo y se venden por la misma unidad.
export const getSharedPrice = (products: Producto[]) => {
  const [first] = products;
  if (!first || first.precio === null || !first.unidad) return null;
  const shared = products.every(({ precio, unidad }) => precio === first.precio && unidad === first.unidad);
  return shared ? { precio: first.precio, unidad: first.unidad } : null;
};

export const getItemStyle = (index: number) => ({ '--item-index': index }) as CSSProperties;
