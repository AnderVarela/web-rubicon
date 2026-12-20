export const CONSENT_STORAGE_KEY = 'rubicon_ck';

// La elección se guarda junto a su fecha («all|1734700000000») y caduca a los 12 meses,
// como dice la política de cookies. Pasado ese plazo se vuelve a preguntar.
export const CONSENT_SEPARATOR = '|';
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export enum ConsentChoice {
  // Solo cookies técnicas.
  TECHNICAL = 'tech',
  // Técnicas y mapas de terceros.
  ALL = 'all',
}
