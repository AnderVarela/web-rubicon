import { useIntl } from 'react-intl';
import { Avatar, AvatarSize } from '@components/avatar';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import type { Resena } from '@/content';
import { formatReviewAge, toSingleLine } from '@screens/home/components/review-card';
import styles from './featured-review.module.css';
import { FEATURED_REVIEW_MESSAGES } from './featured-review.const';

export interface FeaturedReviewProps {
  review: Resena;
  now: Date;
}

// Reseña destacada, en grande y siempre completa.
export const FeaturedReview = ({ review, now }: FeaturedReviewProps) => {
  const intl = useIntl();

  return (
    <figure className={styles.figure}>
      <blockquote className={styles.blockquote}>
        <Text variant={TypographyVariant.QUOTE_L} className={styles.quote}>
          {intl.formatMessage({ id: FEATURED_REVIEW_MESSAGES.quote }, { text: toSingleLine(review.texto) })}
        </Text>
      </blockquote>
      <figcaption className={styles.caption}>
        <Avatar name={review.autor} size={AvatarSize.M} />
        <span className={styles.author}>
          <Text kind={TypographyKinds.STRONG} variant={TypographyVariant.BODY_MS} weight={TypographyWeight.SEMIBOLD}>
            {review.autor}
          </Text>{' '}
          <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY}>
            {intl.formatMessage({ id: FEATURED_REVIEW_MESSAGES.source }, { age: formatReviewAge(review.publicadaEn, now, intl) })}
          </Text>
        </span>
      </figcaption>
    </figure>
  );
};
