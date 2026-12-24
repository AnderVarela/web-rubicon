import styles from './skip-link.module.css';
import { DEFAULT_SKIP_LINK_VARIANT, type SkipLinkVariant } from './skip-link.const';

export interface SkipLinkProps {
  targetId: string;
  label: string;
  variant?: SkipLinkVariant;
}

// Enlace que solo se ve al llegar a él con el teclado y salta directamente a otra parte de la página.
export const SkipLink = ({ targetId, label, variant = DEFAULT_SKIP_LINK_VARIANT }: SkipLinkProps) => (
  <a href={`#${targetId}`} className={`${styles.skipLink} ${styles[variant]}`}>
    {label}
  </a>
);
