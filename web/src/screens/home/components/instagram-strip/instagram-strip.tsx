import { useIntl } from 'react-intl';
import { Button, IconPosition, getExternalLinkProps } from '@components/button';
import { IconName, IconSize } from '@components/icon';
import { IconButton, IconButtonSize, IconButtonVariant } from '@components/icon-button';
import { Photo, PhotoRatio, PhotoTone } from '@components/photo';
import { Reveal } from '@components/reveal';
import { ScrollRow } from '@components/scroll-row';
import { Section, SectionTone } from '@components/section';
import { Text, TypographyKinds, TypographyVariant } from '@components/text';
import { CONTENT, getSocialHandle, resolvePhoto } from '@/content';
import { SectionId } from '@screens/components/section-nav';
import { getConfiguredNetworks } from '@screens/components/social-links';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './instagram-strip.module.css';
import { INSTAGRAM_MESSAGES, INSTAGRAM_TITLE_ID, STORY_PHOTO_SIZES } from './instagram-strip.const';

// Fotos propias que enlazan a Instagram. No se incrusta nada de la red social: sin sus cookies ni su código.
export const InstagramStrip = () => {
  const { formatMessage, formatList } = useIntl();
  const { redes } = CONTENT.contacto;
  if (!redes.instagram) return null;

  const handle = getSocialHandle(redes.instagram);
  const networks = getConfiguredNetworks(redes);
  const photos = CONTENT.instagram.fotos.flatMap(({ foto, descripcion }) => {
    const photo = resolvePhoto(foto);
    return photo ? [{ photo, description: descripcion }] : [];
  });

  return (
    <Section id={SectionId.INSTAGRAM} skip={<SectionSkip id={SectionId.INSTAGRAM} />} labelledBy={INSTAGRAM_TITLE_ID} tone={SectionTone.ROSE} className={styles.instagram} containerClassName={styles.grid}>
      <Reveal className={styles.copy}>
        <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} id={INSTAGRAM_TITLE_ID}>
          {formatMessage({ id: INSTAGRAM_MESSAGES.title })}
        </Text>
        <Text variant={TypographyVariant.LEAD} className={styles.text}>
          {formatMessage({ id: INSTAGRAM_MESSAGES.text }, { networks: formatList(networks.map(({ name }) => name)) })}
        </Text>
        <div className={styles.actions}>
          <Button
            href={redes.instagram}
            external
            icon={IconName.INSTAGRAM}
            iconPosition={IconPosition.START}
            aria-label={formatMessage({ id: INSTAGRAM_MESSAGES.profile }, { handle })}
          >
            {handle}
          </Button>
          {networks
            .filter(({ id }) => id !== 'instagram')
            .map((network) => (
              <IconButton
                key={network.id}
                icon={network.icon}
                label={formatMessage({ id: network.messageId })}
                href={network.url}
                external
                variant={IconButtonVariant.OUTLINE}
                size={IconButtonSize.L}
                iconSize={IconSize.L}
              />
            ))}
        </div>
      </Reveal>
      {photos.length > 0 && (
        <Reveal delay={80} className={styles.strip}>
          <ScrollRow role="group" label={formatMessage({ id: INSTAGRAM_MESSAGES.photos })}>
            {photos.map(({ photo, description }) => (
              <a
                key={photo.src}
                href={redes.instagram}
                aria-label={formatMessage({ id: INSTAGRAM_MESSAGES.photo }, { description })}
                className={styles.story}
                {...getExternalLinkProps(true)}
              >
                <Photo
                  src={photo.src}
                  sources={photo.sources}
                  preview={photo.preview}
                  sizes={STORY_PHOTO_SIZES}
                  alt={description}
                  ratio={PhotoRatio.STORY}
                  tone={PhotoTone.DARK}
                  className={styles.photo}
                />
              </a>
            ))}
          </ScrollRow>
        </Reveal>
      )}
    </Section>
  );
};
