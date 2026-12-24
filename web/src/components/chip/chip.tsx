import type { AriaAttributes, KeyboardEventHandler, MouseEventHandler, Ref } from 'react';
import styles from './chip.module.css';
import { ChipVariant } from './chip.const';

export interface ChipProps {
  label: string;
  variant: ChipVariant;
  count?: number;
  selected?: boolean;
  // Solo en pestañas: si se alcanza con el tabulador (por defecto, la elegida).
  tabbable?: boolean;
  id?: string;
  href?: string;
  current?: AriaAttributes['aria-current'];
  controls?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
  ref?: Ref<HTMLButtonElement>;
}

// Píldora con contador opcional («Panes 42»): filtro (aria-pressed), pestaña (role="tab") o enlace.
export const Chip = ({ label, variant, count, selected = false, tabbable = selected, id, href, current, controls, onClick, onKeyDown, ref }: ChipProps) => {
  const className = [styles.chip, styles[variant], selected && styles.selected].filter(Boolean).join(' ');
  const content = (
    <>
      {label}
      {count !== undefined && ' '}
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} aria-current={current} className={className} onClick={onClick}>
        {content}
      </a>
    );
  }

  const isTab = variant === ChipVariant.TAB;
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      {...(isTab
        ? { role: 'tab', 'aria-selected': selected, 'aria-controls': controls, tabIndex: tabbable ? 0 : -1 }
        : { 'aria-pressed': selected })}
      className={className}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      {content}
    </button>
  );
};
