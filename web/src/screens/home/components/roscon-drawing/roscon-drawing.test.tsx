import { render, screen } from '@testing-library/react';
import { RING_SHAPES } from './roscon-drawing.const';
import { buildLayers, getRingPath, getRingPoint } from './roscon-drawing.helper';
import { RosconInside } from './roscon-inside';
import { RosconOutside } from './roscon-outside';

describe('buildLayers', () => {
  it('apila las capas de abajo arriba, cada una donde acaba la anterior', () => {
    const [bottom, top] = buildLayers(['crema-tostada', 'nata']);

    expect(bottom.offset).toBe(0);
    expect(top.offset).toBe(bottom.height);
    expect(top.color).toBe('var(--color-roscon-nata)');
  });

  it('sin relleno no queda hueco entre la base y la tapa', () => {
    expect(buildLayers([]).map(({ height }) => height)).toEqual([0, 0]);
  });
});

describe('forma del roscón', () => {
  it('coloca los adornos sobre la masa: arriba, a la derecha, abajo y a la izquierda', () => {
    const { redondo, alargado } = RING_SHAPES;

    expect(getRingPoint(redondo, 0, 0)).toEqual({ x: 150, y: 150 - redondo.halfHeight, angle: 0 });
    expect(getRingPoint(redondo, 0.25, 10)).toEqual({ x: 150 + redondo.halfWidth + 10, y: 150, angle: 90 });
    expect(getRingPoint(alargado, 0.5, 0)).toEqual({ x: 150 + alargado.halfWidth - alargado.corner, y: 150 + alargado.halfHeight, angle: 180 });
  });

  it('las dos formas tienen los mismos tramos, para poder pasar de una a otra', () => {
    const commands = (path: string) => path.replace(/[^A-Z]/g, '');

    expect(commands(getRingPath(RING_SHAPES.redondo))).toBe(commands(getRingPath(RING_SHAPES.alargado)));
  });
});

describe('dibujos del roscón', () => {
  it('se anuncian como imágenes con su descripción', () => {
    render(
      <>
        <RosconOutside label="Por arriba" shape="alargado" scale={1} />
        <RosconInside label="Por el corte" layers={['nata']} />
      </>,
    );

    expect(screen.getByRole('img', { name: 'Por arriba' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Por el corte' })).toBeInTheDocument();
  });
});
