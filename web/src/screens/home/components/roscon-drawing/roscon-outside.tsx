import { useId, type CSSProperties } from 'react';
import styles from './roscon-drawing.module.css';
import { DRAWING_CENTER, DRAWING_VIEW_BOX, RING_PATH } from './roscon-drawing.const';
import { buildOutside } from './roscon-drawing.helper';
import { Fruits, Spots } from './roscon-marks';

export interface RosconOutsideProps {
  label: string;
  // Tamaño respecto al mayor: 1 es el más grande.
  scale: number;
  // Relleno que asoma por los bordes.
  edgeColor?: string;
}

const { spots, fruits, grains } = buildOutside();

// Roscón visto desde arriba: anillo dorado con fruta escarchada, almendra y azúcar.
export const RosconOutside = ({ label, scale, edgeColor = 'transparent' }: RosconOutsideProps) => {
  const id = useId();
  const crustId = `${id}-corteza`;
  const glossId = `${id}-brillo`;
  const shadowId = `${id}-sombra`;

  return (
    <svg viewBox={DRAWING_VIEW_BOX} role="img" aria-label={label} className={styles.drawing}>
      <defs>
        <radialGradient id={crustId} gradientUnits="userSpaceOnUse" cx={DRAWING_CENTER} cy={DRAWING_CENTER} r={124}>
          <stop offset="0.34" className={styles.crust1} />
          <stop offset="0.46" className={styles.crust2} />
          <stop offset="0.62" className={styles.crust3} />
          <stop offset="0.8" className={styles.crust4} />
          <stop offset="1" className={styles.crust5} />
        </radialGradient>
        <radialGradient id={glossId} gradientUnits="userSpaceOnUse" cx={112} cy={96} r={190}>
          <stop offset="0" stopOpacity={0.45} className={styles.gloss} />
          <stop offset="0.6" stopOpacity={0} className={styles.gloss} />
        </radialGradient>
        <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g className={styles.ring} style={{ '--roscon-scale': scale } as CSSProperties}>
        <path d={RING_PATH} fillRule="evenodd" filter={`url(#${shadowId})`} transform="translate(0 9)" className={styles.shadow} />
        <circle cx={DRAWING_CENTER} cy={DRAWING_CENTER} r={122.5} strokeWidth={7} className={styles.edge} style={{ stroke: edgeColor }} />
        <circle cx={DRAWING_CENTER} cy={DRAWING_CENTER} r={43.5} strokeWidth={5} className={styles.edge} style={{ stroke: edgeColor }} />
        <path d={RING_PATH} fillRule="evenodd" fill={`url(#${crustId})`} />
        <path d={RING_PATH} fillRule="evenodd" fill={`url(#${glossId})`} />
        <Spots spots={spots} />
        <Fruits fruits={fruits} width={20} height={12} shine />
        <Spots spots={grains} />
      </g>
    </svg>
  );
};
