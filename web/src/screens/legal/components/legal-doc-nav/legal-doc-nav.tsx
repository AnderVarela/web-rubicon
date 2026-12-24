import { useIntl } from 'react-intl';
import { Chip, ChipVariant } from '@components/chip';
import { LEGAL_DOCUMENTS, LegalDocumentId, followLegalLink } from '@screens/components/legal-nav';
import styles from './legal-doc-nav.module.css';
import { LEGAL_DOC_NAV_MESSAGES } from './legal-doc-nav.const';

export interface LegalDocNavProps {
  current: LegalDocumentId;
}

export const LegalDocNav = ({ current }: LegalDocNavProps) => {
  const { formatMessage } = useIntl();

  return (
    <nav aria-label={formatMessage({ id: LEGAL_DOC_NAV_MESSAGES.label })} className={styles.legalDocNav}>
      <ul className={styles.list}>
        {LEGAL_DOCUMENTS.map(({ id, path, messageId }) => (
          <li key={id}>
            <Chip
              label={formatMessage({ id: messageId })}
              variant={ChipVariant.NAV}
              href={path}
              selected={id === current}
              current={id === current ? 'page' : undefined}
              onClick={followLegalLink(path)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};
