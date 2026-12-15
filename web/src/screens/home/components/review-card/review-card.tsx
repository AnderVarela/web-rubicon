import { useId, useLayoutEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { Avatar, AvatarTone } from '@components/avatar';
import { Button, ButtonSize, ButtonVariant } from '@components/button';
import { Icon, IconName, IconSize } from '@components/icon';
import { StarRating } from '@components/star-rating';
import { useReducedMotion } from '@hooks/use-reduced-motion';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import type { Resena } from '@/content';
import styles from './review-card.module.css';
import { CLAMP_LINES, REVIEW_CARD_MESSAGES, TOGGLE_DURATION_TOKEN, TOGGLE_EASING_TOKEN } from './review-card.const';
import { getReviewAge, isLongReview, readDurationMs, readToken } from './review-card.helper';

export interface ReviewCardProps {
  review: Resena;
  now: Date;
  tone?: AvatarTone;
}

export const ReviewCard = ({ review, now, tone = AvatarTone.PEACH }: ReviewCardProps) => {
  const intl = useIntl();
  const textId = useId();
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  // Mientras se anima, el texto va sin recortar y la altura la marca la animación.
  const [animating, setAnimating] = useState(false);
  const fromHeight = useRef<number | null>(null);
  const animationRef = useRef<Animation | null>(null);
  // «Leer más» solo si el texto no cabe en las cuatro líneas. Se mide en el navegador;
  // sin maquetación (tests) se estima por la longitud.
  const [long, setLong] = useState(() => isLongReview(review.texto));
  useLayoutEffect(() => {
    const text = quoteRef.current?.firstElementChild;
    if (expanded || !text?.clientHeight) return;
    const measure = () => setLong(text.scrollHeight > text.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(text);
    return () => observer.disconnect();
  }, [expanded, review.texto]);

  // Anima la altura del texto entre las cuatro líneas y el texto completo.
  useLayoutEffect(() => {
    const text = quoteRef.current?.firstElementChild as HTMLElement | null | undefined;
    const from = fromHeight.current;
    fromHeight.current = null;
    if (!text || from === null) return;
    const to = expanded ? text.offsetHeight : parseFloat(getComputedStyle(text).lineHeight) * CLAMP_LINES;
    const animation = text.animate([{ height: `${from}px` }, { height: `${to}px` }], {
      duration: readDurationMs(TOGGLE_DURATION_TOKEN),
      easing: readToken(TOGGLE_EASING_TOKEN),
      // Mantiene la altura final hasta que React aplique el recorte; si no, al recoger
      // se ve un fotograma con el texto completo (parpadeo).
      fill: 'forwards',
    });
    animationRef.current = animation;
    animation.onfinish = () => setAnimating(false);
    // Si se pulsa otra vez a mitad, la siguiente animación arranca desde la altura en la que iba esta.
    return () => {
      animation.onfinish = null;
      animation.cancel();
    };
  }, [expanded]);

  // Ya con el recorte aplicado (antes de pintar), se suelta la altura fijada por la animación.
  useLayoutEffect(() => {
    if (animating) return;
    animationRef.current?.cancel();
    animationRef.current = null;
  }, [animating]);

  const toggle = () => {
    const text = quoteRef.current?.firstElementChild as HTMLElement | null | undefined;
    if (text && !reducedMotion && typeof text.animate === 'function') {
      fromHeight.current = text.offsetHeight;
      setAnimating(true);
    }
    setExpanded((value) => !value);
  };
  const age = getReviewAge(review.publicadaEn, now);

  return (
    <li className={styles.reviewCard}>
      <article className={styles.article}>
        <div className={styles.top}>
          <StarRating value={review.puntuacion} label={intl.formatMessage({ id: REVIEW_CARD_MESSAGES.rating }, { rating: review.puntuacion })} />
          <Icon name={IconName.GOOGLE} size={IconSize.S} label={intl.formatMessage({ id: REVIEW_CARD_MESSAGES.google })} className={styles.google} />
        </div>
        <blockquote ref={quoteRef} className={styles.quote}>
          <Text id={textId} variant={TypographyVariant.QUOTE} className={[styles.text, !expanded && !animating && styles.clamped, animating && styles.animating].filter(Boolean).join(' ')}>
            {intl.formatMessage({ id: REVIEW_CARD_MESSAGES.quote }, { text: review.texto })}
          </Text>
        </blockquote>
        {/* El hueco del botón se reserva siempre para que todas las cards cerradas midan lo mismo. */}
        <div className={styles.toggleSlot}>
          {long && (
            <Button
              variant={ButtonVariant.LINK}
              size={ButtonSize.S}
              aria-expanded={expanded}
              aria-controls={textId}
              onClick={toggle}
              className={styles.toggle}
            >
              {intl.formatMessage({ id: expanded ? REVIEW_CARD_MESSAGES.less : REVIEW_CARD_MESSAGES.more })}
            </Button>
          )}
        </div>
        <div className={styles.footer}>
          <Avatar name={review.autor} tone={tone} />
          <span className={styles.author}>
            <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.BODY_S} weight={TypographyWeight.SEMIBOLD} className={styles.name}>
              {review.autor}
            </Text>
            <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.CAPTION} tone={TypographyTone.SECONDARY}>
              {intl.formatRelativeTime(age.value, age.unit, { numeric: age.value === 0 ? 'auto' : 'always' })}
            </Text>
          </span>
        </div>
      </article>
    </li>
  );
};
