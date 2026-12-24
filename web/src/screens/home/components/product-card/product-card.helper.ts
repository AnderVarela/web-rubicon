import { PLACEHOLDER_TONES } from './product-card.const';

export const getPlaceholderTone = (index: number) => PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length];
