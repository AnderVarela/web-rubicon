import { useIntl } from 'react-intl';
import { Button, ButtonSize } from '@components/button';
import { IconName } from '@components/icon';
import { IconButton } from '@components/icon-button';
import { Logo } from '@components/logo';
import { CONTENT } from '@/content';
import { SECTION_MESSAGES, SectionId } from '@screens/components/section-nav';
import styles from './mobile-dock.module.css';
import { MOBILE_DOCK_MESSAGES } from './mobile-dock.const';

export interface MobileDockProps {
  activeId: SectionId;
  menuOpen: boolean;
  onOpenMenu: () => void;
}

// Barra flotante en móvil: inicio, sección actual, cómo llegar y menú.
export const MobileDock = ({ activeId, menuOpen, onOpenMenu }: MobileDockProps) => {
  const { formatMessage } = useIntl();

  return (
    <nav aria-label={formatMessage({ id: MOBILE_DOCK_MESSAGES.label })} className={styles.mobileDock}>
      <a href={`#${SectionId.HOME}`} aria-label={formatMessage({ id: MOBILE_DOCK_MESSAGES.home })} className={styles.home}>
        <Logo className={styles.logo} />
      </a>
      <span className={styles.current}>{formatMessage({ id: SECTION_MESSAGES[activeId] })}</span>
      <IconButton icon={IconName.MAP_PIN} label={formatMessage({ id: MOBILE_DOCK_MESSAGES.directions })} href={CONTENT.contacto.urlComoLlegar} external />
      <Button size={ButtonSize.S} icon={IconName.MENU} aria-expanded={menuOpen} aria-haspopup="dialog" onClick={onOpenMenu}>
        {formatMessage({ id: MOBILE_DOCK_MESSAGES.menu })}
      </Button>
    </nav>
  );
};
