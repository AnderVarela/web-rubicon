import { screen, within } from '@testing-library/react';
import { CONTENT, type Roscones } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { Home } from '@screens/home';
import { Roscon } from './roscon';

const roscones: Roscones = {
  visible: true,
  titulo: 'El roscón de prueba',
  texto: 'Masa de azahar.',
  nota: 'Solo en temporada.',
  tamanos: ['Pequeño', 'Grande'],
  rellenos: ['Nata', 'Trufa', 'Crema'],
};

describe('Roscon', () => {
  it('enseña los textos, los tamaños y los rellenos que vienen en web.json', () => {
    renderWithProviders(<Roscon roscones={roscones} />);

    const section = screen.getByRole('region', { name: roscones.titulo });
    expect(within(section).getByText(roscones.nota)).toBeInTheDocument();
    expect(within(within(section).getByRole('list', { name: t('roscon.sizes') })).getAllByRole('listitem')).toHaveLength(2);
    expect(within(within(section).getByRole('list', { name: t('roscon.fillings') })).getAllByRole('listitem')).toHaveLength(3);
  });

  it('aparece o no en la portada según «roscones.visible»', () => {
    const original = CONTENT.roscones;
    CONTENT.roscones = roscones;
    const { unmount } = renderWithProviders(<Home />);
    expect(screen.getByRole('region', { name: roscones.titulo })).toBeInTheDocument();
    unmount();

    CONTENT.roscones = { ...roscones, visible: false };
    renderWithProviders(<Home />);
    expect(screen.queryByRole('region', { name: roscones.titulo })).not.toBeInTheDocument();
    CONTENT.roscones = original;
  });
});
