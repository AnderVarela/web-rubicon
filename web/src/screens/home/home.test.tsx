import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT, type Aviso } from '@/content';
import { CONSENT_STORAGE_KEY, ConsentChoice, consentStore } from '@hooks/use-consent';
import { Home } from './home';

const withNotice = (aviso: Aviso | null) => {
  const original = CONTENT.aviso;
  CONTENT.aviso = aviso;
  return () => {
    CONTENT.aviso = original;
  };
};

const decideCookies = () => {
  window.localStorage.setItem(CONSENT_STORAGE_KEY, ConsentChoice.TECHNICAL);
  consentStore.reset();
};

describe('Home', () => {
  it('en la primera visita pregunta por las cookies antes de mostrar la barra inferior', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Home />);

    expect(screen.queryByRole('button', { name: t('menu.open') })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: t('cookies.reject') }));

    expect(screen.getByRole('button', { name: t('menu.open') })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveFocus();
  });

  it('con teclado se llega al aviso de cookies nada más entrar y, al configurarlo, el foco no se pierde', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Home />);

    await user.tab();
    expect(screen.getByRole('link', { name: t('common.skipToContent') })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: t('cookies.policy') })).toHaveFocus();

    await user.click(screen.getByRole('button', { name: t('cookies.settings') }));
    await user.click(screen.getByRole('button', { name: t('cookies.save') }));
    await waitFor(() => expect(screen.getByRole('main')).toHaveFocus());
  });

  it('en móvil, el visitante abre el menú, salta a «Nosotros» y vuelve a la página', async () => {
    decideCookies();
    const user = userEvent.setup();
    renderWithProviders(<Home />);

    expect(screen.getByRole('heading', { level: 1, name: t('hero.title') })).toBeInTheDocument();
    const menuButton = screen.getByRole('button', { name: t('menu.open') });
    await user.click(menuButton);

    const menu = screen.getByRole('dialog', { name: t('menu.label') });
    await user.click(within(menu).getByRole('link', { name: new RegExp(t('nav.about')) }));

    expect(window.location.hash).toBe('#nosotros');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(menuButton).toHaveFocus();
  });

  it('lleva directamente a la sección cuando se entra con un ancla en la dirección', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    window.history.replaceState(null, '', '#catalogo');

    renderWithProviders(<Home />);

    expect(scrollIntoView).toHaveBeenCalled();
    window.history.replaceState(null, '', '#');
  });

  it('muestra el aviso vigente, deja cerrarlo y no enseña los avisos caducados', async () => {
    const user = userEvent.setup();
    const restore = withNotice({ texto: 'Cerramos por vacaciones del 1 al 15 de agosto.', hasta: '2999-12-31' });
    const { unmount } = renderWithProviders(<Home />);

    expect(screen.getByRole('status')).toHaveTextContent('Cerramos por vacaciones');
    await user.click(screen.getByRole('button', { name: t('notice.close') }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(within(screen.getByRole('banner')).getAllByRole('link')[0]).toHaveFocus();
    unmount();

    withNotice({ texto: 'Aviso antiguo', hasta: '2000-01-01' });
    renderWithProviders(<Home />);
    expect(screen.queryByText('Aviso antiguo')).not.toBeInTheDocument();
    restore();
  });

  it('cada sección empieza por un enlace para saltársela, encadenado con la siguiente hasta el pie', () => {
    decideCookies();
    renderWithProviders(<Home />);

    const sections = [...screen.getByRole('main').querySelectorAll('section[id]')];
    const skips = sections.map((section) => section.querySelector('a, button, input, [tabindex]'));

    expect(skips.map((skip) => skip?.getAttribute('href'))).toEqual([
      ...sections.slice(1).map(({ id }) => `#${id}`),
      `#${screen.getByRole('contentinfo').id}`,
    ]);
    skips.forEach((skip) => expect(skip).toHaveAccessibleName(expect.stringMatching(/^Saltar la sección/)));
  });
});
