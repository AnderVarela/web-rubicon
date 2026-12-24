import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { Chip } from './chip';
import { ChipVariant } from './chip.const';

describe('Chip', () => {
  it('como filtro, avisa al pulsarlo y dice si está activo', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderWithProviders(<Chip label={t('brand.name')} count={6} variant={ChipVariant.FILTER_INVERSE} selected onClick={onClick} />);

    const filter = screen.getByRole('button', { name: `${t('brand.name')} 6` });
    expect(filter).toHaveAttribute('aria-pressed', 'true');
    await user.click(filter);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('como enlace, lleva a su destino e indica la página actual', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Chip label={t('menu.open')} variant={ChipVariant.NAV} href="#pan" selected current="page" />);

    const link = screen.getByRole('link', { name: t('menu.open') });
    expect(link).toHaveAttribute('aria-current', 'page');
    await user.click(link);

    expect(window.location.hash).toBe('#pan');
  });

  it('como pestaña, indica la seleccionada y solo esa se alcanza con el tabulador', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <div role="tablist">
        <Chip variant={ChipVariant.TAB} label={t('menu.open')} />
        <Chip variant={ChipVariant.TAB} label={t('brand.name')} selected />
      </div>,
    );

    expect(screen.getByRole('tab', { name: t('menu.open') })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tab', { name: t('brand.name') })).toHaveAttribute('aria-selected', 'true');
    await user.tab();
    expect(screen.getByRole('tab', { name: t('brand.name') })).toHaveFocus();
  });
});
