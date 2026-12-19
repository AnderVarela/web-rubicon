import { useIntl } from 'react-intl';
import { Button, ButtonSize, ButtonVariant } from '@components/button';
import { useConsent } from '@hooks/use-consent';
import { useMotionPreference } from '@hooks/use-motion-preference';
import styles from './legal-nav.module.css';
import { LEGAL_DOCUMENTS, LEGAL_NAV_MESSAGES } from './legal-nav.const';
import { followLegalLink } from './legal-nav.helper';

// Enlaces legales del pie, acceso a la configuración de cookies y opción de detener las animaciones.
export const LegalNav = () => {
  const { formatMessage } = useIntl();
  const { openSettings } = useConsent();
  const { paused, toggle } = useMotionPreference();

  return (
    <nav aria-label={formatMessage({ id: LEGAL_NAV_MESSAGES.label })}>
      <ul className={styles.list}>
        {LEGAL_DOCUMENTS.map((document) => (
          <li key={document.id}>
            <Button href={document.path} onClick={followLegalLink(document.path)} variant={ButtonVariant.LINK_INVERSE} size={ButtonSize.S}>
              {formatMessage({ id: document.messageId })}
            </Button>
          </li>
        ))}
        <li>
          <Button variant={ButtonVariant.LINK_INVERSE} size={ButtonSize.S} aria-haspopup="dialog" onClick={openSettings}>
            {formatMessage({ id: LEGAL_NAV_MESSAGES.configure })}
          </Button>
        </li>
        <li>
          <Button variant={ButtonVariant.LINK_INVERSE} size={ButtonSize.S} onClick={toggle}>
            {formatMessage({ id: paused ? LEGAL_NAV_MESSAGES.motionResume : LEGAL_NAV_MESSAGES.motionPause })}
          </Button>
        </li>
      </ul>
    </nav>
  );
};
