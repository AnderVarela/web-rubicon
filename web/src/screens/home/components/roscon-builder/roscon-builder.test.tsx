import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { RellenoRoscon, TamanoRoscon } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { RosconBuilder } from './roscon-builder';
import { getScale, getSwatch } from './roscon-builder.helper';

const tamanos: TamanoRoscon[] = [
  { nombre: 'Rosquito', forma: 'redondo' },
  { nombre: 'Cuarto', forma: 'redondo' },
  { nombre: 'Medio', forma: 'redondo' },
  { nombre: 'Kilo', forma: 'alargado' },
];
const rellenos: RellenoRoscon[] = [
  { nombre: 'Solo', capas: [] },
  { nombre: 'Nata', capas: ['nata'] },
  { nombre: 'Crema tostada y nata', capas: ['crema-tostada', 'nata'] },
];

const summary = (size: string, filling: string) => t('roscon.summary', { size, filling });

describe('RosconBuilder', () => {
  it('empieza con un roscón mediano de nata y cambia al elegir otro', async () => {
    const user = userEvent.setup();
    renderWithProviders(<RosconBuilder tamanos={tamanos} rellenos={rellenos} />);
    expect(screen.getByText(summary('Medio', 'Nata'))).toBeInTheDocument();
    expect(screen.getByRole('img', { name: t('roscon.outsideAlt') })).toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: 'Kilo' }));
    expect(screen.getByRole('img', { name: t('roscon.outsideLongAlt') })).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: 'Crema tostada y nata' }));

    expect(screen.getByText(summary('Kilo', 'Crema tostada y nata'))).toBeInTheDocument();
    expect(screen.getByRole('img', { name: t('roscon.insideAlt', { filling: 'Crema tostada y nata' }) })).toBeInTheDocument();
  });

  it('se maneja con el teclado: un tabulador por grupo y las flechas para elegir', async () => {
    const user = userEvent.setup();
    renderWithProviders(<RosconBuilder tamanos={tamanos} rellenos={rellenos} />);

    await user.tab();
    expect(within(screen.getByRole('radiogroup', { name: t('roscon.sizes') })).getByRole('radio', { name: 'Medio' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Kilo' })).toBeChecked();

    await user.tab();
    expect(within(screen.getByRole('radiogroup', { name: t('roscon.fillings') })).getByRole('radio', { name: 'Nata' })).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByText(summary('Kilo', 'Solo'))).toBeInTheDocument();
  });

  it('funciona aunque haya menos opciones que las que salen elegidas', () => {
    renderWithProviders(<RosconBuilder tamanos={[{ nombre: 'Único', forma: 'redondo' }]} rellenos={[{ nombre: 'Solo', capas: [] }]} />);

    expect(screen.getByText(summary('Único', 'Solo'))).toBeInTheDocument();
  });
});

describe('getScale y getSwatch', () => {
  it('reparte los tamaños entre el más pequeño y el más grande', () => {
    expect([0, 1, 2, 3].map((index) => getScale(index, 4))).toEqual([0.56, 0.707, 0.853, 1]);
    expect(getScale(0, 1)).toBe(1);
  });

  it('parte la muestra en dos cuando el relleno lleva dos capas', () => {
    expect(getSwatch(['nata'])).toBe('var(--color-roscon-nata)');
    expect(getSwatch(['crema-chocolate', 'nata'])).toMatch(/^linear-gradient/);
  });
});
