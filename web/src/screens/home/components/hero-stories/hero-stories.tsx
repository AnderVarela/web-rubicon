import { useEffect, useMemo, useRef, useState, type FocusEvent } from 'react';
import { useIntl } from 'react-intl';
import { Button, ButtonSize, getExternalLinkProps } from '@components/button';
import { renderEmphasis } from '@components/emphasis';
import { Icon, IconName, IconSize } from '@components/icon';
import { Logo, LogoAlign, LogoTone, LogoVariant } from '@components/logo';
import { Photo, PhotoRatio, PhotoTone } from '@components/photo';
import { VisuallyHidden } from '@components/visually-hidden';
import { CONTENT, findPalmeritas, getSocialHandle, type Producto } from '@/content';
import { useReducedMotion } from '@hooks/use-reduced-motion';
import { SectionId, getSectionHref } from '@screens/components/section-nav';
import styles from './hero-stories.module.css';
import { HERO_STORIES_MESSAGES, LONG_PRESS_MS, STORY_PHOTO_SIZES, STORY_PRODUCT_IDS } from './hero-stories.const';
import { getStories, isNearby, wrapIndex } from './hero-stories.helper';
import { getStoryPhoto } from './hero-stories.photos';

export interface HeroStoriesProps {
  onOpenProduct: (product: Producto) => void;
  className?: string;
}

// Palmeritas en formato historia: pasan solas y, al final, una invita a verlas todas.
// La barra de arriba marca el tiempo con una animación CSS; cuando termina, se pasa a la siguiente.
export const HeroStories = ({ onOpenProduct, className }: HeroStoriesProps) => {
  const { formatMessage } = useIntl();
  const playerRef = useRef<HTMLDivElement>(null);
  const pressedAt = useRef(0);
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const palmeritas = findPalmeritas(CONTENT.catalogo);
  const stories = useMemo(() => getStories(STORY_PRODUCT_IDS, palmeritas, getStoryPhoto), [palmeritas]);
  const empty = stories.length === 0;

  useEffect(() => {
    if (empty || !playerRef.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(playerRef.current);
    return () => observer.disconnect();
  }, [empty]);

  if (empty || !palmeritas) return null;

  const { instagram } = CONTENT.contacto.redes;
  const count = stories.length + 1;
  const story = index < stories.length ? stories[index] : null;
  const stopped = paused || held || focused || !inView;
  const move = (step: number) => setIndex((current) => wrapIndex(current + step, count));

  const press = () => {
    pressedAt.current = performance.now();
    setHeld(true);
  };
  const release = () => setHeld(false);
  const tap = (step: number) => {
    const longPress = pressedAt.current > 0 && performance.now() - pressedAt.current > LONG_PRESS_MS;
    pressedAt.current = 0;
    if (!longPress) move(step);
  };
  const pressProps = { onPointerDown: press, onPointerUp: release, onPointerCancel: release, onPointerLeave: release };

  // Con el teclado dentro no cambia sola: el botón «Ver ficha» sería cada vez de otra palmerita.
  const handleFocus = ({ target }: FocusEvent) => setFocused(target.matches(':focus-visible'));

  return (
    <div
      ref={playerRef}
      role="region"
      aria-roledescription={formatMessage({ id: HERO_STORIES_MESSAGES.role })}
      aria-label={formatMessage({ id: HERO_STORIES_MESSAGES.label })}
      className={[styles.heroStories, stopped && styles.stopped, !story && styles.onLight, reducedMotion && styles.still, className].filter(Boolean).join(' ')}
      onFocus={handleFocus}
      onBlur={() => setFocused(false)}
    >
      <div aria-hidden="true" className={styles.media}>
        {stories.map(({ product, photo }, position) =>
          isNearby(position, index, count) ? (
            <span key={product.id} className={[styles.slide, position === index && styles.active].filter(Boolean).join(' ')}>
              <Photo
                src={photo.src}
                sources={photo.sources}
                preview={photo.preview}
                sizes={STORY_PHOTO_SIZES}
                alt=""
                priority={position === 0}
                eager
                ratio={PhotoRatio.FILL}
                tone={PhotoTone.DARK}
              />
            </span>
          ) : null,
        )}
        {!story && <span className={styles.endBackground} />}
      </div>

      <button
        type="button"
        aria-label={formatMessage({ id: HERO_STORIES_MESSAGES.previous })}
        className={[styles.tap, styles.previous].join(' ')}
        onClick={() => tap(-1)}
        {...pressProps}
      />
      <button
        type="button"
        aria-label={formatMessage({ id: HERO_STORIES_MESSAGES.next })}
        className={[styles.tap, styles.next].join(' ')}
        onClick={() => tap(1)}
        {...pressProps}
      />

      <div className={styles.top}>
        <div aria-hidden="true" className={styles.segments} onAnimationEnd={() => !reducedMotion && move(1)}>
          {Array.from({ length: count }, (_, position) => (
            <span key={position} className={styles.segment}>
              <span
                className={[
                  styles.progress,
                  position < index && styles.done,
                  position === index && styles.current,
                  position === count - 1 && styles.last,
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </span>
          ))}
        </div>
        <div className={styles.head}>
          <span aria-hidden="true" className={styles.avatar}>
            <Logo variant={LogoVariant.SYMBOL} tone={LogoTone.INHERIT} align={LogoAlign.CENTER} className={styles.symbol} />
          </span>
          <span className={styles.account}>
            {instagram && <span className={styles.handle}>{getSocialHandle(instagram).slice(1)}</span>}
            <span className={styles.tag}>{formatMessage({ id: HERO_STORIES_MESSAGES.tag })}</span>
          </span>
          {!reducedMotion && (
            <button
              type="button"
              aria-label={formatMessage({ id: paused ? HERO_STORIES_MESSAGES.play : HERO_STORIES_MESSAGES.pause })}
              className={styles.pause}
              onClick={() => setPaused(!paused)}
            >
              <Icon name={paused ? IconName.PLAY : IconName.PAUSE} size={IconSize.S} />
            </button>
          )}
        </div>
      </div>

      {/* Mientras pasan solas no se anuncian; al moverlas a mano, sí. */}
      <div aria-live={reducedMotion || paused || focused ? 'polite' : 'off'} aria-atomic="true">
        <VisuallyHidden>{formatMessage({ id: HERO_STORIES_MESSAGES.position }, { position: index + 1, count })}</VisuallyHidden>
        {story ? (
          <div className={styles.info}>
            {story.family && <span className={styles.family}>{story.family}</span>}
            <span className={styles.name}>{story.product.nombre}</span>
            <span className={styles.actions}>
              <button
                type="button"
                aria-label={formatMessage({ id: HERO_STORIES_MESSAGES.openLabel }, { product: story.product.nombreCompleto })}
                className={styles.open}
                onClick={() => onOpenProduct(story.product)}
              >
                {formatMessage({ id: HERO_STORIES_MESSAGES.open })}
                <Icon name={IconName.ARROW_RIGHT} size={IconSize.S} />
              </button>
              {instagram && (
                <a href={instagram} className={styles.instagram} {...getExternalLinkProps(true)}>
                  <Icon name={IconName.INSTAGRAM} size={IconSize.XS} />
                  {formatMessage({ id: HERO_STORIES_MESSAGES.instagram })}
                </a>
              )}
            </span>
          </div>
        ) : (
          <div className={styles.end}>
            <span className={styles.endCount}>{formatMessage({ id: HERO_STORIES_MESSAGES.count }, { count: palmeritas.productos.length })}</span>
            <span className={styles.endTitle}>{formatMessage({ id: HERO_STORIES_MESSAGES.endTitle }, { em: renderEmphasis })}</span>
            <Button
              href={getSectionHref(SectionId.PALMERITAS, true)}
              size={ButtonSize.L}
              icon={IconName.ARROW_RIGHT}
              iconSize={IconSize.S}
              className={styles.endButton}
            >
              {formatMessage({ id: HERO_STORIES_MESSAGES.endAll })}
            </Button>
            {instagram && (
              <a href={instagram} className={styles.endInstagram} {...getExternalLinkProps(true)}>
                <Icon name={IconName.INSTAGRAM} size={IconSize.XS} />
                {formatMessage({ id: HERO_STORIES_MESSAGES.endInstagram })}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
