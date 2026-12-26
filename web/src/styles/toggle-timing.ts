// Animaciones de abrir y recoger («Leer más», preguntas frecuentes, «Ver menos»): duración y curva de tokens.css.
const TOGGLE_DURATION_TOKEN = '--duration-medium';
const FADE_DURATION_TOKEN = '--duration-base';
const TOGGLE_EASING_TOKEN = '--ease-out-soft';

const readToken = (token: string) => getComputedStyle(document.documentElement).getPropertyValue(token).trim();

const getTiming = (durationToken: string): KeyframeAnimationOptions => ({
  // «0.35s» → 350.
  duration: parseFloat(readToken(durationToken)) * 1000 || 0,
  easing: readToken(TOGGLE_EASING_TOKEN) || 'ease',
  // Mantiene el final hasta que quien anima aplique el estado definitivo; si no, se ve un parpadeo.
  fill: 'forwards',
});

export const getToggleTiming = () => getTiming(TOGGLE_DURATION_TOKEN);

// Cada mitad de un fundido: primero sale lo que había y luego entra lo nuevo. A ritmo constante,
// para que no quede un hueco vacío en medio que parezca un parpadeo.
export const getFadeTiming = (): KeyframeAnimationOptions => ({ ...getTiming(FADE_DURATION_TOKEN), easing: 'linear' });
