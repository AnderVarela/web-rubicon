export enum TypographyKinds {
  H1 = 'h1',
  H2 = 'h2',
  H3 = 'h3',
  H4 = 'h4',
  P = 'p',
  SPAN = 'span',
  LABEL = 'label',
  STRONG = 'strong',
  CAPTION = 'caption',
}

export enum TypographyVariant {
  HERO = 'hero',
  DISPLAY = 'display',
  DISPLAY_NUMBER = 'displayNumber',
  DISPLAY_XL = 'displayXl',
  TITLE_XL = 'titleXl',
  TITLE_L = 'titleL',
  TITLE_S = 'titleS',
  TITLE_M = 'titleM',
  TITLE_XS = 'titleXs',
  QUOTE_L = 'quoteL',
  SERIF_NOTE = 'serifNote',
  LEAD = 'lead',
  BODY_LEAD = 'bodyLead',
  BODY_M = 'bodyM',
  BODY_MS = 'bodyMs',
  BODY_S = 'bodyS',
  CAPTION = 'caption',
}

export enum TypographyTone {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  ACCENT = 'accent',
  INVERSE = 'inverse',
  INVERSE_SOFT = 'inverseSoft',
  INVERSE_MUTED = 'inverseMuted',
  INVERSE_ACCENT = 'inverseAccent',
  INHERIT = 'inherit',
}

export enum TypographyWeight {
  LIGHT = 'light',
  REGULAR = 'regular',
  MEDIUM = 'medium',
  SEMIBOLD = 'semibold',
  BOLD = 'bold',
}

export const DEFAULT_KIND = TypographyKinds.P;
export const DEFAULT_VARIANT = TypographyVariant.BODY_M;
export const DEFAULT_TONE = TypographyTone.PRIMARY;
