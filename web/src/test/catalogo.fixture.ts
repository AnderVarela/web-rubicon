import type { Categoria, Producto } from '@/content';

// Catálogo propio de los tests: el de web.json cambia con cada exportación (y puede venir vacío).
const producto = (id: string, nombre: string): Producto => ({
  id,
  nombre,
  descripcion: `${nombre} de prueba.`,
  descripcionLarga: `${nombre} de prueba, con su descripción larga.`,
  precio: null,
  unidad: 'unidad',
  etiqueta: null,
  ingredientes: 'Harina de **trigo**, agua y sal.',
  alergenos: ['Gluten'],
  foto: null,
  fotoFicha: null,
});

export const PANES: Categoria = {
  id: 'panes',
  nombre: 'Panes',
  productos: [producto('pistola', 'Pistola'), producto('candeal', 'Candeal'), producto('chapata', 'Chapata')],
};

export const PALMERITAS: Categoria = {
  id: 'palmeritas',
  nombre: 'Palmeritas',
  productos: [
    producto('palmerita-chocolate', 'Palmerita de chocolate'),
    producto('palmerita-fondant', 'Palmerita fondant'),
    producto('palmerita-tonta', 'Palmerita tonta'),
    producto('palmerita-pistacho', 'Palmerita de pistacho'),
  ],
};

export const EMPANADAS: Categoria = {
  id: 'empanadas',
  nombre: 'Empanadas',
  productos: [producto('empanada-de-atun', 'Empanada de atún'), producto('empanada-vegana', 'Empanada vegana')],
};

export const CATALOGO_DE_PRUEBA: Categoria[] = [PANES, PALMERITAS, EMPANADAS];
