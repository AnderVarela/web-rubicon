import { useIntl } from 'react-intl';
import { IconButton, IconButtonVariant } from '@components/icon-button';
import { CONTENT, type Red } from '@/content';
import styles from './social-links.module.css';
import { SOCIAL_LINKS_MESSAGES } from './social-links.const';
import { getConfiguredNetworks } from './social-links.helper';

export interface SocialLinksProps {
  redes?: Partial<Record<Red, string>>;
}

// Botones redondos de las redes sociales, para el pie.
export const SocialLinks = ({ redes = CONTENT.contacto.redes }: SocialLinksProps) => {
  const { formatMessage } = useIntl();
  const networks = getConfiguredNetworks(redes);
  if (!networks.length) return null;

  return (
    <ul aria-label={formatMessage({ id: SOCIAL_LINKS_MESSAGES.label })} className={styles.socialLinks}>
      {networks.map((network) => (
        <li key={network.id}>
          <IconButton icon={network.icon} label={formatMessage({ id: network.messageId })} href={network.url} external variant={IconButtonVariant.OUTLINE_INVERSE} />
        </li>
      ))}
    </ul>
  );
};
