import type { CSSProperties } from 'react';
import type { Categoria, Producto } from '@/content';
import { ALL_FAMILIES, MAX_PRICE_EXCEPTIONS, VISIBLE_DESKTOP, VISIBLE_MOBILE, VISIBLE_TABLET } from './palmeritas.const';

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

export interface CommonPrice {
  precio: number;
  unidad: string;
  exceptions: { nombre: string; precio: number }[];
}

// Precio de la mayoría y las pocas que valen otra cosa. Sin él si falta algún precio, la unidad no es la misma o no hay uno común.
export const getCommonPrice = (products: Producto[]): CommonPrice | null => {
  const unidad = products[0]?.unidad;
  const priced = products.flatMap(({ nombre, precio, unidad: unit }) => (precio !== null && unit === unidad ? [{ nombre, precio }] : []));
  if (!unidad || priced.length !== products.length) return null;

  const common = priced.find(({ precio }) => priced.filter((other) => other.precio === precio).length > priced.length / 2);
  if (!common) return null;
  const exceptions = priced.filter(({ precio }) => precio !== common.precio);
  return exceptions.length <= MAX_PRICE_EXCEPTIONS ? { precio: common.precio, unidad, exceptions } : null;
};

export const getItemStyle = (index: number) => ({ '--item-index': index }) as CSSProperties;
