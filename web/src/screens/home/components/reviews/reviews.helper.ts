import { AvatarTone } from '@components/avatar';

// Los avatares alternan melocotón y rosa, como en el diseño.
export const getAvatarTone = (index: number) => (index % 2 ? AvatarTone.ROSE : AvatarTone.PEACH);

// Reparte en columnas de izquierda a derecha y de arriba abajo (1 | 2, 3 | 4…), como una rejilla,
// conservando la posición original de cada elemento.
export const splitIntoColumns = <T,>(items: T[], columns: number) =>
  Array.from({ length: columns }, (_, column) => items.flatMap((item, index) => (index % columns === column ? [{ item, index }] : [])));
