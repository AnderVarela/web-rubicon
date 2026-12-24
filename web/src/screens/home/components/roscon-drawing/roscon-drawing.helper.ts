import type { CapaRoscon } from '@/content';
import {
  ALMOND,
  ALMOND_LINE,
  CRUMB_HOLE,
  DRAWING_CENTER,
  INSIDE_ALMONDS,
  INSIDE_FRUITS,
  INSIDE_SEED,
  INSIDE_SUGARS,
  LAYER_HEIGHTS,
  LAYER_LINES,
  MAX_LAYERS,
  OUTSIDE_FRUITS,
  OUTSIDE_SEED,
  SUGAR,
  SUGAR_GRAIN,
  type RingShape,
} from './roscon-drawing.const';

export interface Spot {
  id: string;
  x: number;
  y: number;
  rx: number;
  ry: number;
  angle?: number;
  color: string;
  line?: string;
  opacity?: number;
}

export interface Fruit {
  id: string;
  x: number;
  y: number;
  color: string;
}

// Algo que va sobre la masa: su sitio a lo largo del roscón (0 a 1) y a lo ancho (-1 dentro, 1 fuera).
export interface Topping {
  id: string;
  along: number;
  across: number;
  angle: number;
  color: string;
  line?: string;
  opacity?: number;
  // Sin radios es fruta escarchada.
  rx?: number;
  ry?: number;
}

export interface Layer {
  height: number;
  offset: number;
  color: string;
  line: string;
}

const round = (value: number) => Number(value.toFixed(2));
const toDegrees = (angle: number) => round((angle * 180) / Math.PI);

// Generador pseudoaleatorio con semilla: el dibujo no cambia entre visitas.
const createRandom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
};

const times = <T>(count: number, build: (index: number) => T) => Array.from({ length: count }, (_, index) => build(index));

export const getSpotTransform = ({ angle, x, y }: Pick<Spot, 'angle' | 'x' | 'y'>) =>
  angle === undefined ? undefined : `rotate(${angle} ${x} ${y})`;

// Azúcar, almendra y fruta escarchada, repartidas sin atarse a una forma: al cambiar de tamaño se recolocan.
export const buildToppings = (): Topping[] => {
  const random = createRandom(OUTSIDE_SEED);

  const sugars = times(9, (index): Topping => ({
    id: `azucar-${index}`,
    along: index / 9 + random() * 0.04,
    across: -0.1 + random() * 0.3,
    rx: round(13 + random() * 6),
    ry: round(8 + random() * 4),
    angle: 0,
    color: SUGAR,
    opacity: 0.88,
  }));
  const almonds = times(12, (index): Topping => ({
    id: `almendra-${index}`,
    along: random(),
    across: -0.65 + random() * 1.3,
    angle: random() * 180,
    rx: 7,
    ry: 3.2,
    color: ALMOND,
    line: ALMOND_LINE,
  }));
  const fruits = OUTSIDE_FRUITS.map((color, index): Topping => ({
    id: `fruta-${index}`,
    along: index / OUTSIDE_FRUITS.length + 0.04,
    across: index % 2 ? -0.2 : 0.2,
    angle: 0,
    color,
  }));
  const grains = times(80, (index): Topping => {
    const along = random();
    const across = -0.85 + random() * 1.7;
    const radius = round(1.4 + random() * 1.9);
    return { id: `grano-${index}`, along, across, angle: 0, rx: radius, ry: radius, color: SUGAR_GRAIN, opacity: 0.92 };
  });

  return [...sugars, ...almonds, ...fruits, ...grains];
};

// Rectángulo de esquinas redondeadas; con el radio igual al medio lado es un círculo.
// Los dos tienen los mismos tramos, y así el navegador puede pasar de uno a otro.
export const getRingPath = ({ halfWidth, halfHeight, corner }: RingShape) => {
  const c = DRAWING_CENTER;
  const x = halfWidth - corner;
  const y = halfHeight - corner;
  const arc = (toX: number, toY: number) => `A${corner} ${corner} 0 0 1 ${toX} ${toY}`;
  return [
    `M${c - x} ${c - halfHeight}`,
    `H${c + x}`,
    arc(c + halfWidth, c - y),
    `V${c + y}`,
    arc(c + x, c + halfHeight),
    `H${c - x}`,
    arc(c - halfWidth, c + y),
    `V${c - y}`,
    arc(c - x, c - halfHeight),
    'Z',
  ].join(' ');
};

// Punto de la línea central, en el sentido de las agujas del reloj desde arriba a la izquierda, separado «offset» hacia fuera.
export const getRingPoint = ({ halfWidth, halfHeight, corner }: RingShape, along: number, offset: number) => {
  const x = halfWidth - corner;
  const y = halfHeight - corner;
  const arc = (Math.PI * corner) / 2;
  // Cada lado con la esquina que lo sigue: largo, principio del lado y centro de la esquina.
  const sides = [
    { length: 2 * x, start: [-x, -halfHeight], center: [x, -y] },
    { length: 2 * y, start: [halfWidth, -y], center: [x, y] },
    { length: 2 * x, start: [x, halfHeight], center: [-x, y] },
    { length: 2 * y, start: [-halfWidth, y], center: [-x, -y] },
  ];
  const total = sides.reduce((sum, { length }) => sum + length + arc, 0);

  let distance = (along % 1) * total;
  let index = 0;
  while (index < sides.length - 1 && distance > sides[index].length + arc) {
    distance -= sides[index].length + arc;
    index += 1;
  }

  const { length, start, center } = sides[index];
  const onCorner = distance > length;
  const angle = (index * Math.PI) / 2 + (onCorner ? (distance - length) / corner : 0);
  const forward = [Math.cos(angle), Math.sin(angle)];
  const outward = [Math.sin(angle), -Math.cos(angle)];
  const point = [0, 1].map((axis) =>
    onCorner ? center[axis] + outward[axis] * (corner + offset) : start[axis] + forward[axis] * distance + outward[axis] * offset,
  );
  return { x: round(DRAWING_CENTER + point[0]), y: round(DRAWING_CENTER + point[1]), angle: toDegrees(angle) };
};

export const getToppingTransform = (shape: RingShape, { along, across, angle }: Topping) => {
  const point = getRingPoint(shape, along, (across * shape.thickness) / 2);
  return `translate(${point.x}px, ${point.y}px) rotate(${round(point.angle + angle)}deg)`;
};

const bezier = (t: number, [a, b, c, d]: [number, number, number, number]) =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;

// Punto de la corteza de arriba (las dos curvas de DOME_PATH).
const alongDome = (t: number) =>
  t < 0.5
    ? { x: round(bezier(t * 2, [40, 40, 82, 150])), y: round(bezier(t * 2, [178, 120, 82, 82])) }
    : { x: round(bezier((t - 0.5) * 2, [150, 218, 260, 260])), y: round(bezier((t - 0.5) * 2, [82, 82, 120, 178])) };

// Miga con sus agujeros y, sobre la corteza, azúcar, fruta y almendra.
export const buildInside = () => {
  const random = createRandom(INSIDE_SEED);

  const sugars = INSIDE_SUGARS.map((at, index): Spot => {
    const { x, y } = alongDome(at);
    return { id: `azucar-${index}`, x, y: y - 3, rx: 13, ry: 5.5, color: SUGAR, opacity: 0.95 };
  });
  const fruits = INSIDE_FRUITS.map(({ at, color }, index): Fruit => {
    const { x, y } = alongDome(at);
    return { id: `fruta-${index}`, x, y: y - 7, color };
  });
  const almonds = INSIDE_ALMONDS.map(({ at, angle }, index): Spot => {
    const { x, y } = alongDome(at);
    return { id: `almendra-${index}`, x, y: y - 6, rx: 8, ry: 3, angle, color: ALMOND, line: ALMOND_LINE };
  });
  const grains = times(26, (index): Spot => {
    const { x, y } = alongDome(0.1 + random() * 0.8);
    const position = { x: round(x + (random() - 0.5) * 10), y: round(y - 2 - random() * 5) };
    const radius = round(1.3 + random() * 1.5);
    return { id: `grano-${index}`, ...position, rx: radius, ry: radius, color: SUGAR_GRAIN };
  });
  const holes = (id: string, count: number, [left, right]: [number, number], [top, bottom]: [number, number]) =>
    times(count, (index): Spot => ({
      id: `${id}-${index}`,
      x: round(left + random() * (right - left)),
      y: round(top + random() * (bottom - top)),
      rx: round(1.6 + random() * 3.2),
      ry: round(1.2 + random() * 2.2),
      color: CRUMB_HOLE,
      opacity: 0.75,
    }));

  return {
    sugars,
    fruits,
    toppings: [...almonds, ...grains],
    holesTop: holes('miga-arriba', 34, [50, 250], [96, 174]),
    holesBottom: holes('miga-abajo', 16, [48, 252], [184, 224]),
  };
};

export const getLayerColor = (layer: CapaRoscon) => `var(--color-roscon-${layer})`;

// Siempre las mismas capas, aunque alguna quede a cero: así crecen y encogen al cambiar de relleno.
export const buildLayers = (layers: CapaRoscon[]): Layer[] => {
  let offset = 0;
  return times(MAX_LAYERS, (index) => {
    const layer = layers[index];
    const height = layer ? LAYER_HEIGHTS[layer][layers.length > 1 ? 'shared' : 'alone'] : 0;
    const built = {
      height,
      offset,
      color: layer ? getLayerColor(layer) : 'transparent',
      line: (layer && LAYER_LINES[layer]) ?? 'none',
    };
    offset += height;
    return built;
  });
};
