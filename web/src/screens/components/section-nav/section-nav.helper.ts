import { findPalmeritas, type Categoria } from '@/content';
import { NAV_ITEMS, SectionId, type NavItem } from './section-nav.const';

// Desde la portada basta el ancla; desde otras páginas hay que volver a la raíz.
export const getSectionHref = (id: SectionId, fromHome: boolean) => (fromHome ? `#${id}` : `/#${id}`);

// El menú solo enlaza a secciones que se pintan.
export const getNavItems = (catalogo: Categoria[]): NavItem[] =>
  NAV_ITEMS.filter((item) => item.id !== SectionId.PALMERITAS || findPalmeritas(catalogo));

export const isCurrentItem = (item: NavItem, activeId?: SectionId) => activeId !== undefined && (item.id === activeId || item.covers === activeId);
