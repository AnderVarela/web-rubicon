import type { Aviso } from '@/content';
import { SectionId } from '@screens/components/section-nav';
import { OLD_CATALOG_ANCHOR } from './home.const';

// El aviso se oculta solo una vez pasado su último día («hasta», en la zona de la tienda).
export const isNoticeActive = (aviso: Aviso | null, todayIso: string) =>
  Boolean(aviso && (aviso.hasta === null || todayIso <= aviso.hasta));

// Los enlaces antiguos a «#catalogo» (y a sus categorías) llevan a «Nuestro pan».
const resolveAnchor = (id: string) => (id.startsWith(OLD_CATALOG_ANCHOR) ? SectionId.BREAD : id);

// La página se pinta después de cargar, así que el navegador no llega solo al ancla de la URL.
export const scrollToLocationHash = (doc: Document, hash: string) => {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (id) doc.getElementById(resolveAnchor(id))?.scrollIntoView();
};
