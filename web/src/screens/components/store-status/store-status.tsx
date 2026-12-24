import { useIntl } from 'react-intl';
import { StatusDot } from '@components/status-dot';
import { CONTENT } from '@/content';
import { useReducedMotion } from '@hooks/use-reduced-motion';
import { useStoreStatus } from '@hooks/use-store-status';
import styles from './store-status.module.css';
import { StoreStatusVariant } from './store-status.const';
import { getDetailLabel, getStateLabel } from './store-status.helper';

export interface StoreStatusProps {
  variant?: StoreStatusVariant;
  className?: string;
}

export const StoreStatus = ({ variant = StoreStatusVariant.FULL, className }: StoreStatusProps) => {
  const { formatMessage } = useIntl();
  const status = useStoreStatus(CONTENT.horario);
  const reducedMotion = useReducedMotion();
  const short = variant === StoreStatusVariant.SHORT;

  return (
    <span className={[styles.storeStatus, short && styles.short, className].filter(Boolean).join(' ')}>
      <StatusDot open={status.open} pulse={!reducedMotion} />
      <span>
        <strong className={styles.state}>{getStateLabel(status, formatMessage)}</strong>
        {!short && <> · {getDetailLabel(status, formatMessage)}</>}
      </span>
    </span>
  );
};
