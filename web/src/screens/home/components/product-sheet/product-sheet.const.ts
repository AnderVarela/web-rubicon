export const PRODUCT_SHEET_TITLE_ID = 'ficha-titulo';
export const PRODUCT_SHEET_ALLERGENS_ID = 'ficha-alergenos';

export const PRODUCT_SHEET_MESSAGES = {
  close: 'product.close',
  ingredients: 'product.ingredients',
  allergens: 'product.allergens',
  traces: 'product.traces',
  whatsappTitle: 'product.whatsappTitle',
  whatsappNote: 'product.whatsappNote',
  whatsappMessage: 'product.whatsappMessage',
} as const;

export const BOLD_MARK = '**';

// La ficha ocupa todo el ancho en móvil y un panel lateral de 560 px en escritorio.
export const PRODUCT_SHEET_PHOTO_SIZES = '(min-width: 1024px) 560px, 100vw';
