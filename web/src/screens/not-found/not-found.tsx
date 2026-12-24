import { useIntl } from 'react-intl';
import { Button, ButtonSize, ButtonVariant } from '@components/button';
import { Container } from '@components/container';
import { renderEmphasis } from '@components/emphasis';
import { Icon, IconName, IconTone } from '@components/icon';
import { Logo } from '@components/logo';
import { SkipLink } from '@components/skip-link';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT, formatPhone } from '@/content';
import { useDocumentTitle } from '@hooks/use-document-title';
import { PalmeritasCard } from '@screens/components/palmeritas-card';
import { Seal } from '@screens/components/seal';
import { SectionId, getSectionHref } from '@screens/components/section-nav';
import styles from './not-found.module.css';
import { ERROR_CODE, HOME_PATH, NOT_FOUND_MAIN_ID, NOT_FOUND_MESSAGES } from './not-found.const';

export const NotFound = () => {
  const { formatMessage } = useIntl();
  const { contacto, portada } = CONTENT;
  useDocumentTitle(formatMessage({ id: NOT_FOUND_MESSAGES.pageTitle }));

  return (
    <div className={styles.notFound}>
      <SkipLink targetId={NOT_FOUND_MAIN_ID} label={formatMessage({ id: NOT_FOUND_MESSAGES.skipToContent })} />
      <header className={styles.header}>
        <Container className={styles.headerInner}>
          <a href={HOME_PATH} aria-label={formatMessage({ id: NOT_FOUND_MESSAGES.home })} className={styles.home}>
            <Logo className={styles.logo} />
          </a>
          <Button href={contacto.urlComoLlegar} external size={ButtonSize.S} icon={IconName.ARROW_UP_RIGHT}>
            {formatMessage({ id: NOT_FOUND_MESSAGES.directions })}
          </Button>
        </Container>
      </header>
      <main id={NOT_FOUND_MAIN_ID} tabIndex={-1} className={styles.main}>
        <Container className={styles.content}>
          <div className={styles.copy}>
            <Text kind={TypographyKinds.H1} variant={TypographyVariant.HERO} className={styles.title}>
              {formatMessage({ id: NOT_FOUND_MESSAGES.title }, { em: renderEmphasis })}
            </Text>
            <Text variant={TypographyVariant.LEAD} tone={TypographyTone.SECONDARY} className={styles.text}>
              {formatMessage({ id: NOT_FOUND_MESSAGES.text })}
            </Text>
            <div className={styles.actions}>
              <Button href={HOME_PATH} icon={IconName.ARROW_RIGHT}>
                {formatMessage({ id: NOT_FOUND_MESSAGES.back })}
              </Button>
              <Button href={getSectionHref(SectionId.BREAD, false)} variant={ButtonVariant.SECONDARY}>
                {formatMessage({ id: NOT_FOUND_MESSAGES.catalog })}
              </Button>
            </div>
            <ul className={styles.facts}>
              <li className={styles.fact}>
                <Icon name={IconName.MAP_PIN} tone={IconTone.SECONDARY} />
                {formatMessage({ id: NOT_FOUND_MESSAGES.address }, { address: contacto.direccion, town: contacto.localidad })}
              </li>
              <li className={styles.fact}>
                <Icon name={IconName.PHONE} tone={IconTone.SECONDARY} />
                <a href={contacto.telefono.enlace}>{formatPhone(contacto.telefono.texto)}</a>
              </li>
            </ul>
          </div>
          <div className={styles.figure}>
            <div aria-hidden="true" className={styles.arch}>
              <span className={styles.code}>{ERROR_CODE}</span>
            </div>
            <Seal line={portada.linea} className={styles.seal} />
            <PalmeritasCard fromHome={false} className={styles.card} />
          </div>
        </Container>
      </main>
    </div>
  );
};
