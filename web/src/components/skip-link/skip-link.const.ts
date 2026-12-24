export enum SkipLinkVariant {
  // Fijo en la esquina de la pantalla: el primero de la página.
  PAGE = 'page',
  // En el sitio donde se pinta: para saltarse un bloque.
  INLINE = 'inline',
}

export const DEFAULT_SKIP_LINK_VARIANT = SkipLinkVariant.PAGE;
