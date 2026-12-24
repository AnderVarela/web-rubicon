/// <reference types="vitest/config" />
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import { LEGAL_DOCUMENTS } from './src/screens/components/legal-nav/legal-nav.const';
import { FIRST_STORY_PHOTO, STORY_PHOTO_SIZES } from './src/screens/home/components/hero-stories/hero-stories.const';
import messages from './src/i18n/messages/es.json';

const src = (dir = '') => path.resolve(import.meta.dirname, 'src', dir);
const contenido = path.resolve(import.meta.dirname, '..', 'contenido');

// Al compartir una página legal, la vista previa muestra su propia URL y su título.
const SITE_URL = 'https://panaderiarubicon.es';
const withPagePreview = (html: string, pagePath: string, messageId: string) => {
  const title = `${messages[`${messageId}.title` as keyof typeof messages]} · Panadería Rubicón`;
  return html
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${SITE_URL}${pagePath}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`);
};

// Hosting estático: una página HTML por cada URL legal y un 404.html para el resto.
const staticPages = (): Plugin => ({
  name: 'rubicon-static-pages',
  apply: 'build',
  closeBundle() {
    const dist = path.resolve(import.meta.dirname, 'dist');
    const index = path.join(dist, 'index.html');
    const html = readFileSync(index, 'utf8');
    for (const document of LEGAL_DOCUMENTS) {
      const folder = path.join(dist, document.path);
      mkdirSync(folder, { recursive: true });
      writeFileSync(path.join(folder, 'index.html'), withPagePreview(html, document.path, document.messageId));
    }
    copyFileSync(index, path.join(dist, '404.html'));
  },
});

// La primera historia de la portada solo se pediría cuando React la pinta, después de bajar y ejecutar el JS.
// Este plugin la precarga desde el <head> con el mismo srcset AVIF que usa <HeroStories>, para que
// llegue a la vez que el JS. Las URLs con hash solo existen en el bundle: las saca de ahí.
const HERO_AVIF = `/assets/${FIRST_STORY_PHOTO}-[\\w-]+\\.avif \\d+w`;
const HERO_AVIF_SRCSET = new RegExp(`${HERO_AVIF}(?:, ${HERO_AVIF})*`);

const preloadHeroPhoto = (): Plugin => ({
  name: 'rubicon-preload-hero-photo',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(_html, ctx) {
      const code = Object.values(ctx.bundle ?? {})
        .map((output) => (output.type === 'chunk' ? output.code : ''))
        .join('\n');
      const srcset = code.match(HERO_AVIF_SRCSET)?.[0];
      if (!srcset) {
        this.warn('No se ha encontrado el srcset AVIF de la foto de portada: se publica sin precargarla.');
        return [];
      }
      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            type: 'image/avif',
            imagesrcset: srcset,
            imagesizes: STORY_PHOTO_SIZES,
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
      ];
    },
  },
});

// En los tests no hace falta generar de verdad las variantes de cada foto (son más de cien):
// se sustituyen por un resultado con la misma forma que el de vite-imagetools.
const IMAGETOOLS_QUERY = /\.(?:jpe?g|png|webp|avif)\?(.*)$/;

const fakeImagetools = (): Plugin => ({
  name: 'rubicon-fake-imagetools',
  enforce: 'pre',
  load(id) {
    const query = id.match(IMAGETOOLS_QUERY)?.[1];
    if (query === undefined) return null;
    const file = `/${path.basename(id.split('?')[0])}`;
    if (query.includes('inline')) return `export default 'data:image/webp;base64,${Buffer.from(file).toString('base64')}';`;
    if (query.includes('as=picture')) {
      return `export default ${JSON.stringify({ sources: { avif: `${file}.avif 320w`, jpg: `${file} 320w` }, img: { src: file, w: 320, h: 320 } })};`;
    }
    return null;
  },
});

export default defineConfig({
  plugins: [react(), process.env.VITEST ? fakeImagetools() : imagetools(), staticPages(), preloadHeroPhoto()],
  resolve: {
    alias: {
      '@components': src('components'),
      '@screens': src('screens'),
      '@hooks': src('hooks'),
      '@i18n': src('i18n'),
      '@styles': src('styles'),
      '@test': src('test'),
      '@contenido': contenido,
      '@': src(),
    },
  },
  server: {
    fs: { allow: [path.resolve(import.meta.dirname, '..')] },
  },
  css: {
    modules: { localsConvention: 'camelCase' },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    restoreMocks: true,
  },
});
