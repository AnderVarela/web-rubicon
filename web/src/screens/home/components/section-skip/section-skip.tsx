import { useIntl } from 'react-intl';
import { SkipLink, SkipLinkVariant } from '@components/skip-link';
import { CONTENT } from '@/content';
import type { SectionId } from '@screens/components/section-nav';
import { SECTION_SKIP_MESSAGES, SECTION_SKIP_NAMES } from './section-skip.const';
import { getSkipTarget } from './section-skip.helper';

export interface SectionSkipProps {
  id: SectionId;
}

// Permite pasar de largo una sección con el teclado, sin recorrer todos sus enlaces.
export const SectionSkip = ({ id }: SectionSkipProps) => {
  const { formatMessage } = useIntl();

  return (
    <SkipLink
      targetId={getSkipTarget(id, CONTENT)}
      label={formatMessage({ id: SECTION_SKIP_MESSAGES.label }, { section: formatMessage({ id: SECTION_SKIP_NAMES[id] }) })}
      variant={SkipLinkVariant.INLINE}
    />
  );
};
