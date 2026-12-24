import { useIntl } from 'react-intl';
import { Button, ButtonVariant } from '@components/button';
import { renderEmphasis } from '@components/emphasis';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import { CONTENT, formatPhone } from '@/content';
import styles from './catalog-empty.module.css';
import { CATALOG_EMPTY_MESSAGES } from './catalog-empty.const';

// Estado «Próximamente» de la sección de catálogo cuando web.json no trae categorías.
export const CatalogEmpty = () => {
  const { formatMessage } = useIntl();
  const { telefono, whatsapp } = CONTENT.contacto;
  const phone = formatPhone(telefono.texto);

  return (
    <div className={styles.catalogEmpty}>
      <div className={styles.copy}>
        <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.ACCENT} weight={TypographyWeight.SEMIBOLD} className={styles.label}>
          {formatMessage({ id: CATALOG_EMPTY_MESSAGES.label })}
        </Text>
        <Text kind={TypographyKinds.H3} variant={TypographyVariant.DISPLAY_XL}>
          {formatMessage({ id: CATALOG_EMPTY_MESSAGES.title }, { em: renderEmphasis })}
        </Text>
        <Text variant={TypographyVariant.LEAD} className={styles.text}>
          {formatMessage({ id: CATALOG_EMPTY_MESSAGES.text })}
        </Text>
        <div className={styles.actions}>
          <Button href={whatsapp.enlace} external>
            {formatMessage({ id: CATALOG_EMPTY_MESSAGES.whatsapp })}
          </Button>
          <Button href={telefono.enlace} variant={ButtonVariant.SECONDARY} aria-label={formatMessage({ id: CATALOG_EMPTY_MESSAGES.call }, { phone })}>
            {phone}
          </Button>
        </div>
      </div>
      <span aria-hidden="true" className={styles.border} />
    </div>
  );
};
