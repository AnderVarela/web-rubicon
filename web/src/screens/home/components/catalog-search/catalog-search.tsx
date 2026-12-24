import { useId, useRef } from 'react';
import { useIntl } from 'react-intl';
import { Icon, IconName, IconSize } from '@components/icon';
import { IconButton, IconButtonSize } from '@components/icon-button';
import { VisuallyHidden } from '@components/visually-hidden';
import styles from './catalog-search.module.css';
import { CATALOG_SEARCH_MESSAGES } from './catalog-search.const';

export interface CatalogSearchProps {
  value: string;
  onChange: (value: string) => void;
  controls: string;
}

// Buscador del catálogo. Filtra en el propio navegador: lo que se escribe no sale de la página.
export const CatalogSearch = ({ value, onChange, controls }: CatalogSearchProps) => {
  const { formatMessage } = useIntl();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <div role="search" className={styles.search}>
      <label htmlFor={inputId} className={styles.label}>
        <Icon name={IconName.SEARCH} />
        <VisuallyHidden>{formatMessage({ id: CATALOG_SEARCH_MESSAGES.label })}</VisuallyHidden>
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        autoComplete="off"
        placeholder={formatMessage({ id: CATALOG_SEARCH_MESSAGES.placeholder })}
        value={value}
        aria-controls={controls}
        className={styles.input}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <IconButton
          icon={IconName.CLOSE}
          iconSize={IconSize.XS}
          size={IconButtonSize.S}
          label={formatMessage({ id: CATALOG_SEARCH_MESSAGES.clear })}
          onClick={clear}
        />
      )}
    </div>
  );
};
