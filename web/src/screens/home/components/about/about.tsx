import { useIntl } from 'react-intl';
import { renderEmphasis } from '@components/emphasis';
import { Reveal } from '@components/reveal';
import { ScrollRow } from '@components/scroll-row';
import { Section, SectionTone } from '@components/section';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT } from '@/content';
import { MEDIA_TABLET, useMediaQuery } from '@hooks/use-media-query';
import { SectionId } from '@screens/components/section-nav';
import { TeamCard } from '@screens/home/components/team-card';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './about.module.css';
import { ABOUT_MESSAGES, ABOUT_TITLE_ID } from './about.const';

export const About = () => {
  const { formatMessage } = useIntl();
  const tablet = useMediaQuery(MEDIA_TABLET);
  const { equipo } = CONTENT;
  const count = String(equipo.length);

  return (
    <Section id={SectionId.ABOUT} skip={<SectionSkip id={SectionId.ABOUT} />} labelledBy={ABOUT_TITLE_ID} tone={SectionTone.SUBTLE} className={styles.about}>
      <Reveal className={styles.intro}>
        <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} id={ABOUT_TITLE_ID}>
          {equipo.length
            ? formatMessage({ id: ABOUT_MESSAGES.title }, { count, em: renderEmphasis })
            : formatMessage({ id: ABOUT_MESSAGES.titleNoTeam }, { em: renderEmphasis })}
        </Text>
        <div className={styles.copy}>
          <Text variant={TypographyVariant.BODY_LEAD}>{formatMessage({ id: ABOUT_MESSAGES.p1 })}</Text>
          {equipo.length > 0 && <Text variant={TypographyVariant.BODY_LEAD}>{formatMessage({ id: ABOUT_MESSAGES.p2 }, { count })}</Text>}
        </div>
      </Reveal>
      {equipo.length > 0 && (
        <Reveal delay={60} className={styles.team}>
          <ScrollRow role="list" label={formatMessage({ id: ABOUT_MESSAGES.team })} focusable={!tablet}>
            {equipo.map((person, index) => (
              <TeamCard key={person.id} person={person} index={index} />
            ))}
          </ScrollRow>
        </Reveal>
      )}
      <Reveal>
        <Text tone={TypographyTone.ACCENT} className={styles.closing}>
          {formatMessage({ id: ABOUT_MESSAGES.closing })}
        </Text>
      </Reveal>
    </Section>
  );
};
