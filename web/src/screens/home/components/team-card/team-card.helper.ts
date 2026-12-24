import type { CSSProperties } from 'react';
import { ROTATIONS } from './team-card.const';

export const getRotationStyle = (index: number) => ({ '--rotation': `${ROTATIONS[index % ROTATIONS.length]}deg` }) as CSSProperties;
