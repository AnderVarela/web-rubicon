import { useIntl } from 'react-intl';
import { StarRating } from '@components/star-rating';
import { StatusDot } from '@components/status-dot';
import { CONTENT } from '@/content';
import { useReducedMotion } from '@hooks/use-reduced-motion';
import { useStoreStatus } from '@hooks/use-store-status';
import { SectionId, getSectionHref } from '@screens/components/section-nav';
import { getDetailLabel, getStateLabel } from '@screens/components/store-status';
import styles from './hero-facts.module.css';
import { HERO_FACTS_MESSAGES } from './hero-facts.const';

export interface HeroFactsProps {
  className?: string;
}

// Lo que más se busca de la tienda, de un vistazo: si está abierta, dónde está y qué nota tiene en Google.
export const HeroFacts = ({ className }: HeroFactsProps) => {
  const { formatMessage, formatNumber } = useIntl();
  const { contacto, horario, resenas } = CONTENT;
  const status = useStoreStatus(horario);
  const reducedMotion = useReducedMotion();
  const { valoracion, total } = resenas;
  const rating = valoracion === null ? null : formatNumber(valoracion, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <ul aria-label={formatMessage({ id: HERO_FACTS_MESSAGES.list })} className={[styles.heroFacts, className].filter(Boolean).join(' ')}>
      <li className={styles.item}>
        <a href={getSectionHref(SectionId.VISIT, true)} className={styles.fact}>
          <span className={styles.label}>{formatMessage({ id: HERO_FACTS_MESSAGES.today })}</span>{' '}
          <span className={styles.value}>
            <StatusDot open={status.open} pulse={!reducedMotion} />
            {getStateLabel(status, formatMessage)}
          </span>{' '}
          <span className={styles.detail}>{getDetailLabel(status, formatMessage)}</span>
        </a>
      </li>
      <li className={styles.item}>
        <a href={contacto.urlComoLlegar} target="_blank" rel="noopener noreferrer" className={styles.fact}>
          <span className={styles.label}>{formatMessage({ id: HERO_FACTS_MESSAGES.where })}</span>{' '}
          <span className={styles.value}>{contacto.direccion}</span>{' '}
          <span className={styles.detail}>{contacto.localidad}</span>
        </a>
      </li>
      {valoracion !== null && rating !== null && (
        <li className={styles.item}>
          <a href={getSectionHref(SectionId.REVIEWS, true)} className={styles.fact}>
            <span className={styles.label}>{formatMessage({ id: HERO_FACTS_MESSAGES.google })}</span>{' '}
            <span className={styles.value}>
              {/* La nota ya la dicen las estrellas: así no se lee dos veces. */}
              <span aria-hidden="true">{rating}</span>
              <StarRating value={valoracion} label={formatMessage({ id: HERO_FACTS_MESSAGES.rating }, { rating })} />
            </span>{' '}
            <span className={styles.detail}>{formatMessage({ id: HERO_FACTS_MESSAGES.reviews }, { total })}</span>
          </a>
        </li>
      )}
    </ul>
  );
};
