import { useIntl } from 'react-intl';
import { getInitial } from '@components/avatar';
import { Photo, PhotoTone } from '@components/photo';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import { resolvePhoto, type Persona } from '@/content';
import styles from './team-card.module.css';
import { TEAM_CARD_MESSAGES, TEAM_CARD_PHOTO_SIZES } from './team-card.const';
import { getRotationStyle } from './team-card.helper';

export interface TeamCardProps {
  person: Persona;
  index?: number;
}

// Persona del equipo como una foto instantánea colgada algo torcida.
export const TeamCard = ({ person, index = 0 }: TeamCardProps) => {
  const { formatMessage } = useIntl();
  const photo = resolvePhoto(person.foto);

  return (
    <li className={styles.teamCard} style={getRotationStyle(index)}>
      {photo ? (
        <Photo
          src={photo.src}
          sources={photo.sources}
          preview={photo.preview}
          sizes={TEAM_CARD_PHOTO_SIZES}
          alt={formatMessage({ id: TEAM_CARD_MESSAGES.alt }, { name: person.nombre, role: person.puesto })}
          tone={PhotoTone.PEACH}
          className={styles.photo}
        />
      ) : (
        <span role="img" aria-label={formatMessage({ id: TEAM_CARD_MESSAGES.noPhoto }, { name: person.nombre })} className={styles.noPhoto}>
          <span aria-hidden="true">{getInitial(person.nombre)}</span>
        </span>
      )}
      <Text kind={TypographyKinds.H3} variant={TypographyVariant.TITLE_M} className={styles.name}>
        {person.nombre}
      </Text>
      <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.ACCENT} weight={TypographyWeight.SEMIBOLD} className={styles.role}>
        {person.puesto}
      </Text>
      <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY} className={styles.description}>
        {person.descripcion}
      </Text>
    </li>
  );
};
