import { useId, useState } from 'react';
import { useIntl } from 'react-intl';
import { Button, ButtonVariant, IconPosition } from '@components/button';
import { IconName } from '@components/icon';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import { CONTENT, type Roscones } from '@/content';
import { RosconInside, RosconOutside } from '@screens/home/components/roscon-drawing';
import styles from './roscon-builder.module.css';
import {
  DEFAULT_FILLING_INDEX,
  DEFAULT_SIZE_INDEX,
  ROSCON_BUILDER_MESSAGES,
  ROSCON_FILLINGS_ID,
  ROSCON_SIZES_ID,
} from './roscon-builder.const';
import { getDefaultIndex, getEdgeColor, getRingStyle, getScale, getSwatch } from './roscon-builder.helper';

export type RosconBuilderProps = Pick<Roscones, 'tamanos' | 'rellenos'>;

// Se elige tamaño y relleno y los dibujos enseñan cómo queda. No es un pedido: se compra en la tienda.
export const RosconBuilder = ({ tamanos, rellenos }: RosconBuilderProps) => {
  const { formatMessage } = useIntl();
  const id = useId();
  const [sizeIndex, setSizeIndex] = useState(() => getDefaultIndex(DEFAULT_SIZE_INDEX, tamanos.length));
  const [fillingIndex, setFillingIndex] = useState(() => getDefaultIndex(DEFAULT_FILLING_INDEX, rellenos.length));
  const size = tamanos[sizeIndex];
  const filling = rellenos[fillingIndex];

  return (
    <div className={styles.builder}>
      <div className={styles.stage}>
        <figure className={styles.figure}>
          <div className={styles.art}>
            <RosconOutside
              label={formatMessage({ id: ROSCON_BUILDER_MESSAGES.outsideAlt[size.forma] })}
              shape={size.forma}
              scale={getScale(sizeIndex, tamanos.length)}
              edgeColor={getEdgeColor(filling.capas)}
            />
          </div>
          <figcaption className={styles.caption}>{formatMessage({ id: ROSCON_BUILDER_MESSAGES.outside })}</figcaption>
        </figure>
        <figure className={styles.figure}>
          <div className={styles.art}>
            <RosconInside
              label={formatMessage({ id: ROSCON_BUILDER_MESSAGES.insideAlt }, { filling: filling.nombre })}
              layers={filling.capas}
            />
          </div>
          <figcaption className={styles.caption}>{formatMessage({ id: ROSCON_BUILDER_MESSAGES.inside })}</figcaption>
        </figure>
      </div>

      <div>
        <div className={styles.label}>
          <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.SECONDARY} weight={TypographyWeight.SEMIBOLD} id={ROSCON_SIZES_ID}>
            {formatMessage({ id: ROSCON_BUILDER_MESSAGES.sizes })}
          </Text>
        </div>
        <div role="radiogroup" aria-labelledby={ROSCON_SIZES_ID} className={styles.sizes}>
          {tamanos.map(({ nombre }, index) => (
            <label key={nombre} className={styles.size}>
              <input
                type="radio"
                name={`${id}-tamano`}
                checked={index === sizeIndex}
                onChange={() => setSizeIndex(index)}
                className={styles.input}
              />
              <span aria-hidden="true" className={styles.ring} style={getRingStyle(index, tamanos.length)} />
              {nombre}
            </label>
          ))}
        </div>
      </div>

      <div>
        <div className={styles.label}>
          <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.SECONDARY} weight={TypographyWeight.SEMIBOLD} id={ROSCON_FILLINGS_ID}>
            {formatMessage({ id: ROSCON_BUILDER_MESSAGES.fillings })}
          </Text>
          <span aria-hidden="true" className={styles.chosen}>
            {filling.nombre}
          </span>
        </div>
        <div role="radiogroup" aria-labelledby={ROSCON_FILLINGS_ID} className={styles.fillings}>
          {rellenos.map(({ nombre, capas }, index) => (
            <label key={nombre} title={nombre} className={styles.filling}>
              <input
                type="radio"
                name={`${id}-relleno`}
                aria-label={nombre}
                checked={index === fillingIndex}
                onChange={() => setFillingIndex(index)}
                className={styles.input}
              />
              <span aria-hidden="true" className={styles.swatch} style={{ background: getSwatch(capas) }} />
            </label>
          ))}
        </div>
      </div>

      <div className={styles.summary}>
        <div className={styles.result}>
          <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.INVERSE_MUTED}>
            {formatMessage({ id: ROSCON_BUILDER_MESSAGES.yours })}
          </Text>
          <Text kind={TypographyKinds.P} variant={TypographyVariant.TITLE_M} tone={TypographyTone.INVERSE} className={styles.choice}>
            <span aria-live="polite">{formatMessage({ id: ROSCON_BUILDER_MESSAGES.summary }, { size: size.nombre, filling: filling.nombre })}</span>
          </Text>
          <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.INVERSE_MUTED}>
            {formatMessage({ id: ROSCON_BUILDER_MESSAGES.order })}
          </Text>
        </div>
        <Button
          href={CONTENT.contacto.urlComoLlegar}
          external
          variant={ButtonVariant.INVERSE}
          icon={IconName.MAP_PIN}
          iconPosition={IconPosition.START}
          className={styles.directions}
        >
          {formatMessage({ id: ROSCON_BUILDER_MESSAGES.directions })}
        </Button>
      </div>
    </div>
  );
};
