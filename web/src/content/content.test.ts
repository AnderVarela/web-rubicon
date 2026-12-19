import { CONTENT } from './content';
import { buildPhotoResolver } from './content.helper';

const pan = {
  sources: { jpg: '/assets/pan-320.jpg 320w, /assets/pan-320.jpg 320w', avif: '/assets/pan-320.avif 320w' },
  img: { src: '/assets/pan-320.jpg', w: 320, h: 320 },
};

describe('contenido', () => {
  it('resuelve las fotos de web.json a las variantes que genera la compilación', () => {
    const resolve = buildPhotoResolver(
      { '/contenido/imagenes/productos/pan.jpg': pan },
      { '/contenido/imagenes/productos/pan.jpg': 'data:image/webp;base64,AAAA' },
    );

    expect(CONTENT.version).toBe(2);
    expect(resolve('imagenes/productos/pan.jpg')).toEqual({
      src: '/assets/pan-320.jpg',
      sources: [
        { type: 'image/avif', srcSet: '/assets/pan-320.avif 320w' },
        { type: 'image/jpeg', srcSet: '/assets/pan-320.jpg 320w' },
      ],
      preview: 'data:image/webp;base64,AAAA',
    });
  });

  it('devuelve null cuando no hay foto o la foto no existe', () => {
    const resolve = buildPhotoResolver({});

    expect(resolve(null)).toBeNull();
    expect(resolve('imagenes/productos/no-existe.jpg')).toBeNull();
  });
});
