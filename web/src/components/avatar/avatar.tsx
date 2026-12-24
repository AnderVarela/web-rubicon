import styles from './avatar.module.css';
import { AvatarSize, AvatarTone, DEFAULT_AVATAR_SIZE, DEFAULT_AVATAR_TONE } from './avatar.const';
import { getInitial } from './avatar.helper';

export interface AvatarProps {
  name: string;
  tone?: AvatarTone;
  size?: AvatarSize;
}

// Inicial en un círculo. Es decorativa: el nombre ya aparece al lado.
export const Avatar = ({ name, tone = DEFAULT_AVATAR_TONE, size = DEFAULT_AVATAR_SIZE }: AvatarProps) => (
  <span aria-hidden="true" className={[styles.avatar, styles[tone], styles[`size-${size}`]].join(' ')}>
    {getInitial(name)}
  </span>
);
