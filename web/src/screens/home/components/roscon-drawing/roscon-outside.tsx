import { useId, type CSSProperties } from 'react';
import type { FormaRoscon } from '@/content';
import styles from './roscon-drawing.module.css';
import { DOUGH_BANDS, DOUGH_BASE, DRAWING_VIEW_BOX, EDGE_WIDTH, GLOSS_BAND, RING_SHAPES, SHADOW_COLOR } from './roscon-drawing.const';
import { buildToppings, getRingPath, getToppingTransform } from './roscon-drawing.helper';

export interface RosconOutsideProps {
  label: string;
  shape: FormaRoscon;
  // Tamaño respecto al mayor: 1 es el más grande.
  scale: number;
  // Relleno que asoma por los bordes.
  edgeColor?: string;
}

const TOPPINGS = buildToppings();
// Los difuminados se salen del dibujo: sin esto, el navegador los recorta.
const FILTER_AREA = { filterUnits: 'userSpaceOnUse', x: -30, y: -30, width: 360, height: 360 } as const;

// Roscón visto desde arriba, redondo o alargado: masa dorada con fruta escarchada, almendra y azúcar.
export const RosconOutside = ({ label, shape, scale, edgeColor = 'transparent' }: RosconOutsideProps) => {
  const id = useId();
  const softId = `${id}-suave`;
  const shadowId = `${id}-sombra`;
  const ring = RING_SHAPES[shape];
  const path = getRingPath(ring);
  const band = (width: number, color: string) => (
    <path key={width} d={path} strokeWidth={width} strokeLinejoin="round" className={styles.band} style={{ stroke: color }} />
  );

  return (
    <svg viewBox={DRAWING_VIEW_BOX} role="img" aria-label={label} className={styles.drawing}>
      <defs>
        <filter id={shadowId} {...FILTER_AREA}>
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={softId} {...FILTER_AREA}>
          <feGaussianBlur stdDeviation="5.5" />
        </filter>
      </defs>
      <g className={styles.ring} style={{ '--roscon-scale': scale, '--roscon-path': `path('${path}')` } as CSSProperties}>
        <g transform="translate(0 9)" filter={`url(#${shadowId})`}>
          {band(ring.thickness, SHADOW_COLOR)}
        </g>
        {band(ring.thickness + EDGE_WIDTH, edgeColor)}
        {band(ring.thickness, DOUGH_BASE)}
        <g filter={`url(#${softId})`}>{DOUGH_BANDS.map(({ width, color }) => band(ring.thickness * width, color))}</g>
        <g transform="translate(-3 -4)" opacity={0.5} filter={`url(#${softId})`}>
          {band(ring.thickness * GLOSS_BAND.width, GLOSS_BAND.color)}
        </g>
        {TOPPINGS.map((topping) => (
          <g key={topping.id} className={styles.topping} style={{ transform: getToppingTransform(ring, topping) }}>
            {topping.rx ? (
              <ellipse
                rx={topping.rx}
                ry={topping.ry}
                opacity={topping.opacity}
                strokeWidth={0.7}
                style={{ fill: topping.color, stroke: topping.line }}
              />
            ) : (
              <>
                <rect x={-10} y={-6} width={20} height={12} rx={3.5} style={{ fill: topping.color }} />
                <rect x={-6} y={-4} width={8} height={3} rx={1.5} className={styles.shine} />
              </>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
};
