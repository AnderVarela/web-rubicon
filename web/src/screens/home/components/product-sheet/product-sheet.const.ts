export const PRODUCT_SHEET_TITLE_ID = 'ficha-titulo';
export const PRODUCT_SHEET_ALLERGENS_ID = 'ficha-alergenos';

export const PRODUCT_SHEET_MESSAGES = {
  close: 'product.close',
  ingredients: 'product.ingredients',
  allergens: 'product.allergens',
  pendingTitle: 'product.pending.title',
  pendingText: 'product.pending.text',
  priceNote: 'catalog.priceNote',
  traces: 'product.traces',
  whatsappTitle: 'product.whatsappTitle',
  whatsappNote: 'product.whatsappNote',
  whatsappMessage: 'product.whatsappMessage',
} as const;

export const BOLD_MARK = '**';

// La ficha ocupa casi todo el ancho en móvil y un panel lateral de 540 px en escritorio.
export const PRODUCT_SHEET_PHOTO_SIZES = '(min-width: 1024px) 508px, 92vw';
