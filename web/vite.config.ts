/// <reference types="vitest/config" />
import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import { LEGAL_DOCUMENTS } from './src/screens/components/legal-nav/legal-nav.const';
import { HERO_PHOTO_SIZES } from './src/screens/home/components/hero/hero.const';

const src = (dir = '') => path.resolve(import.meta.dirname, 'src', dir);
const contenido = path.resolve(import.meta.dirname, '..', 'contenido');

// Hosting estático: una página HTML por cada URL legal y un 404.html para el resto.
const staticPages = (): Plugin => ({
  name: 'rubicon-static-pages',
  apply: 'build',
  closeBundle() {
    const dist = path.resolve(import.meta.dirname, 'dist');
    const index = path.join(dist, 'index.html');
    for (const document of LEGAL_DOCUMENTS) {
      const folder = path.join(dist, document.path);
      mkdirSync(folder, { recursive: true });
      copyFileSync(index, path.join(folder, 'index.html'));
    }
    copyFileSync(index, path.join(dist, '404.html'));
  },
});

// La foto de portada solo se pediría cuando React la pinta, después de bajar y ejecutar el JS.
// Este plugin la precarga desde el <head> con el mismo srcset AVIF que usa <Hero>, para que
// llegue a la vez que el JS. Las URLs con hash solo existen en el bundle: las saca de ahí.
const HERO_AVIF_SRCSET = /\/assets\/hero-photo-[\w-]+\.avif \d+w(?:, \/assets\/hero-photo-[\w-]+\.avif \d+w)*/;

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
            imagesizes: HERO_PHOTO_SIZES,
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
      ];
    },
  },
});

export default defineConfig({
  plugins: [react(), imagetools(), staticPages(), preloadHeroPhoto()],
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
