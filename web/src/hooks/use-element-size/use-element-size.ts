import { useLayoutEffect, useState, type RefObject } from 'react';

export interface ElementSize {
  width: number;
  height: number;
}

const EMPTY_SIZE: ElementSize = { width: 0, height: 0 };

// Medidas de un elemento en píxeles enteros. Se conocen antes del primer pintado y siguen sus cambios de tamaño.
export const useElementSize = (ref: RefObject<HTMLElement | null>): ElementSize => {
  const [size, setSize] = useState(EMPTY_SIZE);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const measure = () => {
      const next = { width: element.offsetWidth, height: element.offsetHeight };
      setSize((current) => (current.width === next.width && current.height === next.height ? current : next));
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return size;
};
