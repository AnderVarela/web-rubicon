import type { CSSProperties } from 'react';
import { FIRST_RING, MAX_RING_SIZE, RING_STEP } from './roscon.const';

export const getRingStyle = (index: number) =>
  ({
    '--ring-size': `${Math.min(MAX_RING_SIZE, FIRST_RING.size + RING_STEP.size * index)}px`,
    '--ring-stroke': `${FIRST_RING.stroke + RING_STEP.stroke * index}px`,
  }) as CSSProperties;
