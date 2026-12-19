import type { CSSProperties } from 'react';
import { useIntl } from 'react-intl';
import { Button, ButtonSize, ButtonVariant, IconPosition } from '@components/button';
import { renderEmphasis } from '@components/emphasis';
import { Icon, IconName, IconSize } from '@components/icon';
import { ScrollRow, ScrollRowGap } from '@components/scroll-row';
import { Reveal } from '@components/reveal';
import { Section } from '@components/section';
import { SectionHeading } from '@components/section-heading';
import { StarRating, StarRatingSize } from '@components/star-rating';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT } from '@/content';
import { MEDIA_DESKTOP, useMediaQuery } from '@hooks/use-media-query';
import { useNow } from '@hooks/use-now';
import { SectionId } from '@screens/components/section-nav';
import { ReviewCard } from '@screens/home/components/review-card';
import styles from './reviews.module.css';
import { REVIEWS_DESKTOP_COLUMNS, REVIEWS_MESSAGES, REVIEWS_NUMBER, REVIEWS_TITLE_ID } from './reviews.const';
import { getAvatarTone, splitIntoColumns } from './reviews.helper';

export const Reviews = () => {
  const intl = useIntl();
  const now = useNow();
  const desktop = useMediaQuery(MEDIA_DESKTOP);
  const { valoracion, total, urlEscribir, urlTodas, lista } = CONTENT.resenas;
  const rating = valoracion === null ? null : intl.formatNumber(valoracion, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <Section id={SectionId.REVIEWS} labelledBy={REVIEWS_TITLE_ID} containerClassName={styles.grid}>
      <Reveal className={styles.heading}>
        <SectionHeading
          label={intl.formatMessage({ id: REVIEWS_MESSAGES.section })}
          number={intl.formatMessage({ id: REVIEWS_MESSAGES.number }, { number: REVIEWS_NUMBER })}
          className={styles.headingBar}
        />
      </Reveal>
      <Reveal delay={60} className={styles.summary}>
        <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} id={REVIEWS_TITLE_ID}>
          {intl.formatMessage({ id: REVIEWS_MESSAGES.title }, { em: renderEmphasis })}
        </Text>
        {rating !== null && valoracion !== null && (
          <div className={styles.rating}>
            <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.DISPLAY_NUMBER} tabular>
              {rating}
            </Text>
            <span className={styles.ratingDetail}>
              <StarRating value={valoracion} size={StarRatingSize.M} label={intl.formatMessage({ id: REVIEWS_MESSAGES.rating }, { rating })} />
              <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.BODY_S} className={styles.total}>
                <Icon name={IconName.GOOGLE} size={IconSize.XS} />
                {intl.formatMessage({ id: REVIEWS_MESSAGES.total }, { total })}
              </Text>
            </span>
          </div>
        )}
        <div className={styles.actions}>
          <Button href={urlEscribir} external icon={IconName.STAR} iconPosition={IconPosition.START} className={styles.write}>
            {intl.formatMessage({ id: REVIEWS_MESSAGES.write })}
          </Button>
          <Button href={urlTodas} external variant={ButtonVariant.PLAIN} size={ButtonSize.S} icon={IconName.ARROW_UP_RIGHT} iconSize={IconSize.S} className={styles.all}>
            {intl.formatMessage({ id: REVIEWS_MESSAGES.all })}
          </Button>
        </div>
        <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.SECONDARY} className={styles.disclaimer}>
          {intl.formatMessage({ id: REVIEWS_MESSAGES.disclaimer })}
        </Text>
      </Reveal>
      {lista.length ? (
        <Reveal delay={140} className={styles.listWrap}>
          {desktop ? (
            // En escritorio, columnas independientes: al desplegar una reseña solo baja lo que
            // tiene debajo en su columna, sin huecos en la de al lado.
            <div
              role="list"
              aria-label={intl.formatMessage({ id: REVIEWS_MESSAGES.list })}
              className={styles.columns}
              style={{ '--reviews-columns': REVIEWS_DESKTOP_COLUMNS } as CSSProperties}
            >
              {splitIntoColumns(lista, REVIEWS_DESKTOP_COLUMNS).map((column, columnIndex) => (
                <div key={columnIndex} role="none" className={styles.column}>
                  {column.map(({ item: review, index }) => (
                    <ReviewCard key={`${review.autor}-${review.publicadaEn}`} review={review} now={now} tone={getAvatarTone(index)} />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <ScrollRow role="list" label={intl.formatMessage({ id: REVIEWS_MESSAGES.list })} gap={ScrollRowGap.S} focusable className={styles.list}>
              {lista.map((review, index) => (
                <ReviewCard key={`${review.autor}-${review.publicadaEn}`} review={review} now={now} tone={getAvatarTone(index)} />
              ))}
            </ScrollRow>
          )}
        </Reveal>
      ) : (
        <Text variant={TypographyVariant.BODY_L} className={styles.empty}>
          {intl.formatMessage({ id: REVIEWS_MESSAGES.empty })}
        </Text>
      )}
    </Section>
  );
};
