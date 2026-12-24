import { useId } from 'react';
import { Logo, LogoAlign, LogoTone, LogoVariant } from '@components/logo';
import styles from './seal.module.css';
import { DEFAULT_SEAL_TONE, SEAL_CENTER, SEAL_LINE_RADIUS, SEAL_TEXT_LENGTH, SEAL_VIEW_BOX, type SealTone } from './seal.const';
import { getSealPath, getSealText } from './seal.helper';

export interface SealProps {
  line: string;
  tone?: SealTone;
  className?: string;
}

// Sello decorativo con la línea de la portada girando alrededor del símbolo.
// Quien lo usa lo coloca (position: absolute) y le da el ancho.
export const Seal = ({ line, tone = DEFAULT_SEAL_TONE, className }: SealProps) => {
  const pathId = useId();

  return (
    <span aria-hidden="true" className={[styles.seal, styles[tone], className].filter(Boolean).join(' ')}>
      <svg viewBox={SEAL_VIEW_BOX} focusable="false" className={styles.ring}>
        <defs>
          <path id={pathId} d={getSealPath()} />
        </defs>
        <circle cx={SEAL_CENTER} cy={SEAL_CENTER} r={SEAL_LINE_RADIUS} className={styles.line} />
        <text className={styles.text}>
          <textPath href={`#${pathId}`} textLength={SEAL_TEXT_LENGTH} lengthAdjust="spacing">
            {getSealText(line)}
          </textPath>
        </text>
      </svg>
      <Logo variant={LogoVariant.SYMBOL} tone={LogoTone.INHERIT} align={LogoAlign.CENTER} className={styles.symbol} />
    </span>
  );
};
