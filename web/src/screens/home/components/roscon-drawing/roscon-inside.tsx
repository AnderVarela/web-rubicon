import { useId, type CSSProperties } from 'react';
import type { CapaRoscon } from '@/content';
import styles from './roscon-drawing.module.css';
import {
  BASE_CRUST_PATH,
  BASE_PATH,
  DOME_LIGHT_PATH,
  DOME_PATH,
  DRAWING_VIEW_BOX,
  LAYER_BASE_HEIGHT,
} from './roscon-drawing.const';
import { buildInside, buildLayers } from './roscon-drawing.helper';
import { Fruits, Spots } from './roscon-marks';

export interface RosconInsideProps {
  label: string;
  layers: CapaRoscon[];
}

const { sugars, fruits, toppings, holesTop, holesBottom } = buildInside();

// Corte del roscón: miga, capas de relleno y la corteza con azúcar y fruta. La tapa sube con el relleno.
export const RosconInside = ({ label, layers }: RosconInsideProps) => {
  const id = useId();
  const crumbId = `${id}-miga`;
  const domeId = `${id}-tapa`;
  const shadowId = `${id}-sombra`;
  const built = buildLayers(layers);
  const total = built.reduce((sum, { height }) => sum + height, 0);

  return (
    <svg viewBox={DRAWING_VIEW_BOX} role="img" aria-label={label} className={styles.drawing}>
      <defs>
        <clipPath id={domeId}>
          <path d={DOME_PATH} />
        </clipPath>
        <linearGradient id={crumbId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className={styles.crumb1} />
          <stop offset="1" className={styles.crumb2} />
        </linearGradient>
        <filter id={shadowId} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g className={styles.shifted} style={{ '--roscon-shift': `${total / 2 - 12}px` } as CSSProperties}>
        <ellipse cx={150} cy={236} rx={118} ry={10} filter={`url(#${shadowId})`} className={styles.shadow} />
        <path d={BASE_PATH} fill={`url(#${crumbId})`} />
        <Spots spots={holesBottom} />
        <path d={BASE_CRUST_PATH} strokeWidth={6} className={styles.crustBottom} />
        {built.map(({ height, offset, color, line }, index) => (
          <rect
            key={index}
            x={30}
            y={148}
            width={240}
            height={LAYER_BASE_HEIGHT}
            rx={15}
            className={styles.layer}
            style={{ '--roscon-shift': `${-offset}px`, '--roscon-scale': height / LAYER_BASE_HEIGHT, fill: color, stroke: line } as CSSProperties}
          />
        ))}
        <g className={styles.shifted} style={{ '--roscon-shift': `${-total}px` } as CSSProperties}>
          <path d={DOME_PATH} fill={`url(#${crumbId})`} />
          <g clipPath={`url(#${domeId})`}>
            <Spots spots={holesTop} />
          </g>
          <path d={DOME_PATH} strokeWidth={10} className={styles.crustTop} />
          <path d={DOME_LIGHT_PATH} strokeWidth={3} opacity={0.6} className={styles.crustLight} />
          <Spots spots={sugars} />
          <Fruits fruits={fruits} width={18} height={10} />
          <Spots spots={toppings} />
        </g>
      </g>
    </svg>
  );
};
