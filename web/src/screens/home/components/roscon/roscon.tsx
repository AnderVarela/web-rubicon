import { useIntl } from 'react-intl';
import { Button, IconPosition } from '@components/button';
import { Icon, IconName, IconSize } from '@components/icon';
import { Reveal } from '@components/reveal';
import { Section } from '@components/section';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import { CONTENT, type Roscones } from '@/content';
import { SectionId } from '@screens/components/section-nav';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './roscon.module.css';
import { ROSCON_FILLINGS_ID, ROSCON_MESSAGES, ROSCON_SIZES_ID, ROSCON_TITLE_ID } from './roscon.const';
import { getRingStyle } from './roscon.helper';

export interface RosconProps {
  roscones: Roscones;
}

// Sección de temporada. La muestra u oculta «roscones.visible» en web.json.
export const Roscon = ({ roscones }: RosconProps) => {
  const { formatMessage } = useIntl();

  return (
    <Section id={SectionId.ROSCON} skip={<SectionSkip id={SectionId.ROSCON} />} labelledBy={ROSCON_TITLE_ID} className={styles.roscon}>
      <Reveal className={styles.card}>
        <div className={styles.copy}>
          <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} id={ROSCON_TITLE_ID}>
            {roscones.titulo}
          </Text>
          <Text variant={TypographyVariant.LEAD} className={styles.text}>
            {roscones.texto}
          </Text>
          <Button href={CONTENT.contacto.urlComoLlegar} external icon={IconName.MAP_PIN} iconPosition={IconPosition.START} className={styles.directions}>
            {formatMessage({ id: ROSCON_MESSAGES.directions })}
          </Button>
          <Text variant={TypographyVariant.BODY_S} className={styles.note}>
            <Icon name={IconName.CLOCK} size={IconSize.S} />
            {roscones.nota}
          </Text>
        </div>
        <div className={styles.panel}>
          <div>
            <Text
              kind={TypographyKinds.H3}
              variant={TypographyVariant.BODY_S}
              tone={TypographyTone.SECONDARY}
              weight={TypographyWeight.SEMIBOLD}
              id={ROSCON_SIZES_ID}
              className={styles.panelTitle}
            >
              {formatMessage({ id: ROSCON_MESSAGES.sizes })}
            </Text>
            <ul aria-labelledby={ROSCON_SIZES_ID} className={styles.sizes}>
              {roscones.tamanos.map((size, index) => (
                <li key={size} className={styles.size}>
                  <span aria-hidden="true" className={styles.ring} style={getRingStyle(index)} />
                  {size}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Text
              kind={TypographyKinds.H3}
              variant={TypographyVariant.BODY_S}
              tone={TypographyTone.SECONDARY}
              weight={TypographyWeight.SEMIBOLD}
              id={ROSCON_FILLINGS_ID}
              className={styles.panelTitle}
            >
              {formatMessage({ id: ROSCON_MESSAGES.fillings })}
            </Text>
            <ul aria-labelledby={ROSCON_FILLINGS_ID} className={styles.fillings}>
              {roscones.rellenos.map((filling) => (
                <li key={filling} className={styles.filling}>
                  {filling}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};
