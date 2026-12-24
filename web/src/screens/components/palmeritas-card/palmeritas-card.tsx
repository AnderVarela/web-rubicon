import { useIntl } from 'react-intl';
import { Icon, IconName } from '@components/icon';
import { Photo, PhotoRatio, PhotoTone } from '@components/photo';
import { CONTENT, findPalmeritas, resolvePhoto } from '@/content';
import { SectionId, getSectionHref } from '@screens/components/section-nav';
import styles from './palmeritas-card.module.css';
import {
  DEFAULT_PALMERITAS_CARD_TONE,
  PALMERITAS_CARD_MESSAGES,
  PALMERITAS_CARD_PHOTO_SIZES,
  type PalmeritasCardTone,
} from './palmeritas-card.const';

export interface PalmeritasCardProps {
  fromHome?: boolean;
  tone?: PalmeritasCardTone;
  className?: string;
}

// Tarjeta inclinada con foto que lleva a las palmeritas. Sin palmeritas en web.json no se pinta.
export const PalmeritasCard = ({ fromHome = true, tone = DEFAULT_PALMERITAS_CARD_TONE, className }: PalmeritasCardProps) => {
  const { formatMessage } = useIntl();
  const palmeritas = findPalmeritas(CONTENT.catalogo);
  if (!palmeritas) return null;

  const photo = resolvePhoto(CONTENT.portada.fotoTarjeta);
  const values = { count: palmeritas.productos.length };

  return (
    <a
      href={getSectionHref(SectionId.PALMERITAS, fromHome)}
      aria-label={formatMessage({ id: PALMERITAS_CARD_MESSAGES.link }, values)}
      className={[styles.palmeritasCard, styles[tone], className].filter(Boolean).join(' ')}
    >
      <Photo
        src={photo?.src ?? null}
        sources={photo?.sources}
        preview={photo?.preview}
        sizes={PALMERITAS_CARD_PHOTO_SIZES}
        alt={photo ? formatMessage({ id: PALMERITAS_CARD_MESSAGES.photoAlt }) : ''}
        eager
        ratio={PhotoRatio.PORTRAIT}
        tone={PhotoTone.DARK}
        className={styles.photo}
      />
      <span className={styles.caption}>
        <span className={styles.title}>{formatMessage({ id: PALMERITAS_CARD_MESSAGES.title }, values)}</span>
        <Icon name={IconName.ARROW_RIGHT} />
      </span>
    </a>
  );
};
