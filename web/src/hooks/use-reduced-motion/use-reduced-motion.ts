import { MEDIA_REDUCED_MOTION, useMediaQuery } from '@hooks/use-media-query';
import { useMotionPreference } from '@hooks/use-motion-preference';

// Sin movimiento si lo pide el sistema o si el visitante lo ha detenido desde el pie de la web.
export const useReducedMotion = () => {
  const systemReduced = useMediaQuery(MEDIA_REDUCED_MOTION);
  const { paused } = useMotionPreference();
  return systemReduced || paused;
};
