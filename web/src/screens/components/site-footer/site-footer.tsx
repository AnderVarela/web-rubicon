import { useIntl } from 'react-intl';
import { Button, ButtonSize, ButtonVariant } from '@components/button';
import { Container } from '@components/container';
import { Logo, LogoTone, LogoVariant } from '@components/logo';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT, formatPhone } from '@/content';
import { useNow } from '@hooks/use-now';
import { LegalNav } from '@screens/components/legal-nav';
import { OpeningHours, OpeningHoursVariant } from '@screens/components/opening-hours';
import { SectionNav, SectionNavVariant } from '@screens/components/section-nav';
import { SocialLinks } from '@screens/components/social-links';
import styles from './site-footer.module.css';
import { SITE_FOOTER_ID, SITE_FOOTER_MESSAGES } from './site-footer.const';

export interface SiteFooterProps {
  fromHome?: boolean;
}

export const SiteFooter = ({ fromHome = true }: SiteFooterProps) => {
  const { formatMessage } = useIntl();
  const year = useNow().getFullYear();
  const { contacto } = CONTENT;

  return (
    <footer id={SITE_FOOTER_ID} className={styles.siteFooter}>
      <Container>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Logo variant={LogoVariant.WORDMARK_SLOGAN} tone={LogoTone.INVERSE} label={formatMessage({ id: SITE_FOOTER_MESSAGES.brand })} className={styles.logo} />
            <Text variant={TypographyVariant.BODY_MS} tone={TypographyTone.INVERSE_SOFT} className={styles.description}>
              {formatMessage({ id: SITE_FOOTER_MESSAGES.description }, { address: contacto.direccion, town: contacto.localidad })}
            </Text>
          </div>
          <div>
            <Text kind={TypographyKinds.H2} variant={TypographyVariant.TITLE_XS} tone={TypographyTone.INVERSE_ACCENT} className={styles.columnTitle}>
              {formatMessage({ id: SITE_FOOTER_MESSAGES.visit })}
            </Text>
            <Text variant={TypographyVariant.BODY_MS} tone={TypographyTone.INVERSE} className={styles.address}>
              {contacto.direccion}
              <br />
              {contacto.localidad}
            </Text>
            <OpeningHours variant={OpeningHoursVariant.SUMMARY} />
          </div>
          <div>
            <Text kind={TypographyKinds.H2} variant={TypographyVariant.TITLE_XS} tone={TypographyTone.INVERSE_ACCENT} className={styles.columnTitle}>
              {formatMessage({ id: SITE_FOOTER_MESSAGES.contact })}
            </Text>
            <ul className={styles.links}>
              <li>
                <Button href={contacto.telefono.enlace} variant={ButtonVariant.PLAIN_INVERSE} size={ButtonSize.S}>
                  {formatPhone(contacto.telefono.texto)}
                </Button>
              </li>
              <li>
                <Button href={contacto.whatsapp.enlace} external variant={ButtonVariant.PLAIN_INVERSE} size={ButtonSize.S}>
                  {formatMessage({ id: SITE_FOOTER_MESSAGES.whatsapp })}
                </Button>
              </li>
              {contacto.email && (
                <li>
                  <Button href={`mailto:${contacto.email}`} variant={ButtonVariant.PLAIN_INVERSE} size={ButtonSize.S} className={styles.email}>
                    {contacto.email}
                  </Button>
                </li>
              )}
            </ul>
          </div>
          <div>
            <Text kind={TypographyKinds.H2} variant={TypographyVariant.TITLE_XS} tone={TypographyTone.INVERSE_ACCENT} className={styles.columnTitle}>
              {formatMessage({ id: SITE_FOOTER_MESSAGES.follow })}
            </Text>
            <SocialLinks />
            <div className={styles.sections}>
              <SectionNav variant={SectionNavVariant.FOOTER} fromHome={fromHome} labelId={SITE_FOOTER_MESSAGES.sections} />
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.INVERSE_MUTED}>
            {formatMessage({ id: SITE_FOOTER_MESSAGES.copyright }, { year })}
          </Text>
          <LegalNav />
        </div>
      </Container>
    </footer>
  );
};
