import { screen, within } from '@testing-library/react';
import { CONTENT, type Roscones } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { Home } from '@screens/home';
import { Roscon } from './roscon';

const roscones: Roscones = {
  visible: true,
  titulo: 'El roscón de prueba,',
  tituloDestacado: 'a tu aire',
  texto: 'Masa de azahar.',
  textoTamanos: 'tamaños de prueba',
  textoRellenos: 'rellenos de prueba',
  textoReserva: 'Resérvalo',
  notaReserva: 'Hasta agotar existencias',
  nota: 'Solo en temporada.',
  tamanos: [
    { nombre: 'Pequeño', forma: 'redondo' },
    { nombre: 'Grande', forma: 'alargado' },
  ],
  rellenos: [
    { nombre: 'Solo', capas: [] },
    { nombre: 'Trufa', capas: ['trufa'] },
    { nombre: 'Crema', capas: ['crema'] },
  ],
};
const TITLE = `${roscones.titulo} ${roscones.tituloDestacado}`;

describe('Roscon', () => {
  it('enseña los textos, los tamaños y los rellenos que vienen en web.json', () => {
    renderWithProviders(<Roscon roscones={roscones} />);

    const section = screen.getByRole('region', { name: TITLE });
    expect(within(section).getByText(roscones.nota)).toBeInTheDocument();
    expect(within(section).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      `2 ${roscones.textoTamanos}`,
      `3 ${roscones.textoRellenos}`,
      `${roscones.textoReserva}${roscones.notaReserva}`,
    ]);
    expect(within(within(section).getByRole('radiogroup', { name: t('roscon.sizes') })).getAllByRole('radio')).toHaveLength(2);
    expect(within(within(section).getByRole('radiogroup', { name: t('roscon.fillings') })).getAllByRole('radio')).toHaveLength(3);
  });

  it('aparece o no en la portada según «roscones.visible»', () => {
    const original = CONTENT.roscones;
    CONTENT.roscones = roscones;
    const { unmount } = renderWithProviders(<Home />);
    expect(screen.getByRole('region', { name: TITLE })).toBeInTheDocument();
    unmount();

    CONTENT.roscones = { ...roscones, visible: false };
    renderWithProviders(<Home />);
    expect(screen.queryByRole('region', { name: TITLE })).not.toBeInTheDocument();
    CONTENT.roscones = original;
  });
});
