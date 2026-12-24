import type { MouseEvent } from 'react';
import { useIntl } from 'react-intl';
import { Icon, IconName, IconSize, IconTone } from '@components/icon';
import { CONTENT } from '@/content';
import styles from './section-nav.module.css';
import { ARIA_CURRENT_LOCATION, SECTION_NAV_MESSAGES, SectionId, SectionNavVariant } from './section-nav.const';
import { getNavItems, getSectionHref, isCurrentItem } from './section-nav.helper';

export interface SectionNavProps {
  variant: SectionNavVariant;
  activeId?: SectionId;
  fromHome?: boolean;
  labelId?: string;
  onNavigate?: (id: SectionId, event: MouseEvent<HTMLAnchorElement>) => void;
}

export const SectionNav = ({
  variant,
  activeId,
  fromHome = true,
  labelId = SECTION_NAV_MESSAGES.label,
  onNavigate,
}: SectionNavProps) => {
  const { formatMessage } = useIntl();

  return (
    <nav aria-label={formatMessage({ id: labelId })} className={styles[variant]}>
      <ul className={styles.list}>
        {getNavItems(CONTENT.catalogo).map((item) => {
          const current = isCurrentItem(item, activeId);
          return (
            <li key={item.id}>
              <a
                href={getSectionHref(item.id, fromHome)}
                aria-current={current ? ARIA_CURRENT_LOCATION : undefined}
                className={[styles.link, current && styles.current].filter(Boolean).join(' ')}
                onClick={onNavigate ? (event) => onNavigate(item.id, event) : undefined}
              >
                <span className={styles.label}>{formatMessage({ id: item.messageId })}</span>
                {variant === SectionNavVariant.MENU && <Icon name={IconName.ARROW_RIGHT} size={IconSize.L} tone={IconTone.INVERSE_ACCENT} />}
                {variant === SectionNavVariant.HEADER && <span aria-hidden="true" className={styles.bar} />}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
