import { screen, within } from '@testing-library/react';
import { CONTENT, getSocialHandle } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { InstagramStrip } from './instagram-strip';

describe('InstagramStrip', () => {
  it('enlaza al perfil desde el botón y desde cada foto, sin incrustar nada de Instagram', () => {
    const { container } = renderWithProviders(<InstagramStrip />);

    const profile = CONTENT.contacto.redes.instagram!;
    const handle = getSocialHandle(profile);
    const button = screen.getByRole('link', { name: t('instagram.profile', { handle }) });
    expect(button).toHaveAttribute('href', profile);
    expect(button).toHaveTextContent(handle);
    const photos = within(screen.getByRole('group', { name: t('instagram.photos') })).getAllByRole('link');
    expect(photos).toHaveLength(CONTENT.instagram.fotos.length);
    expect(photos[0]).toHaveAccessibleName(t('instagram.photo', { description: CONTENT.instagram.fotos[0].descripcion }));
    expect(photos[0].querySelector('img')).toHaveAttribute('alt', CONTENT.instagram.fotos[0].descripcion);
    expect(container.querySelector('iframe, script')).toBeNull();
  });

  it('desaparece si la panadería no tiene Instagram configurado', () => {
    const original = CONTENT.contacto;
    CONTENT.contacto = { ...original, redes: {} };
    const { container } = renderWithProviders(<InstagramStrip />);

    expect(container).toBeEmptyDOMElement();
    CONTENT.contacto = original;
  });
});
