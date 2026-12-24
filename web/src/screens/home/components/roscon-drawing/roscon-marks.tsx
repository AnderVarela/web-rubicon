import styles from './roscon-drawing.module.css';
import { getSpotTransform, type Fruit, type Spot } from './roscon-drawing.helper';

export const Spots = ({ spots }: { spots: Spot[] }) =>
  spots.map((spot) => (
    <ellipse
      key={spot.id}
      cx={spot.x}
      cy={spot.y}
      rx={spot.rx}
      ry={spot.ry}
      transform={getSpotTransform(spot)}
      opacity={spot.opacity}
      strokeWidth={0.7}
      style={{ fill: spot.color, stroke: spot.line }}
    />
  ));

interface FruitsProps {
  fruits: Fruit[];
  width: number;
  height: number;
  shine?: boolean;
}

export const Fruits = ({ fruits, width, height, shine = false }: FruitsProps) =>
  fruits.map(({ id, x, y, angle, color }) => (
    <g key={id} transform={getSpotTransform({ x, y, angle })}>
      <rect x={x - width / 2} y={y - height / 2} width={width} height={height} rx={3.5} style={{ fill: color }} />
      {shine && <rect x={x - 6} y={y - height / 3} width={8} height={3} rx={1.5} className={styles.shine} />}
    </g>
  ));
