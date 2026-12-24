import { PhotoRatio } from '@components/photo';
import { PALMERITAS_ID, type Categoria, type Producto } from '@/content';
import { BOLD_MARK } from './product-sheet.const';

export interface IngredientChunk {
  text: string;
  bold: boolean;
}

// «Harina de **trigo**, agua» → trozos con los alérgenos marcados en negrita.
export const parseIngredients = (ingredients: string): IngredientChunk[] =>
  ingredients
    .split(/(\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((chunk) =>
      chunk.startsWith(BOLD_MARK) && chunk.endsWith(BOLD_MARK)
        ? { text: chunk.slice(BOLD_MARK.length, -BOLD_MARK.length), bold: true }
        : { text: chunk, bold: false },
    );

export const buildWhatsappLink = (base: string, message: string) => `${base}?text=${encodeURIComponent(message)}`;

export const findCategory = (catalogo: Categoria[], product: Producto) => catalogo.find(({ productos }) => productos.some(({ id }) => id === product.id));

// Cuadrada para las palmeritas, apaisada para el resto y más baja si aún no hay foto.
export const getSheetPhotoRatio = (hasPhoto: boolean, categoryId?: string) => {
  if (!hasPhoto) return PhotoRatio.WIDE;
  return categoryId === PALMERITAS_ID ? PhotoRatio.SQUARE : PhotoRatio.LANDSCAPE;
};
