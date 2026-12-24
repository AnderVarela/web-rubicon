import type { CSSProperties } from 'react';
import type { CapaRoscon } from '@/content';
import { getLayerColor } from '@screens/home/components/roscon-drawing';
import { PLAIN_SWATCH, RING_SIZE_RANGE, RING_STROKE_RANGE, SCALE_RANGE } from './roscon-builder.const';

interface Range {
  from: number;
  to: number;
}

// Reparte el intervalo entre los tamaños que haya; con uno solo, el mayor.
const interpolate = ({ from, to }: Range, index: number, count: number) => (count > 1 ? from + ((to - from) * index) / (count - 1) : to);

export const getDefaultIndex = (preferred: number, count: number) => Math.min(preferred, count - 1);

export const getScale = (index: number, count: number) => Number(interpolate(SCALE_RANGE, index, count).toFixed(3));

export const getRingStyle = (index: number, count: number) =>
  ({
    '--ring-size': `${Math.round(interpolate(RING_SIZE_RANGE, index, count))}px`,
    '--ring-stroke': `${interpolate(RING_STROKE_RANGE, index, count).toFixed(1)}px`,
  }) as CSSProperties;

// Muestra de color del relleno: partida en dos si lleva dos capas.
export const getSwatch = (layers: CapaRoscon[]) => {
  const [first, second] = layers.map(getLayerColor);
  if (!first) return PLAIN_SWATCH;
  return second ? `linear-gradient(90deg, ${first} 50%, ${second} 50%)` : first;
};

// Por los bordes asoma la capa de arriba.
export const getEdgeColor = (layers: CapaRoscon[]) => {
  const top = layers.at(-1);
  return top && getLayerColor(top);
};
