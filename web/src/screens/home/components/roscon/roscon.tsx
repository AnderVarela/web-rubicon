import { Emphasis } from '@components/emphasis';
import { Icon, IconName, IconSize } from '@components/icon';
import { Reveal } from '@components/reveal';
import { Section } from '@components/section';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import type { Roscones } from '@/content';
import { SectionId } from '@screens/components/section-nav';
import { RosconBuilder } from '@screens/home/components/roscon-builder';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './roscon.module.css';
import { ROSCON_TITLE_ID } from './roscon.const';

export interface RosconProps {
  roscones: Roscones;
}

// Sección de temporada. La muestra u oculta «roscones.visible» en web.json.
export const Roscon = ({ roscones }: RosconProps) => (
  <Section id={SectionId.ROSCON} skip={<SectionSkip id={SectionId.ROSCON} />} labelledBy={ROSCON_TITLE_ID} className={styles.roscon}>
    <Reveal className={styles.card}>
      <div className={styles.copy}>
        <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} id={ROSCON_TITLE_ID}>
          {roscones.titulo} <Emphasis>{roscones.tituloDestacado}</Emphasis>
        </Text>
        <Text variant={TypographyVariant.LEAD} className={styles.text}>
          {roscones.texto}
        </Text>
        <ul className={styles.points}>
          <li className={styles.point}>
            <span className={styles.number}>{roscones.tamanos.length}</span> {roscones.textoTamanos}
          </li>
          <li className={styles.point}>
            <span className={styles.number}>{roscones.rellenos.length}</span> {roscones.textoRellenos}
          </li>
          <li className={styles.point}>
            <span className={styles.icon}>
              <Icon name={IconName.CALENDAR} size={IconSize.L} />
            </span>
            <div>
              {roscones.textoReserva}
              {roscones.notaReserva && (
                <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY}>
                  {roscones.notaReserva}
                </Text>
              )}
            </div>
          </li>
        </ul>
      </div>
      <div className={styles.builder}>
        <RosconBuilder tamanos={roscones.tamanos} rellenos={roscones.rellenos} />
      </div>
      <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY} className={styles.note}>
        <Icon name={IconName.CLOCK} size={IconSize.S} />
        {roscones.nota}
      </Text>
    </Reveal>
  </Section>
);
