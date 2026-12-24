import type { AriaRole, ReactNode } from 'react';
import styles from './scroll-row.module.css';

export interface ScrollRowProps {
  children: ReactNode;
  label?: string;
  role?: AriaRole;
  focusable?: boolean;
  className?: string;
}

// Fila con desplazamiento lateral que sale hasta el borde de la pantalla.
export const ScrollRow = ({ children, label, role, focusable, className }: ScrollRowProps) => (
  <div
    role={role}
    aria-label={label}
    // Una zona desplazable debe poder alcanzarse con el teclado.
    tabIndex={focusable ? 0 : undefined}
    className={[styles.scrollRow, className].filter(Boolean).join(' ')}
  >
    {children}
  </div>
);
