import { useIntl } from 'react-intl';
import { Button, ButtonVariant } from '@components/button';
import { renderEmphasis } from '@components/emphasis';
import { IconName } from '@components/icon';
import { Photo, PhotoRatio, PhotoTone, toPhotoSources } from '@components/photo';
import { Section } from '@components/section';
import { Text, TypographyKinds, TypographyVariant } from '@components/text';
import paneraPhoto from '@/assets/photos/panera.jpg?w=320;480;640;800;1070&format=avif;webp;jpg&as=picture';
import { CONTENT } from '@/content';
import { Seal, SealTone } from '@screens/components/seal';
import { SectionId, getSectionHref } from '@screens/components/section-nav';
import { HeroFacts } from '@screens/home/components/hero-facts';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './hero.module.css';
import { HERO_MESSAGES, HERO_PHOTO_SIZES, HERO_TITLE_ID } from './hero.const';

export const Hero = () => {
  const { formatMessage } = useIntl();
  const { portada, contacto } = CONTENT;

  return (
    <Section id={SectionId.HOME} skip={<SectionSkip id={SectionId.HOME} />} labelledBy={HERO_TITLE_ID} className={styles.hero} containerClassName={styles.grid}>
      <div className={styles.copy}>
        <Text kind={TypographyKinds.H1} variant={TypographyVariant.HERO} id={HERO_TITLE_ID}>
          {formatMessage({ id: HERO_MESSAGES.title }, { em: renderEmphasis })}
        </Text>
        <Text variant={TypographyVariant.LEAD} className={styles.intro}>
          {formatMessage({ id: HERO_MESSAGES.intro })}
        </Text>
        <div className={styles.actions}>
          <Button href={getSectionHref(SectionId.BREAD, true)} icon={IconName.ARROW_DOWN}>
            {formatMessage({ id: HERO_MESSAGES.ctaCatalog })}
          </Button>
          <Button href={contacto.urlComoLlegar} external variant={ButtonVariant.SECONDARY}>
            {formatMessage({ id: HERO_MESSAGES.ctaDirections })}
          </Button>
        </div>
        <HeroFacts className={styles.facts} />
      </div>
      <figure className={styles.figure}>
        <a href={getSectionHref(SectionId.BREAD, true)} aria-label={formatMessage({ id: HERO_MESSAGES.photoLink })} className={styles.frame}>
          <span className={styles.window}>
            <Photo
              src={paneraPhoto.img.src}
              sources={toPhotoSources(paneraPhoto.sources)}
              sizes={HERO_PHOTO_SIZES}
              priority
              alt=""
              ratio={PhotoRatio.FILL}
              tone={PhotoTone.DARK}
            />
          </span>
        </a>
        <Seal line={portada.linea} tone={SealTone.INK} className={styles.seal} />
      </figure>
    </Section>
  );
};
