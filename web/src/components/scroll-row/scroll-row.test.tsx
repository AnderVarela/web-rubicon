import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { ScrollRow } from './scroll-row';

describe('ScrollRow', () => {
  it('se puede alcanzar con el teclado para desplazarla cuando dentro no hay nada enfocable', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ScrollRow role="group" label={t('brand.name')} focusable>
        <span>{t('menu.open')}</span>
      </ScrollRow>,
    );

    await user.tab();

    expect(screen.getByRole('group', { name: t('brand.name') })).toHaveFocus();
  });

  it('funciona como lista sin ser una parada de tabulación más cuando no hace falta', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ScrollRow role="list" label={t('brand.name')}>
        <span role="listitem">{t('menu.open')}</span>
      </ScrollRow>,
    );

    await user.tab();
    expect(screen.getByRole('list', { name: t('brand.name') })).not.toHaveFocus();
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });
});
