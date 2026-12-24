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

export const Fruits = ({ fruits }: { fruits: Fruit[] }) =>
  fruits.map(({ id, x, y, color }) => <rect key={id} x={x - 9} y={y - 5} width={18} height={10} rx={3} style={{ fill: color }} />);
