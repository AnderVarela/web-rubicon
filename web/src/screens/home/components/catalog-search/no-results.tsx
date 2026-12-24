import type { ReactNode } from 'react';
import { useIntl } from 'react-intl';
import { getExternalLinkProps } from '@components/button';
import { Text, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT } from '@/content';
import styles from './catalog-search.module.css';
import { CATALOG_SEARCH_MESSAGES } from './catalog-search.const';

export interface NoResultsProps {
  query: string;
}

export const NoResults = ({ query }: NoResultsProps) => {
  const { formatMessage } = useIntl();
  const renderLink = (chunks: ReactNode[]) => (
    <a href={CONTENT.contacto.whatsapp.enlace} {...getExternalLinkProps(true)}>
      {chunks}
    </a>
  );

  return (
    <div className={styles.empty}>
      <Text variant={TypographyVariant.TITLE_M}>{formatMessage({ id: CATALOG_SEARCH_MESSAGES.noResultsTitle }, { query })}</Text>
      <Text variant={TypographyVariant.BODY_MS} tone={TypographyTone.SECONDARY} className={styles.emptyText}>
        {formatMessage({ id: CATALOG_SEARCH_MESSAGES.noResultsText }, { link: renderLink })}
      </Text>
    </div>
  );
};
