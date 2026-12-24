import { useRef } from 'react';
import { render, screen } from '@testing-library/react';
import { useElementSize } from './use-element-size';

const Probe = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { width, height } = useElementSize(ref);
  return <div ref={ref}>{`${width}x${height}`}</div>;
};

describe('useElementSize', () => {
  afterEach(() => vi.restoreAllMocks());

  it('da las medidas del elemento nada más montarse', () => {
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(420);
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(560);

    render(<Probe />);

    expect(screen.getByText('420x560')).toBeInTheDocument();
  });
});
