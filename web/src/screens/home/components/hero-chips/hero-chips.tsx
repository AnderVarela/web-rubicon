import { useIntl } from 'react-intl';
import { Photo, PhotoTone } from '@components/photo';
import { StarRating } from '@components/star-rating';
import { CONTENT, resolvePhoto } from '@/content';
import { SectionId, getSectionHref } from '@screens/components/section-nav';
import styles from './hero-chips.module.css';
import { CHIP_FACE_SIZES, CHIP_TEAM_IDS, HERO_CHIPS_MESSAGES } from './hero-chips.const';

// Tarjetas que flotan a los lados de las historias: el equipo y la nota de Google.
// Se colocan solas dentro de un contenedor con position: relative y --stage-width.
export const HeroChips = () => {
  const { formatMessage, formatNumber } = useIntl();
  const { equipo, resenas } = CONTENT;
  const { valoracion, total } = resenas;
  const rating = valoracion === null ? null : formatNumber(valoracion, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const faces = CHIP_TEAM_IDS.flatMap((id) => {
    const photo = resolvePhoto(equipo.find((person) => person.id === id)?.foto ?? null);
    return photo ? [{ id, photo }] : [];
  });

  return (
    <>
      {equipo.length > 0 && (
        <a href={getSectionHref(SectionId.ABOUT, true)} className={[styles.chip, styles.team].join(' ')}>
          {faces.length > 0 && (
            <span className={styles.faces}>
              {faces.map(({ id, photo }) => (
                <span key={id} className={styles.face}>
                  <Photo src={photo.src} sources={photo.sources} sizes={CHIP_FACE_SIZES} alt="" tone={PhotoTone.PEACH} className={styles.photo} />
                </span>
              ))}
            </span>
          )}
          <span className={styles.text}>
            <span className={styles.label}>{formatMessage({ id: HERO_CHIPS_MESSAGES.team })}</span>{' '}
            <span className={styles.value}>{formatMessage({ id: HERO_CHIPS_MESSAGES.meetTeam })}</span>
          </span>
        </a>
      )}
      {valoracion !== null && rating !== null && (
        <a href={getSectionHref(SectionId.REVIEWS, true)} className={[styles.chip, styles.rating].join(' ')}>
          {/* La nota ya la dicen las estrellas: así no se lee dos veces. */}
          <span aria-hidden="true" className={styles.number}>
            {rating}
          </span>
          <span className={styles.text}>
            <StarRating value={valoracion} label={formatMessage({ id: HERO_CHIPS_MESSAGES.rating }, { rating })} />{' '}
            <span className={styles.reviews}>{formatMessage({ id: HERO_CHIPS_MESSAGES.reviews }, { total })}</span>
          </span>
        </a>
      )}
    </>
  );
};
