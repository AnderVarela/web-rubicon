import { Logo, LogoAlign, LogoTone, LogoVariant } from '@components/logo';
import styles from './marquee.module.css';
import { MARQUEE_COPIES } from './marquee.const';

export interface MarqueeProps {
  phrases: string[];
}

// Cinta decorativa: repite lo que ya dice la portada, así que los lectores de pantalla la saltan.
// Se detiene al pasar el ratón, con «Detener animaciones» y si el sistema pide menos movimiento.
export const Marquee = ({ phrases }: MarqueeProps) => {
  if (!phrases.length) return null;

  return (
    <div aria-hidden="true" className={styles.marquee}>
      <div className={styles.track}>
        {Array.from({ length: MARQUEE_COPIES }, (_, copy) =>
          phrases.map((phrase) => (
            <span key={`${copy}-${phrase}`} className={styles.phrase}>
              {phrase}
              <Logo variant={LogoVariant.SYMBOL} tone={LogoTone.INHERIT} align={LogoAlign.CENTER} className={styles.symbol} />
            </span>
          )),
        )}
      </div>
    </div>
  );
};
