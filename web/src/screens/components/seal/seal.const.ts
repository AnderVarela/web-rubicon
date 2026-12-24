export enum SealTone {
  // Fondo claro con el texto en marrón.
  LIGHT = 'light',
  // Fondo marrón con el texto en crema.
  INK = 'ink',
}

export const DEFAULT_SEAL_TONE = SealTone.LIGHT;

export const SEAL_VIEW_BOX = '0 0 120 120';
export const SEAL_CENTER = 60;
export const SEAL_TEXT_RADIUS = 45;
// Círculo fino entre el texto y el símbolo.
export const SEAL_LINE_RADIUS = 36;
export const SEAL_TEXT_LENGTH = 282;
// Espacios no separables: el SVG recorta el espacio final y el punto quedaría pegado al inicio.
export const SEAL_SEPARATOR = '\u00A0·\u00A0';
