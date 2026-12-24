import { toPhotoSources, type PhotoPicture, type ResolvedPhoto } from '@components/photo';
import { STORY_PHOTO_PREFIX } from './hero-stories.const';

const pictures = import.meta.glob<PhotoPicture>('@/assets/photos/historias/*.jpg', {
  eager: true,
  query: '?w=320;540&format=avif;webp;jpg&as=picture',
  import: 'default',
});
const previews = import.meta.glob<string>('@/assets/photos/historias/*.jpg', {
  eager: true,
  query: '?w=16&format=webp&quality=40&inline',
  import: 'default',
});

// Foto vertical de una palmerita, si la tiene.
export const getStoryPhoto = (productId: string): ResolvedPhoto | null => {
  const file = Object.keys(pictures).find((path) => path.endsWith(`/${STORY_PHOTO_PREFIX}${productId}.jpg`));
  if (!file) return null;
  const picture = pictures[file];
  return { src: picture.img.src, sources: toPhotoSources(picture.sources), preview: previews[file] ?? null };
};
