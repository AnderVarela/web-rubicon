import { useIntl } from 'react-intl';
import { Button, ButtonVariant } from '@components/button';
import { IconName } from '@components/icon';
import styles from './show-more.module.css';
import { SHOW_MORE_MESSAGES } from './show-more.const';

export interface ShowMoreProps {
  expanded: boolean;
  label: string;
  controls: string;
  inverse?: boolean;
  onToggle: () => void;
  className?: string;
}

// Botón «Ver todo / Ver menos» de las rejillas de productos.
export const ShowMore = ({ expanded, label, controls, inverse, onToggle, className }: ShowMoreProps) => {
  const { formatMessage } = useIntl();

  return (
    <div className={[styles.showMore, className].filter(Boolean).join(' ')}>
      <Button
        variant={inverse ? ButtonVariant.OUTLINE_INVERSE : ButtonVariant.SECONDARY}
        icon={IconName.CHEVRON_DOWN}
        aria-expanded={expanded}
        aria-controls={controls}
        onClick={onToggle}
        className={[styles.button, expanded && styles.expanded].filter(Boolean).join(' ')}
      >
        {expanded ? formatMessage({ id: SHOW_MORE_MESSAGES.less }) : label}
      </Button>
    </div>
  );
};
