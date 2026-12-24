import { useIntl } from 'react-intl';
import { Button, ButtonVariant } from '@components/button';
import { renderEmphasis } from '@components/emphasis';
import { IconName } from '@components/icon';
import { Section } from '@components/section';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT, findPalmeritas } from '@/content';
import { MEDIA_DESKTOP, useMediaQuery } from '@hooks/use-media-query';
import { SectionId, getSectionHref } from '@screens/components/section-nav';
import { HeroChips } from '@screens/home/components/hero-chips';
import { HeroFacts } from '@screens/home/components/hero-facts';
import { HeroStories, type HeroStoriesProps } from '@screens/home/components/hero-stories';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './hero.module.css';
import { HERO_MESSAGES, HERO_TITLE_ID } from './hero.const';

export type HeroProps = Pick<HeroStoriesProps, 'onOpenProduct'>;

export const Hero = ({ onOpenProduct }: HeroProps) => {
  const { formatMessage } = useIntl();
  // Los datos de la tienda van bajo el texto en escritorio y tras las historias en el resto:
  // se pintan en su sitio para que el teclado y el lector de pantalla sigan el orden que se ve.
  const desktop = useMediaQuery(MEDIA_DESKTOP);

  return (
    <Section
      id={SectionId.HOME}
      skip={<SectionSkip id={SectionId.HOME} />}
      labelledBy={HERO_TITLE_ID}
      className={styles.hero}
      containerClassName={styles.grid}
    >
      <div className={styles.copy}>
        <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.ACCENT} className={styles.overline}>
          {formatMessage({ id: HERO_MESSAGES.overline })}
        </Text>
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
          <Button href={CONTENT.contacto.urlComoLlegar} external variant={ButtonVariant.SECONDARY}>
            {formatMessage({ id: HERO_MESSAGES.ctaDirections })}
          </Button>
        </div>
        {desktop && <HeroFacts className={styles.facts} />}
      </div>
      {findPalmeritas(CONTENT.catalogo) && (
        <div className={styles.stage}>
          <HeroStories onOpenProduct={onOpenProduct} />
          <HeroChips />
        </div>
      )}
      {!desktop && <HeroFacts />}
    </Section>
  );
};
