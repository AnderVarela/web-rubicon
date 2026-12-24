import { useId, useMemo, useRef, type ReactNode } from 'react';
import { useElementSize } from '@hooks/use-element-size';
import { MEDIA_DESKTOP, MEDIA_TABLET, useMediaQuery } from '@hooks/use-media-query';
import styles from './oven-frame.module.css';
import {
  OVEN_GRAIN_MATRIX,
  OVEN_THICKNESS_DESKTOP,
  OVEN_THICKNESS_MOBILE,
  OVEN_THICKNESS_TABLET,
} from './oven-frame.const';
import { buildOven } from './oven-frame.helper';

export interface OvenFrameProps {
  children: ReactNode;
  className?: string;
}

// Marco decorativo con forma de boca de horno de piedra. Quien lo usa le da el tamaño.
export const OvenFrame = ({ children, className }: OvenFrameProps) => {
  const id = useId();
  const ref = useRef<HTMLSpanElement>(null);
  const { width, height } = useElementSize(ref);
  const desktop = useMediaQuery(MEDIA_DESKTOP);
  const tablet = useMediaQuery(MEDIA_TABLET);
  const wide = tablet ? OVEN_THICKNESS_TABLET : OVEN_THICKNESS_MOBILE;
  const thickness = desktop ? OVEN_THICKNESS_DESKTOP : wide;
  const oven = useMemo(() => buildOven({ width, height }, thickness), [width, height, thickness]);
  const stoneId = `${id}-piedra`;
  const sootId = `${id}-hollin`;

  return (
    <span ref={ref} className={[styles.ovenFrame, className].filter(Boolean).join(' ')}>
      <span className={styles.oven}>
        {oven && (
          <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false" className={styles.stones}>
            <defs>
              {/* Relieve: grano, canto superior iluminado y canto inferior en sombra. */}
              <filter id={stoneId} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4" result="noise" />
                <feColorMatrix in="noise" type="matrix" values={OVEN_GRAIN_MATRIX} result="tinted" />
                <feComposite in="tinted" in2="SourceAlpha" operator="in" result="grain" />
                <feGaussianBlur in="SourceAlpha" stdDeviation={oven.bevel} result="blur" />
                <feOffset in="blur" dy={oven.bevel * 1.2} result="blurDown" />
                <feComposite in="SourceAlpha" in2="blurDown" operator="out" result="topEdge" />
                <feFlood className={styles.light} result="lightColor" />
                <feComposite in="lightColor" in2="topEdge" operator="in" result="light" />
                <feOffset in="blur" dy={oven.bevel * -1.2} result="blurUp" />
                <feComposite in="SourceAlpha" in2="blurUp" operator="out" result="bottomEdge" />
                <feFlood className={styles.shade} result="shadeColor" />
                <feComposite in="shadeColor" in2="bottomEdge" operator="in" result="shade" />
                <feMerge>
                  <feMergeNode in="SourceGraphic" />
                  <feMergeNode in="grain" />
                  <feMergeNode in="light" />
                  <feMergeNode in="shade" />
                </feMerge>
              </filter>
              {/* Hollín en lo alto del arco. */}
              <linearGradient id={sootId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" className={styles.soot} />
                <stop offset="0.36" className={styles.sootEnd} />
              </linearGradient>
            </defs>
            <path d={oven.outline} className={styles.mortar} />
            <g filter={`url(#${stoneId})`}>
              {oven.arch.map((stone) => (
                <path key={stone.id} d={stone.path} style={{ fill: stone.color }} />
              ))}
              {oven.blocks.map((stone) => (
                <rect
                  key={stone.id}
                  x={stone.x}
                  y={stone.y}
                  width={stone.width}
                  height={stone.height}
                  rx={stone.radius}
                  style={{ fill: stone.color }}
                />
              ))}
            </g>
            <path d={oven.outline} fill={`url(#${sootId})`} />
          </svg>
        )}
        <span className={styles.mouth}>{children}</span>
      </span>
    </span>
  );
};
