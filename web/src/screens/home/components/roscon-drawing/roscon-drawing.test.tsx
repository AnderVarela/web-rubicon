import { render, screen } from '@testing-library/react';
import { buildLayers } from './roscon-drawing.helper';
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

describe('dibujos del roscón', () => {
  it('se anuncian como imágenes con su descripción', () => {
    render(
      <>
        <RosconOutside label="Por arriba" scale={1} />
        <RosconInside label="Por el corte" layers={['nata']} />
      </>,
    );

    expect(screen.getByRole('img', { name: 'Por arriba' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Por el corte' })).toBeInTheDocument();
  });
});
