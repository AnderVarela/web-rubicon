import type { Categoria, Producto } from '@/content';

// Catálogo propio de los tests: el de web.json cambia con cada exportación (y puede venir vacío).
export const producto = (id: string, nombre: string, extra: Partial<Producto> = {}): Producto => ({
  id,
  nombre,
  nombreCompleto: nombre,
  descripcion: null,
  descripcionLarga: null,
  precio: null,
  unidad: null,
  etiqueta: null,
  ingredientes: 'Harina de **trigo**, agua y sal.',
  alergenos: ['Gluten'],
  foto: null,
  fotoFicha: null,
  ...extra,
});

export const PANES: Categoria = {
  id: 'panes',
  nombre: 'Panes',
  productos: [producto('pistola', 'Pistola'), producto('candeal', 'Candeal', { nombreCompleto: 'Pan candeal' }), producto('chapata', 'Chapata')],
};

const palmerita = (id: string, nombre: string, familia: string) =>
  producto(id, nombre, { nombreCompleto: `Palmerita ${nombre.toLocaleLowerCase('es')}`, familia, precio: 5.75, unidad: '¼ kg' });

export const PALMERITAS: Categoria = {
  id: 'palmeritas',
  nombre: 'Palmeritas',
  familias: [
    { id: 'chocolate', nombre: 'Chocolate' },
    { id: 'clasicas', nombre: 'Clásicas' },
  ],
  productos: [
    palmerita('palmerita-chocolate-blanco', 'Chocolate blanco', 'chocolate'),
    palmerita('palmerita-fondant', 'Fondant', 'chocolate'),
    palmerita('palmerita-chocolate-70', 'Chocolate 70%', 'chocolate'),
    palmerita('palmerita-chocolate-con-leche', 'Chocolate con leche', 'chocolate'),
    palmerita('palmerita-chocolate-clasico', 'Chocolate clásico', 'chocolate'),
    palmerita('palmerita-tonta', 'Tonta', 'clasicas'),
    palmerita('palmerita-de-azucar', 'De azúcar', 'clasicas'),
  ],
};

export const EMPANADAS: Categoria = {
  id: 'empanadas',
  nombre: 'Empanadas',
  productos: [producto('empanada-de-atun', 'Atún', { nombreCompleto: 'Empanada de atún' }), producto('empanada-vegana', 'Vegana')],
};

export const CATALOGO_DE_PRUEBA: Categoria[] = [PANES, PALMERITAS, EMPANADAS];
