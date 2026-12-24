import type { ElementSize } from '@hooks/use-element-size';
import { OVEN_KEYSTONE_COLOR, OVEN_MIN_WIDTH, OVEN_SEED, OVEN_STONE_TONES, type OvenThickness } from './oven-frame.const';

export interface ArchStone {
  id: string;
  path: string;
  color: string;
}

export interface BlockStone {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  color: string;
}

export interface OvenDrawing {
  outline: string;
  bevel: number;
  arch: ArchStone[];
  blocks: BlockStone[];
}

const round = (value: number) => Number(value.toFixed(2));

// Generador pseudoaleatorio con semilla: mismo tamaño, mismas piedras.
const createRandom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
};

// Boca de horno de piedra: dovelas en el arco (con su clave), sillares en los lados y una solera abajo.
export const buildOven = ({ width, height }: ElementSize, { side, base }: OvenThickness): OvenDrawing | null => {
  if (width < OVEN_MIN_WIDTH || height <= 0) return null;

  const random = createRandom(OVEN_SEED);
  const pickColor = () => `var(--color-stone-${Math.floor(random() * OVEN_STONE_TONES) + 1})`;
  const joint = Math.max(1.8, side * 0.11);
  const outer = width / 2;
  const inner = outer - side;
  const floorY = height - base;

  const point = (radius: number, angle: number) =>
    `${round(outer + radius * Math.cos(angle))} ${round(outer + radius * Math.sin(angle))}`;

  // Número impar de dovelas para que la clave quede centrada.
  const fitting = Math.max(9, Math.round((Math.PI * (outer - side / 2)) / (side * 1.3)));
  const count = fitting % 2 === 0 ? fitting + 1 : fitting;
  const arch = Array.from({ length: count }, (_, index): ArchStone => {
    const start = Math.PI + (index * Math.PI) / count;
    const end = start + Math.PI / count;
    const outerGap = joint / 2 / outer;
    const innerGap = joint / 2 / inner;
    return {
      id: `arco-${index}`,
      color: index === (count - 1) / 2 ? OVEN_KEYSTONE_COLOR : pickColor(),
      path: [
        `M${point(outer, start + outerGap)}`,
        `A${round(outer)} ${round(outer)} 0 0 1 ${point(outer, end - outerGap)}`,
        `L${point(inner, end - innerGap)}`,
        `A${round(inner)} ${round(inner)} 0 0 0 ${point(inner, start + innerGap)}Z`,
      ].join(' '),
    };
  });

  const blocks: BlockStone[] = [];
  const addBlock = (id: string, x: number, y: number, blockWidth: number, blockHeight: number) =>
    blocks.push({
      id,
      x: round(x + joint / 2),
      y: round(y + joint / 2),
      width: round(Math.max(0, blockWidth - joint)),
      height: round(Math.max(0, blockHeight - joint)),
      radius: round(joint * 0.9),
      color: pickColor(),
    });

  // Lados: el primer sillar mide distinto en cada uno para que las juntas no coincidan.
  [
    { id: 'izquierda', x: 0, offset: 0.35 },
    { id: 'derecha', x: width - side, offset: 0.8 },
  ].forEach(({ id, x, offset }) => {
    let y = outer;
    for (let index = 0; y < floorY - 1; index += 1) {
      let blockHeight = index === 0 ? side * (1.1 + offset) : side * (1.4 + random() * 0.9);
      if (floorY - y - blockHeight < side * 0.8) blockHeight = floorY - y;
      addBlock(`${id}-${index}`, x, y, side, blockHeight);
      y += blockHeight;
    }
  });

  // Solera.
  let x = 0;
  for (let index = 0; x < width - 1; index += 1) {
    let blockWidth = side * (2.4 + random() * 1.6);
    if (width - x - blockWidth < side * 1.2) blockWidth = width - x;
    addBlock(`solera-${index}`, x, floorY, blockWidth, base);
    x += blockWidth;
  }

  return {
    outline: `M0 ${round(outer)} A${round(outer)} ${round(outer)} 0 0 1 ${round(width)} ${round(outer)} L${round(width)} ${round(height)} L0 ${round(height)}Z`,
    bevel: round(Math.max(1, side * 0.07)),
    arch,
    blocks,
  };
};
