import { IconName } from '@components/icon';
import type { Red } from '@/content';

export interface SocialNetwork {
  id: Red;
  name: string;
  icon: IconName;
  messageId: string;
}

export const SOCIAL_NETWORKS: SocialNetwork[] = [
  { id: 'instagram', name: 'Instagram', icon: IconName.INSTAGRAM, messageId: 'social.instagram' },
  { id: 'tiktok', name: 'TikTok', icon: IconName.TIKTOK, messageId: 'social.tiktok' },
  { id: 'facebook', name: 'Facebook', icon: IconName.FACEBOOK, messageId: 'social.facebook' },
];

export const SOCIAL_LINKS_MESSAGES = { label: 'social.label' } as const;
