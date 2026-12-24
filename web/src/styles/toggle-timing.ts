// Animación de abrir y recoger («Leer más», preguntas frecuentes): duración y curva de tokens.css.
const TOGGLE_DURATION_TOKEN = '--duration-medium';
const TOGGLE_EASING_TOKEN = '--ease-out-soft';

const readToken = (token: string) => getComputedStyle(document.documentElement).getPropertyValue(token).trim();

export const getToggleTiming = (): KeyframeAnimationOptions => ({
  // «0.35s» → 350.
  duration: parseFloat(readToken(TOGGLE_DURATION_TOKEN)) * 1000 || 0,
  easing: readToken(TOGGLE_EASING_TOKEN) || 'ease',
  // Mantiene la altura final hasta que quien anima aplique el estado definitivo; si no, se ve un parpadeo.
  fill: 'forwards',
});
