import { useIntl } from 'react-intl';
import { Button, ButtonSize } from '@components/button';
import { Container } from '@components/container';
import { IconName } from '@components/icon';
import { Logo } from '@components/logo';
import { CONTENT } from '@/content';
import { SectionId, SectionNav, SectionNavVariant } from '@screens/components/section-nav';
import { StoreStatus, StoreStatusVariant } from '@screens/components/store-status';
import styles from './site-header.module.css';
import { SITE_HEADER_MESSAGES } from './site-header.const';

export interface SiteHeaderProps {
  activeId: SectionId;
  scrolled: boolean;
}

// En móvil, solo logo y estado (la navegación va en la barra inferior); en escritorio, menú y «Cómo llegar».
export const SiteHeader = ({ activeId, scrolled }: SiteHeaderProps) => {
  const { formatMessage } = useIntl();

  return (
    <header className={[styles.siteHeader, scrolled && styles.scrolled].filter(Boolean).join(' ')}>
      <Container className={styles.inner}>
        <a href={`#${SectionId.HOME}`} aria-label={formatMessage({ id: SITE_HEADER_MESSAGES.home })} className={styles.home}>
          <Logo className={styles.logo} />
        </a>
        <StoreStatus variant={StoreStatusVariant.SHORT} className={styles.shortStatus} />
        <div className={styles.nav}>
          <SectionNav variant={SectionNavVariant.HEADER} activeId={activeId} />
        </div>
        <div className={styles.extra}>
          <StoreStatus className={styles.status} />
          <Button href={CONTENT.contacto.urlComoLlegar} external size={ButtonSize.M} icon={IconName.ARROW_UP_RIGHT} className={styles.directions}>
            {formatMessage({ id: SITE_HEADER_MESSAGES.directions })}
          </Button>
        </div>
      </Container>
    </header>
  );
};
