import { Icon, IconName, IconSize, IconTone } from '@components/icon';
import { getExternalLinkProps } from '@components/button';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import styles from './action-tile.module.css';
import { ActionTileVariant, DEFAULT_ACTION_TILE_VARIANT } from './action-tile.const';

export interface ActionTileProps {
  href: string;
  icon: IconName;
  label: string;
  subtitle?: string;
  variant?: ActionTileVariant;
  iconTone?: IconTone;
  external?: boolean;
}

// Acceso rápido con icono, texto y una nota opcional.
export const ActionTile = ({ href, icon, label, subtitle, variant = DEFAULT_ACTION_TILE_VARIANT, iconTone, external }: ActionTileProps) => (
  <a href={href} className={[styles.actionTile, styles[variant]].join(' ')} {...getExternalLinkProps(external)}>
    <Icon name={icon} size={variant === ActionTileVariant.MENU ? IconSize.L : IconSize.XL} tone={iconTone} />
    <span className={styles.texts}>
      <Text
        kind={TypographyKinds.SPAN}
        variant={variant === ActionTileVariant.MENU ? TypographyVariant.BODY_S : TypographyVariant.BODY_M}
        weight={variant === ActionTileVariant.MENU ? undefined : TypographyWeight.SEMIBOLD}
        tone={TypographyTone.INHERIT}
      >
        {label}
      </Text>
      {subtitle && ' '}
      {subtitle && (
        <Text
          kind={TypographyKinds.SPAN}
          variant={TypographyVariant.BODY_S}
          tone={variant === ActionTileVariant.BASE ? TypographyTone.SECONDARY : TypographyTone.INVERSE_SOFT}
          tabular
        >
          {subtitle}
        </Text>
      )}
    </span>
  </a>
);
