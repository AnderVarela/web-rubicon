import { render, screen } from '@testing-library/react';
import { OVEN_KEYSTONE_COLOR, OVEN_THICKNESS_DESKTOP, OVEN_THICKNESS_MOBILE } from './oven-frame.const';
import { buildOven } from './oven-frame.helper';
import { OvenFrame } from './oven-frame';

const SIZE = { width: 460, height: 600 };

describe('buildOven', () => {
  it('pone la clave en el centro del arco', () => {
    const arch = buildOven(SIZE, OVEN_THICKNESS_DESKTOP)?.arch ?? [];

    expect(arch.length % 2).toBe(1);
    expect(arch.findIndex((stone) => stone.color === OVEN_KEYSTONE_COLOR)).toBe((arch.length - 1) / 2);
  });

  it.each([OVEN_THICKNESS_DESKTOP, OVEN_THICKNESS_MOBILE])('no saca ninguna piedra del marco', (thickness) => {
    const blocks = buildOven(SIZE, thickness)?.blocks ?? [];

    expect(blocks.length).toBeGreaterThan(0);
    blocks.forEach((block) => {
      expect(block.x).toBeGreaterThanOrEqual(0);
      expect(block.x + block.width).toBeLessThanOrEqual(SIZE.width);
      expect(block.y + block.height).toBeLessThanOrEqual(SIZE.height);
    });
  });

  it('dibuja siempre las mismas piedras para un mismo tamaño', () => {
    expect(buildOven(SIZE, OVEN_THICKNESS_DESKTOP)).toEqual(buildOven(SIZE, OVEN_THICKNESS_DESKTOP));
  });

  it('no dibuja nada mientras no conoce el tamaño', () => {
    expect(buildOven({ width: 0, height: 0 }, OVEN_THICKNESS_DESKTOP)).toBeNull();
  });
});

describe('OvenFrame', () => {
  afterEach(() => vi.restoreAllMocks());

  it('enmarca el contenido con un dibujo que los lectores de pantalla ignoran', () => {
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(SIZE.width);
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(SIZE.height);

    const { container } = render(
      <OvenFrame>
        <img src="mostrador.jpg" alt="El mostrador" />
      </OvenFrame>,
    );

    expect(screen.getByRole('img', { name: 'El mostrador' })).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});
