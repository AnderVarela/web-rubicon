import { useIntl } from 'react-intl';
import { ActionTile, ActionTileVariant } from '@components/action-tile';
import { Button, ButtonSize, ButtonVariant } from '@components/button';
import { Icon, IconName, IconTone } from '@components/icon';
import { Reveal } from '@components/reveal';
import { Section, SectionTone } from '@components/section';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT, formatPhone } from '@/content';
import { OpeningHours } from '@screens/components/opening-hours';
import { SectionId } from '@screens/components/section-nav';
import { StoreStatus } from '@screens/components/store-status';
import { Faq } from '@screens/home/components/faq';
import { MapEmbed } from '@screens/home/components/map-embed';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './visit.module.css';
import { VISIT_MESSAGES, VISIT_TITLE_ID } from './visit.const';

export const Visit = () => {
  const { formatMessage } = useIntl();
  const { contacto } = CONTENT;

  return (
    <Section id={SectionId.VISIT} skip={<SectionSkip id={SectionId.VISIT} />} labelledBy={VISIT_TITLE_ID} tone={SectionTone.SUBTLE}>
      <Reveal>
        <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} id={VISIT_TITLE_ID} className={styles.title}>
          {formatMessage({ id: VISIT_MESSAGES.title })}
        </Text>
      </Reveal>
      <div className={styles.grid}>
        <Reveal delay={60} className={styles.info}>
          <div>
            <Text className={styles.address}>
              {contacto.direccion}
              <br />
              {contacto.localidad}
            </Text>
            <StoreStatus className={styles.status} />
          </div>
          <div>
            <div className={styles.tiles}>
              <ActionTile
                href={contacto.telefono.enlace}
                icon={IconName.PHONE}
                label={formatMessage({ id: VISIT_MESSAGES.call })}
                subtitle={formatPhone(contacto.telefono.texto)}
              />
              <ActionTile
                href={contacto.whatsapp.enlace}
                icon={IconName.WHATSAPP}
                iconTone={IconTone.WHATSAPP}
                label={formatMessage({ id: VISIT_MESSAGES.whatsapp })}
                subtitle={formatMessage({ id: VISIT_MESSAGES.whatsappNote })}
                external
              />
              <ActionTile
                href={contacto.urlComoLlegar}
                icon={IconName.MAP_PIN}
                label={formatMessage({ id: VISIT_MESSAGES.directions })}
                subtitle={formatMessage({ id: VISIT_MESSAGES.directionsNote })}
                variant={ActionTileVariant.INVERSE}
                external
              />
            </div>
            <Text variant={TypographyVariant.BODY_MS} className={styles.reserve}>
              <Icon name={IconName.CALENDAR} tone={IconTone.ACCENT} />
              {formatMessage({ id: VISIT_MESSAGES.reserve })}
            </Text>
          </div>
          <div>
            <OpeningHours />
            {contacto.email && (
              <div className={styles.email}>
                <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY}>
                  {formatMessage({ id: VISIT_MESSAGES.email })}
                </Text>
                <Button href={`mailto:${contacto.email}`} variant={ButtonVariant.LINK} size={ButtonSize.S} className={styles.emailLink}>
                  {contacto.email}
                </Button>
              </div>
            )}
          </div>
        </Reveal>
        <div className={styles.map}>
          <MapEmbed />
        </div>
      </div>
      <Reveal className={styles.faq}>
        <Faq />
      </Reveal>
    </Section>
  );
};
